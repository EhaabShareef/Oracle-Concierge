# How to Setup ORS and OXI HUB for Products on Rate Code

**Topic**: Setup
**Category**: Setup
**Source**: Setup\Setup\How to Setup ORS and OXI_HUB for Products on Rate Code.md
**Generated**: 2025-10-09T10:55:27.218Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Setup

---

## Documentation Content

# How to Setup ORS and OXI_HUB for Products on Rate Code

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/ors_and_oxi_hub_for_products_on_rate_code.htm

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
How to Setup ORS and OXI_HUB for Products on Rate Code

Since packages linked to rate codes can change the actual amount that a guest will have to pay during their stay, we have available setup for these products linked by Transaction codes. For Rate messages coming from V6, certain Package Codes from External system must be linked to an existing ORS Transaction code for the packages to be linked on Rate Codes.  (Packages are also called Products here.)

This is V6 and V7 exclusive setup:

The transaction codes that are required are setup in ORS Property Details. ORS>Setup>System Configuration>Property>Property Details>Select Property>Search>Edit>Configuration Tab>Default Trn. For Pkg. Rate Codes and Default Trn. For Rate Codes.
The OXI_HUB Conversion Codes table Transaction Code must be activated. In OXI_HUB go to Interface Configuration>Conversion Codes>Scroll to find Transaction Code table. If the table is not visible select the Show Inactive box and highlight the table, then select the ACTIVATE button on the bottom left of the screen.
Packages can be multiple values and this conversion table has the option of multiple entries delimited by a comma (,).
The Inclusive column in the Transaction Code conversion must be set to be Y for Inclusive or N for not inclusive product. This will manipulate the amount of the rate to either include/exclude the extra amount of the package when accessing the rate for reservations.
See Also

Extended Byte Functionality for Profiles Transmitted from ORS to External Systems and Back
Trace and Comments Handling Between ORS and V6 PMS
Interfacing Shares Between ORS and V6 PMS
ORS-Pegasus Functionality for Reservation Transmitted from Pegasus CRS to ORS and V6/V7 PMS
