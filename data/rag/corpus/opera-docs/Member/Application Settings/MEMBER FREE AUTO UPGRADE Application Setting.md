# MEMBER FREE AUTO UPGRADE Application Setting

**Topic**: Member
**Category**: Application Settings
**Source**: Member\Application Settings\MEMBER FREE AUTO UPGRADE Application Setting.md
**Generated**: 2025-10-09T10:55:21.725Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Member

---

## Documentation Content

# MEMBER FREE AUTO UPGRADE Application Setting

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/member_free_auto_upgrade_param.htm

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
MEMBER FREE AUTO UPGRADE Application Setting

Group.  MEMBERSHIP

Type.  Parameter

Application.

PMS

ORS (Property)

Description. Member free auto Upgrade.

Internal Name. MEMBER_FREE_AUTO_UPGRADE

Property Determination. When set to Y, users can configure award codes for a membership type based on a room upgrade with zero points required for the upgrade. When an agent makes a reservation for the guest with the configured membership type and selects the room type that is eligible for the free upgrade, a message will display indicating that a member upgrade is available, and it will prompt to review the upgrade before saving the reservation. On the Reservation screen, in the RTC (Room to Charge) field, the guest will be charged the rate for the original room type selected and not the higher rate for the upgraded room type; therefore, the room charge will remain the same despite the upgrade. Upgrade indicators will be displayed on the Reservation and Reservation Snapshot screens for the reservation. To learn more about how to configure this feature, see the Configuring Free Auto Upgrade for Members procedure.

Note: Once the award has been selected and attached to reservation, the reservation cannot be upgraded again based on the award that has been attached.

Note: For this feature to work in PMS, the Front Desk > RESERVATION UPSELL application function cannot be active. If both MEMBER FREE AUTO UPGRADE and RESERVATION UPSELL  are active, a conflict will result where only the Upsell window will display.

Activation / Inactivation Rules. 

<none>

Available Values.

Y (Yes)

N (No)

Add On Licenses/Country Specifics.

<none>

Other Application Settings.

<none>

Affected Areas

Menus / Screens / Fields.

ORS > Reservations > Sales Screen > Look Up

ORS > Reservations > Sales Screen > New

PMS > Reservations > New Reservation

PMS > Reservations > Update Reservation

Reports & Report Forms.

<none>

Permissions.

<none>

Other Areas.

<none>
