# OPERA.LM_ACTIVITY

## Columns
- `ACT_CODE` (VARCHAR2) **NOT NULL** – Activity Code.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `ACT_DESC` (VARCHAR2) **NOT NULL** – Activity Description.
- `ACT_TYPE` (VARCHAR2) **NOT NULL**
- `ACT_LONG_DESC` (VARCHAR2) – Activity Long Description.
- `CUSTOMER_YN` (VARCHAR2) **NOT NULL** – Indicates if this Activity needs to be shown to the Guest/ Customer.
- `POST_ON_EVENT` (VARCHAR2) – Indicates the Activity Event on which Posting will take place. Eg. Checkin or Checkout.
- `INACTIVE_DATE` (DATE) – Date the record was made inactive.
- `INSERT_DATE` (DATE) **NOT NULL** – Date the record was inserted.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who inserted this record.
- `ORDER_BY` (NUMBER) – Display Sequence.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date the record was modified.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who modified this record.
- `MIN_NO_OF_PEOPLE` (NUMBER) – Min No Of People required for this Activity.
- `MAX_NO_OF_PEOPLE` (NUMBER) – Max No Of People required for this Activity.
- `SELL_INTERVAL` (NUMBER) – This column will store the default interval (in minutes) to be used to display availability for this particular activity.

## Synonyms
- opera (weight 4.789999999999991)