# OPERA.INT_WIZARD_CONFIG

> Interface wizard configuration data.

## Columns
- `WIZ_CONFIG_ID` (NUMBER) **NOT NULL** – Primary key sequence.
- `APPLICATION_ID` (VARCHAR2) **NOT NULL** – Application id of configuration data.
- `INTERFACE_ID` (VARCHAR2) **NOT NULL** – Interface id of configuration data.
- `CATEGORY` (VARCHAR2) **NOT NULL** – Category of configuration data.
- `ITEM` (VARCHAR2) **NOT NULL** – Item of configuration data.
- `VALUE` (VARCHAR2) – Value of configuration data.
- `MANDAT_RECOM` (VARCHAR2) **NOT NULL** – Value of configuration data is mandatory or recommended.
- `SCRIPT_FILE` (VARCHAR2) – Config rule driven from the script.
- `DESCRIPTION` (VARCHAR2) – The description of Configuration data.
- `SUB_ITEM` (VARCHAR2) – Sub-item of configuration data. 

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.INT_WIZARD_OUTPUT.WIZCONFIG_ID **constraint** OPERA.INT_WIZARD_CONFIG.WIZ_CONFIG_ID (confidence 0.9)
- OPERA.INT_WIZARD_SETUP.WIZCONFIG_ID **constraint** OPERA.INT_WIZARD_CONFIG.WIZ_CONFIG_ID (confidence 0.9)