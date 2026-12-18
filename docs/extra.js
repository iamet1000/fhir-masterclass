terms.push(
  ...`Resource=具獨立身分的交換單位
meta=資源中繼資料
lastUpdated=伺服器最後更新時間
_history=查詢版本紀錄的路徑
ETag=回應內容的版本標籤
If-Match=要求版本相符才執行操作
POST=向端點提交內容
GET=讀取或查詢
DELETE=移除指定資源
CRUD=新增讀取更新刪除
JSON=物件與陣列等資料的文字格式
XML=用元素與屬性描述資料的標記語言
URI=統一資源識別符
URL=指出位置的資源識別符
UUID=通用唯一識別碼
searchset=搜尋結果集合
document=以文件形式封裝的集合
entry=集合內的個別條目
request=交易條目的請求資訊
response=交易條目的回應資訊
PractitionerRole=人員在機構中的職務
MedicationDispense=藥品交付紀錄
linkId=問卷題目與回答的對照鍵
valueString=以字串呈現的多型值
valueBoolean=以布林呈現的多型值
required=代碼必須取自指定值集的綁定
extensible=有合適值集概念時須採用的綁定
preferred=鼓勵採用指定值集的綁定
example=僅示範可能選項的綁定
$translate=依概念對照進行轉碼
$validate=檢查資源符合性的操作
Token=代表授權等資訊的權杖
EHR Launch=從病歷系統啟動應用程式
Standalone Launch=由應用程式自行啟動
order-select=選取醫囑時的觸發點
patient-view=查看病人病歷時的觸發點
Action=建議內的具體變更指令
Node.js=伺服端JavaScript執行環境
Vue=響應式介面框架
v-model=表單與狀態雙向綁定
Promise=代表非同步結果的物件
Fetch=網頁發送網路請求的介面
CSS=描述版面與樣式的語言
HTML=網頁結構標記語言`
    .split("\n")
    .map((s, i) => [
      ...s.split("="),
      [
        4, 6, 6, 6, 11, 11, 11, 11, 11, 11, 5, 5, 6, 6, 10, 12, 10, 10, 10, 10,
        13, 16, 4, 4, 4, 19, 19, 19, 19, 19, 22, 23, 23, 23, 24, 24, 24, 11, 4,
        4, 11, 11, 1, 1,
      ][i],
    ]),
);
const wrongAnswers = `可以，只要兩筆病歷號字串完全相同。
只要數值相同，改成同一種 JSON 型別即可。
可以，所有醫療 XML 都是 CDA。
支援 PUT 就一定支援 PATCH。
可以，題目順序就是永久識別碼。
可以，JSON 會自動推斷布林字串。
只要 resourceType 沒改變就能沿用。
MS 會自動把最小次數改為一。
只要用同一種語言顯示就可以。
與一般 extension 一樣直接略過。
使用 batch，失敗時會自動全部回復。
是，fetch 會拒絕所有 HTTP 錯誤。
是，沒查到病人就表示端點不存在。
建立兩筆互不相關的 Practitioner 並刪除機構資訊。
是，空搜尋結果可當成已否認。
可以，兩者都會自動記錄最後更新時間。
可以，active 處方代表已完成給藥。
直接覆寫 ServiceRequest.code 為結果值。
可以，只要在新 IG 重新宣告即可。
可以，將來源和目標欄位互換即可。
可以，它列出所有繼承欄位。
是，伺服器看到網址就能保證內容正確。
是，無須再核對內容或測試腳本。
可以，使用者身分已足以取得完整授權。
是，收到卡片就已寫入伺服器。
只保留最後一次就醫，覆蓋前一次。
可以，通過語法檢查就代表內容可信。
直接從病人瀏覽器的輸入框取得分析結果。`.split("\n");
