# How to Program Cherry Keyboard with Credit Card Swipes

**Topic**: Program Cherry
**Category**: General
**Source**: Program Cherry\General\How to Program Cherry Keyboard with Credit Card Swipes.md
**Generated**: 2025-10-09T10:55:24.641Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: Program Cherry

---

## Documentation Content

# How to Program Cherry Keyboard with Credit Card Swipes

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/how_to_program_cherry_keyboard_with_credit_card_swipes.htm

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
How to Program Cherry Keyboard with Credit Card Swipes

Open any editor (for example, Windows Notepad). This will allow you to see the commands on the screen as they are entered on the keyboard.
Enter the programming mode by pressing and holding the Shift+Ctrl+Alt keys on both sides of the keyboard at the same time for approximately 3 seconds until you hear 2 beeps. Note: in the following steps, you will only use the main keys on the keyboard. Do not use the keys on the number pad, except the Enter key. The letters below are not case sensitive, so you do not need to use the Shift key on the letters; however, you will need to use the Shift key when entering the symbols.
To define Track1 header press V, then 5, then %. Now on the number pad press the Enter key.
To define Track1 terminator press W, then 5, then ?. Now on the number pad press the Enter key.
To define Track2 header press V, then 6, then ;. Now on the number pad press the Enter key.
In this step, you will use the Enter key on both the main keyboard and the number pad. To define Track2 terminator press W, then 6 then ?, then the Enter key on the main keyboard. Now on the number pad press the Enter key.
To exit the programming mode press space bar.
Close Notepad.OPERA Setup

Select Setup>System Configuration>Setup>Credit Card Interface>C C Reader Devices.

Set up the following in the Credit Card Reader Devices window.

C C Reader No

Description

 

 

1

Cherry Keyboards

Track 2 Separator

;

 

 

Name Separator

^

 

 

Expy Date Start Character

=

 

 

End Of Track Separator

?

Select Save>Close.
General Credit Card Interface Parameter Setup

Select Setup>Credit Card Interface>General Parameter.

Set up the following in the Credit Card Reader Devices window.

C C Reader: 1 (Cherry Keyboards)

Time Out: 60

Approval Amt. Cal Method: 2 (Sum(Daily Rate + Amount) (whatever value the property decides on)

Amount/Percentage: 25

Select Ok>Exit.
Workstations Setup

Select Setup>Workstations>Ensure workstation is set up. If so, Edit the workstation setup and mark the CC Reader Attached check box.
Test the Setup

Select an in-house guest and go to the Method of Payment screen.
Enter a Credit Card Type.
Answer the "Attach to Profile? question.
Select Yes to swipe card.
Swipe the credit card. You will hear 2 beeps, and the credit card number and expiration date should appear in their respective fields.
