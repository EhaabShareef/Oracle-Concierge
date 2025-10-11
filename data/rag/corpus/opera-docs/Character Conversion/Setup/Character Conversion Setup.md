# Character Conversion Setup

**Topic**: Character Conversion
**Category**: Setup
**Source**: Character Conversion\Setup\Character Conversion Setup.md
**Generated**: 2025-10-09T10:55:16.178Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Character Conversion

---

## Documentation Content

# Character Conversion Setup

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/character_conversion_setup.htm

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
Character Conversion Setup

This functionality is accessed through Configuration>Profiles>External Interface>Character Conversion.  (Available when the General>Auto Alternate Name Translate application parameter is set to Y.) The character conversion setup provides a mapping table to convert one character (single-byte or extended-byte) from one language to another character (either single-byte or extended-byte) in another language. This conversion mapping is necessary for transferring and translating profile names and other guest information originating from a property (or central system) in one country to another property (or central system) in another country having a different character set. Once the character conversion is set up, the profile and guest information originating in a language can be easily translated by the system to another character set. For example, a profile name sent from ORS (English) to a PMS in Hong Kong, will insert in the PMS the profile name from the ORS (English) and also translate it into the double-byte character set (Chinese). A profile name sent from the PMS (Chinese) in Hong Kong to ORS will be inserted in the originating language (double-byte), and will also be translated into the English language for the ORS.

The name of the guest before translation, from the originating language, displays on the Alternate Name screen. This screen appears when the globe icon is selected at the Name field on the Profile Screen. See Alternate Name for more information.

Assumptions

The original database has been created using the Character Set of the locale in which the installation has been done.
The database has used UTF8/Unicode and the local language requirements were handled under Windows 2000 Operating System and the local language input.Application Settings

For the profile information to be translated, after the characters have been mapped, activate the:

Property originating language, called Alternate Name Language, by selecting Property>General>Settings>Alternate Name Language. This is the original, base language the profile name will be translated from. It will appear in the Alternate Name field on the Alternate Name screen, when viewed at another property where translation occurred.
CRO language, called CRO Alternate Name Language, by selecting CRO>General>Settings>CRO Alternate Name Language. This is the original, base language from the originating CRO database. The profile name will be translated from this language. It will appear in the Alternate Name field on the Alternate Name screen, when viewed at a property or CRO where translation occurred.  Character List

At the Character List screen you can search for characters that have been set up, create new character mapping, delete existing mapping, and edit existing mapping. You can also view the ASCII List of Characters for reference.

InText. The character that has been mapped for conversion.

OutText. The resulting character that is converted from the InText character.
Grid

Character. Character that has been mapped for conversion.

Length. Length of the character to be converted.

Bytes. Number of bytes of the character to be converted.

To Converted. The end result of the character conversion.
Buttons

Converted. This button reviews and tests the mapped character conversion. Enter the character that was mapped for conversion and select the Converted button. The resulting, converted character will appear in the OutText field.

New/Edit. The Character List screen appears when you select the New or Edit button from the Character List screen. At this screen, you can either add or edit the character you want to be converted and the resulting converted character.
Character List  - New or Edit

Actual Character. The character you want to be converted.

Converted Character. The resulting character, after conversion.

Length. Length of the actual character.

Bytes. Number of bytes of the actual character to be converted.

Delete. Deletes the highlighted character mapping from the Character List screen.

List ASCII. Displays the ASCII Value and the associated Character Value, along with its length and byte length for reference.
