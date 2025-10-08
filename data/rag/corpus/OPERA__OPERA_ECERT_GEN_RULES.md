# OPERA.OPERA_ECERT_GEN_RULES

> This table stores for e-certificate auto generation configuration.

## Columns
- `RULE_ID` (NUMBER) **NOT NULL** – id for the record.
- `CERT_CODE` (VARCHAR2) **NOT NULL** – Key to identify the certificate code.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – ASP Chain code.
- `UNITS_REQUIRED` (NUMBER) – Not used for the time.
- `MIN_NO_OF_CHAINS` (NUMBER) – Not used for the time.
- `EVALUATION_MONTHS` (NUMBER) – Not used for the time.
- `EVALUATION_PERIOD` (VARCHAR2) – Not used for the time.
- `INSERT_DATE` (DATE) – Date the record was created.
- `INSERT_USER` (NUMBER) – User id who created the record.
- `UPDATE_DATE` (DATE) – Date the record was last updated.
- `UPDATE_USER` (NUMBER) – User id who last updated the record.
- `MEMBERSHIP_TYPE` (VARCHAR2) – This is membership type to which rule is applied.
- `MEMBERSHIP_LEVEL` (VARCHAR2) – This is membership level to which rule is applied.
- `BEGIN_DATE` (DATE) – Date from which rule is applied. Required on UI.
- `END_DATE` (DATE) – Date to which rule is applied.
- `LAST_PROCESSED_DATE` (DATE) – Last processed date.
- `LAST_PROCESSED_ID` (NUMBER) – Last processed id.
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive.
- `UNIQUE_RBO` (VARCHAR2) – Consider All Rules Based On.
- `NO_ECERT_TO_GENERATE` (NUMBER) – Number of E-certificates to generate.
- `TOTAL_STAY_POINTS` (NUMBER) – Tier stay points required to qualify for the e-certificate.
- `TOTAL_NIGHT_POINTS` (NUMBER) – Tier night points required to qualify for the e-certificate.
- `TOTAL_REVENUE_POINTS` (NUMBER) – Tier revenue points required to qualify for the e-certificate.
- `EXPIRATION_MONTH` (NUMBER) – Month in which the points expire.
- `RULE_BASED_ON` (VARCHAR2) **NOT NULL** – Rule is currently bases on stays. Future uses can also be for nights or revenue.

## Synonyms
- opera (weight 4.789999999999991)