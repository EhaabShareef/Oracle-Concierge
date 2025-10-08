# OXI.V6_LANGUAGES

> This table stores the cross reference for languages during migration from V6 to Opera

## Columns
- `APPLICATION` (VARCHAR2) – Application that the records belong to
- `V6_LANG_CODE` (VARCHAR2) – Language definition from V6 property configuration table
- `V6_LANG_NUMBER` (NUMBER) – Column number used in v6 property configuration table
- `OPERA_LANG_CODE` (VARCHAR2) – Opera language code that maps to
- `OPERA_LANG_DESCRIPTION` (VARCHAR2) – Language description in Opera Tables.  If status = insert Data migration will insert this rows.
- `OPERA_LANG_ISO_CODE` (VARCHAR2) – ISO code for the language.
- `STATUS` (VARCHAR2) – Status of the records valid values are INSERT or UPDATE.  If Language code exits status should be update other wise insert.

## Synonyms
- opera (weight 4.789999999999991)