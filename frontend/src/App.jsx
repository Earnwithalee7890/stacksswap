import React, { useState, useEffect } from 'react';
import { AppConfig, UserSession, showConnect, openContractCall } from '@stacks/connect';
import { StacksMocknet } from '@stacks/network';
import { PostConditionMode, uintCV, principalCV, standardPrincipalCV } from '@stacks/transactions';
import { CONTRACTS, TOKENS } from './lib/constants';
import { Wallet, ArrowDown } from 'lucide-react';

const appConfig = new AppConfig(['store_write', 'publish_data']);
const userSession = new UserSession({ appConfig });

function App() {
  const [userData, setUserData] = useState(null);
  const [amount, setAmount] = useState('');
  const [isSwappingAtoB, setIsSwappingAtoB] = useState(true);
  const [txId, setTxId] = useState(null);

  useEffect(() => {
    if (userSession.isSignInPending()) {
      userSession.handlePendingSignIn().then((userData) => {
        setUserData(userData);
      });
    } else if (userSession.isUserSignedIn()) {
      setUserData(userSession.loadUserData());
    }
  }, []);

  const connectWallet = () => {
    showConnect({
      appDetails: {
        name: 'Stacks Swap',
        icon: window.location.origin + '/vite.svg',
      },
      redirectTo: '/',
      onFinish: () => {
        window.location.reload();
      },
      userSession,
    });
  };

  const disconnectWallet = () => {
    userSession.signUserOut("/");
    setUserData(null);
  };

  const handleSwap = async () => {
    if (!userData) return alert("Please connect wallet");
    if (!amount || parseFloat(amount) <= 0) return alert("Invalid amount");

    const network = new StacksMocknet();
    const amountMicro = Math.floor(parseFloat(amount) * 1000000); // 6 decimals

    // Determine function and args based on direction
    // swap-a-for-b (amount, token-a-trait, token-b-trait)
    // swap-b-for-a (amount, token-b-trait, token-a-trait)

    const functionName = isSwappingAtoB ? 'swap-a-for-b' : 'swap-b-for-a';
    const tokenAContract = TOKENS.A.contract.split('.');
    const tokenBContract = TOKENS.B.contract.split('.');

    // Traits need to be passed as contract principals
    const tokenATrait = standardPrincipalCV(tokenAContract[0], tokenAContract[1]);
    const tokenBTrait = standardPrincipalCV(tokenBContract[0], tokenBContract[1]);

    const functionArgs = isSwappingAtoB
      ? [uintCV(amountMicro), tokenATrait, tokenBTrait]
      : [uintCV(amountMicro), tokenBTrait, tokenATrait];

    const options = {
      contractAddress: CONTRACTS.SWAP.split('.')[0],
      contractName: CONTRACTS.SWAP.split('.')[1],
      functionName,
      functionArgs,
      network,
      postConditionMode: PostConditionMode.Allow, // For demo simplicity
      appDetails: {
        name: 'Stacks Swap',
        icon: window.location.origin + '/vite.svg',
      },
      onFinish: (data) => {
        setTxId(data.txId);
        setAmount('');
      },
    };

    await openContractCall(options);
  };

  const fromToken = isSwappingAtoB ? TOKENS.A : TOKENS.B;
  const toToken = isSwappingAtoB ? TOKENS.B : TOKENS.A;

  return (
    <div className="app-container fade-in">
      <div className="wallet-status">
        {userData ? (
          <button className="secondary" onClick={disconnectWallet}>
            {userData.profile.stxAddress.testnet.slice(0, 6)}...{userData.profile.stxAddress.testnet.slice(-4)}
          </button>
        ) : (
          <button className="primary" onClick={connectWallet}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Wallet size={18} /> Connect Wallet
            </span>
          </button>
        )}
      </div>

      <h1>Stacks Swap</h1>

      <div className="card">
        <div className="input-group">
          <div className="flex-row">
            <span style={{ color: 'var(--text-secondary)' }}>You pay</span>
            <span className="token-balance">Balance: -</span>
          </div>
          <input
            type="number"
            placeholder="0.0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <div className="token-badge" style={{ textAlign: 'right', fontWeight: 'bold' }}>
            {fromToken.symbol}
          </div>
        </div>

        <div className="swap-icon" onClick={() => setIsSwappingAtoB(!isSwappingAtoB)}>
          <ArrowDown size={24} />
        </div>

        <div className="input-group">
          <div className="flex-row">
            <span style={{ color: 'var(--text-secondary)' }}>You receive</span>
            <span className="token-balance">Balance: -</span>
          </div>
          <input
            type="number"
            placeholder="0.0"
            value={amount}
            disabled
            style={{ opacity: 0.7 }}
          />
          <div className="token-badge" style={{ textAlign: 'right', fontWeight: 'bold' }}>
            {toToken.symbol}
          </div>
        </div>

        <button
          className="primary"
          style={{ width: '100%', marginTop: '2rem', fontSize: '1.2rem' }}
          onClick={handleSwap}
        >
          {userData ? 'Swap Tokens' : 'Connect Wallet to Swap'}
        </button>

        {txId && (
          <div style={{ marginTop: '1rem', color: 'var(--accent-primary)', fontSize: '0.9rem' }}>
            Transaction sent! <a href={`http://localhost:8000/txid/${txId}?chain=testnet`} target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>View</a>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
