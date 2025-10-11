# CUSTOMER VALUE Application Setting

**Topic**: Customer Value
**Category**: Application Settings
**Source**: Customer Value\Application Settings\CUSTOMER VALUE Application Setting.md
**Generated**: 2025-10-09T10:55:17.583Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Customer Value

---

## Documentation Content

# CUSTOMER VALUE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/customer_value_param.htm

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
CUSTOMER VALUE Application Setting

Group.  MEMBERSHIP

Type.  Setting

Application.

PMS

ORS

Description. The UDF selected will define where the Customer Value returned from the 3rd party system is temporarily stored when a Yield Market Lookup is performed.

Internal Name. CUSTOMER_VALUE

Property Determination. With this application setting, a property gains the ability to obtain rates from within OPERA that are applicable to their specific Customer's Value.

OXI Outbound/Inbound Reservation Messages

In an OXI outbound reservation, if CUSTOMER VALUE has a UDFC field value (from the reservation), then the value in that UDFC field is sent in the <customer_value> tag in the OXI message.

In an OXI inbound reservation, if the <customer_value> tag is received and the CUSTOMER VALUE has a UDFC field value (from the reservation), then the received value is populated in that UDFC field. If the <customer_value> tag is NOT received, then the OPERA value remains unchanged.

Activation / Inactivation Rules. 

<none>

Available Values.

Reservation UDF Fields

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

Available when the Membership>Yield Market Lookup application function is set to Y.

Affected Areas

Menus / Screens / Fields.

Reservation Screen

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

<none>
