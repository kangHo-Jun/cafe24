/**
 * 구글시트 데이터를 JSON으로 반환하는 웹앱
 * 
 * 배포 방법:
 * 1. Google Apps Script (https://script.google.com)에서 새 프로젝트 생성
 * 2. 이 코드를 붙여넣기
 * 3. YOUR_SPREADSHEET_ID를 실제 스프레드시트 ID로 변경
 * 4. 배포 → 새 배포 → 웹 앱 선택
 * 5. 실행 권한: 본인, 액세스 권한: 모든 사용자
 * 6. 배포 후 생성된 URL을 data.html에 붙여넣기
 */

function doGet(e) {
  // ========================================
  // ⚠️ 아래 ID를 본인의 스프레드시트 ID로 변경하세요
  // URL: https://docs.google.com/spreadsheets/d/여기가_ID/edit
  // ========================================
  const SHEET_ID = "1-SrTsYdOjDUXjc76cwfwFs0Nu3PUid9-1nyqX8UJ2Kg";
  const RANGE = "A1:D100";
  
  try {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getActiveSheet();
    const data = sheet.getRange(RANGE).getValues();
    
    // 첫 번째 행은 헤더
    const headers = data[0];
    
    // 데이터 행들 (빈 행 제외)
    const rows = data.slice(1).filter(row => {
      // 모든 셀이 비어있으면 제외
      return row.some(cell => cell !== "" && cell !== null && cell !== undefined);
    });
    
    const response = {
      success: true,
      headers: headers,
      data: rows,
      timestamp: new Date().toISOString()
    };
    
    return ContentService
      .createTextOutput(JSON.stringify(response))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    const errorResponse = {
      success: false,
      error: error.message
    };
    
    return ContentService
      .createTextOutput(JSON.stringify(errorResponse))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
