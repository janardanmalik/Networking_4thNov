// Google Apps Script code to handle NIA registration form submissions
// Deploy this as a Web App in Google Apps Script

function doPost(e) {
  try {
    // Your actual Google Sheet ID
    const SPREADSHEET_ID = "1QLDx7CyF9zG-eZvz0QaLXhJ_JPYYqC_J9A45T2aH3tY"
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet()

    // Parse the JSON data
    const data = JSON.parse(e.postData.contents)

    // Check if headers exist, if not create them
    if (sheet.getLastRow() === 0) {
      const headers = ["Timestamp", "Name", "Phone Number", "Email", "Company Name", "Business Category", "Invited By"]
      sheet.getRange(1, 1, 1, headers.length).setValues([headers])

      // Format headers with NIA blue theme
      const headerRange = sheet.getRange(1, 1, 1, headers.length)
      headerRange.setFontWeight("bold")
      headerRange.setBackground("#2563eb") // Blue color
      headerRange.setFontColor("white")
      headerRange.setFontSize(12)
    }

    // Add the new row
    const newRow = [
      new Date(data.timestamp),
      data.name,
      data.phone,
      data.email,
      data.companyName,
      data.businessCategory,
      data.invitedBy || "",
    ]

    sheet.appendRow(newRow)

    // Auto-resize columns for better readability
    sheet.autoResizeColumns(1, 7)

    // Add alternating row colors for better readability
    const lastRow = sheet.getLastRow()
    if (lastRow > 1) {
      const dataRange = sheet.getRange(2, 1, lastRow - 1, 7)
      // Apply alternating colors
      for (let i = 2; i <= lastRow; i++) {
        const rowRange = sheet.getRange(i, 1, 1, 7)
        if (i % 2 === 0) {
          rowRange.setBackground("#f8fafc") // Light blue-gray for even rows
        } else {
          rowRange.setBackground("#ffffff") // White for odd rows
        }
      }
    }

    return ContentService.createTextOutput(
      JSON.stringify({
        success: true,
        message: "Registration successful",
      }),
    ).setMimeType(ContentService.MimeType.JSON)
  } catch (error) {
    console.error("Error processing registration:", error)
    return ContentService.createTextOutput(
      JSON.stringify({
        success: false,
        error: error.toString(),
      }),
    ).setMimeType(ContentService.MimeType.JSON)
  }
}

function doGet() {
  return ContentService.createTextOutput("Network in Action Registration API is running").setMimeType(
    ContentService.MimeType.TEXT,
  )
}

// Test function to verify sheet access
function testSheetAccess() {
  try {
    const SPREADSHEET_ID = "1QLDx7CyF9zG-eZvz0QaLXhJ_JPYYqC_J9A45T2aH3tY"
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet()
    console.log("Sheet name:", sheet.getName())
    console.log("Sheet access successful!")
    return true
  } catch (error) {
    console.error("Sheet access failed:", error)
    return false
  }
}
