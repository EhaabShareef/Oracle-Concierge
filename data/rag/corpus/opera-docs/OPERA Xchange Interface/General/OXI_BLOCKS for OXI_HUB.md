# OXI BLOCKS for OXI HUB

**Topic**: OPERA Xchange Interface
**Category**: General
**Source**: OPERA Xchange Interface\General\OXI_BLOCKS for OXI_HUB.md
**Generated**: 2025-10-09T10:55:23.213Z

---

## RAG Configuration

- **Priority**: Highest (1.0) - OPERA Documentation
- **Search Methods**: File-based + Vector search
- **Category**: OPERA User Guide
- **Topic**: OPERA Xchange Interface

---

## Documentation Content

# OXI_BLOCKS for OXI_HUB

**Source URL:** https://docs.oracle.com/cd/E98457_01/opera_5_6_core_help/oxi_blocks_parameters_for_oxi_hub.htm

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
OXI_BLOCKS for OXI_HUB

Block parameters apply if your interface transmits blocks.

Example:  Screen of OXI Group and parameters.

Note: All parameters are set at the global level.
Buttons

Copy. Allows you to set parameters from one global interface to another. You will be prompted with a list of all configured global interfaces. Select the ones that should be copied to and click Save.

Parameter Name

Parameter Values

Direction of transmission where parameter applies.

Parameter Description

Recommended Setting

EXTERNAL LOCKED YN

Y/N

->Direction: Data from external system to OPERA.

The system creating the block can remain the owner of it, which means the block can only be modified by the originating system. Set this parameter to Y if the block created by the external system shall be locked in ORS and cannot be modified by ORS users. Set to N if the block created by the external system shall be fully changeable in ORS.

Set to Y in case blocks are sent two ways and both systems wants to retain ownership of their blocks.

The default setting is Y for OXI-V6, OXI-V7, OXI-OPERA

HANDLE BLOCK SOLD

1) EXT_SYS- >OPERA

2)NONE

3)OPERA- > EXT_SYS

4)TRANSMIT_BOTH_ WAYS

-> Direction: Data from external system to OPERA (EXT_SYS- >OPERA)

Update block sold count from external system when sent to OPERA. This assumes that the external system has all block reservations but OPERA not. In this case we need a sold count update as part of the block messages.

-> Direction: Data both ways between external system and OPERA (NONE)

Block sold counts will not be transmitted between the systems. Use this if both systems transmit full reservations both ways, including block reservations. In this case an additional sold count update in the block message is not necessary.

-> Direction: Data from OPERA to external system (OPERA- >EXT_SYS)

Send block sold counts from OPERA to external system. This assumes that OPERA has all block reservations but external system has not. In this case we need to send a sold count update as part of the block messages.

-> Direction: Data both ways between external system and OPERA (TRANSMIT_BOTH_WAYS)

Update block sold counts from external system when sent to OPERA, and also return sold counts to external system. Use this if block reservations are not transmitted between the systems at all. In this case the block messages must mutually update the sold counts.

Setting depends on the situations described.

The default setting is NONE for OXI-V6, OXI-V7, OXI-OPERA

HANDLE MASTER BLOCKS

Y/N

-> Direction: Data both ways between external system and OPERA

OPERA can convert a single block into a master block, which is used when multiple sub blocks are linked to one block as master. A common scenario for this is a tour series, in which a former single block becomes a master block from which all tour series copies are made. The master block is visibly flagged as such in OPERA and has no inventory. A sub block is linked to a master block through the master block ID. If this parameter is set to Y, OXI will send master blocks in OPERA with the respective flags so that the external system can apply the same logic. Sub blocks are sent with the master block ID and need to be linked properly to the master block in the receiving system again, where the master could have a separate ID. If the external system is not capable of handling master and sub blocks, this parameter should be set to N. In this case OXI sends a block cancel in case a block converts into a master, to make sure that the external system releases the inventory from that block accordingly. All sub blocks in OPERA will be sent as normal single blocks without master block ID to such an external system.

Setting depends on the situations described.

The default setting is N for OXI-V6 andOXI-V7, but ‘Y’ for OXI-OPERA

KEEP BLOCK PACKAGES

Y/N

-> Direction: Data from external system to OPERA.

KEEP_BLOCK_PACKAGES parameter determines how to handle the existing OPERA block packages.

This parameter setting will be significant only when the packages are not received as part of the blocks.

If this parameter is set to Y, then do not full overlay, keep the block packages as-is.

If this parameter is set to N, then full overlay the OPERA block packages with received block packages.

If this parameter is set to Null, then the received allotment entity packages value will gain significance in determining whether to full overlay block packages or to keep them.

 

SPLIT INV DETAILS

Y/N

-> Direction: Data from OPERA to external system.

If Y, OXI will split the block inventory detail message into multiple chunks of size less than 32K. If N, OXI will send the entire inventory detail message to the external system.

Set to Y if typical Block inventory is created with long date ranges and all room types.

The default setting is N for OXI-V6, OXI-V7, OXI-OPERA.

UPL CATERING BLOCKS

Y/N

-> Direction: Data from OPERA to external system

 Blocks can be flagged as Catering in ORS or SFA. Set this parameter to Y to send catering only blocks to the external system. If set to N, catering only blocks will be suppressed from sending to the external system.

The default setting is N for OXI-V6, OXI-V7, OXI-OPERA

UPL DED ONLY

Y/N

-> Direction: Data from OPERA to external system

If the external system does not distinguish between deductible and non-deductible blocks, you may want to suppress non- deductible blocks from sending, as these would affect the other system’s inventory directly and cause inventory imbalances. In such a case you would set this parameter to Y and OXI_HUB will only send deductible blocks. If the external system has a similar concept of handling deductible and non- deductible blocks, you can set this parameter to N and OXI_HUB will send all blocks regardless of their status. In OPERA, the block status code determines whether a block is considered deductible. Check the OPERA block status configuration for further information.

Set to N if external system handles deductible and non-deductible blocks.

Otherwise set to Y. The default setting is N for OXI-V6, OXI-V7, OXI-OPERA

UPL OPEN ONLY

Y/N

-> Direction: Data from OPERA to external system.

If the external system does not have a concept of ‘open for pickup’ blocks, you may want to suppress non-open blocks from sending, as these would still allow pickup in the other system and cause inventory imbalances when a reservation is sent to non-open block in OPERA. In such a case you would set this parameter to Y and OXI_HUB will only send open for pickup blocks. If the external system has a similar concept of open for pickup blocks, you can set this parameter to N and OXI_HUB will send all blocks regardless of their status.  An open for pickup block is defined by its status. Check the OPERA block status configuration for further information.

Setting depends on whether external system has a concept of open/non-open blocks.

The default setting is N for OXI-V6, OXI-V7, OXI-OPERA

WAIT FOR BLOCK EXT REF

Y/N

-> Direction: Data from OPERA to external system.

If a block is created in ORS, OXI_HUB can send the block header first and expect a result message with the external system’s confirmation number. Only once this confirmation is received would OXI_HUB send the block details, as it is now safe to assume that the block details would be accepted by the external system as well. This external confirmation can even be displayed on the block header, ensuring ORS users that they can pickup reservations from a block without problems, as the external system knows the block as well. Set the parameter to Y if block transmissions shall be handled like this. Set the parameter to N if the external system does not return a response, or if it can safely handle block header and details at the same time.

Set to Y to make sure block header is created first before sending block details.

The default setting is Y for OXI-V6, OXI-V7 and N for OXI-OPERA

Note: The Parameter SPLIT INV DETAILS will be available as of version 2.5.1

See Also

OXI_GENERIC
OXI_INVENTORY
OXI_MESSAGES
OXI_MONITOR
OXI_PROFILES
OXI_RATES
OXI_RESERVATIONS
OXI_STAY
