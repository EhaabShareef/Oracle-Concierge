# OPERA.NAME_RESORT

## Columns
- `UPDATE_DATE` (DATE) **NOT NULL**
- `NAME_TAX_TYPE` (VARCHAR2)
- `NAME_ID` (NUMBER) **NOT NULL**
- `RESORT` (VARCHAR2) **NOT NULL**
- `INSERT_USER` (NUMBER) **NOT NULL**
- `INSERT_DATE` (DATE) **NOT NULL**
- `UPDATE_USER` (NUMBER) **NOT NULL**
- `TAX_PERC4` (NUMBER) – Tax 4 percentage for collecting agent
- `TAX_PERC5` (NUMBER) – Tax 5 percentage for collecting agent
- `ACTIONCODE` (VARCHAR2) – Mailing action codes.
- `PAYMENT_METHOD` (VARCHAR2) – Indicates the payment method to be used to pay for a folio window in a particular property.
- `AUTO_POPULATE_ROUTING_YN` (VARCHAR2) – Activates auto population of routing instructions.
- `PRIORITY` (VARCHAR2) – Priority of the account.
- `ROOMS_POTENTIAL` (VARCHAR2) – Potential no of rooms per year for an account.
- `COMPETITION_CODE` (VARCHAR2) – Competition code.
- `LAST_PRIVACY_PROMPT_DATE` (DATE) – Last date the guest was prompted for privacy option.
- `CHAIN_CODE` (VARCHAR2) – ASP chain code.
- `BIR_GUEST_TYPE` (VARCHAR2) – Guest type in PH country mode. Further used for showing proper adjustment options.
- `ECOMMERCE_ID` (VARCHAR2) – Option for Travel Agent Profiles to add a Merchant ID per property ( applies to country mode IN ).
- `BUSINESS_ID` (VARCHAR2) – This column stores the BUSINESS ID for a Profile for this property.
- `BUSINESS_REGISTRATION` (VARCHAR2) – This column stores the BUSINESS REGISTRATION for a Profile for this property.
- `VAT_OFFSET_YN` (VARCHAR2) – Indicates if the profile is subject to VAT Offset Handling.
- `ELECTRONIC_FISCAL_FLAG` (VARCHAR2) – Indicates if a Profile can be marked to Generate Fiscal Folio/Payload.
- `TAX_PERC2` (NUMBER) – Tax 2 percentage for collecting agent
- `TAX_PERC3` (NUMBER) – Tax 3 percentage for collecting agent
- `TAX_PERC1` (NUMBER) – Tax 1 percentage for collecting agent
- `GUEST_TYPE` (NUMBER) – Type of the guest e.g. Individual, Professional etc. Valid Greek Country

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.NAME_RESORT.NAME_ID **constraint** OPERA.NAME.NAME_ID (confidence 0.9)