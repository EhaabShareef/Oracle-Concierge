# OVERRIDE ENVELOPE GREETING Application Setting

**Topic**: Override
**Category**: Application Settings
**Source**: Override\Application Settings\OVERRIDE ENVELOPE GREETING Application Setting.md
**Generated**: 2025-10-09T10:55:23.457Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Override

---

## Documentation Content

# OVERRIDE ENVELOPE GREETING Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/override_envelope_greeting_param.htm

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
OVERRIDE ENVELOPE GREETING Application Setting

Group.  PROFILES

Type.  Parameter

Application. PMS

                    S&C

                    ORS (Global)

Description.  Override the current value of envelope greeting whenever title is changed.

Internal Name. OVERRIDE_ENVELOPE_GREETING

Property Determination. In ORS, when set to Y, the Envelope Greeting field on the Profile screen will override/refresh each time a new title is selected, and it will be populated with the Envelope Greeting configured for the selected title. When set to N, the Envelope Greeting field will not override/refresh when a new title is selected.

In S&C, when set to Y, the Envelope Greeting field can be manually changed. If a Contact profile is edited as an individual, then the ORS behavior will apply and the Envelope Greeting field will refresh each time a new title is selected. If edited as a Contact, the S&C behavior will apply.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Profiles>Parameters>Advanced Title

When Advanced Title is set to N, the setting for Override Envelope Greeting will be ignored, and the Envelope Greeting field on the Profile screen will always override/refresh with the selected title's envelope greeting.

Affected Areas

Menus / Screens / Fields.

PMS>Reservations>Profiles>Edit>Profile screen

ORS>Profiles>Profiles>Edit>Profile screen

S&C>Profiles>Profiles>Edit>Contact screen

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
