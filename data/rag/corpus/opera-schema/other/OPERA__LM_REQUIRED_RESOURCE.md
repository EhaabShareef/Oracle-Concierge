# OPERA.LM_REQUIRED_RESOURCE

## Columns
- `REQ_SEQ` (NUMBER) **NOT NULL** – Required Sequence ID.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Code.
- `ACT_EL_CODE` (VARCHAR2) – Activity Element Code.
- `ACT_CODE` (VARCHAR2) **NOT NULL**
- `RES_TYPE` (VARCHAR2) **NOT NULL** – Resource Type.
- `QUANTITY` (NUMBER) **NOT NULL** – Quantity.
- `FORCE_ASSIGN_YN` (VARCHAR2) **NOT NULL** – Force assign this Resource when booking this Activity Element.
- `PRIORITY0_10` (NUMBER) **NOT NULL** – Indicates the Priority of this Required Resource. Eg. 0 means not required. 10 means mandatory required.
- `INACTIVE_DATE` (DATE) – The date this record was made inactive.
- `ORDER_BY` (NUMBER) – The display sequence.
- `INSERT_DATE` (DATE) **NOT NULL** – The user that created the record.
- `INSERT_USER` (NUMBER) **NOT NULL** – The created date of the record.
- `UPDATE_DATE` (DATE) **NOT NULL** – The modified date of the record.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record.

## Synonyms
- opera (weight 4.789999999999991)