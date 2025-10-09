# OPERA.RESERVATION_ACTION

## Columns
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `MACHINE` (VARCHAR2) – Workstation name, where the reservation was changed
- `TERMINAL` (VARCHAR2) – Terminal name where the reservation was changed.
- `ACTION_DESCRIPTION` (VARCHAR2) – Description of the action on the reservation
- `ROOT_RESV_NAME_ID` (NUMBER) – Internal
- `PARENT_ACTION_INSTANCE_ID` (NUMBER) – Internal
- `BUSINESS_DATE` (DATE)
- `RESORT` (VARCHAR2) – Property this action log record belongs to.
- `CRO_CODE` (VARCHAR2)
- `CALL_HEADER_ID` (NUMBER)
- `CHAIN_CODE` (VARCHAR2) – Chain code.
- `IP_ADDRESS` (VARCHAR2) – IP Address of the client.
- `ACTION_INSTANCE_ID` (NUMBER) **NOT NULL** – Internal
- `ACTION_TYPE` (VARCHAR2) **NOT NULL** – Type of Action on the Reservation
- `MODULE` (VARCHAR2) – This will record from which form the action took place. This will give a better information during post mortem analysis

## Synonyms
- opera (weight 4.789999999999991)