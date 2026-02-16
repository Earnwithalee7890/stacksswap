import { StacksMocknet } from "@stacks/network";

export const network = new StacksMocknet();

export const CONTRACT_ADDRESS = "ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM";

export const CONTRACTS = {
  TOKEN_A: `${CONTRACT_ADDRESS}.token-a`,
  TOKEN_B: `${CONTRACT_ADDRESS}.token-b`,
  SWAP: `${CONTRACT_ADDRESS}.swap`,
};

export const TOKENS = {
  A: {
    name: "Token A",
    symbol: "TKA",
    contract: CONTRACTS.TOKEN_A,
    decimals: 6,
  },
  B: {
    name: "Token B",
    symbol: "TKB",
    contract: CONTRACTS.TOKEN_B,
    decimals: 6,
  },
};
