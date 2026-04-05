(use-trait sip-010-trait .sip-010-trait.sip-010-trait)

(define-constant err-invalid-amount (err u100))
(define-constant err-insufficient-balance (err u101))

(define-public (swap-a-for-b (amount uint) (token-a-trait <sip-010-trait>) (token-b-trait <sip-010-trait>))
    (let (
        (sender tx-sender)
        (contract-address (as-contract tx-sender))
    )
        (asserts! (> amount u0) err-invalid-amount)
        ;; Transfer Token A from sender to contract
        (try! (contract-call? token-a-trait transfer amount sender contract-address none))
        ;; Transfer Token B from contract to sender
        (as-contract (contract-call? token-b-trait transfer amount contract-address sender none))
    )
)

(define-public (swap-b-for-a (amount uint) (token-b-trait <sip-010-trait>) (token-a-trait <sip-010-trait>))
    (let (
        (sender tx-sender)
        (contract-address (as-contract tx-sender))
    )
        (asserts! (> amount u0) err-invalid-amount)
        ;; Transfer Token B from sender to contract
        (try! (contract-call? token-b-trait transfer amount sender contract-address none))
        ;; Transfer Token A from contract to sender
        (as-contract (contract-call? token-a-trait transfer amount contract-address sender none))
    )
)

(define-public (provide-liquidity (amount-a uint) (amount-b uint) (token-a-trait <sip-010-trait>) (token-b-trait <sip-010-trait>))
    (let (
        (sender tx-sender)
        (contract-address (as-contract tx-sender))
    )
        (try! (contract-call? token-a-trait transfer amount-a sender contract-address none))
        (contract-call? token-b-trait transfer amount-b sender contract-address none)
    )
)

;; update-35

;; update-36

;; update-37

;; update-38

;; update-39

;; update-40

;; update-41

;; update-42

;; update-43

;; update-44

;; update-45

;; update-46

;; update-47

;; update-48

;; update-49

;; update-50

;; update-51

;; update-52

;; update-53

;; update-54

;; update-55

;; update-56

;; update-57

;; update-58

;; update-59

;; update-60

;; update-61

;; update-62

;; update-63

;; update-64

;; update-65

;; update-66

;; update-67

;; update-68

;; update-69
