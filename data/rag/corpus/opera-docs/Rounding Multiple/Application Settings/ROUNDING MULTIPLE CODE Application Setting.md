# ROUNDING MULTIPLE CODE Application Setting

**Topic**: Rounding Multiple
**Category**: Application Settings
**Source**: Rounding Multiple\Application Settings\ROUNDING MULTIPLE CODE Application Setting.md
**Generated**: 2025-10-09T10:55:26.668Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rounding Multiple

---

## Documentation Content

# ROUNDING MULTIPLE CODE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rounding_multiple_code_param.htm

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
ROUNDING MULTIPLE CODE Application Setting

Group.  CASHIERING

Type.  Setting

Application.

OPMS

S&C

ORS

OVOS

Description. Rounding multiple transaction code when Rounding Factor is active.

Internal Name. ROUNDING_MULTIPLE_CODE

Property Determination. Rounding differences will be posted against this transaction code.

Note: This transaction code setting cannot be changed once rounding differences have been posted.

The transaction code assigned to this setting may be of consumption or payment type.

Activation / Inactivation Rules. 

Available when Cashiering>Rounding Factor is set to Y.

Available Values.

Payment or consumption transaction codes set up in a specific way on the Transaction Codes screen.  Refer to the Rounding Factors for additional information.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Cashiering>Rounding Factor

Cashiering>Rounding Multiple

Affected Areas

Menus / Screens / Fields.

Payment screen

Transaction Code Setup screen

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

Once the transaction code is selected for the Rounding Factor Multiple Code, it can no longer be edited. In addition, the user will not be allowed to manually post to this transaction code. See Rounding Factors for details.
