# Overriding a Closed Rate

**Topic**: Overriding Closed
**Category**: General
**Source**: Overriding Closed\General\Overriding a Closed Rate.md
**Generated**: 2025-10-09T10:55:23.491Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Overriding Closed

---

## Documentation Content

# Overriding a Closed Rate

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/27952.htm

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
Overriding a Closed Rate

Note: All actions that are completed in this process will be recorded in the User Activity Log.

A rate code that has been closed, will display with Closed in the Rate Query Details grid.

When highlighting this Closed Rate Code and selecting the OK button, a message prompt is displayed for notification for the reason that the rate code is closed and to make sure that the user wants to override the rate.

Selecting No will return the user to the Rate Query Details screen. But selecting Yes will complete one of the following actions:

If the user who selected Yes has been granted the appropriate permissions to complete the action, then the reservation process will continue.
But if the user has not been granted one of the following permissions (this would be based on the override/overbooking action the user is trying to complete):
Reservations>Override Rate Code
Reservations>Overbook House
Reservations>Overbook Room Type
Then a login prompt displays for a user that has been granted the appropriate override/overbook permissions, to complete the action before the reservation process can be completed.

See Also

Rate Query (F5)
