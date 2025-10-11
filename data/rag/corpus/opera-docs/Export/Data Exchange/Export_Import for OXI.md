# Export Import for OXI

**Topic**: Export
**Category**: Data Exchange
**Source**: Export\Data Exchange\Export_Import for OXI.md
**Generated**: 2025-10-09T10:55:19.187Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Export

---

## Documentation Content

# Export/Import for OXI

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/export_import_for_oxi.htm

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
Export/Import for OXI

Go into Utilities > Export/Import. The purpose of this utility is to export and import a full set of configuration data from one interface to another. This can be done on global interface and property-specific level and is useful for hotel chains that standardize their interface configuration, as one export file can be used as a standard import file for all future properties that are joining the system. Setup the first interface fully with all defaults, conversion codes, parameters and profile matching details. Then you can export this configuration as a standard script file and import it again later if needed.

As it is possible that the new interface you are configuring might not have the exact same conversions, it is suggested that you go through the new interface after the import has completed, and edit or delete information as required.

Export/Import screen in Thick Client environment will not have the Upload File button

Example:  Export/import screen in Thin Client environment

Fields

The upper part of the Export/Import screen is called the Export Conversion Data.

Interface. You can select a configured OXI interface. To open the list of values, select the down arrow  next to this field.

Resort. Shows a list of values with all OPERA properties that have been configured for this interface. This field is automatically populated when the interface was selected first.
Buttons

Export File. Select this button to create a script file with all configuration data of the interface you have selected. The configuration data will contain the communication settings, defaults, conversion codes, parameter settings and profile matching settings of this interface. Store the created file in a local or network directory.

The lower part of the Export/Import screen is called the Import Conversion Data. To import data into a new interface, you must have it created already. This is done under the Interface Configuration > New Interface.Fields

Interface. You can select a configured global OXI_HUB interface. To open the list of values, select the down arrow  next to this field.

Resort. Shows a list of values with all OPERA properties that have been configured for this interface. This field is automatically populated when the interface was selected first.
Buttons

Upload.. This is visible when the interface is run in thin client. Select this button to upload the locally saved configuration file to the Thin Client server. You will be prompted with a directory dialog from where you can find your saved configuration file.

Import File. Select this button to retrieve the script file with all configuration data of the exporting interface you want to import from. The configuration data will contain the communication settings, defaults, conversion codes, parameter settings, and profile matching settings of the exporting interface. You will be prompted with a directory layout from where you can pick your import file.
Export in Thin Client

Example:  Export/Import File Download screen in Thin Client environment

 

Note: Write down where you save the file for later use.

On the Export/Import screen, select the Interface and Resort destination under Export Conversion Data. Select the Export File button.
The File Download screen opens on top of the Export/Import Utility screen. Select the Save button. Do not select the Open button.
You can select to Save to a diskette or choose a folder from the local directory. Select OK. The Save As screen opens and the file is called insert_convs.sid.
Example: Export/Import  screen in Thin Client environment

Import in Thin Client

On the Export/Import screen, select Interface and Resort destination under Import Conversion Data.
Next, select the Import button. A small screen opens on top of the Export/Import screen. It is called the Property - File Upload screen.
Example: Export/Import File Upload screen in Thin Client environment

Select the file pick-list arrow button to access the floppy disk or file folder on the local hard drive. Select the file that was formerly downloaded. Next, select the Open button.
The next screen shown below is the Export/Import showing that the uploaded file from the diskette or folder as successful.  To exit from this screen select the OK button to complete this step.
Example: Export/Import of successful Upload Status screen in Thin Client environment

 

See Also

Copy Conversions
Purge Data
Resync for OXI
