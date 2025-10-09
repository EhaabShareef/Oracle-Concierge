# OPERA.BOF$INTSETUP

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to.
- `BOF_INTF_CODE` (NUMBER) **NOT NULL** – Internal Number.
- `BOF_INT_SETUP_ID` (NUMBER) **NOT NULL** – Internal Number.
- `BOF_TRX_CODE` (VARCHAR2) – Transaction Code.
- `BOF_CODE1` (VARCHAR2) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE2` (VARCHAR2) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE3` (VARCHAR2) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE4` (VARCHAR2) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE5` (VARCHAR2) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE6` (NUMBER) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE7` (NUMBER) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE8` (NUMBER) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE9` (NUMBER) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE10` (NUMBER) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE11` (DATE) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE12` (DATE) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE13` (DATE) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE14` (DATE) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE15` (DATE) – Back Office Interface User-Defined codes 1-15.
- `BOF_CODE16` (VARCHAR2) – Back Office Interface User-Defined codes.
- `BOF_CODE17` (VARCHAR2) – Back Office Interface User-Defined codes.
- `BOF_CODE18` (VARCHAR2) – Back Office Interface User-Defined codes.
- `BOF_CODE19` (VARCHAR2) – Back Office Interface User-Defined codes.
- `BOF_CODE20` (VARCHAR2) – Back Office Interface User-Defined codes.
- `BOF_CODE21` (VARCHAR2) – Back Office Interface User-Defined codes.
- `BOF_CODE22` (VARCHAR2) – Back Office Interface User-Defined codes.
- `BOF_CODE23` (VARCHAR2) – Back Office Interface User-Defined codes.
- `BOF_CODE24` (VARCHAR2) – Back Office Interface User-Defined codes.
- `BOF_TRX_CODE_TYPE` (VARCHAR2) – Indicates if this bof_trx_code is a revenue type, market statistic type or a daily statistic type code.
- `BOF_CODE25` (VARCHAR2) – Back Office Interface User-Defined codes.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BOF$INTSETUP.RESORT **constraint** OPERA.BOF$INTERFACE.RESORT (confidence 0.9)
- OPERA.BOF$INTSETUP.BOF_INTF_CODE **constraint** OPERA.BOF$INTERFACE.BOF_INTERFACE_ID (confidence 0.9)