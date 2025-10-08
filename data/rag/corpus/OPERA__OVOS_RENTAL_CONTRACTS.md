# OPERA.OVOS_RENTAL_CONTRACTS

## Columns
- `ID` (NUMBER) **NOT NULL** – Internal ID (Primary Key).
- `RESORT` (VARCHAR2) **NOT NULL** – Property this record belongs to.
- `CONTRACT_ID` (NUMBER) **NOT NULL** – Internal Contract ID.
- `BEGIN_DATE` (DATE) **NOT NULL** – Rental program begin date.
- `END_DATE` (DATE) **NOT NULL** – Rental program end date.
- `OWNER_REV_SHARE` (NUMBER) **NOT NULL** – Revenue percentage share for Owner.
- `COMM_BY_OWNER` (NUMBER) **NOT NULL** – Commission percentage paid by Owner.
- `AUTO_RENEWAL_DATE` (DATE) – Date the Rental Contract will be automatically renewed.
- `AUTO_RENEWAL_MONTHS` (NUMBER) – Number of months the Rental Contract will be renewed for.
- `RES_MAX_NIGHTS` (NUMBER) – Maximum number of nights allowed for the rental reservation.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `LONG_TERM_YN` (VARCHAR2) – Indicates if long term reservations are allowed.
- `GRACE_MONTHS` (NUMBER) – Grace period in months to allow rental reservations after rental contract end date.
- `REVENUE_POOL` (VARCHAR2) – Revenue pool where revenue will be posted.
- `REV_SHARE_FORMULA` (VARCHAR2) **NOT NULL** – Revenue calculation formula. [G]ross, [N]et, Net-[C]ommission.

## Synonyms
- opera (weight 4.789999999999991)