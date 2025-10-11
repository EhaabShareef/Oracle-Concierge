# Welcome to OPERA Channel Management (OCM)

**Topic**: Opera
**Category**: Overview
**Source**: Opera\Overview\Welcome to OPERA Channel Management (OCM).md
**Generated**: 2025-10-09T10:55:22.869Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Opera

---

## Documentation Content

# Welcome to OPERA Channel Management (OCM)

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/welcome_to_ocm.htm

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
Welcome to OPERA Channel Management (OCM)

OPERA Channel Management (OCM) is an fully-integrated, full-featured, Web-enabled, scalable product that provides the hospitality industry with a “one-stop” setup point to administer all necessary channel information for a Global Distribution System (GDS), Alternate Distribution System (ADS), or Other Distribution System (ODS).

Built to meet the needs of any size property or property chain, together with the flexibility of adapting to different connectivity options and functionality specific to each electronic distribution channel, OCM is sure to provide any PMS or ORS environment with a simple solution to manage sales through available channels.

OCM includes feature-rich solutions that give your property the ability to maximize electronic distribution chain-wide, and increase daily revenue at every conceivable opportunity. OCM, in conjunction with GWIZ or the legacy GDS interface offers a number of advantages, including:
Selection of Channels

The Channel Setup screen allows selection of any of the major GDS, ADS, or ODS hosts, the Switch that will be used, as well as manual entry of additional Channels.
Pre-loaded Channel Information

To make the initial setup as quick and simple as possible, Channel Setup data for the major GDS hosts and Switches are pre-loaded into the OPERA ORS or PMS systems.
Customization of Channels

Customize Channel functionality right from the front end! Some of the many options you can customize include alternate availability, session control, accepting GDS lower rates, multi-currency use, requiring a corporate ID, using an access code to view and book negotiated rates, and much more.
Independent Use of Channels

Each of the customizations mentioned above can be independently done per channel. Users can decide to use the flexible functionality and return availability sorted by rate or by room. Likewise, hotels may decide (per Channel) to return negotiated rates by means of an incoming negotiated rate code, access code, or corporate ID.
Pre-loaded Error Codes and Marketing Text

New installations have default error codes and marketing text that have been tested on the legacy GDS interface for years. This pre-loaded data allows for “out- of-the-box” use. Both error codes and marketing text can be customized for each Channel, and in even more detail for an individual property!
Complete Setup of all Channels From the Same Screen

All necessary configurations are conveniently located on the same screen. Configurations such as the carrier, amenity codes, currencies, credit cards, error codes, marketing text, rate category, and rate levels can all be set up from a single screen.
Flexible Search Criteria

Search for conversion data per Channel, per property, and per chain, or any combination of Channel, property, and chain.
Easy Conversion Setup

The hierarchical conversion setup is a simple four-step process:

Property conversion.
Rate code conversion.
Room category conversion.
Distribution of rates to rooms. This last step establishes the relationship between a rate and the room types it will be associated with when looking at availability or booking.Faster Setup of Conversion Data

With OCM, there is a tool that allows converting and distributing rates that have been previously setup for use with a hotel. This tool has been designed to vastly reduce the tedious work of entering conversion data.
Accessing Channel Conversion Data

Users can setup a rate and go right into Channel Conversion enabling them to go right back to the starting point without ever having to exit OCM.
Technology

OPERA Channel Management is using Oracle Developer, Oracle Enterprise Server, and Oracle Internet Application Server (IAS). This technology allows for a robust and scalable multi-platform application, produced from the same source code.

Enabling business specific functionality is accomplished through system settings, and front the front-end by using the check-boxes and list of values available in the Channel Setup forms. A single click enables powerful functionality such as alternate availability (part of Next Generation Seamless).
GWIZ

GWIZ (GDS Wizard) is an XML interface that “talks” to the OPERA ORS or PMS database on one side, and to a Channel on the other side. This Channel can be any electronic source of availability and booking messages that can adapt to the XML message schema.

The use of XML (GWIZ) and connecting to the GDS and ADS through Newtrade Technologies® allows for a more direct connection, with the great advantage of having the single point of setup for all data in OPERA. Users send specific "unmapped" marketing and error codes to accommodate each Channel requirement. This technology allows Oracle to offer the same type of connectivity to any source of electronic availability requests and bookings.

GWIZ is designed to run on a Microsoft® 2000 server using IIS. Once the application is installed, basic setup is needed to indicate the location of log files, the database connect string, and application login parameters. Once these three things are setup, GWIZ is ready to go.

OPERA can also connect to the GDS via Pegasus, utilizing the ASCII message structure that is currently part of legacy GDS system. This means that OPERA Channel Management is always ready, regardless of what the client is ready to do, whether connected through Newtrade Technologies® or the Switch.

As mentioned above, OCM, through GWIZ, can connect to any source of availability and bookings. The following messages are supported:

TypeA and TypeB
General Availability
Detail Availability (Rate Rules)
Bookings (New, Modify, and Cancel, with or without session control)
Rate Update Messages
Rate Create for all GDS hosts (through Newtrade Technologies® only)
Availability (Restrictions) Update
Property Information - Create and UpdateMessage Logging

GWIZ offers message logging at normal operation and debug levels. The log files are text based, and in debug mode they register detail information about the transaction that is taking place. This is very useful for troubleshooting purposes. The legacy GDS interface produces logs as well, which are the same in content but uses the Switch company message formatting.
Automatic Rate Update Notifications

OCM and GWIZ have the rate update feature, available through Newtrade®, which would normally require a third-party product. You can eliminate the costs of yet another application, maintenance, and dedicated personnel, since our system automatically notifies GDS hosts about your rate changes as soon as they are updated!

See Also

Understanding the OPERA Channel Management Main Menu
Activating the OCM Functionality
Creating an OCM User

Understanding the OPERA Channel Management Main Menu
