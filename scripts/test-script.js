// Test script to verify Google Apps Script is working
// Run this in Google Apps Script console

var ContentService = require("ContentService")

function doPost(event) {
  // Simulate handling a form submission
  const data = JSON.parse(event.postData.contents)
  console.log("Received data:", data)

  // For demonstration, just return the data
  return ContentService.createTextOutput(JSON.stringify(data))
}

function testRegistration() {
  // Simulate a form submission
  const testData = {
    timestamp: new Date().toISOString(),
    name: "Test Registration",
    phone: "+91 98765 43210",
    email: "test@networkinaction.com",
    companyName: "Test Company Ltd",
    businessCategory: "Technology",
    invitedBy: "Test Referrer",
  }

  // Create mock event object
  const mockEvent = {
    postData: {
      contents: JSON.stringify(testData),
    },
  }

  // Call the doPost function
  const result = doPost(mockEvent)
  console.log("Test result:", result.getContent())

  return result
}

// Test sheet access
function verifySheetAccess() {
  try {
    const SPREADSHEET_ID = "1QLDx7CyF9zG-eZvz0QaLXhJ_JPYYqC_J9A45T2aH3tY"
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet()

    console.log("✅ Sheet access successful!")
    console.log("Sheet name:", sheet.getName())
    console.log("Current rows:", sheet.getLastRow())
    console.log("Current columns:", sheet.getLastColumn())

    return true
  } catch (error) {
    console.error("❌ Sheet access failed:", error)
    return false
  }
}
