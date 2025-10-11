# Functionality for Holidex OXI

**Topic**: Functionality Holidex
**Category**: General
**Source**: Functionality Holidex\General\Functionality for Holidex OXI.md
**Generated**: 2025-10-09T10:55:19.834Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Functionality Holidex

---

## Documentation Content

# Functionality for Holidex OXI

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/functionality_for_holidex_oxi.htm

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
Functionality for Holidex OXI

This topic outlines the following functionality for HOLIDEX OXI:
AIB Utility

The AIB Utility is a new inventory balancing tool designed to complement the Reservation Comparison Utility. See the topic Running and Maintaining Custom Interfaces for a further explanation of this functionality.  
Party Split Traces

Party Split functionality has been available for system users but now is enhanced to attach Traces to each new booking split off the original source reservation. This will include an updated Trace for the original source booking.
Party Split All

When this function is used all reservations will be split off at one time.

Each new reservation is sent out and is confirmed by HOLIDEX Plus.
Each new reservation will generate a NEW TRACE message sent with the OPERA Confirmation number and HOLIDEX CRS number.
The NEW TRACE will have the Original booking's confirmation number as reference.
A single UPDATE RESERVATION message will be sent for the Original booking to decrease the inventory.
A final NEW TRACE message will be generated on the Original booking to update HOLIDEX Plus.
This trace will include All CRS confirmation numbers that have been split off of it for reference.Party Split Single

When this function is used each reservation is split off one at a time; not necessarily within close time frame.

Each new reservation is sent out and is confirmed by HOLIDEX Plus.
Each new reservation will generate a NEW TRACE message sent with the OPERA Confirmation number and HOLIDEX CRS number.
The NEW TRACE will have the Original booking's confirmation number as reference.
A single UPDATE RESERVATION message will be sent for the Original booking to decrease the inventory.
For each single split off a NEW TRACE message will be generated on the Original booking to update HOLIDEX Plus with the single CRS confirmation number listed.
When the very last reservation is split off the original booking, a final NEW TRACE will be generated for the original booking to update HOLIDEX Plus.
This trace will only contain the last split off's Confirmation Number.
A Full list as is generated using "Party Split All" is not available.
Example: of "Party Split All" Traces for the Original and the Split off bookings.

Example:  of "Party Split" Traces for the Original and the Split off bookings.
Communication Methods

The communication method changed from PL/SQL cartridge to J2EE Servlet. Holidex now uses a URL provided by opera to post messages to the PMS property. This change has been implemented to accommodate 32k (or greater) messages.
Sell and Brand Strategies

Strategy updates will be sent from HOLIDEX to PMS only. Strategies will affect how the hotel displays and sells their inventory and is easily accessible. Brand Strategies will not be viewable but directly affect the sequencing of rate codes in OPERA. Sell Strategies will be viewable and some fields are editable in OPERA PMS. In OXI these strategies will be labeled as BRAND-STRATEGY and SELL-STRATEGY in the Message Status screen.

When a Sell Strategy is not available the Brand Strategy will take over until the next available Sell Strategy kicks in or is downloaded to the hotel. Rate Query using the (F5 key), during any time frame and rates will be displayed according to prevailing Sell or Brand strategies. All rates will be displayed according to the sequence setup in HOLIDEX with Negotiated rates following.
Property Calendar - Sell Strategies

Go to Setup > Configuration > Rate Management > Property Calendar.

The calendar will display color coded icons for each Sell Strategy inserted by date range.
The LEGEND key will display all active strategies with a color code.
The EDIT key will display the active strategy by date.
For each strategy inserted a different color will be applied. If the strategies are more than the colors provided then the colors will be reapplied until all strategies are coded.Day Types - Sell Strategies

Go to Setup > Configuration > Rate Management > Property Calendar > Day Types.

The SEQUENCE key will display all rate codes in order they are setup in HOLIDEX.
The maximum of rate codes sent in any strategy will be 20.
Day Type will be a new display in OPERA Control Panel (Shift+F2 key).
The Property Calendar will open by double-clicking the Day/Day Type column.
The 3 letter strategy code will be displayed on the Control Panel.Band Strategies

Go to Setup > Configuration > Rate Management > Rate Classifications > Rate Codes.

Brand Strategies will not converted into a Day Type.
The rate codes sequence will be determined by the Brand Strategy sent from HOLIDEX.
Active sequencing from HOLIDEX Plus will prevail.
Active sequencing from HOLIDEX Plus will prevail and overwrite pre-existing order. Any Negotiated/local rates used at the property side will be sequenced to fall at the end of the active list.Out Of Order Messages

Out Of Order Messages are accepted by the CRS to assist in inventory balancing. Business Events are required to have the OOO messages go. Out of Order inventory can be Resynched to CRS. All messages will be sent labeled as 'New Out Of Order', 'Update Out of Order' and in some cases 'Update Out of Service'. The 'Update Out of Service' will be in the scenario of when an OOO has been updated to be OOS instead, thus allowing the inventory to be updated correctly in HOLIDEX Plus.

A Business Event for ROOM TYPE OUT OF ORDER is available under the Housekeeping module. Data elements include Resort, Room Type, and Number of OOO Rooms. This process will consolidate messages by room type. When subscribed to, OPERA will trigger a consolidated Business Event of the total count of Out of Order rooms, per room type. Any action by the user that would affect the room type count of Out of Order rooms will generate a Business Event, including using the functionality of New, Edit, Delete and Copy from the Out of Order/Service screen. This type of Business Event will not affect the existing Out of Order Business Events. However, with this feature, if multiple room types were modified in OPERA in one operation, one OXI message may contain more than one room type and may contain at the most 50 detail entries. The OOO Resynch using the OXI Utility will generate messages containing only one room type per message.
Rooms Management > Out of Order/Service

OOS – Out of Service will not be sent to the CRS.
OOS change status to OOO – will be sent to the CRS.
OOO change status to OOS – will be sent to the CRS. The message is labeled as 'Update Out of Service'.
OOO – Out of Order will be sent to the CRS.
Setup is required in PMS business events for OOO to work.
OOO messages will carry 20 days worth of data. When there are more than 20 days set out of order or returned then there will be more than one message to sent to HOLIDEX Plus.
New Out of Order messages will be created in PMS, and then sent to the HOLIDEX Plus system.

Create range of dates to exceed 20 days, there are to be multiple messages sent that will carry 20 days worth of data each, and then a second message with the remaining days of the OOO set in the PMS.
Email Address Added to Profiles

Previous functionality for communication in profiles was limited to Home or Business type numbers. OPERA will be able to send Email communication to the HOLIDEX Plus system.
Only one email can be sent to the external system and that will be the 'Primary' flagged email.
New Primary Email addresses will trigger Profile update to external; condition the profile must be linked to active reservation and email not existing.
Update to Primary Email addresses will trigger Profile update to external; condition the profile must be linked to active reservation.
Switching 'primary' flag from one to another email will not trigger Profile update to external.
Deletion of Email addresses will not trigger Profile update to external. OPERA will only display removal of data.
In event of multiple reservations linked to same profile regardless of arrival date:
When a new Primary email is attached an update message for each active reservation will go to external.
When an existing Primary email is updated on profile an update message for each active reservation will go to external.
In event of Party Reservations already sharing the same profile:
An email add or change will trigger Profile update per reservation it is attached to.
For example:  if you have a Party of John Smith for 5 rooms and all split out; and add email to Mr. Smith's profile then there will be 5 records sent to update each reservation in CRS.

For profiles that have an existing active email; every brand NEW reservation created from that profile will include the EM segment with the Primary flagged email address to external.
For reservations that have profiles with active emails.
If the profile is modified in any way, excluding communications, no update is sent to external.
If the reservation is modified in any way that does not change communications, no email will be included in update to external.
Email addresses will not be sent from external to PMS.
Setup required in PMS business events for Email to go.

Sample: TPI Message with Email segment included. Existing reservation and profile is updated with New Email address.

RA

CF:62891455/HOLIDEX611425/09FEB06/611425

EM:A/0001/jdial@gmail.net/

<

Sample:  TPI Message with Email segment included. New reservation and profile created together and includes New Email address.

RA

CF:/HOLIDEX611675.1/09FEB06/611675

NM:A/Y/0001/01/00/SPIN/DOC//PROFESSOR

PH:A/0001/102-226-9595

EM:A/0001/dspinprof@lol.com/

AH:A/0001/SPIN DOC@9 MILTON CIRCLE@BLDG A, FLAT 22@NEW YORK NY 10022@US

SB:G

AC:A/HOLIDEX611675.1/FILEE//IGCOR   /01/Y/TDBS/09FEB06/01/S  /0009000/01

AR:A/HOLIDEX611675.1/6/FILEE

<

Sample:  TPI Message with Email segment included. Existing reservation and profile Email is updated.

RA

CF:62891495/HOLIDEX611675/09FEB06/611675

EM:C/0001/dspinprof@aol.com/

<

Sample:  TPI Message with Email segment deleted. Existing reservation and profile Email is deleted.

RA

CF:62891495/HOLIDEX611675/09FEB06/611675

EM:C/0001//

<

TPI Messages
ALLOTMENT TPI Messages

The original functionality of TPI Messages for Blocks called for the translation/conversion of special characters. It is now possible, however, to exclude numeric characters (1, 2, 3, 4 etc.) from this translation in the Allotment Name field of the block header. All fields other than Allotment Name will still follow the originally implemented translation logic. While the Allotment Name will still translate as special characters, numeric characters are passed without conversion.
Security Messages

The CS:F message is used to exchange the HOLIDEX Plus Group Block Security settings. The last five segments of the message display sets in Holidex which determine what info is exposed to the user. Security Messages have no functional impact in OPERA and are only Y or N fields that are stored and displayed when the screen is viewed again.
For Example:
SECURED FROM "DI" DISPLAY: N
ALL DESCRIPTION "DD" SECURED: N
RATES SECURED FROM GNR: N
RATES SECURED FROM ALL DISPLAYS: N
HOUSING INFORMATION SECURED: N

The CS:F message format is as follows:

CS:F/echo field/HHHHH/CCC/DDMMMYY/X/X/X/X/X<

1   2     3                4      5        6        7  8  9 10 11

 

HOLIDEX TPI

Length / Values

#

Notes/Comments

1

CS:

Data Element Identifier

3

 

2

F

Flag

A = Add

 

1

 

 

/

Delimiter

1

 

3

Echo field

Maximum 20 characters – Optional Field

(Alpha (A-Z), Numeric (0-9) Field defined in the PMS system).

20

 

 

/

Delimiter

1

 

4

HHHHH

Five character Inn Code as defined in HOLIDEX

 

5

(Five-character alpha (A - Z) as defined in HOLIDEX)

 

/

Delimiter

1

 

5

CCC

Convention/Group Code

3 character

3

This code can be a combination of alphanumeric characters, but the 1st character must always be alpha.

If this field is populated, this GNR is part of a Convention Group block.  And will be tracked as part of the Convention group block.

 

/

Delimiter

1

 

6

DDMMMYY

Convention Start Date

 

1

 

 

/

Delimiter

1

 

7

X

Secured from “DI” Display

Y = Yes

N = No

1

HOLIDEX Plus Group Information Screen Security setting

 

/

Delimiter

1

 

8

X

All Description “DD” Secured

Y = Yes

N = No

1

HOLIDEX Plus Group Information Screen Security setting

 

/

Delimiter

1

 

9

X

Rates Secured From GNR

Y = Yes

N = No

1

HOLIDEX Plus Group Information Screen Security setting

 

/

Delimiter

1

 

10

X

Rates Secured From All Displays

Y = Yes

N = No

1

HOLIDEX Plus Group Information Screen Security setting

 

/

Delimiter

1

 

11

X

Housing Information Secured

Y = Yes

N = No

1

 

HOLIDEX Plus Group Information Screen Security setting

 

<

End of Message

 

 

Security messages (CS:F) sent in conjunction with allotment messages are processed inbound from Holidex as well as outbound. When OXI receives an inbound security message from Holidex, OXI will update the Holidex security flags stored in allotment$header with the values received in Holidex CS:F message.
Accommodation In-House Change Segment TPI Messages

A new flag  has been created for the AC: segment.  This flag, M, will identify the updated Accommodation In-House Change Segment and allows both the updated message and the original message to exist simultaneously while all property management systems are updated to use the new segment.

The Group Code field was added to the segment in the 6th position (between the Inn Code and the Rate Category in the current message).  All subsequent fields have been moved forward one position. This field is delimited as are all other fields in this message.

Sample AC:M Segment Message

AC:M/echo field/9999/HHHHH/CCC/XXXXXXXX/99/RRRR/DDMMMYY/99/9999999/DDMMMYY/9999999<

 1 2     3       4    5    6      7     8   9   10     11    12      13      14

Message Details

 

HOLIDEX TPI

Length/Values

#

Comments/Notes

1

AC:

Data element identifier

3

 

2

M

Flag

M= Modify

1

 

 

/

Delimiter

1

 

3

Echo Field

Maximum 20 characters – Optional Field

(Alpha (A-Z), Numeric (0-9) Field defined in the PMS system).

0-

20

 

 

/

Delimiter

1

 

4

9999

Accommodation Segment’s Sequence Number

(4 digit, numeric)

4

This sequence number will match to the associated AR: (Arrival) Segment.

 

/

Delimiter

1

 

5

HHHHH

Five character Inn Code as defined in HOLIDEX

(Five-character alpha (A - Z) as defined in HOLIDEX)

5

 

 

/

Delimiter

1

 

6

CCC

Convention/Group Code

(3 alpha/numeric characters)

3

Optional Field

 

/

Delimiter

1

 

7

XXXXXXXX

Rate Category - (8 alpha / numeric characters)

8

Rate Categories with less than 8 characters will be blank filled.

 

/

Delimiter

1

 

8

99

Number of Rooms

(Numeric 01-99)

2

 

 

/

Delimiter

1

 

9

RRRR

Room Type

4 character, alpha-numeric

4

 

 

/

Delimiter

1

 

10

DDMMMYY

Arrival Date

7

 

 

/

Delimiter

1

 

11

99

Number of Nights

(Numeric 01-99)

2

 

 

/

Delimiter

1

 

12

9999999

Arrival Rate

7

 

 

/

Delimiter (Optional - only present if the following date field is present)

0-7

 

13

DDMMMYY

Start Date of Rate Change (Optional)

0-7

 

 

/

Delimiter (Optional - only present if the previous date field is present)

0-1

 

14

9999999

Rate 2 (Optional - only present if the previous delimiter is present)

0-7

 

 

<

End of Message

 

 

RATE TPI Messages

During the process of a Rate Refresh from the HOLIDEX system, OXI can parse rate messages in excess of 32k.

A new TPI message (IR:R) has been created to exchange room rate changes for a specific date or date range within an existing group. This message will contain the room type being modified, the rate amount and the date range the rate applies.  The new TPI message will be generated by both OPERA and HOLIDEX to transmit the hotel code, group code, start date, end date, room type and rate changes made by either system in both directions.

Usage Notes

When modifying a room rate for a group block, the new TPI message (IR:R) will be created and sent to HOLIDEX.
An IR:R message for each room type rate that will be  modified is sent to HOLIDEX resulting in multiple IR:R messages sent. Existing room rates in the group will remain unchanged if no IR:R message is received.
OPERA will send inventory updates as well as rate updates using the separate transactions, IU and IR for updates to the room grid using the date range function.
The Automatic Reconciliation process in OXI will use the new IR:R message when balancing inventory. If a group block appears in OPERA and not in HOLIDEX, the system will continue to send the existing creation messages. Additionally, the system will send the rates using the new messages based upon what is entered in the grid for the date range of the group block.
When the date of a group block is extended or modified in HOLIDEX, only the dates of the group will be extended/modified and will auto populate the current rates for all room types for the newly added dates as it currently des. HOLIDEX will only send the header update for the added rates. Business Block TPI Messages

New fields have been added to the Business Block (that will be exchanged) as well as a new button (Security) to Business Block Options so that users will not have to make manual updates in HOLIDEX.  The Business Block Options feature will only be available in SCH mode (refer to the OPERA Chain Specifics documentation for further details). OXI will add support for the additional segment to be added to the existing Convention: Group Create (CA:F) message, as well as the introduction of a new TPI message Convention: Group Security (CS:F).

Nine additional fields required in Allotment Header are as follows:

Days Deposit Required  - Number of Days Deposit due to guarantee the guest booking.
 DEPOSIT_DAYS
 INTEGER(2)
Advance Cancel Days - Number of days before the arrival date a reservation can be canceled without losing the deposit.
CANX_NOTICE_DAYS
INTEGER(2)
Return One Day at Time
RETURN_EACH_DAY_YN
VARCHAR2(1) Y or N
Commissionable  - Determines whether or not Travel Agent commission will be paid on reservations booked through the HOLIDEX Plus TACP program.
COMSSIONABLE_YN
 VARCHAR2(1) Y or N
Note: Fields 1-4 will be made available through the Screen Painter and can be painted on the booking screen.

Secured from DI Display
DI_SECURED_YN
VARCHAR2(1) Y or N
All Description DD Secured
DD_SECURED_YN
VARCHAR2(1) Y or N
Rates Secured from GNR
RATES_GNR_SECURED_YN
VARCHAR2(1) Y or N
Rates Secured from All Displays
RATE_ALL_SECURED_YN
VARCHAR2(1) Y or N
Housing Information Secured
HOUSINGINFO_SECURED_YN
VARCHAR2(1) Y or NReservation TPI Messages

In the instance where there is an apostrophe present in the First or Last Name fields of the Reservation Edit screen in PMs and the record is processed in OXI; when the TPI message is built the apostrophe values are no longer striped from the NM:A segment of the reservation message.
OXI  TPI Message Handling

Masked Credit Card Numbers

All displayed Credit Card numbers in TPI Messages are masked, save for the last four digits. This affects only the display and extract of the TPI messages in OXI message status, but does not impact the actual message exchanged and/or stored in the OXI tables and queues are. Message types  where cc numbers will be masked are:

Inbound reservation with credit cards
Outbound reservation with credit cards delivered by processor
Responses for outbound reservation with credit cards delivered by processor (both in outbound and inbound message status)
Profile lookup responses
Membership enrollment request and response
Additional Segments for the CA:F TPI Message

Additional segments have been added to the existing CA:F TPI message. The segments are appended to the end of the existing message. Following is an example of the modified CA:F message as well as an explanation of the new segments:

  1       2       3   4     5       6      7              8          9  10    11 12      13 14 15

CA:F/echofield/HHHHH/CCC/DDMMMYY/DDMMMYY/DDMMMYY/AAAAAAAAAAAAAAAAAAA/X/DDMMMYY/X/9999999/99/99/X/X/<

                                                                                                16 17

Message Details

14

99

Days Deposit

2

Number of Days Deposit due to guarantee the guest booking.

 

/

Delimiter

1

 

15

99

Cancellation Notice

2

Number of days before the arrival date a reservation can be canceled without losing the deposit

 

/

Delimiter

1

 

16

X

Return One Day at A Time

Y = Yes

N = No

1

 

 

/

Delimiter

1

 

17

X

Commisionable

Y = Yes

N = No

 

Determines whether or not Travel Agent commission will be paid on reservations booked through the HOLIDEX Plus TACP program.

 

<

End of Message

 

 

A new message has been created for the conveyance of HOLIDEX Plus Group Block Security information. The message format is as follows:

CS:F/echo field/HHHHH/CCC/DDMMMYY/X/X/X/X/X<

1  2  3          4    5   6       7 8 9 10 11

Message Details

HOLIDEX TPI

Length/Value

#

Notes/Comments

1

CS:

Data Element Identifier

3

 

2

F

Flag

A = Add

1

 

 

/

Delimiter

1

 

3

Echo Field

Maximum 20 characters - Optional Field

(Alpha (A-Z), Numeric (0-9) Field defined in the PMS system).

2

0

 

 

/

Delimiter

1

 

4

HHHHH

Five Character Inn Code as defined in HOLIDEX

5

(Five-character alpha (A - Z) as defined in HOLIDEX)

 

/

Delimiter

1

 

5

CCC

Convention/Group Code 3 Character

3

This code can be a combination of alphanumeric characters, but the 1st character must always be alpha.
If this field is populated, this GNR is part of a Convention Group block.  And will be tracked as part of the Convention group block.

 

/

Delimiter

 

 

6

DDMMMYY

Convention Start Date

1

 

 

/

Delimiter

1

 

7

X

Secured from "DI" Display

Y = Yes

N = No

1

HOLIDEX Plus Group Information Screen Security setting.

 

/

Delimiter

1

 

8

X

All Description "DD" Secured

Y = Yes

N = No

1

HOLIDEX Plus Group Information Screen Security setting

 

/

Delimiter

1

 

9

X

Rates Secured From GNR

Y = Yes

N = No

1

HOLIDEX Plus Group Information Screen Security setting

 

/

Delimiter

1

 

10

X

Rates Secured From All Displays

Y = Yes

N = No

1

HOLIDEX Plus Group Information Screen Security setting

 

/

Delimiter

1

 

11

X

Housing Information Secured

Y = Yes

N = No

1

HOLIDEX Plus Group Information Screen Security setting

 

/

Delimiter

1

 

 

<

End of Message

 

 

Inbound Message Priorities for TPI Messages

The following table shows the priority in which OXI will process inbound TPI messages from Holidex.

TPI Message Prefix

Priority

OXI Message Type

CR

1

(HX_MEMBERSHIP_TYPE)

AD

2

(HX_AVAILABILITY_TYPE)

ID

3

(HX_GROUP_INV_TYPE)

GD

3

(HX_GROUP_TYPE)

ND

3

(HX_AIB_GROUP_TYPE)

RD

4

(HX_RESERVATION_TYPE)

ER

4

(HX_ERROR_TYPE)

HD

5

(HX_HIRO_TYPE)

SD

6

(HX_RATE_TYPE)

BD

7

(HX_AIB_TYPE)

Shoulder Dates in Groups

Shoulder Date functionality will depend on OPERA application parameter called SHOULDER DATE. When this is active the on-screen parameter Elastic will display Shoulder Start and End dates on the header.

The following example is a Block Header where Shoulder Dates display.

Shoulder dates will only display when the on-screen parameter 'Elastic' is active.
The necessary OPERA PMS Parameter required for this functionality: Setup > Application Settings > Blocks > SHOULDER DATES must be set to Y.
During AIB request Groups will be compared against original Begin Sell and End Sell dates. Then a check for Shoulder Begin/End dates compare will be done if any block is configured with them.Conditions

Business Block setup with Shoulder Dates.

PMS->CRS:  Groups with shoulder dates will not have Shoulder Begin/End dates replace TPI message Begin Sell and End Sell Dates
PMS->CRS:  Group details will be sent for the 'shoulder dates', header will retain 'original' Begin/End sell dates.
PMS->CRS: Group details rate amounts will not be different between 'shoulder' rate amounts and 'original' begin/end amounts on 'Flat' rate flag
PMS->CRS: Group details rate amount will be different if the rate code used is variable through 'shoulder' and 'original' sell dates without a 'Flat' rate flag engaged.
CRS->PMS: Groups created in HOLIDEX that download will not reflect shoulder dates and will be inserted into PMS as original Begin Sell, End Sell dates with the possibility of PMS user updating for shoulder dates.
As long as no block with same block code overlaps in the same week a block can be extended into shoulder dates.

PMS Application Settings has parameter to set the limit on how many shoulder days can be added beginning/end of original block. See Setup > Application Settings > Blocks > MAX SHOULDER DAYS.
OXI HOLIDEX Share Handling

OXI HOLIDEX Share handling provides a method for PRISM agents and IHG partners via external connections, to trigger the PMS to identify reservations with multiple guest names as Shares rather than just multi-name reservations. This allows PMS to automatically establish each guest as a share, without a manual process being performed after the reservation is created.

In HOLIDEX Plus, the following service codes have been designated to indicate Share reservations.

SW = Share with entire rate assigned to primary guest
SP = Share with split rate evenly among all guests
For reservations received from HOLIDEX Plus for one room and more than one guest name, the following scenarios will apply:

If the reservation includes Service Code SW, but not SP:
Each guest after the primary (first) guest shall be added to the reservation as a Share instead of an Accompany.
The entire rate shall be assigned to the primary guest.
If the reservation includes Service Code SP, but not SW:
Each guest after the primary guest shall be added to the reservation as a Share instead of an Accompany.
The rate shall be split evenly among all guests on the reservation (including the primary).
 If the reservation includes both Service Codes SW and SP:
The rules for Service Code SW from above shall be applied.
SP shall appear on the Reservation as with other service codes, but will otherwise be ignored.
If neither the SW nor SP Service Code is included, the current functionality of creating an Accompany shall remain in place. Uploading the SW or SP for shares created in OPERA is not required unless entered on the reservation by the user.

Modifications received in a download from HOLIDEX Plus to reservations that exist in OPERA as Shares, regardless of the original booking source, shall be applied if all guests are still in reserved status as follows:

Changes to the Arrival and/or Departure date of the HOLIDEX Plus reservation shall be applied to all guests on the shared reservation, even if the original arrival and/or departure dates were different for any guest.

Rate Changes will be applied to all guests if Split (split rate evenly) had been applied on the existing reservation. Rate Changes will be applied only to the primary guest if Entire had been applied on the existing reservation.

 All other guests on the shared reservation shall remain at a zero rate. If a rate had manually been applied to each guest, the new rate shall be applied to the primary guest and all other guests on the shared reservation shall be set to a zero rate.

If SW was on the existing reservation, but not SP:
If SP is added and SW is deleted, Split shall be applied and the rate split evenly among all guests.
If SP is added, but SW is not deleted, no modification to the shares will occur.
If SW is deleted and SP is not added, no modification to the shares will occur.
If SP was on the existing reservation, but not SW:
If SW is added and SP is deleted, Entire shall be applied and the entire rate will be assigned to the primary guest.  All other sharers will have a zero rate.
If SW is added, but SP is not deleted, no modification to the shares will occur.
If SP is deleted and SW is not added, no modification to the shares will occur.
Modifications received in a download from HOLIDEX Plus to reservations that exist in OPERA as Shares will not be applied if any of the guests on the shared reservation are checked in.

Modifications received in a download from HOLIDEX Plus to reservations that exist in OPERA as Accompany, regardless of the original booking source, shall be applied if all guests are still in reserved status as follows:

If Service Code SW is added to the reservation, but not SP:
The Accompany shall be removed.
Each guest after the primary (first) guest shall be added to the reservation as a Share instead of an Accompany.
The entire rate shall be assigned to the primary guest.
If Service Code SP is added to the reservation, but not SW:
The Accompany shall be removed.
Each guest after the primary guest shall be added to the reservation as a Share instead of an Accompany.
The rate shall be split evenly among all guests on the reservation (including the primary).
If both Service Code SW and SP are added to the reservation:
The rules for Service Code SW from above shall be applied.
SP shall appear on the Reservation as with other service codes, but will otherwise be ignored.Sell Limit Setup in Groups

An example of Sell Limit setting in OPERA PMS and the effect of Group details is displayed in the AIB Utility screen. See the first example below. When AIB is requested and groups that have Sell Limit setting for non-deductible inventory days will not show corresponding grid inventory details when reviewed. See the second screen shot following for this example.

The following screen is an example of a Group Header with the Elastic field checked so that Shoulder Dates and Sell Limits are available.

This next screen shot is of the AIB Utility Group Details screen. The group below is showing no inventory details on the HOLIDEX side as the value of the Sell Limit is a non- deduct type of inventory and will not be included in the count of inventory.

Note: The Start Date must equal the current business date or a date in the future. Users attempting to enter a date in the past, by either entering the date manually or using the Calendar option, will receive the message: Please select current business date or future date. Select OK to re-enter a current or future date.

Cutoff Date Handling

OXI Cutoff Date Handling follows the subsequent logic:

If the cutoff date is entered in OPERA, and the date is equal to or greater than the current business date, then OXI will upload the date as entered.
If the cutoff date is entered in OPERA, and the date is less than the current business date, OXI uploads the current business date as the cutoff date.
If NO cutoff date is entered in OPERA, the system will upload the last date of the group as the cutoff date to Holidex.
If the Delphi S&C interface is active, Delphi will always send the cutoff date, whether as a new group or modification to an existing group. If the cutoff date has passed, Delphi S&C will send the cutoff date as the current business date for all group header modifications. Delphi will accept all updates from Holidex through OPERA.
If the cutoff days are used in OPERA, OXI shall upload the last date of the group as the cutoff date to Holidex
If the cutoff days are not used in OPERA, and no cutoff date is entered, OXI will upload the last date of the group as the cutoff date to Holidex.
For example, note the following CA:M message:

CA:M/EchoField/FILHH/ABC/01DEC08/03DEC08/08DEC08/TEST GROUP/Y/08DEC08/Y/0000000

The last date of the group is highlighted in red. At the time of the message, the last date of the group was December 8, 2008. No cutoff date was present in OPERA and Cutoff Days were used.

If a cutoff date received from Holidex is less than the current business date, OXI populates the current business date.
If a cutoff date is received from Holidex that is equal to or greater than the current business date, then OXI populates the date as provided in the message.
If Cutoff days are present in OPERA and an update is received with a Cutoff date from Holidex, the Cutoff days will be retained in OPERA.Notes Added to Groups

Previously the Group Notes were limited to General Note group and no new notes could be entered from PMS to update the CRS.

New notes specific to OXI will be uploaded along with the General Note Group.
Full overlay of the Groups Note section will take place in CRS.
Setup required in PMS.
No other Note Type other than OXI will go through to HOLIDEX if created, edited or deleted by a PMS user.

Sample: TPI Message with Note segment included

GU

CA:M/HOLIDEX264085/FILEE/BB2/20FEB06/20FEB06/21FEB06/BetterBB-Ext-Lock- Y/Y/21FEB06/N/0000000

CH:HOTEL CAN ONLY BOOK RESERVATIONS

CH:HOTEL CAN ONLY BOOK RESERVATIONS

CH:HOTEL CAN ONLY BOOK RESERVATIONS

CD:New OXI notes entered by user

>

Rates Changes in Reservations

Previous rate changes in reservations were limited to only one change in HOLIDEX messages. The 'AC' accommodation segment of the TPI message displays the initial rate code, room type and rate amount with one rate change indicated.  Now OXI has been enhanced to allow up to 20 rate changes to be accounted for in the TPI message. The changes will be reflected in the 'AC' accommodation segment with date and rate amount of the change. (Available as of V4.0.4.02).

Sample: TPI Message with multiple rates indicated in the AC segment

RA

CF:67441112/HOLIDEX1164682.1/31MAY07/1164682

SB:D

AC:D/HOLIDEX1164682.1/0001

AC:A/HOLIDEX1164682.1/FILEE//IGCOR   /01/Y/KNGN/03JUN07/21/S   /0009000/01/04JUN07/0008500/01/05JUN07/0009000/01/06JUN07/0008500/01/07JUN07/0009000/01/08JUN07/000 8500/01/09JUN07/0009000/15

AR:A/HOLIDEX1164682.1/6/FILEE

<

Interface Defaults for Reservations Messages

If a default currency code (Interface Configuration > Interface Defaults > Reservation tab > Currency) has been set for HOLIDEX, OXI will upload the code found in that field. When this field is populated it will be included at the end of every AC:A segment uploaded to HOLIDEX Plus, if not populated, then no default currency code is included in the AC:A segment. See Reservation Defaults for OXI for more details.
Block Upload for AIB

In OPERA, any block that has a null value for the HOLIDEX original begin date and shows in AIB as not exchanged with the external systems, will be uploaded to (and the block will be created in) the system. The HOLIDEX original begin date will also be updated in the ALLOTMENT_HEADER table for the record in OPERA. (Available as of V4.0.4.02).
Automatic Reconciliation Snapshot for Inventory Balancing

The Automatic Reconciliation Utility can find bookings that fall outside of the requested range, compare and if need be, balance. Previously, reservations that exceeded the snapshot time-span for an AIB request were excluded from comparison and leaving inventory imbalance in the external system. These reservations can now be included in the AIB request.
CRS ID Synchronous Response Validation

The synchronous request to retrieve a CRS number for a new reservation uses the presence of a CRS number in a reservation to determine whether (or not) to reject the NEW RESERVATION business event rather than relying upon the presence of a synchronous record in the message status table.
Travel Agent Upload

If the TA (Travel Agent) profile has been validated successfully against the HOLIDEX system, the TA number gets included in the reservation message even if the commission related configuration on the OPERA Travel Agent profile is incorrect or missing. Profile subscription is used to indicate whether the TA profile has been successfully validated against HOLIDEX or not. Once the TA Profile is successfully validated, a HOLIDEX profile subscription record is created (if it does not already exist) for the OPERA profile without an external name ID. If the validation of Travel Agent profile against HOLIDEX is unsuccessful, the HOLIDEX profile subscription record is removed from the OPERA profile. The update reservation messages do not carry Travel Agent numbers, even if the TA number has been validated, unless the TA is being added or modified during the reservation. When building the reservation TPI message, the presence of a HOLIDEX subscription is checked to verify if the TA number is good.
Delta Handling of Rate Messages

As HOLIDEX Plus exchanges rate messages with the use of delta handling and only downloading the modified date ranges, the overall size of rate modification messages is greatly reduced which allows for an increase in the performance of the network, or networks, being used.
RU: Message Type

With the Delta Handling, the RU: Message Type will be used for Rate Download Changes, but does not include any subsequent RT: (Individual Rate Codes) segments so the entire details of the date ranges, room types, and rate amounts are not included, and is sent if any of the following fields are updated at the Rate Category Level:

Start Sell Date for Rate Category
End Sell Date for Rate Category
Rate Category Check-in Time
Time of Day for Check-in
Rate Category Check-out time
Time of Day for Checkout
Active Days of Week
Required Check-in Days
Required Stay Over Days
Minimum Length of Stay
Maximum Length of Stay
Minimum Advance Booking
Maximum Advance Booking
Guarantee Indicators
Number of Days in Advance Deposit Due
Type of Deposit Due
Deposit Amount Due
General Purpose Indicator One
Extra Person Rate Applies
Travel Agent Commission Applies
Blackouts Allowed
All Data Protected
Description is Protected
Cancellation Allowed only by Hotel
Address and Phone Fields are Required
Number of Days Cancellation Due before Arrival
Cancellation Penalty
Cancellation Penalty Amount Due
Extra Person Begins
General Purpose Indicator Two
Priority Club Award Night
Display Rate Amount
General Purpose Indicator Three
Rate Category Purchased in Advance
Coupon/Voucher Required at Check-in
ID Required at Check-in
Priority Club Number Required
Priority Club Points Apply
Deposit Due At Booking
Rate Category only Associated with Rate Code in US Dollars
Rate Category cannot be Customized by Hotel
Start Date
End Date
Rate Code Fields
The download will only include those fields that were updated, and all of the fields that were updated will be grouped together in one message. Changes to the Start Date, End Date, or Currency Code of the Rate Category will trigger a Full Rate Refresh (RC: message type).

Sample: RU: Message Type for Rate Header Update

Original Message

SD 0 RU:R//FILDD/ILCORLTS/11NOV03/*/11NOV03/*/0400/P/1200/P/YYYYYYY/NNNNNNN/NNNNNNN/7/14/0/0/USD/2/NNN ////YNYNNNNN/0///3/N Y /NNNNYNNN
ND:LONGTERM 7TO14 NTS /LONG TERM STAY RATE 69USD PLUS TAX PER NIGHT EARLY DEPARTURE WILL CAUSE RATE TO ADJUST TO CURRENT BEST AVAILABLE RATE
BM:HAVE A GOOD DAY

Updated Message

SD 0 RU:R//FILDD/ILCORLTS/11NOV03/*/11NOV03/*/0400/P/1200/P/YYYYYYY/NNNNNNN/NNNNNNN/7/14/0/0/USD/2/NNN ////YNYNNNNN/0///3/N Y /NNNNYNNN
ND:LONGTERM 7TO14 NTS /LONG TERM STAY RATE 69USD PLUS TAX PER NIGHT EARLY DEPARTURE WILL CAUSE RATE TO ADJUST TO CURRENT BEST AVAILABLE RATE
BM:HAVE A GREAT DAY

 

Only the Booking Message (BM:) will be updated based on the Delta Handling as this is the only details that were updated.

Sample: RU: Message Type for Rate Details Update

In this following samples, Rate Tiers are active and are configured as 1=1-5, 2=6-8, 3=9-9999.

Sample 1

This message creates the addition of a new rate set.

SD 0
RU:R/FILDD/ILCORLTS
RT:AB/F/O/Y/0001000/1/5/20MAR13/20APR13/YYYYYYY/KNGS/9400/TDBN/9400/OSNS/9400

Sample 2

This message creates 3 new rate sets for Tier 2 (6-8) for the same dates and room types.

SD 0
RU:R//FILDD/ILCORLTS
RT:AB/F/O/Y/0001000/6//20MAR13/20APR14/YYYYYYY/KNGS/2700/TDBN/9300/OSNS/9500

Sample 3

This message changes the rate details for Tier 1.

SD 0
RU:R//FILDD/ILCORLTS
RT:AB/F/O/Y/0001000/1/5/20MAR13/20APR13/YYYYYYY/KNGS/2100/TDBN/2200/OSNS/2300

RN: Message Type

The RN: Message Type reflects the Rate Code (Non-Date and Rate Dependent Details) that are passed with the RT: Message Type and contains the following fields:

Pricing Type
Yield At Indicator
Tax Included in Rate
Extra Person in Rate
Tier Minimum Day Length
Tier Maximum Day Length
If the value of one of the above fields is updated, then only the RN: Message Type will be sent instead of the whole RT: Message Type being sent for updating the information.

Sample: RN: Message Type for Rate Details Update

Sample 1

This message updates the Transaction Tax Inclusion Flag and the Extra Person In Rate calculation to 25.

SD 0
RU:R//FILDD/ILCORLTS
RN:AB/F/O/Y/0002500/1/5

Sample 2

This message removes all Tiered Rate Sets and updates the Extra Person In Rate calculation to 12.

SD 0
RU:R//FILDD/ILCORLTS
RN:AB/F/O/Y/0001200//
