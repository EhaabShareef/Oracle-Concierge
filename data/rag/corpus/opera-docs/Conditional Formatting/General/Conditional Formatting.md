# Conditional Formatting

**Topic**: Conditional Formatting
**Category**: General
**Source**: Conditional Formatting\General\Conditional Formatting.md
**Generated**: 2025-10-09T10:55:16.646Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Conditional Formatting

---

## Documentation Content

# Conditional Formatting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/conditional_formatting_2.htm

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
Conditional Formatting

For customizable reports such as confirmation letters and guest folios, it is often necessary to include text or field items only under specific conditions. Running the Oracle Report Builder application from System Configuration>General>Report Setup, selecting your report, selecting Edit and Layout, offers the ability to use conditional formatting for an item using PL/SQL code.
Confirmation Letter Example

Within the layout mode of Oracle Report Builder, you are able to add a text object with the T tool. Drag an area on the report and enter your label text. To define that this label (text) object should only be displayed for specific conditions, you need to access the object’s properties palette.

Selecting the object will display the sizing handles around the object. Right-click over the object to display the context sensitive menu.

Note: You can also press F4 to activate the Property Palette.
Property Palette

The Conditional Formatting property will allow you to define the formatting for this object based on specific conditions. One of these formatting options is to hide the object completely. Select the ï¿½ button to activate the Condition Wizard. The Wizard replaces the need to write PL/SQL code to define conditional format triggers.

Select New.

This object will only display if the condition shown in the example above is not met. If this condition is found to be True, the object is set to hidden. In the example above, if the reservation type of the reservation is ‘1’, ‘5’ or ‘9’ then it will display this paragraph (object). Otherwise (else) the object is not displayed – remaining hidden.

The paragraph is hidden, as the reservation type does not equal 1, 5 or 9.
Creating the .REP and .RDF Files

When you have completed the changes that you need on the report, you will need to compile it into an .RDF file and a .REP file.

From the main toolbar, select Program>Compile>All to compile your report. You should not receive any errors.
Select File>Save to save your .RDF file. If you are unsure of the .RDF file save destination, and you want to make sure that it is saved in the correct folder, select File>Save As and select the desired path and folder name. When saving the .RDF file you will receive a message that the .RDF file already exists and do you want to replace it. This message is correct. When you created the report in the report setup area it actually created the .RDF; however, your changes will need to override the original .RDF file.
Select OK.
From the main toolbar, select File>Administration>Compile Report to create the .REP file needed to run the report. When you are prompted with a dialog box asking you to verify where the .REP file is to be created, make sure to select the correct path where the \opera\production\runtimes folder is located, not the path for the CUST REPORTS. 
Select File>Exit to return back to OPERA.
Note: If you are working on a Thick Client machine, make sure that you save the .REP file and the .RDF file on the application server's \opera\production\runtimes folder. This will allow the OPERA synchronization utility (Osync.exe) running on thick client machines to download the new report.
