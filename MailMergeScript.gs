/**
 * Gmail Mail Merge Script
 * Sends personalized emails from a Google Sheet
 *
 * Setup Instructions:
 * 1. Create a Google Sheet with columns: Email, First Name, Company Name, Specific Details, Date Needed, Status
 * 2. Paste this script in Extensions → Apps Script
 * 3. Save and refresh your sheet
 * 4. Use the "Mail Merge" menu to send emails
 */

// ==================== CONFIGURATION ====================

// Customize your email template here
const EMAIL_CONFIG = {
  senderName: "Bennie Seybold",
  senderEmail: "bennie3033@gmail.com",
  // Set to true to send only to yourself for testing
  testMode: false,
  testEmail: "bennie3033@gmail.com"
};

// ==================== MENU SETUP ====================

/**
 * Creates custom menu when spreadsheet opens
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('📧 Mail Merge')
    .addItem('Send Emails', 'sendEmails')
    .addItem('Test (Send to Myself)', 'sendTestEmail')
    .addSeparator()
    .addItem('Reset Status Column', 'resetStatus')
    .addToUi();
}

// ==================== MAIN FUNCTIONS ====================

/**
 * Main function to send emails to all recipients
 */
function sendEmails() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const dataRange = sheet.getDataRange();
  const data = dataRange.getValues();

  // Skip header row
  const headers = data[0];
  const statusCol = headers.indexOf('Status') + 1;

  if (statusCol === 0) {
    SpreadsheetApp.getUi().alert('Error: Could not find "Status" column. Please add it to your sheet.');
    return;
  }

  let successCount = 0;
  let skipCount = 0;
  let errorCount = 0;

  // Process each row (skip header)
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const email = row[0];
    const status = row[5]; // Status column

    // Skip if already sent
    if (status && status.toString().toLowerCase().includes('sent')) {
      skipCount++;
      continue;
    }

    // Skip if email is empty
    if (!email || email.toString().trim() === '') {
      skipCount++;
      continue;
    }

    try {
      // Test mode: only send to yourself
      const recipientEmail = EMAIL_CONFIG.testMode ? EMAIL_CONFIG.testEmail : email;

      // Send the email
      sendPersonalizedEmail(row, recipientEmail);

      // Update status
      sheet.getRange(i + 1, statusCol).setValue(`Sent ${new Date().toLocaleString()}`);
      successCount++;

      // Add small delay to avoid triggering spam filters
      Utilities.sleep(1000);

    } catch (error) {
      Logger.log(`Error sending to ${email}: ${error}`);
      sheet.getRange(i + 1, statusCol).setValue(`Error: ${error.message}`);
      errorCount++;
    }
  }

  // Show summary
  const message = `Mail Merge Complete!\n\n` +
                  `✅ Sent: ${successCount}\n` +
                  `⏭️ Skipped: ${skipCount}\n` +
                  `❌ Errors: ${errorCount}`;

  SpreadsheetApp.getUi().alert(message);
}

/**
 * Send a test email to yourself
 */
function sendTestEmail() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const data = sheet.getDataRange().getValues();

  if (data.length < 2) {
    SpreadsheetApp.getUi().alert('Please add at least one row of data to test.');
    return;
  }

  // Use first data row for testing
  const testRow = data[1];

  try {
    sendPersonalizedEmail(testRow, EMAIL_CONFIG.testEmail);
    SpreadsheetApp.getUi().alert('✅ Test email sent to ' + EMAIL_CONFIG.testEmail + '\n\nCheck your inbox!');
  } catch (error) {
    SpreadsheetApp.getUi().alert('❌ Error sending test email:\n\n' + error.message);
  }
}

/**
 * Sends a personalized email based on row data
 */
function sendPersonalizedEmail(row, recipientEmail) {
  const firstName = row[1] || 'there';
  const companyName = row[2] || '';
  const specificDetails = row[3] || '';
  const dateNeeded = row[4] || '';

  // Email subject
  const subject = `Fly Fishing Guide Availability - ${specificDetails || dateNeeded}`;

  // Email body (HTML)
  const body = `
    <div style="font-family: Arial, sans-serif; font-size: 14px; line-height: 1.6; color: #333;">
      <p>Hi ${firstName},</p>

      <p>I hope this email finds you well. I'm reaching out to inquire about fly fishing guide availability ${specificDetails ? 'on ' + specificDetails : 'during ' + dateNeeded}.</p>

      <p><strong>About me:</strong></p>
      <ul>
        <li>Intermediate fly fisherman with experience in both freshwater and saltwater</li>
        <li>Comfortable with various casting techniques</li>
        <li>Looking for a memorable fishing experience${companyName ? ' with ' + companyName : ''}</li>
      </ul>

      <p><strong>What I'm looking for:</strong></p>
      <ul>
        <li>Full-day or half-day guided trip</li>
        <li>Recommendations on best locations for the time of year</li>
        <li>Equipment rental if needed (I can bring my own gear if preferred)</li>
        <li>Information about target species</li>
      </ul>

      <p>Could you please let me know:</p>
      <ol>
        <li>Your availability for ${specificDetails || dateNeeded}</li>
        <li>Pricing for guided trips</li>
        <li>What's included in the trip (equipment, transportation, etc.)</li>
        <li>Any other details or recommendations you might have</li>
      </ol>

      <p>I'm flexible with dates and would love to work around your schedule. Looking forward to hearing from you!</p>

      <p>Best regards,</p>
      <p><strong>Bennie Seybold</strong><br>
      Email: <a href="mailto:bennie3033@gmail.com">bennie3033@gmail.com</a></p>

      ${EMAIL_CONFIG.testMode ? '<p style="color: red; border: 2px solid red; padding: 10px;"><strong>TEST MODE:</strong> This email was sent in test mode.</p>' : ''}
    </div>
  `;

  // Plain text version (fallback)
  const plainText = `Hi ${firstName},\n\n` +
                    `I hope this email finds you well. I'm reaching out to inquire about fly fishing guide availability ${specificDetails ? 'on ' + specificDetails : 'during ' + dateNeeded}.\n\n` +
                    `About me:\n` +
                    `- Intermediate fly fisherman with experience in both freshwater and saltwater\n` +
                    `- Comfortable with various casting techniques\n` +
                    `- Looking for a memorable fishing experience${companyName ? ' with ' + companyName : ''}\n\n` +
                    `What I'm looking for:\n` +
                    `- Full-day or half-day guided trip\n` +
                    `- Recommendations on best locations for the time of year\n` +
                    `- Equipment rental if needed\n` +
                    `- Information about target species\n\n` +
                    `Could you please let me know:\n` +
                    `1. Your availability for ${specificDetails || dateNeeded}\n` +
                    `2. Pricing for guided trips\n` +
                    `3. What's included in the trip\n` +
                    `4. Any other details or recommendations\n\n` +
                    `I'm flexible with dates and would love to work around your schedule.\n\n` +
                    `Best regards,\n` +
                    `Bennie Seybold\n` +
                    `bennie3033@gmail.com`;

  // Send email
  GmailApp.sendEmail(recipientEmail, subject, plainText, {
    htmlBody: body,
    name: EMAIL_CONFIG.senderName
  });
}

// ==================== UTILITY FUNCTIONS ====================

/**
 * Resets the Status column for all rows
 */
function resetStatus() {
  const ui = SpreadsheetApp.getUi();
  const response = ui.alert(
    'Reset Status Column',
    'This will clear all "Sent" statuses. Are you sure?',
    ui.ButtonSet.YES_NO
  );

  if (response === ui.Button.YES) {
    const sheet = SpreadsheetApp.getActiveSheet();
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const statusCol = headers.indexOf('Status') + 1;

    if (statusCol === 0) {
      ui.alert('Error: Could not find "Status" column.');
      return;
    }

    // Clear status column (except header)
    const range = sheet.getRange(2, statusCol, sheet.getLastRow() - 1, 1);
    range.clearContent();

    ui.alert('Status column has been reset!');
  }
}

/**
 * Validates email format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
