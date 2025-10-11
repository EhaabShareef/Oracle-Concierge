# About OPERA Comp Accounting and the OPERA Gaming Interface

**Topic**: Opera
**Category**: Data Exchange
**Source**: Opera\Data Exchange\About OPERA Comp Accounting and the OPERA Gaming Interface.md
**Generated**: 2025-10-09T10:55:22.756Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Opera

---

## Documentation Content

# About OPERA Comp Accounting and the OPERA Gaming Interface

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/gaming_about_opera_gaming.htm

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
About OPERA Comp Accounting and the OPERA Gaming Interface

The OPERA Comp Accounting license (OPP_GCA) provides a set of features and enhancements that customize OPERA functionality for comp accounting. OPERA Comp Accounting functionality is integrated into the standard OPERA modules, including Configuration, Reservations, Profiles, Memberships, Cashiering, and AR.

When combined with the OPERA Gaming Interface (such as OPX_GA2, OPX_ACRS, OPX_BALL), OPERA Comp Accounting meets specific comp accounting needs of casinos and gaming resorts that use an external PTS or Patron Tracking System. The comp accounting features enabled by the OPERA Comp Accounting license (OPP_GCA) described here can be used with or without the OPERA Gaming Interface license codes.

The OPERA Gaming Interface offers intelligent connectivity between OPERA and the major casino Patron Tracking Systems. The OPERA Exchange Interface (OXI) provides instant two-way communication between OPERA and the PTS so that the two systems can share information in real time.

The following is a summary of the advantages made possible by OPERA Comp Accounting and the OPERA Gaming Interface.

Improved management of costs related to complimentary goods and services (comps). OPERA Comp Accounting allows properties to provide complimentary goods and services (called "comps" or "comp transactions") to guests by routing selected transaction codes to up to 8 special Billing screen windows called "comp windows." The property specifies which transactions can be comped (including how related taxes should be handled), which staff members (called "authorizers") can approve comps, and the monetary value of the comps they can authorize (per-day and per-instance). Authorizers can also review and evaluate requests for comps that have been submitted via OPERA by other staff members, who themselves might not be authorizers. Upon guest check out, comp transactions that have been posted to any of the comp windows — and, when the OPERA Gaming Interface is active, approved by the casino PTS — can be automatically transferred to special AR accounts that are attached to authorizers, if such accounts have been set up. If no account is attached to the authorizer, the agent selects a payment method to settle the comp charges. If AR accounts are used, comp charges can be handled using OPERA AR features (invoicing, payment management, reminders, statements, etc.) according to the procedures the property has established.

Strict security control over information. OPERA user permissions control who can use specific OPERA Comp Accounting features and capabilities, and OPERA Gaming Interface features and capabilities including dynamic lookup of PTS information that is passed from the PTS to OPERA.  An OPERA user ID and password are required to authorize comps with OPERA Comp Accounting, and to access player gaming statistics with the OPERA Gaming Interface. A journal tracks all OPERA system activity related to comp transactions, including employee ID, date and time.

More efficient and accurate awarding of comps through on-line comp request features and real-time monitoring of guest information. Requests for comp are maintained by OPERA — no vouchers or paper forms are required, so requests cannot be lost or misdirected. When the OPERA Gaming Interface is used with OPERA Comp Accounting, each comp transaction is subject to final approval by the PTS, based on PTS internal validations.

Automatic handling of comp charges to eliminate guesswork and mistakes, and reduce staff workload. Once "comp routing" is set up, OPERA automatically ensures that (only) the selected goods and services are comped. (Comp transactions can also be handled "manually" by authorized staff.) Guest comp consumption can be monitored in real-time. When the OPERA Comp Accounting license (OPP_GCA) is active, for ORS reservations with comp routing for the transaction code configured on the rate code and an advance bill occurs, a CASHIERING business event message is triggered only for transaction amounts greater than $0.00.

Expanded management oversight through on-demand reporting and information displays. OPERA Comp Accounting reporting features provide revenue breakdowns by property-specific comp transaction codes that have been set up to summarize comp transactions by specific outlet or franchise (e.g., restaurant A, restaurant B, grille room, etc.) and/or type of transaction (e.g., food, beverage, food and beverage, room, etc.).

A Comp History can be attached to guest profiles (available via the Profile Options menu). The history shows revenue information related to the guest, categorized into customized comp revenue buckets set up by the property.

Enhanced guest service through faster and more convenient PTS membership enrollment and player card embossing. OPERA Gaming allows seamless enrollment of new players, or lookup of existing players, in the casino PTS prior to guest arrival, during guest check-in, or anytime thereafter. OPERA can also send a message to the PTS to generate a player ID card.

Consistent guest profile information stored in both the PTS and OPERA databases is ensured by OXI communications between the systems when the OPERA Gaming Interface is used.

Note: To enable the OPERA Gaming features, the Comp Accounting license (OPP_GCA) must be active. An OPERA Gaming Interface license code (such as OPX_GA2, OPX_ACRS, OPX_BALL) is required for the connection between OPERA and the PTS.

See Also

Configuring Authorizers

Lookup

Comp Transaction Codes

Comp Journal

Authorizer Limits

Player Snapshots

Requested Comp Routing

Comp Revenue Buckets

Enrollment

Routing Transactions
