# Membership Card Reader

**Topic**: Membership
**Category**: General
**Source**: Membership\General\Membership Card Reader.md
**Generated**: 2025-10-09T10:55:21.767Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Membership

---

## Documentation Content

# Membership Card Reader

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/membership_reader_2.htm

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
Membership Card Reader

The Membership Card Reader is available in PMS and ORS/OCIS Local configurations by selecting the Reader button from the Membership Type screen (Configuration>Profile>Memberships>Types).

Membership Card No

Format Type. Select the down arrow to choose the Fixed or Variable format type.

Fixed -  Select to enter the start and end position numbers of where to gather the membership card number from. The number entered in the Start Position is always where the membership card number will begin and will always end with the position number entered in the End Position field.
Variable - Select to enter the Start Pattern and End Pattern. (A pattern is the character sequence that signals the start/end of the field). If this format is selected, then the Start pattern that is entered will always be referenced and the position after this set of characters, is where the membership card number will begin. The End Pattern entered will be identified and will stop the membership card number in the position before the character pattern.
Note: The below two fields, Start Search Position and Start Search Pattern, are usually only used when a very complex set of characters and many tracks exist for the content, so you can skip right to the track that you need to.

Start Search Position. Character position where the reader should start searching for the membership card number.

Start Search Pattern. Character sequence that signals the start of the information pattern of the membership card number to be read.

Start Position/Pattern. When Fixed is selected for the Format Type, enter the number of the position where to start reading the membership content. When Variable is selected for the Format Type, enter the character pattern of where to start reading the membership content.

End Position/Pattern. When Fixed is selected for the Format Type, enter the number of the position where to stop reading the membership content. When Variable is selected for the Format Type, enter the character pattern of where to stop reading the membership content.
Membership Card Expiry Date

Format Type. Select the down arrow to choose the Fixed or Variable format type.

Fixed -  Select to enter the start and end position numbers of where to gather the membership card expiration number from. The number entered in the Start Position is always where the membership card expiration number will begin and will always end with the position number entered in the End Position field.
Variable - Select to enter the Start Pattern and End Pattern. (A pattern is the character sequence that signals the start/end of the field). If this format is selected, then the Start pattern that is entered will always be referenced and the position after this set of characters, is where the membership card expiration number will begin. The End Pattern entered will be identified and will stop the membership card expiration number in the position before the character pattern.
Note: The below two fields, Start Search Position and Start Search Pattern, are usually only used when a very complex set of characters and many tracks exist for the content, so you can skip right to the track that you need to.

Start Search Position. Character position where the reader should start searching for the membership card expiration number.

Start Search Pattern. Character sequence that signals the start of the information pattern of the membership card expiration number to be read.

Start Position/Pattern. When Fixed is selected for the Format Type, enter the number of the position where to start reading the membership content. When Variable is selected for the Format Type, enter the character pattern of where to start reading the membership content.

End Position/Pattern. When Fixed is selected for the Format Type, enter the number of the position where to stop reading the membership content. When Variable is selected for the Format Type, enter the character pattern of where to stop reading the membership content.
Test Reader Format

To test the specified format, enter a test membership number in the Test String field and select the Test button. The Position field will number each character position shown in the Content field. The Content field shows the character in the specific field position.  The Result field will show the test results. If the test fails, the error will be displayed in the Error field.
Buttons

Delete. Delete's the membership reader information. Deleting the reader format for the membership card number will also delete the expiry date format.

OK. Saves the information and exits out of the functionality.

Close. Exits out of the membership card reader functionality. If changes were made to the screen, then a prompt is displayed asking if the changes need to be saved or not.

See Also

Membership Types
