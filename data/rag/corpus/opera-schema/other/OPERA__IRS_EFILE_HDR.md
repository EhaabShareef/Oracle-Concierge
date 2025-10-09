# OPERA.IRS_EFILE_HDR

## Columns
- `RESORT` (VARCHAR2) **NOT NULL** – The property this record belongs to.
- `RETURN_TYPE` (VARCHAR2) **NOT NULL** – Type of Return this record belongs to. ('COMMISSION', 'OWNER REVENUE').
- `TX_TIN` (VARCHAR2) – Transmitter's nine-digit Taxpayer Identification Number (TIN). May be an EIN or SSN.
- `TX_CTRL_CODE` (VARCHAR2) – Five-character alpha/numeric Transmitter Control Code (TCC) assigned by IRS/ECC-MTB.
- `TX_NAME1` (VARCHAR2) – Name of the transmitter in the manner in which it is used in normal business.
- `TX_NAME2` (VARCHAR2) – Any additional information that may be part of the transmitter's name.
- `TX_COMPANY_NAME1` (VARCHAR2) – Name of the company to be associated with the address where correspondence should be sent.
- `TX_COMPANY_NAME2` (VARCHAR2) – Any additional information that may be part of the name of the company where correspondence should be sent.
- `TX_COMPANY_ADDRESS` (VARCHAR2) – Mailing address where correspondence should be sent.
- `TX_COMPANY_CITY` (VARCHAR2) – City, Town, or post office where correspondence should be sent.
- `TX_COMPANY_STATE` (VARCHAR2) – Valid U.S. Postal Service state abbreviation.
- `TX_COMPANY_ZIP` (VARCHAR2) – Valid nine-digit ZIP assigned by the U.S. Postal Service.
- `TX_CONTACT_NAME` (VARCHAR2) – Name of the person to be contacted if IRS/ECC-MTB encounters problems with the file or transmission.
- `TX_CONTACT_PHONE` (VARCHAR2) – Telephone number of the person to contact regarding electronic or magnetic files.
- `TX_CONTACT_EMAIL` (VARCHAR2) – Email address of the person to contact regarding electronic or magnetic files.
- `TX_MEDIA_NO` (VARCHAR2) – For magnetic media filers only. If your organization uses an in-house numbering system to identify media, enter that number; otherwise enter NULL..
- `TX_IS_PAYER_YN` (VARCHAR2) – Indicates Payer Name and Address is same as Transmitter Company Name and Address.
- `PAYER_TIN` (VARCHAR2) – Valid nine-digit Taxpayer Identification Number assigned to the payer.
- `PAYER_NAME_CTRL` (VARCHAR2) – Payer Name Control. It can be obtained only from the mail label on the Package 1099 that is mailed to most payers each December.
- `FED_STATE_COMBINED_IND` (VARCHAR2) – Required for the Combined Federal/State Filing Program. '1' (one) if approved or submitting a test to participate in the Combined Federal/State Filing Program; otherwise NULL..
- `PAYER_FOREIGN_IND` (VARCHAR2) – '1' (one) if the payer is a foreign entity and income is paid by the foreign entity to a U.S. resident. Otherwise NULL.
- `FIRST_PAYER_NAME` (VARCHAR2) – Name of the payer whose TIN appears in PAYERS_TIN column.
- `TRANSFER_AGENT_IND` (VARCHAR2) – Identifies the entity in the Second Payer Name Line Field. 1=Second Payer Name contains Field is the transfer (or paying) agent. 0=Second Payer Name contains either a continuation of the First Payer Name Field OR NULL
- `PAYER_ADDRESS` (VARCHAR2) – Shipping address of the transfer agent or payer.
- `PAYER_CITY` (VARCHAR2) – City of the transfer agent or payer.
- `PAYER_STATE` (VARCHAR2) – U.S. Postal Service state abbreviations of the transfer agent or payer.
- `PAYER_ZIP` (VARCHAR2) – Nine-digit ZIP Code of the transfer agent or payer.
- `PAYER_PHONE` (VARCHAR2) – Payers phone number and extension.
- `INSERT_USER` (NUMBER) **NOT NULL** – User who created this record.
- `INSERT_DATE` (DATE) **NOT NULL** – Date this record was created.
- `UPDATE_USER` (NUMBER) **NOT NULL** – User who updated this record.
- `UPDATE_DATE` (DATE) **NOT NULL** – Date this record was updated.
- `TX_FOREIGN_IND` (VARCHAR2) – '1' (one) if the transmitter is a foreign entity. NULL If the transmitter is not a foreign entity.
- `SECOND_PAYER_NAME` (VARCHAR2) – If the Transfer_Agent_Ind contains a '1' (one), this field must contain the name of the transfer (or paying) agent. If the indicator contains a '0' (zero), this field may contain either a continuation of the First Payer Name Line or blanks.

## Synonyms
- opera (weight 4.789999999999991)