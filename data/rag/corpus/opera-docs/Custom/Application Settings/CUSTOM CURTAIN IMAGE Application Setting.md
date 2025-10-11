# CUSTOM CURTAIN IMAGE Application Setting

**Topic**: Custom
**Category**: Application Settings
**Source**: Custom\Application Settings\CUSTOM CURTAIN IMAGE Application Setting.md
**Generated**: 2025-10-09T10:55:17.505Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Custom

---

## Documentation Content

# CUSTOM CURTAIN IMAGE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/custom_curtain_image_param.htm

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
CUSTOM CURTAIN IMAGE Application Setting

Group.  GENERAL

Type.  Setting

Application.

PMS

ORS (CRO)

S&C

Description. Custom curtain image. For best result the image should be 1024/768 in resolution and it should be in gif format. The image will replace any CURTAIN_COLOR and CURTAIN_STYLE selected.

Internal Name. CUSTOM_CURTAIN_IMAGE

Property Determination. Allows the property or CRO to select and upload a .gif file as a custom curtain graphic to be used as the background image displayed throughout the application. Use File Upload to upload image from any workstation to the app server's \micros\opera\export\<schema>\<resort>\opera_images folder.

Note: If the OPZ_<version number> Operetta license is active and a logo file is specified for this setting (i.e., it is not null), the logo will replace the standard Operetta logo which is rarely seen behind the Reservation Dashboard. In addition to this curtain displaying the image, the standard OPERA logo will replace the Operetta logo image found on the Cashier and End of Day Login screens, Dashboard Administration screen, End of Day Routine screen, and Log Out screen.

Activation / Inactivation Rules. 

<none>

Available Values.

Any .gif format graphic file.

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

This application setting is only visible when the application parameter GENERAL > APPLICATION CURTAIN is set to Y.

Affected Areas

Menus / Screens / Fields.

<none>

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
