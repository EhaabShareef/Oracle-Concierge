# GDS Error Handling

**Topic**: Gds
**Category**: General
**Source**: Gds\General\GDS Error Handling.md
**Generated**: 2025-10-09T10:55:19.909Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Gds

---

## Documentation Content

# GDS Error Handling

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gds_error_handling.htm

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
GDS Error Handling

Only available when the OPG_ODD Pegasus ODD Online Distribution Database add-on license is active for ORS/OCIS, and a user has the CHANNEL CONFIG>GDS PROPERTY UPLOAD permission granted. Select the Setup>System Configuration>Channels>GDS Property Upload>Error Handling menu option to open the GDS Error Handling screen. The GDS Error Handling screen allows users to search for GDS property upload message errors and view the details of each upload message error. In addition, after the errors have been corrected, users can send the GDS property upload message for reprocessing.

After a user views the details of each property upload error message and determines the cause of the upload error to Pegasus, the user can go to the Status Update screen and correct the issue for each individual property upload error. After the issue has been corrected, the user can then search for the message on the GDS Error Handling screen, identify the message through its unique Message ID, highlight the message on the search results grid, and select the Reprocess button to send the message for reprocessing. After the message has been reprocessed, the status of the message will change from ERROR to PENDING and the GWIZ Property Upload service will then read the corrected property data and resend the property upload message to Pegasus for insertion to the Pegasus database and upload to the GDS hosts.

Note: Users will need to rectify the property upload errors from the Status Update screen.
Search Results Grid

Date. The date of the message upload error.

Message Id. The unique Id for each uploaded message.

Status. The status of the upload message.

Error. The error text received from Pegasus.
Buttons

Reprocess. Select to reprocess an upload error message that is highlighted in the results grid.

Tip: The best practice is for the user to check each property upload error message in the results grid, correct the data for each property upload error (data for property upload errors is corrected from the Status Update screen), and select the Reprocess button. When the Reprocess button is selected, the message ID status for the reprocessed error message changes from ERROR to PENDING. The GWIZ Property Upload Service will then read the “PENDING” data, build the XML message, and call the Pegasus web service to insert the data into the Pegasus database. The reprocessed property data will be inserted into the Pegasus database if the property data is valid. If Pegasus finds some invalid data, the property upload message will fail and will be returned with an “ERROR” status and error text explaining the cause of the error. If the property upload is successful, the message status will change from PENDING to SUCCESS.

View. Select to view the error handling details for a property upload message that is highlighted in the results grid.
Reprocessing Errors

When an upload message error is highlighted in the results grid and the Reprocess button is selected, the property data will be reprocessed.
Error Handling Details

When an upload message error is highlighted in the results grid and the View button is selected, the Error Handling Details screen opens and the details of the processing error can be viewed.

See Also

GDS Property Configuration
GDS Property Mapping
