# GDS Property Configuration

**Topic**: Gds
**Category**: Configuration
**Source**: Gds\Configuration\GDS Property Configuration.md
**Generated**: 2025-10-09T10:55:19.899Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Gds

---

## Documentation Content

# GDS Property Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gds_property_configuration.htm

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
GDS Property Configuration

Only available when the OPG_ODD Pegasus ODD Online Distribution Database add-on license is active for ORS/OCIS, and a user has the CHANNEL CONFIG > GDS PROPERTY UPLOAD permission granted. Select the Setup > System Configuration > Channels > GDS Property Upload > Property Configuration menu option to open the Property Configuration screen.

The Property Configuration screen is used in OPERA Channel Management to enter property information that will be uploaded to the Pegasus ODD Interface via the OEDS GWIZ PROPERTY UPLOAD SERVICE. The Pegasus ODD Interface will in turn upload the updated property information to the GDS hosts. Once the property configuration and data mapping setup is complete, the process of updating property information to the GDS hosts from the property database will be automated (GWIZ PROPERTY UPLOAD SERVICE will automatically upload the new data based on business events) and not require manual data entry to the Pegasus ODD Interface. However, an initial upload of the property information through the Status Update screen is required for the automated upload to take effect. After the initial upload is complete, each time property information is updated on the Property Configuration screen, the GWIZ PROPERTY UPLOAD SERVICE will automatically send property upload messages to the Pegasus ODD Interface.
Search Criteria

Resort. Select the down arrow and choose a property from the list of values to filter the search results by a specific property. Select the Search button to display the search results.
Results Grid

Resort. The name of the resort or property.

Unit Type. The unit of measure type used in the resort.

Year Built. The year the resort was built.

Tax ID. The tax ID number.

Short Name. The short name of the resort.

Brand Code. The brand code of the resort.

Segment Category. The segment categories to which the property belongs.

Languages. A list of languages used by the staff in the property.

Country Access Code. The access code of the country where the property is located.

Category. Categories that apply to the property.

Status. The status of the property.

Status Code. The status code of the property.

Start Date. The season start date for the property.

End Date. The season end date for the property.

Year Renovated. The year the property was renovated.

Timezone Offset. The time zone in UTC for the property.
Button

Delete. Only available if the status code of the selected property is "Inactive." Select to delete a property configuration that is highlighted in the search results grid.
Adding or Editing a Property Configuration

Select the Edit button to open the Property Configuration - Edit screen and edit a highlighted property configuration. Select the New button to add a new property configuration.

Resort. Enter the name of the resort or property.

Unit Type. Select the down arrow and choose the unit type used in the property.

Year Built. Enter the year the resort was built.

Tax ID. Enter the tax ID number for the property.

Short Name. Enter the short name of the resort.

Brand Code. Enter the brand code of the resort.

Segment Category. Select the down arrow and choose segment categories to which the property belongs.

Languages. Select the down arrow and choose languages that are spoken at the property by the staff.

Country Access Code. Enter the access code of the country where the property is located.

Category. Select the down arrow and choose categories that apply to the property.

Status. Select the down arrow and choose a status for the property.

Status Code. Select the down arrow and choose a status code for the property.

Close Season Start Date. Select the calendar tool and choose a start date for the resort's close season.

Close Season End Date. Select the calendar tool and choose an end date for the resort's close season.

Year Renovated. Enter the year that the property was renovated.

Amenity Type. Select the down arrow and choose an amenity type for the property.

Timezone Offset. Select the down arrow and choose the time zone in UTC for the property.
Button

Delete. Only available if the status code of the selected property is "Inactive." Select to delete the property configuration.

See Also

GDS Property Mapping
GDS Error Handling
