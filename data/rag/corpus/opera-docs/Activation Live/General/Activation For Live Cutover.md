# Activation For Live Cutover

**Topic**: Activation Live
**Category**: General
**Source**: Activation Live\General\Activation For Live Cutover.md
**Generated**: 2025-10-09T10:55:13.654Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Activation Live

---

## Documentation Content

# Activation For Live Cutover

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/activation_for_live_cutover.htm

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
Activation For Live Cutover

To take a 2-way interface live, you have to activate the external system ID in OPERA. This must only be done once your OXI configuration including communication, conversion, defaults, parameters, profile matching is entirely completed.
Business Events - External Systems Setup

In OPERA go to Setup > System Configuration > Setup > Business Events > External Systems.

Each 2-way interface has to be set up as external system in OPERA. As soon as the 2-way license code has been entered, the external system is visible in this screen and can be activated. You need the business events setup so that messages go from OPERA to this external system.

Example:  An active External System.

Note:  As this will allow the business events to be generated, make sure you ONLY activate this once you are ready to go live. Any activation prior to live cutover will result in many redundant events in the Business Event Inqueue Table, and these will fail when sent to external system. You can prepare for live cutover through configuring the business events and data elements you need (if that was not automatically done by the OXI installation wizard).
Buttons

New. Enter a new external system ID – this is only necessary in case the OXI 2-way license code has not automatically presented the external system ID for use.

Delete. Remove the external system from the setup – this should NEVER be used. If you don’t want to run an interface, simply deactivate the external system ID, but do not delete it.

Publisher. This option is used if the external system is also receiving transactions from another system than OPERA. Example: You have a 2-way interface between OPERA and external system and a 1-way interface from a second external system to OPERA. All transactions that the 1-way is downloading to OPERA shall be uploaded to the 2-way as well. This can be achieved by configuring the 1- way external system as Publisher to the 2-way. The 2-way would act as ‘Subscriber’ in this case, as it subscribes to data that originally came from the 1-way. (See sample screen of Publisher setup.)

Note: Data transmission from OPERA happens automatically as soon as business events are configured and the external system for the 2-way is activated.  The publisher is only used to enable the data from an additional external system to be sent to your 2-way as well.

Example:  Publisher setup for FTCRS to receive TRUST interface Reservation information only.

How does a 2-way interface get messages from another external system that is setup as 1-way?

In our example, you have FTCRS as 2-way sending and receiving messages from OPERA. Your second interface is a TRUST 1-way. Both are installed in OXI as separate interface records with different communication settings, parameters, etc. How do you make sure that FTCRS not only receives reservations made directly in OPERA, but also those made through the TRUST 1-way interface?

Verify with your customer what data from the 1-way should be sent to the 2-way. In our sample with FTCRS and TRUST this would only be used for reservations.
Activate the OXI licenses for both interfaces, FTCRS and TRUST
Check that business events for your FTCRS 2-way are fully configured
In OPERA, go into Setup > System Configuration > Setup > Business Events > External Systems > Highlight the FTCRS 2-Way interface > select Publisher > add TRUST 1-way as publisher.
Activate both external systems in OPERA once the OXI licenses are entered and activated. OXI will not prompt you to activate the TRUST external system after having entered the license code, as TRUST is not a 2-way interface and would normally not require an active external system.
All reservations coming from the TRUST 1-way will now automatically be uploaded to the FTCRS 2-way as well.Initial Resync of Data to External System After Live Cutover

After a new system installation, data synchronization between the external system and OPERA is necessary. For this purpose you need to decide whether OPERA or the external system is the master and has the more accurate data. If OPERA were the master, you would consider an initial resync of all OPERA data to the external system via OXI to establish an equal inventory in both systems. In this case the Resync should be run one option after another in the following sequence:

Rate Codes
Rate Restrictions
Inventory (Overbooking Levels/Out of Order)
Profiles
Blocks
Reservations
Stay
See Also

Running and Maintaining the Interface
