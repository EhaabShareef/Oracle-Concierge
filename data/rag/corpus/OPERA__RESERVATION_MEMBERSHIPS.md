# OPERA.RESERVATION_MEMBERSHIPS

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – This is a part of the primary key for the table. It specifies the Reservation to which the memberships are linked.
- `MEMBERSHIP_ID` (NUMBER) **NOT NULL** – This is a part of the primary key for the table. Indicates the link to memberships table which stores the attributes for the membership.
- `POINTS_MULTIPLIER` (NUMBER) – Indicates any multiplier for the points accumulated.
- `NAME_ID` (NUMBER) – Indicates the Primary key of the Profile attached.
- `MEMBERSHIP_TYPE` (VARCHAR2) – Indicates the Membership type.
- `MEMBERSHIP_CARD_NO` (VARCHAR2) – The card number of the Member.
- `MEMBERSHIP_LEVEL` (VARCHAR2) – The current membership level. Eg . Gold, Classic etc.
- `PROCESSED_YN` (VARCHAR2) **NOT NULL** – Indicates whether or not a membership transaction has been created for this record
- `PROCESSED_DATE` (DATE) – Date that the membership transaction was created for this record
- `INSERT_USER` (NUMBER) – The user that created the record
- `INSERT_DATE` (DATE) – The date the record was created
- `UPDATE_USER` (NUMBER) – The user that modified the record
- `UPDATE_DATE` (DATE) – The date the record was modified
- `EARNING_PREFERENCE` (VARCHAR2) – Earning preference for points or miles
- `HOST_FLAG` (VARCHAR2) – Indicator whether the current membership for the rervation is a (H)ost membership detail
- `HOST_RESV_NAME_ID` (NUMBER)
- `PARTNER_MEMBERSHIP_ID` (NUMBER) – Membership ID that accrues Miles.
- `MBRPREF_CHANGED_DATE` (DATE) – Last Date the Earning Preference was changed.
- `HOST_CARDINALITY` (NUMBER) – Number of multipliers attached, if a host-multiplier relationship exists.
- `HOST_BUSINESS_DATE` (DATE) – Business date when the host-multiplier relationship was set.
- `MULTIPLIER_INSTANCE` (NUMBER) – Multiplier instance number, if a host-multiplier relationship exists.
- `RANK_VALUE` (NUMBER) – Current membership ranking value for this profile at the time of making the reservation / attaching this membership to this reservation, possible values: 1-10.
- `POPULATION_METHOD` (VARCHAR2) – Indicates how this membership was attached to the reservation. Eg. Auto - when auto populated, Prompt - when populated after prompt, Manual - When Munually populated.

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.RESERVATION_MEMBERSHIPS.PARTNER_MEMBERSHIP_ID **constraint** OPERA.MEMBERSHIPS.MEMBERSHIP_ID (confidence 0.9)