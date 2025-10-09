# OPERA.PRE_POST_RULES

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `RESV_QUEUE_YN` (VARCHAR2) – Indicates if reservations on queue can be pre stay charged.
- `DAYS_PRIOR_YN` (VARCHAR2) – Indicates if reservations can be pre stay charged by number of days prior to arrival.
- `DAYS_PRIOR` (NUMBER) – Number of days prior to arrival for pre stay charging.
- `RESV_TYPE_YN` (VARCHAR2) – Indicates if reservations can be pre stay charged using reservation type.
- `CREDIT_CARD_YN` (VARCHAR2) – Indicates if reservations can be pre stay charged if they have a credit card number attached.
- `PAYMENT_TYPE_POST_YN` (VARCHAR2) – Indicates if reservations can be post stay charged using payment type.
- `IFC_POST_YN` (VARCHAR2) – Indicates if reservations can be post stay charged from the interface.
- `OTHER_POST_YN` (VARCHAR2) – Indicates if reservations can be post stay charged manually from billing.
- `DEFAULT_PRE_YN` (VARCHAR2) – Default reservation to pre stay charging.
- `DEFAULT_POST_YN` (VARCHAR2) – Default reservation to post stay charging.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.
- `PAYMENT_TYPE_PRE_YN` (VARCHAR2) – Indicates if reservations can be pre stay charged using payment type.

## Synonyms
- opera (weight 4.789999999999991)