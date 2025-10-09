# 1099 Export File Format

**Category:** Symbols & Numeric  
**Module:** Cashiering / Reporting / Compliance  
**Parameter Required:** General > 1099 Reporting = Y  
**Country Mode:** US only  

---

## Summary

The 1099 Export File Format defines the fixed-length electronic layout used to report taxable payments to the IRS.  
When the property’s Country Mode is set to **US** and the **General > 1099 Reporting** application parameter is enabled, OPERA can generate a 750-character text file containing three record types:

- **Transmitter (T)** — identifies the property submitting the file.  
- **Payer (A)** — identifies the paying entity such as the bank or clearing house.  
- **Payee (B)** — lists each recipient and payment amounts.

Each field in every record has a strict positional width.  
All alphabetic data must be uppercase (except email addresses) and names must not contain punctuation.

---

## Behavior

- All records are 750 characters long.  
- One file contains one T record, one A record, and multiple B records.  
- Blank or optional fields must be filled with spaces or zeros to preserve width.  
- Test files include “T” in position 28 of the T record.  
- MICROS Systems vendor information is hard-coded at the end of each T record.  
- The export must be validated annually against current IRS specifications.

---

## Navigation

Cashiering → Reports → 1099 Export  
Setup → Application Settings → General → 1099 Reporting  

File name example: `PROPERTYCODE_1099_YYYY.txt`

---

## Dependencies

- Country Mode = US  
- Application Parameter = General > 1099 Reporting = Y  
- 1099-eligible Transaction Codes must exist.

---

## Keywords

1099, IRS, Export, Transmitter, Payer, Payee, Fixed Length, MICROS Systems, TIN, Compliance, Reporting, Cashiering, Tax, US Mode

---

## Notes

Use uppercase characters, avoid punctuation, and verify with the IRS test file utility before submission.
