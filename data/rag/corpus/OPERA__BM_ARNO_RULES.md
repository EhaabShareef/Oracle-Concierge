# OPERA.BM_ARNO_RULES

## Columns
- `ACCOUNT_CODE` (VARCHAR2) – Billing Account Code.
- `TYPE` (VARCHAR2) – Charge type (Transaction, Maintenance, Setup,....).
- `RESORT` (VARCHAR2) – Property to which the rule applies.
- `CHANNEL_TYPE` (VARCHAR2) – Channel Type.
- `CHANNEL` (VARCHAR2) – Channel.
- `AR_NUMBER` (VARCHAR2) – AR Number.
- `WEIGHT` (NUMBER) – Weight of the rule. The rule with the highest weight will be used to assign the AR Number.

## Synonyms
- opera (weight 4.789999999999991)