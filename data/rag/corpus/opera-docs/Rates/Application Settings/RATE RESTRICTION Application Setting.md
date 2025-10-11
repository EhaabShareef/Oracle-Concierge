# RATE RESTRICTION Application Setting

**Topic**: Rates
**Category**: Application Settings
**Source**: Rates\Application Settings\RATE RESTRICTION Application Setting.md
**Generated**: 2025-10-09T10:55:25.214Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Rates

---

## Documentation Content

# RATE RESTRICTION Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/advance_rate_restriction.htm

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
RATE RESTRICTION Application Setting

Group.  RATES

Type.  Function

Application.  PMS

                     ORS (Global)

Description.  Activate the Rate Restriction Functionality, which includes the Rate Availability and Rate Strategy screens.

Internal Name. ADVANCE_RATE_RESTRICTION

Property Determination. Would you like the ability to set rate restrictions, stay restrictions and selling strategies through the PMS? Activate this option used by OPERA to determine the rate code and room type availability within the Rate Query and Reservation screens. These rate restrictions allow properties to control rate availability based on date or range of dates, rate categories/rate codes, and room classes/room types, which can also be done on the house level.

Activation / Inactivation Rules. 

If changed to N all previously set restrictions will be removed.

Available Values.

Y- Yes

N- No

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

When set to Y, the Rates>Rate Strategy Threshold Notification Email Addresses application setting becomes available.

The Rates>Rate Strategy Logging for Reservation Restrictions application parameter is only available when this application function is set to Y.

Affected Areas

Menus / Screens / Fields.

Configuration>Rate Management>Rate Availability

Configuration>Rate Management>Rate Strategy

Configuration>Rate Management>Rate Classifications>Daily Rates>Rate Avail. button

F5>Rate Availability

Rate Query>Analyze button

Utilities>Processors>Rate Strategy Processor

Reports & Report Forms.

<none>

Permissions.

RATE STRATEGY

RATE AVAILABILITY

RATE RESTRICTIONS

Other Areas.

<none>
