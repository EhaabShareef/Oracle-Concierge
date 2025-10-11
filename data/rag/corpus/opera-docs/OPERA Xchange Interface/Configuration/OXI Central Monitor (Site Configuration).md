# OXI Central Monitor (Site Configuration)

**Topic**: OPERA Xchange Interface
**Category**: Configuration
**Source**: OPERA Xchange Interface\Configuration\OXI Central Monitor (Site Configuration).md
**Generated**: 2025-10-09T10:55:22.999Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Xchange Interface

---

## Documentation Content

# OXI Central Monitor (Site Configuration)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oxi_centmon_site_config.htm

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
OXI Central Monitor (Site Configuration)

The Site Configuration screen allows you to add sites to the OXI Central Monitor in a meaningful manner, using site codes and site names that are more common for the user.
Adding or Editing a Site

To add a site to the OXI Central Monitor, enter the Site Code, Site Name, Servlet Host name (or IP address) and App Server name (or IP address) in the corresponding fields of the Search Options section and then select the New button. The monitor immediately initiates a request to the servlet host for all resorts and interfaces and automatically populates the returned data in the Sites Display grid below.

To edit a site, select the site in the display grid, then select the Edit button. This opens the Site Edit screen, where all but the Site Code can be modified here. Enter the modifications, then select Save and Close.

Search Options

Site Code. Enter a Site Code to search for.

Site Name. Enter Site Name to search for.

Servlet Host. Search for sites by Servlet Host name or IP address.

App. Server. Search for sites by App Server name or IP address.
Sites Display Grid

Site Code. Displays the Site Code.

Site Name. Displays the Site Name

Servlet Host. Displays the Servlet Host or IP address.

App. Server. Displays the App Server name or IP address.
Sites Display Grid Buttons

Reconfig. Use this option to obtain a configured site's most recent information. This is useful when the site adds or deletes properties or interfaces.

Note: Reconfig will only report on a sites current information. This function cannot be used to activate sites.

Edit. Use this option to edit an existing site.

Inactivate. Use this option to inactivate an existing site.

Note: Sites that are made inactive will automatically set all associated Resorts and Interfaces to inactive as well.

Incorrect Configuration. Text displaying in this color (purple) indicates that the site is not correctly configured or the servlet host could not be reached.
Monitor Resorts Display Grid

Resort. Name of the Resort associated with the configured Site.

Inactive Date. If a Resort is inactive, a date stamp will display here. When a resort is inactive, no information related to the inactive resort(s) will be displayed in the monitor.

Status. If an Interface is inactive, a status of DISABLED will display here.
Monitor Resorts Display Grid Buttons

Activate. Use this option to activate inactive resorts.

Inactivate. Use this option to inactivate an existing Resort. When a Resort that has active interfaces associated with it is made inactive, a message displays "More than one Interfaces exist for this Resort. Do you want to disable all the interfaces?" Select Yes to continue, or No to leave the Resort as active.
Interfaces Display Grid

Interface. Name of the Interface used by a Resort associated with the configured Site.

Inactive Date. If a Resort is inactive, a date stamp will display here. When an interface is inactive, no information related to the inactive interface(s) will be displayed in the monitor.

Status. If an Interface is inactive, a status of DISABLED will display here.
Interfaces Display Grid Buttons

Activate. Use this option to activate inactive interfaces.

Inactivate.  Use this option to inactivate existing interfaces.
Buttons

Alerts. Select to configure Alert Ranges. See OXI Central Monitor (Alerts) for further details.

See Also

OXI Central Monitor
OXI Central Monitor (Resort Groups)
OXI Central Monitor (Detailed Statistics)
OXI Central Monitor (Processor Status)
OXI Central Monitor (Alerts)
OXI Interface Alert Configuration
