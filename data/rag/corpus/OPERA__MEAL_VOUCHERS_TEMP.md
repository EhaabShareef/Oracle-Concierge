# OPERA.MEAL_VOUCHERS_TEMP

## Columns
- `DEPARTURE` (DATE) – The departure date of the guest for this meal voucher
- `ROOM_NUMBER` (VARCHAR2) – The room number of the guest for this meal voucher
- `GROUP_ID` (NUMBER) – The unique profile id related to the group profile attached to this meal voucher.
- `GROUP_NAME` (VARCHAR2) – The name of the Group profile attached to this meal voucher
- `ADULTS` (NUMBER) – Number of adults attached to this meal voucher.
- `CHILDREN` (NUMBER) – Number of children attached to this meal voucher.
- `PRODUCT_ID` (VARCHAR2) **NOT NULL** – Internal Package Code ID for this meal voucher record
- `PRODUCT_DESC` (VARCHAR2) – Full package code description for this meal voucher record
- `PRINT_SEPERATE_YN` (VARCHAR2) – Print seperate Y/N flag for this meal voucher used by Opera PMS when defining the package defintion.
- `ADD_TO_RATE_YN` (VARCHAR2) – Add to Rate Y/N flag for this meal  voucher used by Opera PMS when defining the package defintion.
- `CALCULATION_RULE` (VARCHAR2) – Calculation rule taken from the package setup related to this meal voucher.  Is used to calculate how many vouchers are printed for this guest for each day of the stay.
- `POSTING_RHYTHM` (VARCHAR2) – Posting rhythm for the package element used by this meal voucher.  Also used to calculate number of vouchers to be printed.
- `RESV_STATUS` (VARCHAR2) – Status of the reservation related to this meal voucher
- `FIRST_NAME` (VARCHAR2) – First name of the guest
- `GUEST_TITLE` (VARCHAR2) – Title of the guest profile used for this meal voucher
- `ROOM_CLASS` (VARCHAR2) – Room class assigned to this meal voucher
- `GUEST_NAME_ID` (NUMBER) – Internal guest UID used to define the guest profile used by this meal voucher
- `BATCHNO` (NUMBER) – Sequential batch no given to meal vouchers printed during a particular session
- `PRINT_DATE` (DATE) – Meal voucher print date
- `PRINT_TIME` (VARCHAR2) – Meal voucher print time.
- `SERIAL_NO` (NUMBER) – Sequential serial assigned to each meal voucher.
- `BLOCK_CODE` (VARCHAR2) – Block code used by the reservation and meal voucher
- `VALID_DATE` (DATE) **NOT NULL** – The date in which this meal voucher becomes valid from.
- `REPRINTS` (NUMBER) – No of times this meal voucher has be reprinted for this guest
- `PRODUCT_SOURCE` (VARCHAR2) – Source of the product (rate header, rate detail, reservation etc.).
- `NO_OF_VOUCHERS` (NUMBER) – Number of vouchers to print.
- `GUEST_NAME` (VARCHAR2) – The last name of the guest.
- `ARRIVAL` (DATE) – The arrival date of the guest for this meal voucher
- `RESORT` (VARCHAR2) – The property that the record belongs to
- `RESV_NAME_ID` (NUMBER) **NOT NULL** – Number which indicates which guest this meal voucher belongs to. This is an internal representation of a guest.
- `SEPERATELY_SOLD_YN` (VARCHAR2) – Sold Seperately Y/N flag for this meal voucher used by Opera PMS when defining the package defintion.  This is used to calculate how many meal are printed.

## Synonyms
- opera (weight 4.789999999999991)