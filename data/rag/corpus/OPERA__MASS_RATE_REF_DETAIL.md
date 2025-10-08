# OPERA.MASS_RATE_REF_DETAIL

## Columns
- `RATE_CODE` (VARCHAR2) – Rate Code
- `MASS_RATE_REF_ID` (NUMBER) **NOT NULL** – Internal reference to mass_rate_refresh table
- `RESORT` (VARCHAR2) **NOT NULL** – Resort code
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Internal reference to reservation
- `RESV_DATE` (DATE) **NOT NULL** – Reservation date
- `PREVIOUS_RATE` (NUMBER) **NOT NULL** – Rate before mass rate refresh
- `NEW_RATE` (NUMBER) **NOT NULL** – Rate after mass rate change

## Synonyms
- opera (weight 4.789999999999991)