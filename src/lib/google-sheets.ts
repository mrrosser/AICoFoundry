import { google } from 'googleapis';

// This is the scope we need to access Google Sheets
const SHEETS_SCOPE = ['https://www.googleapis.com/auth/spreadsheets'];

/**
 * Appends a new row of data to the specified Google Sheet.
 * @param values The array of values to append for the new row.
 */
export async function appendToGoogleSheet(values: any[]) {
  // Ensure all necessary environment variables are present
  if (
    !process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL ||
    !process.env.GOOGLE_PRIVATE_KEY ||
    !process.env.GOOGLE_SHEET_ID ||
    !process.env.GOOGLE_SHEET_NAME
  ) {
    throw new Error('Missing Google Sheets API credentials in environment variables.');
  }

  // Authenticate using the service account credentials
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      // The private key needs to have newlines properly escaped in the .env file
      private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    },
    scopes: SHEETS_SCOPE,
  });

  const sheets = google.sheets({ version: 'v4', auth });

  try {
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: process.env.GOOGLE_SHEET_NAME, // The name of the sheet (tab) within the spreadsheet
      valueInputOption: 'USER_ENTERED', // How the input data should be interpreted
      requestBody: {
        values: [values], // The data to append, wrapped in an array for the row
      },
    });
    return response.data;
  } catch (err) {
    console.error('Error appending data to Google Sheet:', err);
    throw new Error('Failed to update the spreadsheet.');
  }
}
