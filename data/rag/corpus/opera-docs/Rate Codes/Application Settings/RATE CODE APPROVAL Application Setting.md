# RATE CODE APPROVAL Application Setting

**Topic**: Rate Codes
**Category**: Application Settings
**Source**: Rate Codes\Application Settings\RATE CODE APPROVAL Application Setting.md
**Generated**: 2025-10-09T10:55:25.121Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rate Codes

---

## Documentation Content

# RATE CODE APPROVAL Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rate_code_approval_param.htm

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
RATE CODE APPROVAL Application Setting

Group.  RATES

Type.  Function

Application.

ORS

PMS

Description. Rate Code Approval.

Internal Name. RATE_CODE_APPROVAL

Property Determination. When set to Y, the RATEMGMT CONFIG>APPROVE RATE CODE permission becomes available under RATEMGMT CONFIG group. Users with this permission granted will be able to approve rate codes by selecting the "Approve" button on the Rate Header screen.  When set to Y, newly configured rate codes will not be displayed in rate availability, rate queries, or rate channels until they are approved through the Rate Header screen. Only users who are granted the RATEMGMT CONFIG>APPROVE RATE CODE permission will have access to the Approve button on the Rate Header screen and therefore be able to approve a newly created rate code.

Note: When Rates>Rate Code Approval application function is set to Y, the user will need to verify that the MANUALLY DISTRIBUTE business event element is configured and selected for the UPDATE RATE HEADER business event for all relevant interfaces. If the MANUALLY DISTRIBUTE business event element is not configured, rates will not be triggered when the rate code is approved by an authorized user.

Activation / Inactivation Rules. 

<none>

Available Values.

Y - YES

N - NO

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

Configuration>Rate Management>Rate Classifications>Rate Codes>Rate Header>Approve/Disable/Submit/Enable/Reject button

Configuration>Rate Management>Rate Codes>Selector search field

Reports & Report Forms.

<none>

Permissions.

RATEMGMT CONFIG>APPROVE RATE CODE

Other Areas.

<none>
