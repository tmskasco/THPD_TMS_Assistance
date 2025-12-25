function doGet(request) {
  let ssheet = SpreadsheetApp.openByUrl('https://docs.google.com/spreadsheets/d/1SjbrNIHgUcn2mJz19dNShal9vZv6fr7y3UpblUFG-RU/edit?usp=sharing')
  let keyword = request.parameter.keyword;
  let customer_id = request.parameter.customer_id;
  let display_name = request.parameter.p_display_name;
  let channel = request.parameter.p_channel;

  let sheetlog = SpreadsheetApp.openByUrl('https://docs.google.com/spreadsheets/d/1LOUt0yuIXK9udoiSMCZfeNPWQl_sR7kdqknTqnihfZc/edit?gid=0#gid=0');
  let today = new Date();
  let date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
  let time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
  let dateTime = date + ' ' + time;
  let result = {};

  sheetlog.appendRow([dateTime, customer_id, display_name, channel, keyword]);
  result = JSON.stringify(result);
  result.result = "200: ส่งข้อมูลเรียบร้อยครับ"

  return ContentService.createTextOutput(result).setMimeType(ContentService.MimeType.JSON);
}

