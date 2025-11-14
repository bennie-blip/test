# Gmail Mail Merge with Google Apps Script
## Quick Setup Guide

### Step 1: Create Your Google Sheet

1. Go to [Google Sheets](https://sheets.google.com) and create a new spreadsheet
2. Name it "Mail Merge Contacts"
3. Set up these column headers in Row 1:

| A | B | C | D | E | F |
|---|---|---|---|---|---|
| Email | First Name | Company Name | Specific Details | Date Needed | Status |

4. Fill in your contacts. Example row:
   - Email: `info@niseko-flyfishing.com`
   - First Name: `Guide`
   - Company Name: `Niseko Fly Fishing`
   - Specific Details: `November 18 or 19`
   - Date Needed: `November 17-20`
   - Status: *(leave empty - script will update this)*

### Step 2: Add the Script

1. In your Google Sheet, go to **Extensions → Apps Script**
2. Delete any existing code in the editor
3. Copy and paste the entire script from the file `MailMergeScript.gs`
4. Click **Save** (disk icon) and name your project "Mail Merge"
5. Close the Apps Script tab

### Step 3: Run Your Mail Merge

1. Refresh your Google Sheet
2. You'll see a new menu: **📧 Mail Merge**
3. Click **📧 Mail Merge → Send Emails**
4. First time only: Authorize the script when prompted
5. Emails will be sent, and the Status column will update

## Important Notes

- **Test first**: Add your own email as the first row to test
- **Daily limit**: Gmail allows ~100 emails/day for personal accounts (~500 for Google Workspace)
- **Check spam**: Ask recipients to check spam folder if they don't receive emails
- **Customize**: Edit the email template in the script to match your needs

## Customization

### Change Email Subject

Find this line in the script:
```javascript
const subject = `Fly Fishing Guide Availability - ${row[3]}`;
```

### Change Email Body

Edit the `body` variable in the script to customize your message. Use placeholders like `${row[1]}` for data from your columns:
- `${row[0]}` = Email
- `${row[1]}` = First Name
- `${row[2]}` = Company Name
- `${row[3]}` = Specific Details
- `${row[4]}` = Date Needed

### Example: Add a BCC

Add this parameter to `GmailApp.sendEmail()`:
```javascript
GmailApp.sendEmail(email, subject, "", {
  htmlBody: body,
  name: "Bennie Seybold",
  bcc: "bennie3033@gmail.com"  // Add your email here
});
```

## Troubleshooting

### "Authorization Required" Error
- Click the authorization link
- Choose your Google account
- Click "Advanced" → "Go to Mail Merge (unsafe)"
- Click "Allow"

### Emails Not Sending
- Check your Gmail "Sent" folder
- Verify email addresses are correct in the sheet
- Check if you hit the daily sending limit

### Status Column Not Updating
- Make sure column F is labeled "Status"
- Check that the script has permission to edit the sheet

## Advanced Features

### Add Attachments

Modify the `GmailApp.sendEmail()` call:
```javascript
const file = DriveApp.getFileById("FILE_ID_HERE");
GmailApp.sendEmail(email, subject, "", {
  htmlBody: body,
  name: "Bennie Seybold",
  attachments: [file.getAs(MimeType.PDF)]
});
```

### Schedule Sending

Use Google Apps Script triggers:
1. In Apps Script editor: **Triggers** (clock icon)
2. Click **Add Trigger**
3. Choose function: `sendEmails`
4. Set time-based trigger

## Safety Tips

- Always test with your own email first
- Don't send to too many people at once (Gmail may flag as spam)
- Personalize emails to avoid looking like spam
- Include an unsubscribe option if sending marketing emails
- Follow CAN-SPAM Act guidelines if in the US

## Support

If you encounter issues:
1. Check the Google Apps Script execution log: **View → Logs**
2. Review error messages in the Apps Script editor
3. Verify your Google Sheet structure matches the expected format
