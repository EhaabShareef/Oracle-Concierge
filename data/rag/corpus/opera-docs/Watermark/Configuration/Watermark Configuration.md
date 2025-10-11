# Watermark Configuration

**Topic**: Watermark
**Category**: Configuration
**Source**: Watermark\Configuration\Watermark Configuration.md
**Generated**: 2025-10-09T10:55:29.003Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Watermark

---

## Documentation Content

# Watermark Configuration

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/watermark_configuration_27852.htm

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
Watermark Configuration

When the GENERAL > REPORT WATERMARK application parameter is set to Y, users can configure Watermarks for any or all reports. These can be set up on the individual report level, the report group level, or on the default level for all reports. This parameter works independent from the CASHIERING > FOLIO COPY LEGEND application setting. In a case where GENERAL > REPORT WATERMARK is active and CASHIERING > FOLIO COPY LEGEND is set to Y, the configured watermark for any Folios are appended to the configured Folio Copy Legend (see Folio Copy Legends for more information).
All Report Watermarks

Select Configuration > Setup > Report Setup > Watermark to configure the Watermark for all the reports.

At the top of the Watermark screen, three options appear:

Simple Text - Select this option button to accept the default watermark configuration:
Font Size: 100 pts.
Font Name: Helvetica.
Font Color: light gray (0.9, 0.9, 0.9 in RGB).
Position: Text centered between the lower left corner and the upper right corner of the page on a 55 degree slant.
When Simple Text is selected, the remaining fields on this screen are unavailable.

Enhanced Options - Select this option button to control the position, font size, and color for the watermark.
No Watermark - Select this option button if you do not want to configure a default watermark for all reports. (You can still configure watermarks for report groups and/or individual reports as described in Report Group Watermarks and Individual Report Watermarks, below.) When No Watermark is selected, the remaining fields on this screen are unavailable.
The following fields are available on this screen when Enhanced Options is selected. When trying to Tab out of, or selecting the OK or Close buttons, without defining a numeric character for the X Pos, Y Pos, Angle, Angle, Font Size, Red, Green, or Blue fields, a prompt is displayed to notify the user that "<Field> should be between X and Y" and a value needs to be entered between the value range displayed.

Text. This field does not affect the folio copy legend text that is displayed as a watermark. (The folio copy legend text is set using the Folio Copy Legends screen.) Here the user can enter the text to appear as the Watermark on the reports. Enter any of the following codes (all upper case) into the field to be replaced with their equivalent values at runtime:

&SYSDATE - Current date and time on the database server, using the date and time format of the property (the time zone of the database server).
&RESORT - Property code.
&BUSINESS_DATE - Current property business date using the date format of the property.
X Pos. (Mandatory between 0 and 611) Defaults to 20, but enter the starting X coordinate for the watermark. X coordinates refer to the position on the page in a horizontal direction. The left side edge of the page is always 0 and the higher the X coordinate number, the farther right on the page the watermark is displayed. A standard letter that is 8.5 inches (21.59 cm) in width = 611 points in width.

Y Pos. (Mandatory between 0 and 1006) Defaults to 20, but enter the starting Y coordinate for the watermark. Y coordinates refer to the position on the page in a vertical direction. The top edge of the page is always 0 and the higher the Y coordinate number, the farther down on the page the watermark is displayed. A standard letter that is 11 inches (27.94 cm) in height = 791 points in height.

Angle. (Mandatory between 0 and 360) Angle of the watermark in degrees. (For reference, a 100-pt watermark that runs on a slant from the lower left corner to the upper right corner would appear centered if it rides on a 55-degree line.) The following explains the way the angle entered the watermark will use and (X,Y) axis.

0 Degrees: Watermark display horizontally on the X axis.
90 Degrees: Watermark is displayed up vertically on the Y axis.
180 Degrees: Watermark is displayed upside down horizontally on the X axis.
270 Degrees: Watermark is displayed down vertically on the Y axis.

Font Size. (Mandatory between 1 and 72) Font size in points. (For reference, 72 pts = 1 in.) A typical watermark would be 100 pts (about 1-1/4" in height).

Red/Green/Blue. (Mandatory between 0 and 1) Red, green and blue (RGB) components of the watermark color. The default (0.9, 0.9, 0.9) is a light gray; 1, 1, 1 is black.
Report Group Watermarks

Select Configuration > Setup > Report Setup > Report Groups to configure the watermark for multiple report groups. On the Report Group - New screen or Report Group - Edit screen, select the Watermark button. The Report Group Watermark screen appears.

This screen allows you to set up a default watermark style to be automatically applied to all reports in the current report group unless the watermark is configured differently for individual reports in the report group (see Individual Report Watermarks, below).
Individual Report Watermarks

Select Configuration > Setup > Report Setup > Reports. Select the report to configure the folio copy legend watermark. On the Reports - New or Reports - Edit, select the Watermark button. The Report Watermark screen appears.

The option buttons and configuration features are similar to those for the report groups, described above, with one addition: the Report Group option button. Select this if you want the report to inherit the watermark configuration of the report group to which it belongs. When Report Group is selected, the remaining fields on this screen are unavailable.

Note: An entry is made in the User Activity Log (in the Configuration Activity Group) when changes are made to the watermark properties for a report or report group.

Show Me

 All Watermark to All Report Groups

See Also

Folio Copy Legend
Report Group Setup
Customizing Reports
