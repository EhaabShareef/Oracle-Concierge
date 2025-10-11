# France Tax User Defined Function

**Topic**: France Tax
**Category**: General
**Source**: France Tax\General\France Tax User Defined Function.md
**Generated**: 2025-10-09T10:55:19.726Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: France Tax

---

## Documentation Content

# France Tax User Defined Function

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/france_tax_udf.htm

---

## Summary
Provide a concise 2–5 sentence summary of the topic here.

## Behavior
List the key behaviors, constraints, or side effects.

## Navigation
Document the in-app path.

## Dependencies
List feature flags, modes, licenses, or permissions.

## Keywords
Add short, comma-separated terms.

## Notes
Add caveats, rollout tips, and warnings.

---

## Extracted Text (for reference)
France Tax User Defined Function

The FRANCE_TAX.FUN user defined function allows you to handle the special situation where different tax percentages are applied to an element depending on whether it is posted as part of a package, or "manually" as a separate item. Using this function, you can, for example, charge a 5% tax on a dinner if it is consumed against a package, and 7% in all other cases. The following example shows how to use the FRANCE_TAX function.

Create a package code called DINNER (System Configuration>Rate Management>Packages>Codes) having a package type of Element.

Assign transaction code 5000 to the package (Code field in Transaction Details block).
Do not select the Tax Inclusive check box.
Select the Allowance check box.
Do not select Post Next Day.
On the Package Details tab, set the Price to 20. Set Allowance to 20.
Edit transaction code 5000 (System Configuration>Cashiering>Codes>Transaction Codes).

On the Transaction Code Edit screen, make sure the Generates Inclusive check box is not selected.
Select the Generates button.
Attach the tax transaction code using the Generates Edit screen.
Select the UDF Function option button and enter FRANCE_TAX(5,7) in the text entry area. This will be interpreted by OPERA to mean you want to apply a 5% tax when the charge is posted against the package, and 7% when posting manually (or when posting a package overage).
Note: If you have specified an overage transaction code on the package element, you must also attach this same generates configuration to that transaction code as well.

See Also

Generates
Transaction Codes
