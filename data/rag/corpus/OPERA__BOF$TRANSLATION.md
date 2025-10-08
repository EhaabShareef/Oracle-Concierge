# OPERA.BOF$TRANSLATION

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `BOF_TRANS_ID` (NUMBER) **NOT NULL** – Internal Number
- `BOF_TRANS_TEXT` (VARCHAR2) – Text that represents what the User Defined columns denotes
- `BOF_DATA_TYPE` (VARCHAR2) – Data Type of the User Defined Column
- `BOF_DATA_LENGTH` (NUMBER) – Legth to Allow for input on the User Defined Columns
- `BOF_INCL_DEPT_CODE_YN` (VARCHAR2) – Internal Value to indicate whether this Translation Code is part of Transaction Codes setup
- `BOF_INCL_SUBGROUP_YN` (VARCHAR2) – Internal Value to indicate whether this Translation Code is part of Sub group Codes (We donot have this functionality right now)
- `BOF_INCL_GROUP_YN` (VARCHAR2) – Internal Value to indicate whether this Translation Code is part of Group Codes (We donot have this functionality right now)
- `BOF_INCL_MARKET_YN` (VARCHAR2) – Internal Value to indicate whether this Translation Code is part of Market Codes (We donot have this functionality right now)
- `BOF_INCL_COUNTRY_YN` (VARCHAR2) – Internal Value to indicate whether this Translation Code is part of Country Codes (We donot have this functionality right now)
- `BOF_INTF_CODE` (NUMBER) **NOT NULL** – Internal Number
- `BOF_TRANS_CODE` (VARCHAR2) – This is to map the User Defined columns with a Meaning so that users can input the Data of Transaction Codes in Back office Setup.  Usually the Allowable columns will be picked from from Bof_intsetup tables.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.BOF$TRANSLATION.BOF_INTF_CODE **constraint** OPERA.BOF$INTERFACE.BOF_INTERFACE_ID (confidence 0.9)
- OPERA.BOF$TRANSLATION.RESORT **constraint** OPERA.BOF$INTERFACE.RESORT (confidence 0.9)