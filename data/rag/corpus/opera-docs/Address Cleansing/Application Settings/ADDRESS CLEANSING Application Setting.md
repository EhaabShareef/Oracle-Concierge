# ADDRESS CLEANSING Application Setting

**Topic**: Address Cleansing
**Category**: Application Settings
**Source**: Address Cleansing\Application Settings\ADDRESS CLEANSING Application Setting.md
**Generated**: 2025-10-09T10:55:13.810Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Address Cleansing

---

## Documentation Content

# ADDRESS CLEANSING Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/address_cleansing_param.htm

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
ADDRESS CLEANSING Application Setting

Group.  PROFILES

Type.  Parameter

Application.  PMS

                     S&C

                     ORS(Global)

Description. Validates addresses by invoking external address cleansing interface whenever profile address is created or changed.

Internal Name. ADDRESS_CLEANSING

Property Determination.

Activation / Inactivation Rules. 

Visible when OPP_ADO is active or Address Doctor is running centrally.
If OPP_ADO is inactive, this parameter will be N.

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

In Central (ORS/OIS/SFA), no license code is required for address doctor in a central environment. The Address Cleansing parameter allows turning on/off cleansing functionality. Any other PMS/S&C properties that are live in the same schema as central will automatically have address cleansing activated as soon as it is activated in central. No extra add on license is required for these properties in this environment.

 

On Property level (if no active central license exists), each property that wants to activate address cleansing will need its own OPP_ADDO license. After activating the license, the application parameter ADDRESS CLEANSING becomes available and will need to be activated for address cleansing for the property itself.
