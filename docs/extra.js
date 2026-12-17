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
丟棄原始回覆，等模型恢復再請病人重填。`.split("\n");
const supplements = [
  "把門診拆成掛號、看診、轉診三個畫面。掛號要核對身分，看診要知道資料來源，轉診還要能讓收件院所識別原機構。請指出哪一步需要跨機構對照。",
  '試把身高輸入框留白。Number("") 會得到 0，應先檢查空字串，再用 Number.isFinite 檢查轉型結果。用 Bootstrap 的 col-12 col-md-6 讓兩欄在手機上下排列。',
  "請為「通知住院」、「保留已簽署摘要」、「只取最新身高」各選交換方式。依序可考慮 v2 ADT、CDA 與 FHIR Observation 搜尋。選擇時還要看對端支援能力。",
  "打開 CapabilityStatement.rest.resource，定位 type 為 Patient 的項目。read 與 search-type 分開宣告，支援前者不保證支援姓名查詢。",
  "課堂從飲料訂單元件練習 props 與 emit。換成問卷時，父層傳入題目與目前答案，子層只回傳更新事件。布林題填否時，不能用 if(answer) 過濾，否則 false 會遺失。",
  "比較 Patient.name[0].family 與 Patient.name[0].given[0]。前者是單一字串，後者是名字陣列的第一項。重複欄位即使只有一筆也保留陣列。",
  "依序試讀 Patient/p1、Patient/p1/_history 和 Patient/p1/_history/2。預期分別得到目前資源、歷史 Bundle 和特定版本。版本號應視為不透明字串。",
  "0..* 允許省略或多筆，1..1 僅一筆。另查欄位是否標示修飾性，例如狀態為 entered-in-error 的量測不可直接當成有效結果。",
  "把身高從 175 cm 改為 1.75 m 時，量測項目仍是 8302-2，數值和單位要同時轉換。若只改 display，機器讀到的單位仍可能錯誤。",
  "複合擴充的外層用 extension 陣列容納子項，不可在同一層又填 valueString。可先找 url，再查 StructureDefinition 的允許位置與值型別。",
  "建立文件時還要確認 Bundle.identifier、timestamp 與文件引用內容。交易則把 request.method、request.url 放在每筆 entry 中，送到伺服器基址後逐項讀 response.location。",
  "課堂先 npm init -y，再用 Express 接收 JSON。代理應固定上游基址並限定路由。實驗室先 PUT 把 active 改為 false，再 PATCH 改回 true，比對其他欄位。",
  "Patient?name=Lin&gender=female 合併兩個篩選條件。翻頁請沿 Bundle.link 中 relation 為 next 的網址走。使用 include 時要分辨 search.mode 是 match 或 include。",
  "依 C1-7 先建立 Organization，再讓 Location.managingOrganization 和 Patient.managingOrganization 分別指向它。診間與病人共同隸屬診所，不代表病人目前就在該診間。",
  "期末案例先排預約，報到後建立 Encounter，診斷另建 Condition。查歷史診斷時先確認 subject，再看 encounter 是否屬於本次就醫。",
  "試將身高與體重放進同一份報告，保留兩個 Observation 的 id。報告 result 應包含兩個 Reference，讓後續系統仍能各自查詢。",
  "MedicationRequest.intent 用來區別提案、計畫或正式醫囑。讀到 status 為 cancelled 時，不能沿用原開立時間推論目前仍在用藥。",
  "把請求、執行、結果分成三欄。若只有請求卻沒有結果，還需追查是否取消或等待回報，不能直接解讀為檢查正常。",
  "長照個案若同時有病歷號和機構案號，先用 identifier.system 區分切片，再分別限制次數。只把 identifier 改成 2..* 仍可能收到兩個同類號碼。",
  "由欄位的 Binding 連到 ValueSet。required 要符合指定集合，extensible 有適合概念時要採用，preferred 是建議，example 提供示例。對照表不會自動取代值集驗證。",
  "在 input/fsh 保存規則，在 input/pagecontent 放說明頁，於 sushi-config.yaml 核對 canonical 與依賴。編譯後再核對產出定義與網站顯示的限制。",
  "聯測前記下測試軌指定的套件版本。把同一筆資料分別用基底 R4 與指定 TW Core Profile 驗證，比對多出的錯誤，找出本地規則。",
  "先準備可通過的正例，再移除必填欄位做反例。若兩者都通過，先查是否載入正確套件及指定 Profile，再檢查 issue.expression 指到哪裡。",
  "課堂比較病人自行開啟 App 與醫師從病歷啟動。前者可請求 launch/patient，後者傳回 launch 代碼。無人值守服務另走後端授權，不能把私鑰放進 Vue。",
  "在實驗室切換其他藥品與示範 Statin。前者也會通過 total > 0，顯示原判斷只能示範流程。預取缺漏時不可把未知當作無用藥。",
  "先把 HIS 病歷號對到 Patient.identifier.value，再將就醫的 subject 指向 Patient 的邏輯位置。依序測一人一次、一人兩次、找不到機構三種案例。",
  "試用提示詞「只摘要回饋原文，列出支持句，未提及的資訊填未知」。檢查模型有沒有把等候抱怨改成病情描述。金鑰和請求都留在後端。",
  "A3-8 原專案的 /analyze 呼叫 analyzePatientFeedback，再用 saveToFHIR 寫入 Observation，另有通知流程。此處新增的設計是先保存問卷，分開保存模型草稿與人工確認結果，方便回溯。",
];
