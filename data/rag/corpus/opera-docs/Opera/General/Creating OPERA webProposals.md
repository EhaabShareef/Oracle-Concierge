# Creating OPERA webProposals

**Topic**: Opera
**Category**: General
**Source**: Opera\General\Creating OPERA webProposals.md
**Generated**: 2025-10-09T10:55:22.772Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Opera

---

## Documentation Content

# Creating OPERA webProposals

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/Creating_OPERA_webProposals.htm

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
Creating OPERA webProposals
Accessing webProposal

For webProposals associated with business blocks, select the webProposal button on the Business Block Options menu. (Available when the user has the BLOCKS > WEBPROPOSAL permission granted.) Refer to
For webProposals associated with transient sales (webProposals without a physical business block), select the webProp button on the Activities screen. The application parameter Activities > Transient webProposal must be active and the user must have the permission ACTIVITY > WEBPROPOSAL TRANSIENT. To set up a transient sales webProposal, refer to
Note: Refer to the help features integrated into the webProposal product screens for assistance in preparing proposals and using other webProposal features.

webProposal active proposals, archived proposals, and webProposal Sitemanager is also available.

webProposal active proposals are available when the user has the permission BLOCKS > WEBPROPOSAL. Accessed through Sales and Catering > Business Management > webProposal > Active or PMS > Reservations > Blocks > webProposal > Active.
webProposal archived proposals are available when the user has BLOCKS > WEBPROPOSAL permission granted. Accessed through Sales and Catering > Business Management > webProposal > Archived or PMS > Reservations > Blocks > webProposal > Archived.
The webProposal Sitemanager is accessed through Configuration > Reservations > webProposal Sitemanager. Available when the user has WEBPROPOSAL SITEMANAGER permission granted.Configuring webProposal Templates

Select the proposal template to use and webProposal automatically assembles a new proposal by pulling up-to-the-minute client and contact information, sleeping room requirements, meeting facilities needs, catering specs and other details for the selected business block directly from your OPERA database. Proposals are sent to clients via email as a URL link to an HTML format presentation and/or as a PDF document. webProposal is provided as a hosted service that is maintained by the Oracle Data Centers.

webProposal allows you to prepare multiple distinct, branded proposal templates that can be configured for various sized events or designed based on the kinds of business you handle—for example, meetings, weddings, and sales presentations. webProposal includes its own design tools that simplify designing customized proposal templates.  (For an additional charge, Oracle designers can be contracted to work with your staff to set up your templates.) You can incorporate your own logos, hotel photo gallery, video tours, Flash animations, and so on.

You can configure proposal texts such as Introductions  to be displayed in any language. And your template can include standard cover letter/introductory messages and email texts that you can  customize as necessary for each use.
Creating a Proposal

Proposals are easy to create and distribute using webProposal’s step-by-step proposal-building interface. To get started, click on the webProposal button found on any OPERA Business Block Options menu. webProposal is launched in a separate browser window.

First, select the language and proposal template you want to use.

Next, choose the email message that will be sent to the client along with the proposal link. Merge codes allow you to create content that is automatically customized for each client and booking.

Now review the room block and meeting facilities for this proposal. This information is pulled directly from the OPERA database and is refreshed automatically each time you access the proposal. webProposal uses web services to access OPERA and interact with the OPERA database.

The proposal’s Room Grid and Catering Events sections are laid out in an easy-to-read matrix format. The Catering Events section lets you pick either a regular or detailed view of the event features. The detailed presentation includes  booked resources such as menus and AV equipment or decoration items. You may attach customized notes to the Room Grid and Catering Event sections as appropriate.

Note: The room grid data for webProposals is pulled from OPERA under these conditions.
- If the business block is open for pickup, the current grid is sent to webProposal.
- if the business block is not open for pickup and a contract grid exists, the contract grid is sent to webProposal. If no contract grid exists, the original grid is sent to webProposal.

Adding links to web resources and attachments is the next step. You may preconfigure “standard” links to resources such as your hotel web site, web sites of nearby entertainment venues and local attractions, virtual tours of meeting facilities, and so on. Links can also make available attachments that the recipient may wish to print including a sample contract, a rate card, restaurant and catering menus, or hotel brochures. In the finished proposal, links are presented in a convenient “Table of Contents” style format.

A Preview feature lets you review the completed proposal, just as it will look to the client, before it is sent. You can save the proposal and send it to the client later.

Finally, select recipients for the proposal. The business block contact is automatically designated as one recipient, but you may change the default and add others.

Sending the Proposal

When you are ready to submit your proposal, click the Send button. Your personalized email message, which includes a URL link to the client’s proposal, is delivered instantly to your client contacts. A  PDF version of the web proposal  can be included as an email attachment if you wish. webProposal alerts you via email as soon as  your contact has opened the web proposal, and a “Seen” notation is made in the webProposal list of Active Proposals the first time the client views the proposal.  You can follow up with the clients with confidence that they have your proposal in hand.
Active Proposals and Archived Proposals

webProposal’s Active Proposals page helps you track the progress of proposals that are currently “in play.” Active proposal information includes the account name and booking ID; whether the proposal was sent to the contact; the booking status; the property; the date the proposal was sent; the proposal expiration date;  the date when the proposal was first opened by the client; and the name, phone and email address of the client contact. And an archive of completed proposals (proposals that have reached their expiration date – the booking decision date or the catering decision date) is kept for reference in the webProposal Archive.

See Also

Business Block webProposal Tab
OPERA webProposals for Business Blocks
OPERA webProposals for Transient Sales
Activity Types
Activities Screen
