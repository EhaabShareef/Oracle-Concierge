# ADJUSTMENT TIME Application Setting

**Topic**: Adjustment Time
**Category**: Application Settings
**Source**: Adjustment Time\Application Settings\ADJUSTMENT TIME Application Setting.md
**Generated**: 2025-10-09T10:55:13.853Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Adjustment Time

---

## Documentation Content

# ADJUSTMENT TIME Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/adjustment_allowance_param.htm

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
ADJUSTMENT TIME Application Setting

Group.  AR

Type.  Setting

Application.  PMS

Description. Allowance Period for Adjustments (DWMYU). This parameter is used to determine how long an invoice can remain open to adjustment after it was posted in (or transferred to) Accounts Receivable. The possible entries here are D = within 1 day; W = up to one week; M = up to one month; Y = up to one year; or U = unlimited time (i.e., the transaction can be adjusted any length of time after its posting).

Internal Name. ADJUSTMENT_ALLOWANCE

Property Determination. This setting defines this amount of time that an adjustment can be made on any invoice. Certain laws determine a certain period of time after which no further adjustments may be made bind many countries.

Activation / Inactivation Rules. 

<none>

Available Values.

D (Day)

W  (Week)

M  (Month)

Y   (Year)

U   (Unlimited)

Add On Licenses/Country Specifics.

OPP_AR

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Accounts Receivables > Account Maintenance

 

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

Users are not able to adjust transactions made on the current business date within AR, just as it is within Cashiering.
