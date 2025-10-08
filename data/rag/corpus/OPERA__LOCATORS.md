# OPERA.LOCATORS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Interal reservation number
- `LOCATOR_ID` (NUMBER) **NOT NULL** – Internal locator id
- `LOCATOR_TEXT` (VARCHAR2) – Text entered for the locator
- `BEGIN_DATE` (DATE) – Start date of the locator
- `END_DATE` (DATE) – End date of the locator
- `FROM_TIME` (DATE) – From time of the locator
- `TO_TIME` (DATE) – To time of the locator
- `ENTERED_BY` (VARCHAR2) – User who entered the locator
- `ENTERED_ON` (DATE) – User who entered the locator

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.LOCATORS.RESORT **constraint** OPERA.RESERVATION_NAME.RESORT (confidence 0.9)
- OPERA.LOCATORS.RESV_NAME_ID **constraint** OPERA.RESERVATION_NAME.RESV_NAME_ID (confidence 0.9)