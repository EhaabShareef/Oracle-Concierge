# OPERA.TAX_BRACKET_PERC

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – Property for which this Tax Bracket applies.
- `BRACKET_PERC` (NUMBER) **NOT NULL** – Tax Percentage for which this Tax Bracket applies.
- `BRACKET_DESC` (VARCHAR2) – Description of the Tax Bracket.
- `BRACKET_THRESHOLD` (NUMBER) – The threshold(max) amount for which Tax Brackets are defined for this percentage. Used in the calculation of the tax amount.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.TAX_BRACKET_AMOUNTS.RESORT **constraint** OPERA.TAX_BRACKET_PERC.RESORT (confidence 0.9)
- OPERA.TAX_BRACKET_AMOUNTS.BRACKET_PERC **constraint** OPERA.TAX_BRACKET_PERC.BRACKET_PERC (confidence 0.9)