# OPERA.OPERA_ECERTS_ACTION

## Columns
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – Internal ID.
- `RESORT` (VARCHAR2) – Property this record belongs to.
- `CERT_ID` (NUMBER) **NOT NULL** – Certificate ID.
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Type of action on the reservation.
- `MACHINE` (VARCHAR2) – Workstation name, where the ecertificate was changed.
- `TERMINAL` (VARCHAR2) – Terminal name where the ecertificate was changed.
- `ACTION_DESCRIPTION` (VARCHAR2) – Description of the action on the ecertificate.
- `MODULE` (VARCHAR2) – The form where the action took place. This will give information during post mortem analysis.
- `BUSINESS_DATE` (DATE) – The business date when the record was created.
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created.
- `FOR_CHAIN_CODE` (VARCHAR2)
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.
- `IP_ADDRESS` (VARCHAR2) – IP Address of the client.

## Synonyms
- opera (weight 4.789999999999991)