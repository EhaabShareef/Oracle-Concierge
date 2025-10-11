# Source Codes

**Topic**: Source Codes
**Category**: General
**Source**: Source Codes\General\Source Codes.md
**Generated**: 2025-10-09T10:55:27.438Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Source Codes

---

## Documentation Content

# Source Codes

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/source_codes_2.htm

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
Source Codes

Select Configuration > Rate Management > Codes > Source Codes to configure source codes for your properties. Use source codes setup to manage and track the source of business (mail, telephone, fax, central reservations, travel agency). OPERA maintains source of business statistics. Just like market codes, source codes are attached to reservation records in order to track how the reservations come to the property. Source codes are also grouped into source groups for reporting. Every property or property chain determines the breakdown of source information it requires.

All source codes can be distributed to multiple properties from the Generic Template Configuration Form if the add-on license code OPP_MHOT Multi Property PMS  has been activated.
Source Codes Screen
Search Criteria

Template/Property. Source codes can be distributed to multiple properties if the OPP_MHOT Multi-property add-on license code is active. Select the Template option button at the top of the screen to configure source codes for distribution to the properties in your cluster. Select the Property option button to customize centrally distributed source codes for individual properties. Select the property from the Property drop down list.

Show Inactive. Select this check box to display inactive source codes. Inactive source codes are not currently available for selection from the OPERA screens, although they remain in the database because they may be attached to reservations or other system entities.
Search Results Grid

Source Code. The source code (TEL, FAX, SAB, APL, WK, TVL, PRICE).

Description. The source code description (Telephone, Facsimile, Sabre, Apollo, Walk in, Travelocity, Expedia.com).

Source Group. The associated source group to which this source code belongs.

Sequence. The display sequence for items to appear in a list.

S&C. The display sequence for source codes to appear in the business block in the Sales & Catering application.
Adding or Editing Source Codes

To add a new source code, select the New button. (When the OPP_MHOT Multi-property PMS add-on license is active, the New button is available only when the Template option button is selected.) To edit a source code, highlight your choice on the Source Codes screen and select the Edit button. The Source Codes - New or Source Codes - Edit screen appears.

Source Code. The source code (TEL, FAX, SAB, APL, WK, TVL, PRICE).

Description. The source code description (Telephone, Facsimile, Sabre, Apollo, Walk in, Travelocity, Expedia.com).

Source Group. The associated source group to which this source code belongs.

Display Sequence. The number assigned here controls the position of the source code in listings. Source codes without a sequence number are listed alphabetically following market codes that have a number assigned. Sequence can also be controlled by highlighting a record on the Market Codes screen and using the Move Up and Move Down buttons.

S&C Sequence. Available when the OPS_<version_number> OPERA S&C license is active. The number assigned here controls the sequence of the source code list in a business block. When you are working in the S&C application, source codes in the business block will be sequenced according to the S&C Sequence field.  When you are working in the PMS application, source codes in the business block will be sequenced according to the Sequence field. Source codes without a sequence number are listed alphabetically following source codes that have a number assigned. Sequence can also be controlled by highlighting a record on the Source Codes screen and using the Move Up and Move Down buttons.

Inactive.  Select this check box to mark a code or record as active or inactive. If it is inactive it is excluded from the display list.

See Also

Source Groups
Generic Template Configuration Form
