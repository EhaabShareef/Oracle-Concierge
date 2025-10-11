# View Billing

**Topic**: Billing
**Category**: General
**Source**: Billing\General\View Billing.md
**Generated**: 2025-10-09T10:55:15.076Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Billing

---

## Documentation Content

# View Billing

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/view_billing.htm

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
View Billing

Available when the OPR_<version number> OPERA Reservation System and the OPP_<version number> OPERA Property Management System licenses are active, a view-only display of the PMS Billing screen can be viewed from ORS by users that have the correct access configuration setup and have been granted the Reservations>PMS Folio Display user permission.

For this functionality to work, the following configuration items must be setup:

External databases in PMS and ORS (Configuration>Setup>External Databases)

OPERA Web Services Connection Information (Configuration>Setup>External Databases>Webservices button)

OPX_ORSSC Interface
CRO Access for the user (Configuration>Setup>User Configuration>Users>CRO Access button)

External Login details for the user (Configuration>Setup>User Configuration>Users>External Login Tab)

From the Sales Screen in ORS, select the Options button, or Edit>Options, for a reservation and select the View Billing button. When the button is selected, a new window is opened via the web service returning a token for the external login into the PMS application.
Billing Screen (View-Only)

As this screen is view-only, a couple of tasks can still be completed. The user can navigate from billing window to billing window, when more than one exists for the reservation, and double-clicking on a transaction will display the view-only Edit Transaction Details form. See the "Opening the Billing Screen (View-Only)" Show Me below for a demonstration.

Select the Close button to close the Edit Transaction Details screen and return to the Billing screen.

When the Billing screen is displayed, select the Close button to exit the Billing screen and current session, and return to the original Sales Screen session.

See Also

ORS Sales Screen
Reservation Options
Show Me

 Opening the Billing Screen (View-Only)
