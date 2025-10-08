# OPERA.INTER_HOTEL_DETAILS

## Columns
- `TRX_NO` (NUMBER) **NOT NULL** – Internal number which links to Financial Transactions Table
- `TRX_DATE` (DATE) – The date on which the transaction gets posted .
- `LINK_TRX_NO` (NUMBER) – Internal Transaction No to Link to the originated Transaction for which property the Consumption was made to
- `POST_REC_FLAG` (VARCHAR2) – Internal Code which represents the Current Status of the Inter Hotel Transaction  Allowable Values are P for Posted  R for Reconciled
- `TO_RESORT` (VARCHAR2)
- `FROM_RESORT` (VARCHAR2)
- `AMOUNT` (NUMBER)
- `RECONCILE_DATE` (DATE) – Records the date on which the reconciliation is done
- `PAYMENT_DATE` (DATE) – Date on which the payment was made.
- `CONFIRMATION_NO` (NUMBER) – Stores the confirmation relating to the reservation.

## Synonyms
- opera (weight 4.789999999999991)