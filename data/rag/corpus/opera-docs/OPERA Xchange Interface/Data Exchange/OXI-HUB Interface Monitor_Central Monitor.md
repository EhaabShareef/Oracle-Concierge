# OXI-HUB Interface Monitor Central Monitor

**Topic**: OPERA Xchange Interface
**Category**: Data Exchange
**Source**: OPERA Xchange Interface\Data Exchange\OXI-HUB Interface Monitor_Central Monitor.md
**Generated**: 2025-10-09T10:55:23.026Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Xchange Interface

---

## Documentation Content

# OXI-HUB Interface Monitor/Central Monitor

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oxi_hub_monitor.htm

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
OXI-HUB Interface Monitor/Central Monitor

Go to OXI-HUB>Interface Status>Interface Monitor

The Central Interface Monitor is no longer on a separate machine or installed by separate executable. It has been integrated into OXI-HUB itself and is simply called Interface Monitor. The main delivery type is displayed here and is configured when the property is setup under ‘Queue Setup’. ‘Queue Setup’ is found under Interface Configuration>Queue Setup. Screen filters offer easy search of Properties individually or by Chain.

Users can access this screen with single OXI-HUB permission called Interface Status.  Use the Search or Refresh buttons to view active statuses.

Example:  Screen shot of 'ALL' .

Legends:  For all entries the following color rules apply:

Yellow: ‘Not Available’ – Communication (Queue setup) not configured.
Aqua Blue: ‘Stop’ – Communication at property is stopped .
Green: ‘Run’ – Communication is up and running.
Red: ‘Fail’ – Communication and or Service is not running, network down and or oracle error.
Pink:      ‘Other’ – Non-communication related entry,  update display used for last processed Message through OXI_HUB.Legend for Connected Properties:

F - CRIS FO is running at property – V6/V7 PMS only
V - V3 interface components are running at the property – V6/V7 PMS only
L – Profile Lookup is running at the property – V6/V7 and OPERA properties
D – OXI Download is running at the property – OPERA only
U – OXI Upload is running at the property – OPERA only
M - Is for MSMQ as a Delivery Method indicatorButtons

Search. Selecting Search button will filter unwanted values from the screen. Search filters have been setup by ‘Chain’, ‘Property’ and choice of ‘Property Status’.

Clear. This button will remove any pre-populated search criteria and displayed results.

Refresh. Statuses on the interface monitor is not auto-dynamic and have to be ‘Refreshed’ manually. Use this button to see latest update for property communications.

Property... This button is short for ‘Property Status’. Select this button after highlighting an entry, for full details filtered by ‘Item’, ‘Version’, ‘Status’, ‘Started’, ‘Last Processed’, ‘Stopped’ and ‘Error Message’.

Thread St.... This button is short for ‘Thread Status’. Select this button is for display of all active threads running. It is not limited by the highlighted entry on the main screen to be accessed. A filtering display is provided. Access to active ‘Alerts’ and configuration of ‘Alerts’ is possible here.
Columns

Property. Name of the Property

PMS Type. Interface Type, such as OXI-OPERA, OXI-V6, OXI-V7 etc.

Delivery Type. Main Communication Method or known as Delivery Type.

Machine. The value comes from Queue Setup. Values displayed can be M1, M2, M3 etc.

Download. Quick view if the interface configured is sending data Out of ORS.

Upload. Quick view if the interface configured is sending data In to ORS.

Lookup. Quick view if the interface configured for Lookup between the ORS and property.

Status. Active status view of communication between ORS and the external property. See Color Legend for key to status.

See Also

OXI_HUB Interface Setup
Setup Queue & Failover Methods
