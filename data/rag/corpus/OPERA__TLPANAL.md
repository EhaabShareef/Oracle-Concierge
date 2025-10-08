# OPERA.TLPANAL

## Columns
- `HOTELCODE` (VARCHAR2) **NOT NULL** – Unique Hotel ID
- `GROUPID` (VARCHAR2) **NOT NULL** – Unique Group ID
- `WORKSTATID` (VARCHAR2) **NOT NULL** – Unqiue Workstation ID
- `ANALYSTYPE` (VARCHAR2) **NOT NULL** – Type of Analysis performed: FULL, INCR, NONE
- `GROUPCHGD` (VARCHAR2) **NOT NULL** – Change Indicator since group was last saved T = True (group has changed) F = False
- `ARRDATE` (DATE) **NOT NULL** – Arrival date
- `DEPDATE` (DATE) – Departure date
- `NAVGRTE` (NUMBER) – Average Rate paid by the group
- `NADJAVGRTE` (NUMBER) – Average Rate paid adjusted by adding all other revenue besides room rev and subtracting cost
- `NAVGREVHRD` (NUMBER) – Average revenue hurde the group must meet or exceed
- `NAVGREVIMP` (NUMBER) – Per room night average of transient revenue lost
- `NAVGWLKPEN` (NUMBER) – per room night average of the cost with walking transient guests if group booking oversells hotel
- `NAVGBKGPTS` (NUMBER) – Average booking points per room night
- `NGRPCNTRB` (NUMBER) – Gross revenue contribution from group, based on room revenue
- `NADJGRPCNT` (NUMBER) – Net revenue contribution from group, adjusted for other revenue and costs
- `NREVHRD` (NUMBER) – Total revenue hurdle the group must meet or exceed
- `NTRNREVIMP` (NUMBER) – Transient revenue lost as a result of this booking
- `NWLKPEN` (NUMBER) – Cost associated with walking transient guests if booking oversells hotel
- `OLDRESULTS` (VARCHAR2) – Old Analysis Indicator T = exist, F = no old analysis results exist
- `OARRDATE` (DATE) – Arrival date for old analysis
- `ODEPDATE` (DATE) – Departure date for old analysis
- `OAVGRTE` (NUMBER) – old average rate paid by the group
- `OADJAVGRTE` (NUMBER) – old average Rate paid adjusted by adding all other revenue besides room rev and subtracting cost
- `OAVGREVHRD` (NUMBER) – old average revenue hurde the group must meet or exceed
- `OAVGREVIMP` (NUMBER) – old per room night average of transient revenue lost
- `OAVGWLKPEN` (NUMBER) – old per room night average of the cost with walking transient guests if group booking oversells hotel
- `OAVGBKGPTS` (NUMBER) – old average booking points per room night
- `OGRPCNTRB` (NUMBER) – old revenue contribution from group, based on room revenue
- `OADJGRPCNT` (NUMBER) – old revenue contribution from group, adjusted for other revenue and costs
- `OREVHRD` (NUMBER) – old revenue hurdle the group must meet or exceed
- `OTRNREVIMP` (NUMBER) – old transient revenue lost as a result of this booking
- `OWLKPEN` (NUMBER) – old cost associated with walking transient guests if booking oversells hotel
- `OBKGPTS` (NUMBER) – old booking points for the group
- `BENEWANAL` (NUMBER) – For alternate analysis: rate per room night that would be required to match booking points of the originial group
- `BEBKGPTS` (NUMBER) – Rate per room night required to achieve zero booking points
- `NBKGPTS` (NUMBER) – Booking points for the group, indicating if the group should be booked or not based on its impact on revenue

## Synonyms
- opera (weight 4.789999999999991)