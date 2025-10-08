# OPERA.INT_WIZARD_OUTPUT

> Interface wizard output data.

## Columns
- `WIZ_OUTPUT_ID` (NUMBER) **NOT NULL** – Primary key sequence.
- `WIZCONFIG_ID` (NUMBER) **NOT NULL** – Reference to the main wizard table.
- `VALUE_SET` (VARCHAR2) – Indicates the value set.
- `TARGET` (UROWID) – Indicates the fixing destination record - if any.
- `FIXABLE` (VARCHAR2) **NOT NULL** – Indicates if the value set could be fixed.
- `FIXED` (VARCHAR2) **NOT NULL** – Indicates if the value set.
- `INTERFACE` (VARCHAR2) – The specific interface the output is generated for.
- `PROPERTY` (VARCHAR2) – Indicates if the value set for the specific property.
- `REMARKS` (VARCHAR2) – Remarks on wizard rule overriding by the property.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INT_WIZARD_OUTPUT.WIZCONFIG_ID **constraint** OPERA.INT_WIZARD_CONFIG.WIZ_CONFIG_ID (confidence 0.9)