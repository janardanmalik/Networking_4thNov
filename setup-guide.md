# Network in Action Form - Google Sheets Setup Guide

## Step 1: Your Google Sheet is Ready
✅ **Spreadsheet ID**: `1QLDx7CyF9zG-eZvz0QaLXhJ_JPYYqC_J9A45T2aH3tY`

Your Google Sheet is already created. You can access it at:
https://docs.google.com/spreadsheets/d/1QLDx7CyF9zG-eZvz0QaLXhJ_JPYYqC_J9A45T2aH3tY/edit

## Step 2: Set up Google Apps Script
1. Go to [Google Apps Script](https://script.google.com)
2. Click "New Project"
3. Replace the default code with the code from `scripts/google-apps-script.js`
4. The spreadsheet ID is already configured in the script
5. Save the project with name "NIA Registration Handler"

## Step 3: Deploy the Script as Web App
1. Click "Deploy" → "New deployment"
2. Click the gear icon ⚙️ next to "Type"
3. Select "Web app"
4. Fill in the deployment settings:
   - **Description**: "NIA Registration Form Handler"
   - **Execute as**: "Me"
   - **Who has access**: "Anyone"
5. Click "Deploy"
6. **Copy the Web App URL** (it will look like: `https://script.google.com/macros/s/ABC123.../exec`)

## Step 4: Update the Registration Form
1. In `registration-form.tsx`, find this line:
   \`\`\`javascript
   const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"
   \`\`\`
2. Replace `YOUR_SCRIPT_ID` with your actual Web App URL from Step 3

## Step 5: Test the Integration
1. Fill out the registration form with test data
2. Submit the form
3. Check your Google Sheet - the data should appear automatically
4. The sheet will create headers automatically on first submission

## Expected Sheet Structure
After the first submission, your sheet will have these columns:
- **Timestamp** - When the form was submitted
- **Name** - Full name of registrant
- **Phone Number** - Contact number
- **Email** - Email address
- **Company Name** - Business name
- **Business Category** - Industry type
- **Invited By** - Referrer name (optional)

## Troubleshooting
- Make sure you have edit access to the Google Sheet
- Ensure the Google Apps Script is deployed with "Anyone" access
- Check the Apps Script execution log for any errors
- Verify the Web App URL is correctly set in the form

## Security Note
The form uses `mode: "no-cors"` for cross-origin requests, which is necessary for Google Apps Script integration.
