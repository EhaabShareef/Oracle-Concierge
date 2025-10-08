# OPERA.INT_WIZARD_SETUP

> Interface wizard setup data.

## Columns
- `WIZ_SETUP_ID` (NUMBER) **NOT NULL** – Primary key sequence.
- `WIZCONFIG_ID` (NUMBER) **NOT NULL** – Reference to the main wizard table.
- `PROPERTIES` (VARCHAR2) – Indicates if setup globally or for the specific property.
- `DISABLED` (VARCHAR2) **NOT NULL** – Indicates if wizard rule has been disabled.
- `MANDAT_RECOM` (VARCHAR2) – Value of setup data is mandatory or recommended.
- `REMARKS` (VARCHAR2) – Remarks on wizard rule overriding.
- `AUDITLOG` (VARCHAR2) – Wizard rule overriding Log.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INT_WIZARD_SETUP.WIZCONFIG_ID **constraint** OPERA.INT_WIZARD_CONFIG.WIZ_CONFIG_ID (confidence 0.9)