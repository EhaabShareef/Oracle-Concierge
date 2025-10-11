# GDS Property Mapping

**Topic**: Gds
**Category**: General
**Source**: Gds\General\GDS Property Mapping.md
**Generated**: 2025-10-09T10:55:19.915Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Gds

---

## Documentation Content

# GDS Property Mapping

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gds_property_mapping.htm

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
GDS Property Mapping

Only available when the OPG_ODD Pegasus ODD Online Distribution Database add-on license is active for ORS/OCIS, and a user has the CHANNEL CONFIG > GDS PROPERTY UPLOAD permission granted. Select the Setup > System Configuration > Channels > GDS Property Upload > Property Mapping menu option to open the Property Configuration screen. The Property Mapping screen is used to map OPERA property codes to Pegasus codes for uploading property updates to the GDS hosts. Once property information is created and initially uploaded to Pegasus database through the Status Update screen, whenever property data mapping is changed on the Property Mapping screen, a business event will fire and a property update message will be sent by the GWIZ Property Update service to upload the new property data to Pegasus.

Category Types

There are 12 category types available for property mapping to Pegasus:

Amenities
Attractions
Awards
Facilities
Facts
Features
Guest Rooms
Location
Meeting Rooms
Policies
Recreation
Space
Each of the above category types will have related sub-category types that will require an OPERA code mapped to a Pegasus code. For the proper uploading of property data to the GDS hosts, each OPERA code needs to be mapped to its equivalent Pegasus code. For more information code mapping for the GDS property upload, see the Mapping OPERA Codes to GDS Codes topic.
Search Results Grid

OPERA Code. The OPERA code that is mapped to the GDS code for the category/sub-category type.

GDS Code. The GDS code to which the OPERA code is mapped.
Buttons

New. Select to open a new OPERA mapping screen and map an OPERA code to a GDS code for a resort's category/sub-category type. For more information, see the Mapping OPERA Codes to GDS Codes topic.

Edit. Select to edit a resort's mapped OPERA code. For more information, see the Mapping OPERA Codes to GDS Codes topic.

See Also

Mapping OPERA Codes to GDS Codes
GDS Property Configuration
GDS Error Handling
