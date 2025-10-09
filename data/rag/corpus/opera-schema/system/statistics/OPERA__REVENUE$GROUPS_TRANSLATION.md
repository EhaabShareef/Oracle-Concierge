# OPERA.REVENUE$GROUPS_TRANSLATION

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain code.
- `REV_GROUP` (VARCHAR2) **NOT NULL** – Revenue Group Code.
- `FIELD` (VARCHAR2) **NOT NULL** – Translated Field Name.
- `LANGUAGE` (VARCHAR2) **NOT NULL** – Language Code.
- `DESCRIPTION` (VARCHAR2) – Translation.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.REVENUE$GROUPS_TRANSLATION.CHAIN_CODE **constraint** OPERA.REVENUE$GROUPS.CHAIN_CODE (confidence 0.9)
- OPERA.REVENUE$GROUPS_TRANSLATION.REV_GROUP **constraint** OPERA.REVENUE$GROUPS.REV_GROUP (confidence 0.9)