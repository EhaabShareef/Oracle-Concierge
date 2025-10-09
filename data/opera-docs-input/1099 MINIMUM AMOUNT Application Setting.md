# 1099 MINIMUM AMOUNT Application Setting

**Category:** Symbols & Numeric  
**Module:** Setup / Application Settings  

---

## Summary

Specifies the smallest single transaction or line item value that qualifies for inclusion in the 1099 export.

---

## Behavior

- Defines a per-line filter applied before aggregation.  
- Values below this amount are ignored during export generation.  
- Helps exclude insignificant or test payments.  

---

## Navigation

Setup → Application Settings → 1099  

---

## Dependencies

- `General > 1099 Reporting` must be Y.  
- Works together with **FILE THRESHOLD** to determine eligibility.

---

## Keywords

1099, Minimum Amount, Line Item Filter, Compliance, Payment Threshold  

---

## Notes

Adjust cautiously; too high a value may omit legitimate payees.
