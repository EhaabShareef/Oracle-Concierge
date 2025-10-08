# OPERA.OCRM_CAMPAIGNS

## Columns
- `CAMPAIGN_ID` (NUMBER) **NOT NULL** – Campaign id the key for the record.
- `RESORT` (VARCHAR2) **NOT NULL** – Property to which this campaign belong to.
- `CAMPAIGN_CODE` (VARCHAR2) **NOT NULL** – Code for the campaign.
- `CAMPAIGN_NAME` (VARCHAR2) – Name of the campaign.
- `CAMPAIGN_DESCRIPTION` (VARCHAR2) – Description for campaign.
- `SEG_ID` (NUMBER) – Internal segment id for the campaign.
- `BEGIN_DATE` (DATE) – Begin date for the campaign.
- `END_DATE` (DATE) – End date for the sampaign.
- `INACTIVE_DATE` (DATE) – Inactive date of the campaign.
- `TYPE` (VARCHAR2) – Type of campaign. Query based or B.E based.
- `CATEGORY` (VARCHAR2) – Category of campaign.
- `OWNER_ID` (NUMBER) – Owner of the campaing.
- `INSERT_USER` (NUMBER) – The user that created the record.
- `INSERT_DATE` (DATE) – The date the record was created.
- `UPDATE_USER` (NUMBER) – The user that modified the record.
- `UPDATE_DATE` (DATE) – The date the record was modified.
- `ESP_CODE` (VARCHAR2) – ESP Code to which this campaign information is send to.
- `APPROVAL_USER_ID` (NUMBER) – Approver user id for the campaign.
- `APPROVAL_DATE` (DATE) – Date the campaign is approved.
- `APPROVAL_STATUS_FLG` (VARCHAR2) – Status flag of approval.
- `EST_TOTAL_COST` (NUMBER) – Estimated total cost.
- `EST_RM_NIGHTS` (NUMBER) – Estimated room nights.
- `EST_RM_REVENUE` (NUMBER) – Estimated room revenue.
- `EST_CAT_REVENUE` (NUMBER) – Estimated revenue.
- `EST_OTHER_REVENUE` (NUMBER) – Estimated others revenue.
- `STATUS_CODE` (VARCHAR2) – Status of the campaign.
- `REQUEST_TYPE_ID` (VARCHAR2) – Request type that need to be generated.
- `GENERATE_ACTIVITY_YN` (VARCHAR2) – Generate activity flag.
- `GENERATE_PROFILE_REQUEST_YN` (VARCHAR2) – Generate profile request.
- `EMAIL_YN_FLG` (VARCHAR2) – Flag to indicate if value of email yn flag. Values are Y (Yes) , N (No) and B (Both).
- `GUEST_PRIV_YN_FLG` (VARCHAR2) – Flag to indicate if value of privacy yn flag. Values are Y (Yes) , N (No) and B (Both).
- `GUEST_PRIV_YN_OPT_IN_FLG` (VARCHAR2) – Flag to indicate if value of privacy opt in yn flag. Values are Y (Yes) , N (No) and B (Both).
- `TASK_INST_ID` (NUMBER) – Task id of the campaign.
- `EXP_FILE_ID` (NUMBER) – File export id for delivery methods.
- `EMAIL_COL_NAME` (VARCHAR2) – Name of the column where email address is stored.
- `EXP_FILE_PROCESS_TYPE` (VARCHAR2) – Process type can be Automatic or Manual.
- `MODULE` (VARCHAR2) – BE module to be consumed by this campaign.
- `ACTION_TYPE` (VARCHAR2) – BE action type to be consumed by this campaign.
- `ACT_PURPOSE` (VARCHAR2) – Description for activity that will be generated.
- `REQ_TYPE` (VARCHAR2) – Request type that will be created from activity.
- `ACT_START_DATE` (DATE) – Start date for activity.
- `ACT_END_DATE` (DATE) – End date for activity.
- `APPROVAL_SUB_DATE` (DATE) – Date the campaign is send for approval.
- `ACT_TYPE` (VARCHAR2) – Activity type that will be generated from the campaign.
- `EMAIL_YN_OPT_IN_FLG` (VARCHAR2) – Flag to indicate if value of email opt in  yn flag. Values are Y (Yes) , N (No) and B (Both).

## Synonyms
- opera (weight 4.789999999999991)

## Relationships
- OPERA.OCRM_CAMPAIGNS.SEG_ID **constraint** OPERA.OCRM_PROFILE_SEG_HDR.SEG_ID (confidence 0.9)
- OPERA.OCRM_OFFERS.CAMPAIGN_ID **constraint** OPERA.OCRM_CAMPAIGNS.CAMPAIGN_ID (confidence 0.9)
- OPERA.OCRM_RESV_STAY_OFFER_LINK.CAMPAIGN_ID **constraint** OPERA.OCRM_CAMPAIGNS.CAMPAIGN_ID (confidence 0.9)
- OPERA.OCRM_CAMPAIGNS.MODULE **constraint** OPERA.ACTION_TYPE.MODULE (confidence 0.9)
- OPERA.OCRM_CAMPAIGNS.ACTION_TYPE **constraint** OPERA.ACTION_TYPE.ACTION_TYPE (confidence 0.9)