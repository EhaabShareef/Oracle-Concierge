# OPERA.MARKETING_PROGRAMS

> .

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `MPCODE` (VARCHAR2) **NOT NULL** – Unique Identifier for Marketing program
- `MP_PLAN` (VARCHAR2) – Short Identifier for a marketing program
- `MP_NAME` (VARCHAR2) – Marketing Program Name
- `MP_TYPE` (VARCHAR2) – Type of Marketing Program,ftt frequent traveler, act - account,tpl-travel planer, oth - all others
- `MP_FOR_AIRLINE_YN` (VARCHAR2) – Indicates if it is an Airline program
- `REVENUE_BASED_YN` (VARCHAR2) – Marketing program revnue producing Y/N
- `LOCAL_CURRENCY_YN` (VARCHAR2) – Use local currency Y/N
- `PROGRAM_CURRENCY_CODE` (VARCHAR2) – Currency code for the marketing program
- `EXCHANGE_RATE_TYPE_CDE` (VARCHAR2) – Exchange rate for the marketing program
- `MINIMUM_MEMBERSHIP_LENGTH` (NUMBER) – Minumum length of the membership
- `MP_ID_EMUL` (VARCHAR2) – Internal
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.PROMOTIONS.RESORT **constraint** OPERA.MARKETING_PROGRAMS.RESORT (confidence 0.9)
- OPERA.PROMOTIONS.MPCODE **constraint** OPERA.MARKETING_PROGRAMS.MPCODE (confidence 0.9)
- OPERA.AWARDS.RESORT **constraint** OPERA.MARKETING_PROGRAMS.RESORT (confidence 0.9)
- OPERA.AWARDS.MPCODE **constraint** OPERA.MARKETING_PROGRAMS.MPCODE (confidence 0.9)