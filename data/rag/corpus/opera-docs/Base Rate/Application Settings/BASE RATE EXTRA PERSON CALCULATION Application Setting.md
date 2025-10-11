# BASE RATE EXTRA PERSON CALCULATION Application Setting

**Topic**: Base Rate
**Category**: Application Settings
**Source**: Base Rate\Application Settings\BASE RATE EXTRA PERSON CALCULATION Application Setting.md
**Generated**: 2025-10-09T10:55:14.940Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Base Rate

---

## Documentation Content

# BASE RATE EXTRA PERSON CALCULATION Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/base_calc_extra_person_param.htm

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
BASE RATE EXTRA PERSON CALCULATION Application Setting

Group.  RATES

Type.  Parameter

Application.  PMS

                     ORS (Property)

Description. Indicates if Base Rate Calculation should be applied to Extra Adult and Extra Child Amount. This applies to Base Rates, Dynamic Base Rates, and Advanced Dynamic Rates functionality.

Property Determination. This parameter drives whether rate calculation should be applied to the extra adult and extra child amount for configured rates based off of other rates. When the Rates>Base Rate Extra Person Calculation application parameter is set to Y, base rate calculations will be applied to a) extra adult and b) child rate amounts. When the parameter is set to N, the extra adult or child amount will not be discounted by the amount set on the dependent rate. All amounts are calculated based on the status of the application parameter at the time the rate record is created/updated.  Changes made to the application parameter (Y/N) will affect all rate records created from that point forward (previously created rate records will not be dynamically updated simply by setting the parameter to Y or N). When an existing record is modified, the status of the application will be verified with the rate amounts being calculated accordingly.

Activation / Inactivation Rules. 

<none>

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Configuration>Rate Management>Rate Classification>Rate Codes

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
