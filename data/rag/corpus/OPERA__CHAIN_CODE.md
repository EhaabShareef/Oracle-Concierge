# OPERA.CHAIN_CODE

## Columns
- `CHAIN_CODE` (VARCHAR2) **NOT NULL** – The unique identifier for this chain.  The primary key for this table.
- `NAME` (VARCHAR2) **NOT NULL** – The name of this chain.
- `DESCRIPTION` (VARCHAR2) **NOT NULL** – The description of this chain.
- `INSERT_DATE` (DATE) **NOT NULL** – The date the record was created
- `INSERT_USER` (NUMBER) **NOT NULL** – The user that created the record
- `UPDATE_DATE` (DATE) **NOT NULL** – The date the record was modified
- `INACTIVE_DATE` (DATE) – The date the record was marked as inactive
- `SCRIPT_ID` (NUMBER) – Internal id for the closing script
- `LOGO_FILE_NAME` (VARCHAR2) – File name of the chains' logo
- `IMG_CHAIN_ID` (NUMBER)
- `SHARE_PROFILES` (VARCHAR2) – Sharing Profiles across the Chain.
- `ASP_YN` (VARCHAR2) – Chain used for ASP Y/N.
- `HO_CITY` (VARCHAR2) – The city of the Head Office of the chain.
- `HO_POST_CODE` (VARCHAR2) – The postal code of the Head Office of the chain.
- `HO_COUNTRY` (VARCHAR2) – The country of the Head Office of the chain.
- `HO_STATE` (VARCHAR2) – The state of the Head Office of the chain.
- `HO_TELEPHONE` (VARCHAR2) – The phone number of the Head Office of the chain.
- `HO_FAX` (VARCHAR2) – The fax number of the Head Office of the chain.
- `HO_EMAIL` (VARCHAR2) – The email ID of the Head Office of the chain.
- `FREQUENT_FLIER_CARDS_ACCEPT_YN` (VARCHAR2) – Specifies if frequent flier cards are accepted by the chain (Y/N).
- `LOYALTY_PROGRAM` (VARCHAR2) – Loyalty program data.
- `MARKETING_TEXT` (VARCHAR2) – Marketing text for chain level messages.
- `BEGIN_DATE` (DATE) **NOT NULL** – The date this record becomes active for use in the system.
- `END_DATE` (DATE) – The date this record is no longer active for use in the system.
- `NAME_ID` (NUMBER) – The name record that is the primary contact for this chain.
- `UPDATE_USER` (NUMBER) **NOT NULL** – The user that modified the record
- `HO_STREET` (VARCHAR2) – The street of the Head Office of the chain.
- `BOOKING_CONDITIONS` (VARCHAR2) – Booking conditions chainwide such as commission policies for TA, Group policies, Cancellation/Deposit/Guarantee and family and child rules.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.ALTERNATE_CHAINS.CHAIN_CODE **constraint** OPERA.CHAIN_CODE.CHAIN_CODE (confidence 0.9)
- OPERA.BROADCAST_RULES.CHAIN_CODE **constraint** OPERA.CHAIN_CODE.CHAIN_CODE (confidence 0.9)