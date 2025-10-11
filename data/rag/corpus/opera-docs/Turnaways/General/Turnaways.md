# Turnaways

**Topic**: Turnaways
**Category**: General
**Source**: Turnaways\General\Turnaways.md
**Generated**: 2025-10-09T10:55:28.381Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Turnaways

---

## Documentation Content

# Turnaways

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/turnaway_reservation_1.htm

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
Turnaways

The Turnaways feature is available when the Reservations > Turnaways application function is set to Y.

The Turnaways feature allows you to record statistical information related to turned away business. Turnaway business is sometimes classified as either regrets (e.g., when the guest declines to place a reservation because of price, property features, location of the property, etc.) or as denials (e.g., when the property cannot accept the reservation because inventory is sold out, or the desired rate or room type is not available). For example, assume a guest calls and wants to make a reservation at the Corporate Rate for July 17. If a review of the Rate Query screen shows that the Corporate Rate is not available on that date for that property, you can record the inquiry as a turnaway if the guest will not accept an alternate rate or date.

Compiled turnaway statistics are available from the Turnaway Details and the Turnaway DMY reports. In addition, if the name of the guest is provided at the time the turnaway is recorded on the Turnaway screen, OPERA records turnaway statistics (e.g., Arrival and Departure Dates, Number of Rooms, Market Code, and Reason) as part of the guest's profile. (To view the Turnaway Statistics from the guest's profile, select the Turnaways button on the guest profile History screen. The profile History feature is available when the Profiles > History application function is set to Y.)
Turnaway Screen

Depending on how you access this screen, information will be auto-populated as applicable. For example, if you provided a guest's name in the Name field in the Rate Query search criteria, the guest's name automatically appears in the Name field on the Turnaways screen. Or, if you search on a specific date by providing Start Date in the Detailed Availability screen search criteria, that date will appear in the Arrival Date field on the Turnaways screen when you select the Turnaways button.

The following fields are available on the Turnaway screen.

Property. The property for which the reservation inquiry was made. The default is the property you are currently logged into.  Select the down arrow to choose an alternate property from the Properties list of values. This field is displayed if the OPP_MHOT OPERA Multi-property license is active or if the OPR <version number> ORS license code is active (default property is the logged-in CRO).

Arrival Date.  The arrival date for which the inquiry was made. The default is the current business date.

Nights. The number of nights for which the inquiry was made.

Number of Rooms. The number of rooms for which the inquiry was made. The default is 1 room.

Room Type. Room type that was associated to the reservation. This room type can be modified by selecting the drop down arrow and selecting on from the list of values.

Adults. Number of adults associated to the reservation.

Rate Code. Choose a rate code for this reservation.

Market Code. The market code associated with this inquiry. Select the down arrow to choose from the Market Codes list of values.

Turnaway Code. The turnaway code that applies to this inquiry. The turnaway code usually defines the reason for the turnaway. Codes can be included for both regrets and denials.  Select the down arrow to choose from the Turnaway Codes list of values.

Name. A name is optional. However, when you provide name information, OPERA will record the turnaway statistics (e.g., Arrival and Departure Dates, Number of Rooms, Market Code, and Reason) as part of the guest's profile. (To view the Turnaway Statistics from the guest's profile, select the Turnaways button on the guest profile History tab.) To select a name from the Profile Search screen, select the down arrow. Or, you can enter the name of the guest here. OPERA will display the Profile Search screen so you can either search for a matching existing profile, or create a new profile for the guest.

Comment. Users can enter text providing notes as to why the guest did not make a reservation. Type text in the Comment field. If you desire, select the Comment ellipsis button to expand the comment screen. When you are through, select OK.

Country. Automatically populates when a main profile is selected for the reservation. But if not, select the drop down arrow to display a country from the list of values.

Postal Code. Automatically populates when a main profile is selected. But if not, then type in the postal code for the guest.

Yield Market. Available when the OPX_RAIN2 OPERA 2-Way Exchange for Rainmaker license is active, if the Membership > Yield Market Lookup application function is set to Y, if the Yield Market was populated automatically on the Rate Query or ORS Sales Screen Define Search, then the value is automatically populated in this field and will be sent to Rainmaker. If a value is not received, then the Default Yield Market will be populated. A different Yield Market can be selected from the list of values by clicking on the down arrow.

Note: When the OPX_RAIN2 OPERA 2-Way Exchange for Rainmaker license code is active and the Rates > Yield Market Types application parameter is set to Y, you can configure Yield Market Types, associate them with rate codes, and apply then to rate queries (see Yield Market Types for details). If a Yield Market Types is associated with the rate query that resulted in a turnaway, the Yield Market Types is included in the turnaway statistics table RESORT_TURNAWAY. The YIELD_MARKET_TYPE data element in the business event generated by the turnaway will be the Yield Market Types included in the rate query.
PMS Turnaways

Within PMS, you can access the Turnaways screen from several points:

From the Rate Query screen. The Turnaways screen automatically appears when you close the Rate Query screen without booking or waitlisting a reservation. The Turnaways button is also available from this screen, or the Turnaways option can be selected from the right-click context menu.
From the Detailed Availability screen which is displayed when you select [CTRL+F2].
From the Maximum Availability screen which is displayed when you select [CTRL+F8].
From the Control Panel which is available when you select [SHIFT+F2].
Note: When the OPX_RAIN2 OPERA 2-Way Exchange for Rainmaker license code is active, Regrets and Denial data from PMS or ORS is conveyed via a new module type (RESERVATIONREGRET). All data applicable in the Turnaway screen will be passed in the resulting message including any associated profile data.
PMS Cross-Property Reservation Flow

When using the Reservations > Cross- Selling (F7) feature within PMS, turnaways are handled as follows:

When the Reservations > Turnaways application function is set to Y - If you select End Call prior to receiving a confirmation number, the Turnaway screen is called. Upon completing the Turnaway screen, you are returned to the Main screen with all panels cleared of information. The ability to bypass the Turnaway screen has been disabled if the Reservations > Turnaway application function is active.
ORS Turnaways

When the OPR <version number> ORS license code is active with the Application Settings > Reservations > Functions > Turnaway = Y, the Turnaways screen appears within ORS at the ORS Sales Screens when users select the End Call button before completing the reservation. The information entered by the user during the preliminary reservation process is carried over and displayed in the Turnaway screen fields, including: Property, Arrival Date, Nights, Number of Rooms, Room Type, Adults, Rate Code, Market Code, Name, Country, and Postal Code. See Turnaways Screen description, above. The End Call button can be selected at the ORS Define Search, Rate Availability (corresponding to the property where the rate/room combination was selected), Properties, Profile, and Reservation screens.
ORS Channel Automated Denials and Regrets

Additionally, ORS automatically registers Auto Regrets and Auto Denials based on the type of channel, search criteria, user selection, and availability. This eliminates the need for manual intervention by the reservation agent/user and increases consistency and accuracy in turnaway record-keeping. These Auto Denials and Regrets are stored in the system and can be viewed in reports.

Automated denials and/or regrets are captured by the system for the following channel types when rates and availability (rate/room combinations for a property) are searched for in ORS (either by a user logging into ORS and accessing the ORS Sales Screen or by GDS/ADS/Web Channel users connecting to the ORS database).

Note: Auto Regrets and Auto Denials are not recorded during the modification of an existing reservation.
Channels

Voice (For users searching the ORS Sales Screens) – Regrets and Denials are captured.
GDS  (For Seamless and Next Gen Seamless searching when connected to the ORS database) – Only Denials are captured.
OWS 5.x (For Corporate Website searching when connected to the ORS database) – Only Denials are captured.What Causes Automated Regrets to be Recorded?

Regrets are recorded when rooms are available for the date and rate requested, but no booking is made.

Voice/ORS Sales Screen
The ORS user must select a room/rate combination for a regret to be recorded. The last rate/room combination is recorded. If no rate/room combination is selected, nothing is recorded.

User Sessions - In the ORS application, a user logs in with a unique username and password. ORS recognizes the user’s login information and creates a session. The logged in reservation agent picks up a call from a guest who is inquiring about making a reservation. Between the beginning and end of the call, OPERA searches for one or multiple hotels/dates/rates. Since the system can uniquely identify the user and the session, it is able to determine if one particular availability request resulted in a confirmed booking, or if the user ended the call without committing the booking in the session.
GDS/ADS/Website Channels
Regrets cannot be captured in these channels due to a lack of direct user sessions with the ORS application.

User Sessions - In GDS/ADS/Website Channels, sessions do not exist because the user goes to a web page, a GDS terminal, or Website (OWS 5.x and higher) to access the ORS database. The user is not uniquely identified by ORS; nor does the system know if one particular request resulted in a reservation or if the guest made a reservation with another hotel chain.What Causes Automated Denials to be Recorded?

Automated Denials are captured automatically in channels with no user intervention required. (User sessions are not needed here. Although the system cannot identify the person that is using a GDS or a partner website, it can capture the one request for availability that resulted in one denial due to the rate/room combination/property not being available.) Auto Denials automatically record property-related denials based on search criteria. Denials are recorded when the property or rate/room type combination is not available (sold or closed), such as if the property is sold out (or equivalent restrictions such as MLOS, Leadtime Restriction, etc.) or the combined rate/room type is sold out, or restricted.

The following Auto Denials are registered for both Voice Channel and the GDS/ADS/Web Channels Auto Denials:

PROPCLOSED - Property is closed.
PROPSOLD – Property is sold.
RATECLOSED - Rate code is closed.
RATEROOMCLOSED – Rate Room combination is closed.
ROOMTYPSOLD – Room Type is sold.
CLOSED – OEDS Regional Availability: ALL requested Properties are closed.
RMTYPE – OEDS Detailed Availability: Maximum Occupancy is exceeded.
Voice Channel/ORS Sales Screen
1. When the call ended without booking from any screen in ORS, other than the Rate Availability screen:

PROPCLOSED

The user enters one or multiple properties. If all the properties are closed, then Auto Denial will be registered as PROPCLOSED turnaway code for all properties. If one of the properties is open, then no Auto Denial will be registered.
The user enters one or multiple marketing cities for the search criteria. If all the properties in those cities are closed, then Auto Denial will be registered as PROPCLOSED turnaway code for all properties in that marketing city. If one of the properties is open, then no Auto Denials will be registered.
PROPSOLD

The user enters one or multiple properties and if all the properties are sold, then Auto Denial will be registered as PROPSOLD turnaway code for all properties. If one of the properties is available, then no Auto Denials will be registered.
The user enters one or multiple marketing cities for the search criteria. If all the properties in those cities are sold, then Auto denial will be registered as PROPSOLD turnaway code for all properties in that marketing city. If one of the properties is available, then no Auto Denials will be registered.
RATECLOSED

The user enters one or multiple properties and one or multiple rate codes. If all the entered properties and rate codes are closed, then Auto Denial will be registered as RATECLOSED turnaway code for all property-rate combinations. If one of the property-rate combinations is open, then no Auto Denials will be registered.
2. When the call ended without booking (confirmed or waitlisted) from the Rate Availability screen:

PROPSOLD

The user chooses to end the call and had selected a specific property in the grid that was sold, then Auto Denial will be registered as PROPSOLD turnaway code for the selected property.
RATECLOSED

The user chooses to end the call and had selected a rate code that was closed. Auto Denial will be registered as RATECLOSED turnaway code for the selected property-rate combination.
RATEROOMCLOSED

The user chooses to end the call and had selected a rate-room combination that is closed. Auto Denial will be registered as RATEROOMCLOSED turnaway code for the selected property-rate-room combination.
ROOMTYPSOLD

The user chooses to end the call and had selected a room type that is sold, then Auto Denial will be registered as ROOMTYPSOLD turnaway code for the selected property-room type combination.
GDS/ADS/Web Channels
With Seamless or Next Gen Seamless for GDS, when a Travel Agent inquires about a combination of any of the following, Auto Denials are recorded if any of the following are either Closed or Sold:

ï¿½ Room Type

ï¿½ Rate Code

ï¿½ Property

For Regional Availability search, if five properties (PROP1, PROP2, PROP3, PROP4,PROP5) were included in the search and a single property is Closed or incorrectly submitted by the GDS, a Denial is recorded for all five properties.
Data Capture Events in More Detail

This section provides more detail about the mechanics of how automatic regrets and denial data is captured. A Data Capture Event is defined as a “trigger” that tells the system to record the regrets and denials to the database. The following user events trigger the system to decide if data needs to be captured:

Changing the Property Code
Changing the Rate Display Set
Selecting the Change All button (Rate Availability Screen)
Selecting the End Call button
Selecting the Check button on the Rate Availability Screen (by default if you change the arrival/departure dates or the number of nights you need to select Check before viewing the new availability information).
Voice Channel/ORS Sales Screen
Regrets are recorded when:

The last room/rate combination selected before a data capture event is recorded.
If the user has selected 17 different room/rate combinations without executing a data capture event (described above), only the last room/rate combination will be recorded as a Regret – all other room/rate combinations will be ignored.
If the user selects multiple room/rate combinations, and also triggers multiple data capture events, multiple regrets and denials could be captured on one call.
Denials are captured when:

To search for other properties or other rates, one of the data capture events described earlier is required; therefore, every single individual request that results in a rate/room type combination or property not being available for sale, results in a denial being recorded.
GDS/ADS/Web Channels
GDS - Area/Shopping Search (Next Generation Seamless & Seamless)

Denials are captured when:

A denial is logged on the “shopping” display only if the user asks to see the Closed hotels. The Travel Agent does have the ability to request  “Show me even the Closed hotels.” When this option is executed, a Denial is logged. If the user simply requests general shopping displays, GDS by default shows only Open hotels (although the system has responded to GDS indicating that only Open hotels are displayed, and those not displayed are Closed) nothing is logged as a Denial.
GDS or Websites Powered by a GDS – Hotel- Specific Search

Denials are captured when:

A Travel Agent/Web user has selected to view a specific hotel and asked the system to return the rates and availability for the selected period. This request is sent from the GDS directly to the ORS and the rates and rooms are returned. In this scenario, as the Travel Agent/Web user has selected to verify the specific hotel’s inventory and rates (as opposed to the city’s availability), denials can be captured.
As described previously, since a “session” cannot be established, the system has no way to tie an availability search to an “ignore” or a confirmed booking.  For this reason a “regret” will never be recorded as the system cannot determine if the room/rates that were sent to the user ever resulted in a booking.

A denial will only ever be captured if it is impossible for the user to make a booking due to some restriction, such as the hotel “hard closed”, the rates/rooms requested being unavailable, the inventory being depleted, lead time restrictions not being met, etc.  This is the only way for the system to determine the Data Capture Event and record the Denial.
Websites that Use Availability Bursting

Availability “Bursting” is the process of a website collecting large amounts of availability information from multiple hotels/brands to populate their own website availability database. Popular online websites do this so that when a user asks for all hotels located in Chicago for example, their system does not have to send 1000 requests to the individual ORS’ to determine if the hotel is Open or Closed. By “bursting” they speed up their website while reducing the amount of traffic ORS handles during peak hours.

Once the customer has seen the list of hotels available in a given city, and selects one of the specific hotels from the ORS database, a new availability message is sent to ORS to determine the actual rates/rooms availability at that specific moment.
As described previously, since a “session” cannot be established here, the system has no way to tie an availability search to an “ignore” or a confirmed booking.  For this reason a “regret” (i.e., Property/Product Available) will never be recorded as the system cannot determine if the room/rates that were sent to the user ever resulted in a booking.
A denial will only be captured if it is impossible for the user to make a booking due to some restriction, such as the hotel being “hard closed”, the rates/rooms requested being unavailable, the inventory being depleted, lead time restrictions not being met, etc.  This is the only way for the system to determine the Data Capture Event and record the Denial.Internet Merchant Model Websites Not Powered by Travelweb or a GDS

No denials or regrets are ever recorded for these types of websites, as the availability request is made on the website’s database and not on the ORS database.

The only exception is if the hotel does not participate in the Merchant Model program, i.e. hotel can be pulled up by links to a GDS. For example, if a Hotels.com non-merchant model hotels powered by Travelweb or GDS that shop directly in ORS.
See Also

Rate Query
Waitlist
Detailed Availability
Maximum Availability
Control Panel
Reports
