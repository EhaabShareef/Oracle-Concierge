# Post Room and Tax

**Topic**: Post
**Category**: General
**Source**: Post\General\Post Room and Tax.md
**Generated**: 2025-10-09T10:55:24.054Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Post

---

## Documentation Content

# Post Room and Tax

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/post_room_and_tax.htm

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
Post Room and Tax

During the Post RT, Packages, Fixed Charges procedure the system automatically posts the charges for Room and Tax, Fixed charges, Packages, and Package Profit/Loss to all In-House Guests.

The Postings status page is view only. It displays specific information about each posting, such as how many times each posting has been run (iterations), the starting and stopping time, and the posting's status. Errors, if any, are displayed below the status grid.

The Post Room and Tax function checks each in-house guest (and any guaranteed reservations with a No Show status) and posts the day's room and tax charges, package charges, and any affiliated fixed charges to the guest's folio.

Room and Tax - Posts room nights charges and applicable taxes.
Other Fixed Charges - Specific charges attached to a reservation that post according to specific reservation or posting rules.
Package Charges - Depending on how the property has set up packages, the system will post related package charges, for example, breakfast).
Package Profit/Loss - An internal accounting of whether or not the property sustains a profit/loss on packages.
No matter how many times a day this procedure is run, OPERA will not allow duplicate charges. The End of Day Routine system tracks the folios that have been charged and the folios that are new. There is no system downtime during the End of Day Routine. As discrepancies are found, the system will prompt to make any necessary changes. Once all data is verified, the system will post the room and associated fixed charges.
