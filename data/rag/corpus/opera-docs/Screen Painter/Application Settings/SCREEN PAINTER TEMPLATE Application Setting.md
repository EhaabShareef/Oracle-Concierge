# SCREEN PAINTER TEMPLATE Application Setting

**Topic**: Screen Painter
**Category**: Application Settings
**Source**: Screen Painter\Application Settings\SCREEN PAINTER TEMPLATE Application Setting.md
**Generated**: 2025-10-09T10:55:26.988Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Screen Painter

---

## Documentation Content

# SCREEN PAINTER TEMPLATE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/SCREEN_PAINTER_TEMPLATE_Application_Setting_param.htm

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
SCREEN PAINTER TEMPLATE Application Setting

Group.  GENERAL

Type.  Setting

Application.

PMS
S&C
ORS

Description. Screen painting is template-based for ease of use when applying screen painted fields to a chain and multiple chains. The template name selected here is the screen painter template that will be used for all properties in the chain. The template can be applied in ASP and non-ASP modes.

Internal Name. SCREEN_PAINTER_TEMPLATE

Property Determination.

Activation / Inactivation Rules. 

By default, the application setting value for the template name is set to the chain code of the property.

To create a new template name, enter a new, non-existing value in the Value field. The new template name does not have to match an existing chain code and can be free format (avoid special characters). The new template name must be created before starting Screen Painter.

When modifying screens in screen painter, records are created in the dynamic_fields table. The chain_code in dynamic_fields stores the new template name. The template will apply the screen painting to the properties within the chain. In OPERA to Hosting (O2H), templates eliminate the need for downtime when migrating into an existing or new chain.

 

 

 

 

Available Values.

 

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

- Configuration>Setup>Screen Design>Screen Painter
- Utilities>Tools>OPERA to Host Utility

Reports & Report Forms.

<none>

Permissions.

<none>

Notes.

A screen painter template is per chain.
Screen painting is only applied to properties in the chain with the specified template.
The same template can be used for different chains in a schema.
Different templates can be used for different chains in a schema.
When screen painting in ASP Mode, the template name is identified in the title bar of the form being painted.
