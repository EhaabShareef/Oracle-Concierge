# OPERA User Guide - General

> **Source**: Manual ingestion from 1099 TRN CODES.md
> **Generated**: 2025-10-09T03:26:08.588Z
> **Topic**: General

---

## Content

# 1099 TRN CODES

**Category:** Symbols & Numeric  
**Module:** Cashiering / Transaction Codes  

---

## Summary

Defines which transaction codes contribute to 1099 reportable totals.

---

## Behavior

- Each transaction code includes a flag “1099 Eligible (Y/N)”.  
- Only codes marked Y are included in 1099 calculation and export.  
- Codes can be grouped by income type for future expansion.  

---

## Navigation

Configuration → Cashiering → Codes → Transaction Codes  

---

## Dependencies

- Must have at least one active 1099-eligible code.  
- Requires 1099 Reporting parameter = Y.  

---

## Keywords

1099, Transaction Code, Eligibility, Mapping, Reporting, Cashiering  

---

## Notes

Review annually; incorrect mapping can overstate or understate reportable income.

