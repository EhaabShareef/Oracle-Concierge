# Reservation Options

**Topic**: Reservations
**Category**: General
**Source**: Reservations\General\Reservation Options.md
**Generated**: 2025-10-09T10:55:25.781Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Reservations

---

## Documentation Content

# Reservation Options

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/reservation_options.htm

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
Reservation Options
PMS Reservation Options

The Reservation Options menu is accessible from the Reservation screen,  from the Reservation Search screen, from the Arrivals screen and from the Waitlist screen. Access the Reservation Options screen by selecting the Options button from any of these screens.

Note: When the Enhanced Options Management application setting is activated (General > Parameters > Enhanced Options Management = Y) you can also access the blue Options command line directly in the lower part of the Reservation screen. See Reservation screen for information on how to use this functionality.

ORS Reservation Options

The Reservation Options menu is accessible from the Sales Screen.

Note: Not all options will be available, depending on your user permissions, the reservation status, application parameters, and other conditions.
Quick Access Keys

When the General > Enhanced Options Management application parameter is set to Y, you have several ways to quickly access the Options menu choices.

To scroll through all of the available options in alphabetical order, press the Up and Down arrow keys. Then, to select the option displayed in the command line, press the Enter key.

Type the first letter of the option to list the option in the command line. Then, to select the displayed option, press the Enter key. If there are multiple options that begin with the same letter, they are displayed in alphabetical order as you repeatedly type the first letter.

Type the first three letters of the desired option in the command line (for example, type mes for the Messages option). The requested screen opens immediately. When two or more options have the same first three letters, the alphabetically first option is chosen.

Reservations Option

PMS Only

PMS & ORS

ORS Only

Not Available When

Accompanying

 

X

 

ACCOMPANYING GUEST permission not granted
Reservations > Accompanying Guest application function = N
Reservation Status = Waitlist, No Show, Canceled
Number of rooms on the reservation is greater than 1
Reservation Status = Checked out and reservation has no accompanying guests
INDIVIDUAL DELETE or INDIVIDUAL EDIT or INDIVIDUAL VIEW or INDIVIDUAL NEW Profile permissions not granted.
Reservation is a Secondary Share Reservation

Add On

 

X

 

NEW RESERVATION permission not granted
Reservation Status = Waitlist
Reservation is a Secondary Share Reservation
Reservation is an Owner or Friends/Family Reservation

Agent/Company

 

X

 

PROFILE permission not granted
OPR<version number> OPERA Reservation System license is active and the Award Membership ID is populated for the reservation

Alerts

 

X

 

Reservations > Alerts application function = N
Reservation Status = Checked Out

Attachments

 

X

 

General > Attachments application function = N

Billing

X

 

 

Reservation Status not equal to Checked In or Checked Out
BILLING permission not granted
Reservation Status not equal to Reserved, Prospect, Waitlist and Cashiering > Pre Stay Charges application function = Y and pre stay charging is allowed for the reservation
Cashiering > No Show and Cancellation Postings application function is set to N and the Reservation Status = No Show or Canceled
Reservation is a Secondary Share Reservation

Call History

X

 

 

Reservations > Caller Information application function = N

Cancel

 

 

 

Reservation Status not equal to Prospect or Reserved
RESERVATION CANCEL permission not granted
Reservation is an Award Redemption Reservation and the MEMBERSHIP AWARD CANCEL permission is not granted.

Changes

 

X

 

USER ACTIVITY LOG permission not granted

Confirmation

 

X

 

CONFIRMATIONS permission not granted
Reservation is a Secondary Share Reservation

Consume Benefits

 

 X

 

Reservations > OPERA Benefits application parameter not active
Reservations > OPERA Benefits Consume permission not granted

Contract

X

 

 

OPV_<version number> OPERA Vacation Ownership license is inactive
OWNERSHIP ACCESS permission not granted
OWNERSHIP ACCESS permission granted but NEW CONTRACT or EDIT CONTRACT or VIEW CONTRACT permission not granted

Credit Cards

 

X

 

CC RESERVATIONS permission not granted
Reservation is a Secondary Share Reservation
OPR<version number> OPERA Reservation System license is active and the Award Membership ID is populated for the reservation

Delete

X

 

 

RESERVATION DELETE permission not granted
Reservation Status = Waitlist
Reservation Status not equal to Reserved, Prospect, Canceled, or No Show
Reservation is a Primary or Secondary Share Reservation

Deposit/CXL

 

X

 

Cashiering > Deposit Handling and Cashiering > Cancellation Handling application functions = N
RESERVATION DEPOSITS or RESERVATION DEPOSIT RULE or RESERVATION PARTIAL DEPOSIT RULE or RESERVATION CANCELLATION RULE or DEPOSITS permission not granted
Reservation is a Secondary Share Reservation
Reservation status = No Show and has a zero balance

Facility Scheduler

X

 

 

Rooms Management > Facility Management application function = N
When Rooms Management > Facility Management application function = Y, then CUSTOM FACILITY SCHEDULER permission not granted or Reservation Status = Canceled, No Show, Checked Out, Waitlist

Fixed Charges

 

X

 

Reservation status = Waitlist
Reservation is a Secondary Share Reservation
FIXED CHARGES permission not granted
OPR<version number> OPERA Reservation System license is active and the Award Membership ID is populated for the reservation

History

 

X

 

HISTORY EDIT or HISTORY VIEW or CHANGE GUEST PROFILE permission not granted

Housekeeping

X

 

 

Only RESERVATION VIEW permission granted

IFC Account

 

X

 

IFC ACCOUNT permission not granted

Key Opt-In

 

 

 

IFC > Mobile Audio Key application parameter = N
Key Opt In Conditions not met
Reservation Status = Checked Out
Room Type assigned to the reservation is a Pseudo Room Type

Keys

 

 

 

Key Rights not available
Reservation Status not equal to Checked In, Reserved, or Prospect and Room not assigned to reservation

Locator

X

 

 

Front Desk > Locators application function = N
Reservation Status = No Show or Canceled
MAINTAIN LOCATOR permission not granted
OPR<version number> OPERA Reservation System license is active and the Award Membership ID is populated for the reservation

Messages

 

X

 

MESSAGE VIEW permission not granted

Package Option

 

X

 

PACKAGE OPTIONS permission not granted
Reservation Status = Waitlist
Reservation is a Secondary Share Reservation
OPR<version number> OPERA Reservation System license is active and the Award Membership ID is populated for the reservation

Party

 

X

 

PARTY permission not granted
Reservation Status not equal to Prospect, Reserved, or Checked In
Reservation is a Secondary Share Reservation
OPR<version number> OPERA Reservation System license is active and the Award Membership ID is populated for the reservation

Privileges

X

 

 

BILLING PRIVILEGES permission not granted
Reservation Status = Waitlist
Reservation is a Secondary Share Reservation

Pro Forma Folio

 

X

 

Cashiering > Pro-Forma Invoice application parameter = N
PROFORMA INVOICE permission not granted
Reservation Status = Checked Out
Reservation is a Secondary Share Reservation
Rates > Apartment Style Billing application function is set to Y and the Rate Code on the reservation is populated with a ASB Rate Code
OPR<version number> OPERA Reservation System license is active and the Award Membership ID is populated for the reservation

Queue

X

 

 

Rooms Management > Queue Rooms application function = N
QUEUE ROOMS permission not granted
Reservation Status = Checked In, Checked Out, No Show, Canceled
Room Type on the reservation is a Pseudo Room Type
Arrival Date for the reservation does not equal current business date
Reservation Status = Waitlist
Reservation is a Secondary Share Reservation

Rate Info

 

X

 

RATE INFO permission not granted
Reservation Status = Waitlist
Reservation is a Secondary Share Reservation
OPR<version number> OPERA Reservation System license is active and the Award Membership ID is populated for the reservation

Register Card

X

 

 

REG CARD permission is not granted
Reservation Status = No Show, Canceled, or Waitlist
Reservation is a Secondary Share Reservation

Reinstate

 

X

 

RESERVATION REINSTATE permission not granted
Reservation Status not equal to Canceled or No Show
Original Departure date is in the past

Resync

 

X

 

OPP_<version number> OPERA Property Management System or OPR_<version number> OPERA Reservation System license is not active
OXI RESYNC permission not granted
Reservation Status = Waitlist
Reservation is a Secondary Share Reservation

Room Move

X

 

 

MOVE ROOM Permission not granted
RESERVATION EDIT permission not granted
Reservation Status not equal to Checked In
Reservation is a Secondary Share Reservation

Routing

 

X

 

ROUTING and VIEW ROUTING permissions not granted
Reservation Status = Waitlist
Reservation is a Secondary Share Reservation
OPR<version number> OPERA Reservation System license is active and the Award Membership ID is populated for the reservation

Scheduled Activities

 

X

 

OSA license is inactive
OPR<version number> OPERA Reservation System license is active and the Award Membership ID is populated for the reservation

Service Requests

X

 

 

SERVICE REQUESTS ADMINISTRATION permission not granted
GENERAL > Service Request application function = N

Shares

 

X

 

SHARES permission not granted
Number of Rooms on the reservation is greater than 1
Reservation Status = No Shoe or Canceled
Event is attached to reservation
Rates > Apartment Style Billing application function = Y and a ASB Rate Code is attached to the reservation
Shares not allowed for Upsell Reservations

Thresholds

X

 

 

TRANSACTION THRESHOLD RULE permission is not granted
TRANSACTION THRESHOLD parameter is not set to Y.

Tickets

 

X

 

Ticket interface not active

Traces

 

X

 

TRACE VIEW permission not granted

Track It

X

 

 

General > Track It application function = N
TRACKIT permission not granted

View Billing

 

 

X

OPR_<version number> OPERA Reservation System license not active
PMS FOLIO DISPLAY permission not granted
OPX_ORSSC interface not running
External login not configured
ORS Webservices not setup

Virtual Numbers

X

 

 

OPP_VNS Virtual Numbers add-on license not active
Reservation Status not equal to Checked In

Vouchers

 

X

 

Reservations > Vouchers application function = N
VOUCHERS permission not granted

Waitlist

 

X

 

Reservations > Waitlist application parameter = N
WAITLIST permission not granted
Reservation Status = Checked Out, Waitlist, No Show, Canceled, or Checked In
OPR<version number> OPERA Reservation System license is active and the Award Membership ID is populated for the reservation

Wake Up Call

X

 

 

Reservations > Wake-Up Calls application function = N
WAKE-UP CALL EDIT or WAKE-UP CALL VIEW permission not granted
Reservation Status not equal to Checked In

Web Links

 

X

 

General > OPERA Web Links application parameter = N
OPERA Web Links not defined
