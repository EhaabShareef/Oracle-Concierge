# ZERO BALANCE OPEN FOLIO CLOSE DAYS Application Setting

**Topic**: Zero Balance
**Category**: Application Settings
**Source**: Zero Balance\Application Settings\ZERO BALANCE OPEN FOLIO CLOSE DAYS Application Setting.md
**Generated**: 2025-10-09T10:55:29.141Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Zero Balance

---

## Documentation Content

# ZERO BALANCE OPEN FOLIO CLOSE DAYS Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/zero_balance_open_folio_close_days_param.htm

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
ZERO BALANCE OPEN FOLIO CLOSE DAYS Application Setting

Group.  CASHIERING

Type.  Setting

Application.

PMS

Description. Number of days after checkout that an open folio with zero balance will be closed automatically during End of Day.

Internal Name. ZERO_BALANCE_OPEN_FOLIO_CLOSE_DAYS

Property Determination. When a value is defined in this setting, all the open folios having 0 balance will be automatically closed during the night audit after the 'X' number of days have passed since the reservation departure date. All the billing windows must have 0 balance in order to close an open folio automatically.

Activation / Inactivation Rules. 

<none>

Available Values.

Enter the number of days from 0 to 365. The default value of this setting is null. If a property decides to use this setting and defines a value, then on the first night audit, all the zero balance open folios that have 'X' number of days passed since the reservation departure date will be closed.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Available when the Cashiering>Open Folio application parameter is set to Y.

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
