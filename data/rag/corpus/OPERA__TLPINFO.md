# OPERA.TLPINFO

## Columns
- `HOTELCODE` (VARCHAR2) **NOT NULL** – Unique hotel identifier
- `GROUPID` (VARCHAR2) **NOT NULL** – Unqiue Group Identifier within the hotel
- `WORKSTATID` (VARCHAR2) **NOT NULL** – Unqiue SCS workstation id used with HOTELCODE and GROUPID to keep track of analysis requests
- `GROUPNAME` (VARCHAR2) **NOT NULL** – Name of the group
- `GRPABBREV` (VARCHAR2) – Group abbreviation
- `EVENTNAME` (VARCHAR2) **NOT NULL** – Name of the event the group is booking
- `ACCTCODE` (VARCHAR2) – Account Code of the group
- `STATUS` (VARCHAR2) **NOT NULL** – Group status, Tentative, Definite, etc. mapped to the equivalents within TLP
- `SALESMGR` (VARCHAR2) **NOT NULL** – Sales Manager of the group
- `EARLYARRDT` (DATE) **NOT NULL** – Earliest Arrival date for which group members can get the group rate
- `ARRDATE` (DATE) **NOT NULL** – Arrival date of the group
- `DEPDATE` (DATE) **NOT NULL** – Departure date of the group
- `LATEDEPDT` (DATE) **NOT NULL** – aLatest departure date for which group members can get the group rate
- `MKTSEG` (VARCHAR2) **NOT NULL** – Market segment of the group
- `SGLOCC` (NUMBER) – % of single occupancy rooms blocked
- `DBLOCC` (NUMBER) – % of double occupancy rooms blocked
- `TPLOCC` (NUMBER) – % of triple occupancy rooms blocked
- `QUADOCC` (NUMBER) – % of quad occupancy rooms blocked
- `EXTRAOCC` (NUMBER) – % of rooms with more than four occupants booked for this group
- `ROHFLAG` (VARCHAR2)
- `FBPERSON` (NUMBER) – FB Revenue per person
- `FBBOOKING` (NUMBER) – FB Revenue per booking
- `NETOTHRREV` (NUMBER) – Net Revenue for the group from all sources other than FB and Room Revenue
- `NETOTHRCST` (NUMBER) – Net other costs for the booking
- `REBATEBKG` (NUMBER) – Rebate per Booking
- `REBATERN` (NUMBER) – Rabate per Room Night
- `COMMPCT` (NUMBER) – Commission Percentage received by SMgr for this booking
- `COMPBKG` (NUMBER) – Number of Complimentary rooms per booking
- `COMPRN` (NUMBER) – Number of complimentary room per rooms night for this booking
- `FIRSTARRDT` (DATE) – First Arrival date to analyze
- `LASTARRDT` (DATE) – Last Arrival date to analyze
- `SUNARRFLAG` (VARCHAR2) – Can the group arrive on a sunday ?
- `MONARRFLAG` (VARCHAR2) – Can the group arrive on a monday ?
- `TUEARRFLAG` (VARCHAR2) – Can the group arrive on a tuesday ?
- `WEDARRFLAG` (VARCHAR2) – Can the group arrive on a Wednesday ?
- `THUARRFLAG` (VARCHAR2) – Can the group arrive on a Thursday ?
- `FRIARRFLAG` (VARCHAR2) – Can the group arrive on a Friday ?
- `SATARRFLAG` (VARCHAR2) – Can the group arrive on a Saturday ?
- `RESGRPID` (VARCHAR2) – Code which identifies the group to a PMS or CRS
- `CUTOFFTYPE` (VARCHAR2) – Cutoff Type, F = Fixed, R = Rolling, N= not automatic
- `CUTOFFDAYS` (NUMBER) – Number of days before cutoff
- `GROUPTYPE` (VARCHAR2) **NOT NULL** – Group Type: G= True Group, A=Allotment;W=Wholesaler;N=Negociated Rate Account
- `LOCALGUEST` (NUMBER) – Number of guests providing FB revenue but not staying in the hotel

## Synonyms
- opera (weight 4.789999999999991)