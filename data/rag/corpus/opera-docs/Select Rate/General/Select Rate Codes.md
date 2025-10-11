# Select Rate Codes

**Topic**: Select Rate
**Category**: General
**Source**: Select Rate\General\Select Rate Codes.md
**Generated**: 2025-10-09T10:55:27.078Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Select Rate

---

## Documentation Content

# Select Rate Codes

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/rate_code_select_blockrates_1.htm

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
Select Rate Codes

When you select the down arrow for the Rate Code field on the Business Block screen Rooms tab, the Rate Codes screen appears. Use this screen to choose the rate codes that apply to the rooms associated with the business block (mark an X in the X column).

If the Blocks>Multi Block Rates application parameter is set to Y, you can select more than one rate code to apply to the business block; one rate code must, however, be chosen as the primary rate code by marking an X in the P column) for the block. When multiple rate codes are selected for the block, the primary rate code will appear (with a yellow background) in the Rate Code field on the Business Block screen Rooms tab. The primary rate code will be used to populate rates on the Room Grid screen for this block, and the primary rate code is auto-populated for new reservations made from the Reservation List screen.  The primary rate code will also be used for forecasting.

Note: If multiple rate codes are associated with the block (the Blocks>Multi Block Rates application parameter is set to Y) this screen is also available when you choose the Select button from the Block Search screen that appears when you choose the down arrow on the Block field for the Rate Query screen. In this case, it allows you to choose from among the rate codes that apply to the business block. In addition, this screen is available (in view-only mode) by selecting the Rate Code indicator lamp from the Block Search screen. This screen is also available when you are setting rate codes for business block shoulder dates using the Shoulder Start and/or Shoulder End fields on the Business Block screen Rooms tab.

Note: When an offsets is selected from the Offsets LOV for a block (available when the Blocks>BUSINESS BLOCK OFFSETS function is set to Y and the user has the Blocks>BLOCK OFFSET EDIT permission), the Rate Codes selection screen displays a Main tab and additional tabs for each offset type that was selected.
- The Main Tab allows you to select the rate codes that will be viewed on the Main Room Grid (Rooms Tab>Grid). When a rate code is selected for the Main Room Grid, it does not apply to offsets.
- The offset tabs display for each offset selected on the Offsets LOV. Select the tab for each offset type and choose one rate code to associate with it. Only one rate code per offset can be selected even if the Blocks>Multi Block Rates application parameter is set to Y. For more information, refer to Business Block Rooms Tab or Quick Business Block Rooms Tab.

To choose a rate code, mark an X in the X column and select the OK button.
Search Criteria

Rate Code. Enter the rate code you want to find.
Grid Fields

X. An X in this column means that you have selected this rate code. When the Blocks>Multi Block Rates application parameter is set to Y you can select multiple rate codes to apply to the business block.

Rate Code. Code that applies to the rate.

Note: BAR and BAR Based Rate Codes are not available for selection on a Business Block or Quick Business Block even if they are attached to a profile as a negotiated rate.

Description. Description of the rate code.

Quot. Cur. Currency in which the rate is quoted, by default, for this rate code.

P. If the Blocks>Multi Block Rates application parameter is set to Y, an X in this column indicates that the rate code is the primary rate code for the business block. The primary rate code will appear on the Business Block screen Rooms tab Rate Code field and on the Room Grid screen for this block and will be used for forecasting. Only one rate code can be selected as the primary rate code. The primary rate code is auto-populated for new reservations made from the Reservation List screen (available when you select the Resv button from the Business Block screen.)

Note: If you close this screen without making a choice, the primary rate code is selected by default.

To select a different rate code as the primary, click in the P column for the rate code you wish to designate as the primary.

Note: When a business block's primary rate code is a dynamic based rate and rooms are configured on the room grid for the block, reservations for the block made using that rate code will have the rate that is stored on the grid. For example, if dynamic based rate code DYNAMIC is set to -20 off the base rate, RACK, which is 100.00, and DYNAMIC is the primary rate code attached to a business block, when rooms are added to the grid for this block a rate of 80.00 will be associated with these rooms.  Thereafter, regardless of whether the offset value for DYNAMIC is changed, reservations created for the block for the DYNAMIC rate (e.g., a new reservation or a reservation created from the Rooming List) will still have a rate amount of 80.00.

C. Visible when the application setting>RATES>LINK CATERING PKG RATE CODE is set to Y and the Catering Package Rate Code is linked to the rate code.

All/Negotiated. By default, when this screen opens, any negotiated rates for the account are shown. Select the All button to display all rate codes. Select the Negotiated button to return to the negotiated rate display. Select the OK button to save your choices.

See Also

Business Block Rooms Tab
