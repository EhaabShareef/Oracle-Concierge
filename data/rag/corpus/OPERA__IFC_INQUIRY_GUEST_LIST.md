# OPERA.IFC_INQUIRY_GUEST_LIST

## Columns
- `IFC_CTRL_ID` (NUMBER) **NOT NULL** – Interface row id from ifc_ctrl.
- `WORKSTATION` (VARCHAR2) – Workstation from where inquiry originated.
- `POST_INFORMATION` (VARCHAR2) – Inquiry information.
- `LIST_NUM` (NUMBER) – Guest list number.
- `GUEST_NUM` (NUMBER) – Reservation ID or the AR account code.
- `ROOM_NUM` (VARCHAR2) – Room Number or the AR account number.
- `LINE_NUM` (VARCHAR2) – Line number for the room.
- `GUESTNAME` (VARCHAR2) – Last Name of the guest.
- `GUESTFIRSTNAME` (VARCHAR2) – First Name of the guest.
- `TRACK2` (VARCHAR2) – Stores the Track2.
- `ECOUPON_CODE` (VARCHAR2) – Indicates if the entry is an eCoupon.
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `GUID` (RAW) – Unique Row Identifier.  Setting it to default
- `ACCT_TYPE` (VARCHAR2) – Identifies the account type. R (room accont), PM (Posting master account), AR (AR account).

## Synonyms
- opera (weight 4.789999999999991)