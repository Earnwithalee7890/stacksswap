(impl-trait .sip-010-trait.sip-010-trait)

(define-fungible-token token-b)

(define-constant err-owner-only (err u100))
(define-constant err-not-token-owner (err u101))

(define-data-var token-uri (optional (string-utf8 256)) none)

(define-public (transfer (amount uint) (sender principal) (recipient principal) (memo (optional (buff 34))))
    (begin
        (asserts! (is-eq tx-sender sender) err-not-token-owner)
        (try! (ft-transfer? token-b amount sender recipient))
        (match memo to-print (print to-print) 0x)
        (ok true)
    )
)

(define-read-only (get-name)
    (ok "Token B")
)

(define-read-only (get-symbol)
    (ok "TKB")
)

(define-read-only (get-decimals)
    (ok u6)
)

(define-read-only (get-balance (who principal))
    (ok (ft-get-balance token-b who))
)

(define-read-only (get-total-supply)
    (ok (ft-get-supply token-b))
)

(define-read-only (get-token-uri)
    (ok (var-get token-uri))
)

(define-public (mint (amount uint) (recipient principal))
    (begin
        (ft-mint? token-b amount recipient)
    )
)

(begin
    (try! (ft-mint? token-b u1000000000000 tx-sender))
)
