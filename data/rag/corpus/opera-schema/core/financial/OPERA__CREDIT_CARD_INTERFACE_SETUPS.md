# OPERA.CREDIT_CARD_INTERFACE_SETUPS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `C_C_INTERFACE_SETUP_ID` (NUMBER) **NOT NULL** – Number that uniquely identifies each record in this table.
- `C_C_READER_DEVICE_ID` (NUMBER) **NOT NULL** – Number that identifies each Credit Card Swiper that the system recognizes.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.CREDIT_CARD_INTERFACE_SETUPS.RESORT **constraint** OPERA.CREDIT_CARD_INTFACE_GNRL_PAR.RESORT (confidence 0.9)