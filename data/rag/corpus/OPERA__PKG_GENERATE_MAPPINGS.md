# OPERA.PKG_GENERATE_MAPPINGS

## Columns
- `PKG_GEN_MAP_SEQ_NO` (NUMBER) **NOT NULL** – Internally generated unique identifier.
- `RESORT` (VARCHAR2) **NOT NULL** – Property Id.
- `PRODUCT` (VARCHAR2) **NOT NULL** – Name of the product.
- `GENERATE_CODE` (VARCHAR2) **NOT NULL** – Generate of the transaction code specified in alt_trx_code.
- `GENERATE_ID` (NUMBER) – Sequence of the generate for a certain transaction code.
- `ALT_TRX_CODE` (VARCHAR2) **NOT NULL** – Transaction code Alternate / Default.
- `MAPPED_GENERATE` (VARCHAR2) – User mapped generate transaction code.
- `R_TYPE` (VARCHAR2) **NOT NULL** – Type of the transaction code (A)lternate / (D)efault.
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – Chain Code.
- `INSERT_DATE` (DATE) **NOT NULL** – Insert Date.
- `INSERT_USER` (NUMBER) **NOT NULL** – Insert User.
- `UPDATE_DATE` (DATE) **NOT NULL** – Update Date.
- `UPDATE_USER` (NUMBER) **NOT NULL** – Update User.
- `TC_GROUP_GENERATOR` (VARCHAR2) – Group generator.
- `TC_SUBGROUP_GENERATOR` (VARCHAR2) – Subgroup generator.
- `TRX_CODE_GENERATOR` (VARCHAR2) – Code generator.
- `DEF_GENERATE_CODE` (VARCHAR2) **NOT NULL** – Generate of the default Transaction code. This is mainly for showing in the UI.

## Synonyms
- opera (weight 4.789999999999991)