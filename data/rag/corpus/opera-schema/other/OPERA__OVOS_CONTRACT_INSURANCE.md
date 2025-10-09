# OPERA.OVOS_CONTRACT_INSURANCE

## Columns
- `ID` (NUMBER) **NOT NULL** – Primary Key.
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Unique ID of Contract.
- `INSURANCE_TYPE` (VARCHAR2) **NOT NULL** – Code for type of insurance.
- `POLICY_NO` (VARCHAR2) **NOT NULL** – Insurance Policy No.
- `BEGIN_DATE` (DATE) **NOT NULL** – Insurance Policy start date.
- `END_DATE` (DATE) **NOT NULL** – Insurance Policy expiry date.
- `COMPANY` (VARCHAR2) – Insurance Company Name.
- `ADD1` (VARCHAR2) – Insurance Company Address1.
- `ADD2` (VARCHAR2) – Insurance Company Address2.
- `ADD3` (VARCHAR2) – Insurance Company Address3.
- `ADD4` (VARCHAR2) – Insurance Company Address4.
- `CITY` (VARCHAR2) – City.
- `STATE` (VARCHAR2) – State.
- `COUNTRY` (VARCHAR2) – Country.
- `POSTAL_CODE` (VARCHAR2) – Postal Code.
- `PHONE` (VARCHAR2) – Phone Number.
- `FAX` (VARCHAR2) – Fax Number.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OVOS_CONTRACT_INSURANCE.RESORT **constraint** OPERA.OVOS_CONTRACTS.RESORT (confidence 0.9)
- OPERA.OVOS_CONTRACT_INSURANCE.CONTRACT_ID **constraint** OPERA.OVOS_CONTRACTS.CONTRACT_ID (confidence 0.9)