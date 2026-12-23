const urls = [
  "https://hl7.org/fhir/R4/",
  "https://twcore.mohw.gov.tw/ig/twcore/",
  "https://hl7.org/fhir/smart-app-launch/",
  "https://cds-hooks.hl7.org/",
  "https://sandbox.cds-hooks.org/",
  "https://launch.smarthealthit.org/v/r4/fhir",
  "https://validator.dicom.tw/app/",
  "https://github.com/gue0857/fhirfox-course",
  "https://cylab-tw.github.io/fhirfox/scenarios/TWCORE-OPD-001",
  "https://twcat-gazelle.dicom.org.tw/gazelle/testing/test/test/TestInstance.seam?id=285&cid=1164",
  "https://github.com/gue0857/A3-8",
];
const terms = [
  ["HIS", "整合院務與臨床作業", 0],
  ["EMR", "單一機構電子病歷", 0],
  ["EHR", "跨照護歷程的健康紀錄", 0],
  ["Referral", "轉診，將照護需求交給另一位提供者", 0],
  ["DOM", "瀏覽器中的文件節點樹", 1],
  ["Bootstrap", "提供格線與元件的框架", 1],
  ["HTTP", "請求與回應協定", 1],
  ["Semantic", "語意層次", 1],
  ["ADT", "入出轉院訊息", 2],
  ["CDA", "臨床文件架構", 2],
  ["RIM", "HL7版本三參考資訊模型", 2],
  ["HL7 v2", "依事件交換結構化訊息的標準", 2],
  ["FHIR", "快速健康照護互通資源", 3],
  ["REST", "以資源介面操作狀態的架構風格", 3],
  ["CapabilityStatement", "系統能力聲明", 3],
  ["R4", "本課使用的第四版系列", 3],
  ["Questionnaire", "問卷定義", 4],
  ["QuestionnaireResponse", "填答紀錄", 4],
  ["Props", "父元件傳入資料", 4],
  ["Emit", "子元件發送事件", 4],
  ["HumanName", "姓名結構", 5],
  ["Period", "起訖區間", 5],
  ["Quantity", "帶單位的數量", 5],
  ["boolean", "真假型別", 5],
  ["id", "資源邏輯識別碼", 6],
  ["Identifier", "業務識別碼", 6],
  ["Reference", "資源參照", 6],
  ["versionId", "版本識別碼", 6],
  ["Cardinality", "出現次數限制", 7],
  ["MustSupport", "指引規定的支援義務", 7],
  ["Modifier", "會改變解讀的元素", 7],
  ["Invariant", "跨欄位等一致性規則", 7],
  ["Coding", "一組系統與代碼", 8],
  ["CodeableConcept", "可含多組編碼與文字的概念", 8],
  ["LOINC", "檢驗與觀察項目編碼", 8],
  ["UCUM", "機器可讀的單位系統", 8],
  ["Extension", "標準擴充容器", 9],
  ["modifierExtension", "改變語意的擴充", 9],
  ["canonical", "指向規範資源的標準識別網址", 9],
  ["Context", "允許使用的情境", 9],
  ["Composition", "臨床文件章節組織", 10],
  ["fullUrl", "條目的完整識別網址", 10],
  ["batch", "獨立操作集合", 10],
  ["transaction", "整組成敗的交易", 10],
  ["NPM", "管理套件與腳本", 11],
  ["Express", "後端路由框架", 11],
  ["PATCH", "局部修改", 11],
  ["PUT", "以完整內容更新目標", 11],
  ["_count", "每頁要求的符合筆數", 12],
  ["_sort", "排序條件", 12],
  ["_include", "順向包含參照目標", 12],
  ["_revinclude", "反向包含引用者", 12],
  ["Patient", "接受照護者", 13],
  ["Practitioner", "醫療人員", 13],
  ["Organization", "組織機構", 13],
  ["Location", "實體或服務地點", 13],
  ["Appointment", "預約", 14],
  ["Encounter", "就醫接觸", 14],
  ["Condition", "健康問題或診斷", 14],
  ["AllergyIntolerance", "過敏或不耐風險", 14],
  ["Observation", "單項觀察或量測", 15],
  ["DiagnosticReport", "診斷報告", 15],
  ["Specimen", "採集供檢驗的樣本", 15],
  ["component", "觀察內的子項目", 15],
  ["Medication", "藥品描述", 16],
  ["MedicationRequest", "用藥請求", 16],
  ["MedicationStatement", "用藥陳述", 16],
  ["MedicationAdministration", "給藥事件", 16],
  ["ServiceRequest", "服務請求", 17],
  ["Procedure", "執行處置", 17],
  ["CarePlan", "照護計畫", 17],
  ["Goal", "照護目標", 17],
  ["FSH", "撰寫FHIR規範的簡寫語言", 18],
  ["SUSHI", "編譯FSH的工具", 18],
  ["Slicing", "依判別條件切分重複欄位", 18],
  ["StructureDefinition", "結構定義", 18],
  ["CodeSystem", "定義代碼語意", 19],
  ["ValueSet", "限定可選概念集合", 19],
  ["Binding", "欄位與值集的綁定", 19],
  ["ConceptMap", "概念間的方向性對照", 19],
  ["IG", "實作指引", 20],
  ["Differential", "相對基底的差異", 20],
  ["Snapshot", "展開後的結構", 20],
  ["Publisher", "產製指引網站的工具", 20],
  ["Profile", "對基底的具體限制", 21],
  ["Slice", "切分後的一組元素", 21],
  ["Discriminator", "區分切片的判別條件", 21],
  ["Example", "示範實例", 21],
  ["Track", "聯測主題", 22],
  ["TestScript", "測試腳本", 22],
  ["OperationOutcome", "操作診斷報告", 22],
  ["severity", "問題嚴重度", 22],
  ["iss", "啟動來源FHIR基址", 23],
  ["scope", "請求的權限範圍", 23],
  ["PKCE", "授權碼交換證明", 23],
  ["ClientCredentials", "系統身分授權流程", 23],
  ["Discovery", "探索服務清單", 24],
  ["Prefetch", "事先取得的資料", 24],
  ["Card", "決策支援卡片", 24],
  ["Suggestion", "可採納的建議", 24],
  ["Mapping", "來源到目標的對應", 25],
  ["FHIRPath", "選取資源元素的運算語言", 25],
  ["Chaining", "沿參照篩選資料", 12],
  ["Bundle", "資源集合容器", 10],
  ["Prompt", "模型任務指令", 26],
  ["Hallucination", "生成缺乏依據的敘述", 26],
  ["Redaction", "遮蔽敏感片段", 26],
  ["Proxy", "代為呼叫上游的服務", 11],
  ["Provenance", "資料產生來源", 27],
  ["AuditEvent", "系統稽核事件", 27],
  ["Idempotency", "重試不新增額外效果", 27],
  ["Timeout", "等待超時", 27],
  ["Resource", "可獨立識別的交換單位", 3],
  ["meta", "資源中繼資料", 6],
  ["lastUpdated", "伺服器最後更新時間", 6],
  ["_history", "查詢版本紀錄的路徑", 6],
  ["ETag", "回應內容的版本標籤", 11],
  ["If-Match", "要求版本相符才執行操作", 11],
  ["POST", "向端點提交內容", 11],
  ["GET", "讀取或查詢", 11],
  ["DELETE", "移除指定資源", 11],
  ["CRUD", "新增讀取更新刪除", 11],
  ["JSON", "物件與陣列等資料的文字格式", 5],
  ["XML", "用元素與屬性描述資料的標記語言", 5],
  ["URI", "統一資源識別符", 6],
  ["URL", "指出位置的資源識別符", 6],
  ["UUID", "通用唯一識別碼", 10],
  ["searchset", "搜尋結果集合", 12],
  ["document", "以文件形式封裝的集合", 10],
  ["entry", "集合內的個別條目", 10],
  ["request", "交易條目的請求資訊", 10],
  ["response", "交易條目的回應資訊", 10],
  ["PractitionerRole", "人員在機構中的職務", 13],
  ["MedicationDispense", "藥品交付紀錄", 16],
  ["linkId", "問卷題目與回答的對照鍵", 4],
  ["valueString", "以字串呈現的多型值", 4],
  ["valueBoolean", "以布林呈現的多型值", 4],
  ["required", "代碼必須取自指定值集的綁定", 19],
  ["extensible", "有合適值集概念時須採用的綁定", 19],
  ["preferred", "鼓勵採用指定值集的綁定", 19],
  ["example", "僅示範可能選項的綁定", 19],
  ["$translate", "依概念對照進行轉碼", 19],
  ["$validate", "檢查資源符合性的操作", 22],
  ["Token", "代表授權等資訊的權杖", 23],
  ["EHR Launch", "從病歷系統啟動應用程式", 23],
  ["Standalone Launch", "由應用程式自行啟動", 23],
  ["order-select", "選取醫囑時的觸發點", 24],
  ["patient-view", "查看病人病歷時的觸發點", 24],
  ["Action", "建議內的具體變更指令", 24],
  ["Node.js", "伺服端JavaScript執行環境", 11],
  ["Vue", "響應式介面框架", 4],
  ["v-model", "表單與狀態雙向綁定", 4],
  ["Promise", "代表非同步結果的物件", 11],
  ["Fetch", "網頁發送網路請求的介面", 11],
  ["CSS", "描述版面與樣式的語言", 1],
  ["HTML", "網頁結構標記語言", 1],
];
const sourceDecks = [
  [36, 26],
  [26, 27, 28, 29, 30, 25, 31, 32],
  [36],
  [44, 36],
  [6, 7, 2, 3, 4],
  [44, 32],
  [35, 47, 37],
  [41, 9],
  [34],
  [41, 10],
  [38, 42, 14, 15, 16],
  [45, 46, 39, 40, 33, 0, 1, 5, 8],
  [48, 49, 58],
  [35, 58],
  [50],
  [50, 57],
  [50, 21],
  [50, 21],
  [9, 10, 11],
  [13, 34],
  [12, 41, 11],
  [43, 56, 57],
  [52, 53, 54, 55, 56, 57, 58],
  [17, 18, 19, 51],
  [20, 21],
  [50, 51, 58],
  [22, 23, 24],
  [24, 50, 51, 7],
];

// 每段由章名、摘要、圖表形式、逐列內容、案例和延伸說明組成。
// 圖表可用 compare（對照）、steps（步驟）、map（參照）或 time（時間軸）。
const units = [
  ["醫療資訊交換", "從院內作業到跨院共享，釐清交換目的和系統能力。", 0],
  ["FHIR 資料與 API", "把問卷與量測拆成欄位，再讀懂存取、交易與搜尋。", 4],
  ["門診資源串聯", "沿著掛號、看診、檢查與用藥，辨認每筆紀錄的角色。", 13],
  ["規範、實作與聯測", "從業務需求寫出限制，核對臺灣規範並驗證交換結果。", 18],
  ["應用整合與專題", "整合授權、決策支援、資料轉換與 AI 審閱。", 23],
];
const lessons = `HIS、EMR 與 EHR
同一次門診會留下院務、臨床和跨院照護紀錄。分辨這三個層次，能看出資料由誰建立、在哪裡使用。
compare 一次轉診的三個視角
HIS｜醫院資訊系統協調掛號、排程、批價與院內各系統，涵蓋的範圍可包含病歷系統。
EMR｜電子病歷保存院內的主訴、診斷、處方與簽署紀錄，保留當次照護的脈絡。
EHR｜電子健康紀錄著重跨時間、跨照護場域的連續資訊，讓後續照護者追蹤歷程。
平安診所轉往區域醫院
診所送出轉診摘要，醫院完成掛號後調閱摘要。接診醫師需要診斷、用藥和檢查日期，掛號櫃檯只需要完成報到所需的資料。先界定使用者與用途，才能決定交換範圍。
三者的範圍可能重疊。規劃介面時要寫清楚哪一端維護原始紀錄，以及修正後由誰同步。

從網頁輸入到語意互通
能傳送、能解析、能正確解讀，是資料交換的三個層次。少了單位或項目代碼，即使網頁順利顯示數字，也可能讓人誤讀。
steps 體重欄位的資料旅程
輸入｜HTML 標籤描述欄位和單位，CSS 與 Bootstrap 負責版面，JavaScript 透過 DOM 讀取輸入。
檢查｜先排除空白，再轉成數字。用 Number.isFinite 檢查結果，避免空字串被當成零。
傳送｜瀏覽器用 HTTP 送出 JSON。接收端檢查結構、欄位型別和必要資訊，回報處理結果。
解讀｜確認量測項目、數值、單位與時間後，再把同類數據放進趨勢圖。
兩筆同樣寫著 70 的紀錄
第一院傳來體重 70 kg，第二院傳來脈搏每分鐘 70 次。如果程式只存數值，後端就無法從 70 還原原本的項目。將課堂的成績計算機改成量測表單時，應連同欄位意義一起送出。
介面上的「公斤」標籤只供人閱讀。送往下一個系統的資料本身也要帶可辨認的單位。

HL7 v2、v3、CDA 與 FHIR
交換標準各有適合的工作。事件通知重視發生了什麼事，文件保留完整敘事，資源介面則方便程式按需存取。
compare 四種表達方式
HL7 v2｜以訊息片段傳送事件，常見的 ADT 訊息可通知住院、出院或轉床。
HL7 v3｜採模型驅動的設計，從參考資訊模型 RIM 衍生特定交換情境的結構。
CDA｜沿用 v3 的模型基礎，以 XML 臨床文件保留文件表頭、章節、敘事與作者等脈絡。
FHIR｜把臨床概念拆成可參照的資源，可由 REST 查詢、組成文件或依其他模式交換。
住院到出院的三份資料
病房先收到住院事件，出院時病歷室保存完整摘要，回診 App 只取近期血壓。既有系統可以同時使用 v2、CDA 與 FHIR，依每個接收端需要的資訊安排介面。
XML 只是表示格式。辨認 CDA 要檢查 ClinicalDocument 根元素、命名空間和所採文件規範。

FHIR 資源與伺服器能力
FHIR 用 Resource 表達可交換的概念。規範列出可能的互動方式，實際部署支援的功能則記在 CapabilityStatement。
steps 串接前讀取能力聲明
GET /metadata｜取回 CapabilityStatement，先比對 fhirVersion 與支援的 format。本課使用 R4 4.0.1。
rest.resource｜找到伺服器端的 Patient 項目，查它宣告支援的 Profile 與 interaction。
interaction｜read 表示依 id 讀取，search-type 表示對資源類型搜尋。兩者分別宣告。
searchParam｜確認有無 name、identifier 等查詢參數，接著依規範組出請求。
病人清單能讀單筆，卻無法用姓名查找
一台測試主機只列出 read 和 update。App 已經知道 p1 時可讀 Patient/p1，但用姓名搜尋需要另外確認 search-type 和 name。介面可以據此隱藏未支援的操作。
支援 PATCH 還要看 patchFormat。功能已列在能力聲明中，使用者仍須取得相應權限。

動態問卷與填答紀錄
Questionnaire 描述題目與允許的答案型別。QuestionnaireResponse 保存一次填答，讓同一份表單能重複使用並追溯答案來源。
map 從 Vue 元件到 FHIR
Questionnaire.item → Vue｜v-for 依題目產生元件。父層以 props 傳入題型和選項，子層用 emit 傳回變更。
v-model → 填答狀態｜以 linkId 對應答案並保留所在群組。畫面重新排序時，答案仍能找到原題。
item.answer → 回應｜文字題寫入 valueString，布林題寫入 valueBoolean。保存對應的問卷版本以便重現題意。
明確回答「否」與未作答
病人勾選「否」，狀態值是 false。若程式用 if (answer) 決定是否送出，就會把這個有效答案丟掉。在這個單層範例中，應明確檢查 null 或 undefined。
同一群組可重複填寫時，還要保留每次群組的層次。把整份問卷攤平成單一鍵值表會覆蓋重複答案。

JSON、XML 與欄位型別
讀 FHIR 資料時，先看元素型別，再看它能否重複。字串、布林值、物件和陣列在 JSON 中有不同寫法。
compare 同一份 Patient 的三個欄位
active｜boolean。false 表示這份病人紀錄不再使用，字串 "false" 不符合此欄位型別。
name｜可重複的 HumanName。在 JSON 中即使只有一筆仍使用陣列，XML 則可出現多個 name 元素。
family 與 given｜一組姓名中的 family 是單一字串，given 可重複。讀第一個名字用 name[0].given[0]。
從回應取出 Lin 和 Mei
程式先取第一組姓名，再讀姓氏和名字。若要選正式姓名，應依 use 等資訊篩選，陣列第一筆未必就是正式姓名。切換下方格式可以比較兩種寫法。
在 FHIR XML 中，基本型別的值通常放在 value 屬性。傳遞格式改變時，欄位的語意與重複規則仍保留。

識別碼、參照與版本
病歷號指出業務上的身分，資源 id 指出這台主機上的紀錄，Reference 則把不同紀錄連起來。
compare 三種用途與一條版本線
Patient.id｜p1 搭配伺服器基址和 Patient 類型，定位到一份資源。換主機後要重建對照。
identifier｜system 表示發號範圍，value 保存號碼。不同院所都可能使用 0007，前導零也要保留。
subject.reference｜Observation 用 Patient/p1 指向病人。這個相對參照依所在的 FHIR 基址解析。
meta｜versionId 辨認該資源的一版，lastUpdated 記錄伺服器最後更新的時間。
回溯聯絡電話的更正
同一份 Patient 先後存了兩支電話。讀 Patient/p1 取得目前內容，查 _history 取得變更紀錄，再以回傳的版本識別碼讀回更正前的內容。
版本識別碼由伺服器指定，不能假設從 1 起連續遞增。合併跨院資料時仍需依身分比對程序確認本人。

欄位基數、MS 與修飾語意
規範表裡的 Card、MS 和修飾標記回答三件不同的事，分別是出現次數、實作責任和解讀方式。
compare 規範表的判讀順序
Cardinality｜0..1 可省略且最多一筆，1..1 恰好一筆，0..* 可省略或多筆，1..* 至少一筆。
Must Support｜MS 的實作義務由 IG 指定。送方可能要傳出已有資料，收方可能要能儲存或顯示。
isModifier｜這個元素可能改變整筆或上層內容的意義。處理資料前需理解它對當前用途的影響。
Invariant｜額外條件可以跨越多個欄位。單看各欄的基數無法涵蓋所有限制。
趨勢圖排除誤登數據
一筆 Observation 的數值和單位都齊全，但 status 是 entered-in-error。這筆紀錄已標示誤登，不能繼續當成有效量測畫在趨勢圖上。
假設某欄標成 0..1 且有 MS，最小次數仍為零。檢查單筆資料和評估整套系統的支援能力是兩項工作。

Coding、CodeableConcept 與單位
一筆身高紀錄同時包含「量了什麼」和「用什麼單位表示」。前者放在 Observation.code，後者跟著數值放在 valueQuantity。
map 讀懂身高 175 cm
code → 概念｜Observation.code 的型別是 CodeableConcept，可帶文字與多組表達同一概念的 Coding。
coding → 編碼｜一組 Coding 以 system 區分代碼系統，code 放代碼。此處使用 LOINC 的 8302-2 表示身高。
display → 顯示｜顯示名稱方便人讀，會受語言和版本影響。比對時需看編碼系統、代碼及適用版本。
valueQuantity → 數量｜value 是數字 175，unit 供人閱讀，system 和 code 指出可運算的 UCUM 單位 cm。
把 175 cm 換成 1.75 m
兩筆紀錄的項目碼都維持 8302-2。換算時要一起更改數值、顯示單位與單位碼。只把畫面的 cm 改成 m 會使讀者誤解。
FHIR 的基本型別 code 也可以單獨出現，例如 Observation.status 使用 final。判讀時以欄位定義的型別為準。

Extension 與 modifierExtension
核心欄位不足時，先檢索既有擴充。擴充的 url 指出定義，接收端據此判斷可用位置、內容型別和語意。
steps 長照資料的擴充設計
查找｜先查基底欄位，再查 IG 和擴充登錄表，避免同一個概念另外命名。
簡單擴充｜一個值即可表達時，依定義使用 valueBoolean、valueCode 等具體型別。
複合擴充｜需同時傳類別與等級時，用子 extension 分別承載。在同一層只能有子擴充或 value[x] 其中一種。
修飾擴充｜若擴充會改變原意，依其定義放在 modifierExtension。無法理解時，先停止依賴受影響的內容。
長照表單保存成對資訊
課堂的身心障礙手冊範例把類別和等級包在同一個複合擴充內。即使個案有兩組紀錄，每個等級仍能對回正確的類別。
下方網址和代碼均為虛構教學值。實際交換要依採用的 IG 確認擴充定義、綁定與允許的位置。`.split(
  "\n\n",
);

lessons.push(
  ...`Bundle、臨床文件與交易
Bundle.type 決定一組資料該怎麼讀。出院病摘需要保留章節與脈絡，跨資源寫入則要定義每筆操作及失敗時的處理方式。
compare 選擇合適的 Bundle
document｜第一筆必須是 Composition，並帶入文件所需的參照資源。文件 Bundle 還要有 identifier 和 timestamp。
transaction｜每筆 entry.request 指定方法和網址。伺服器必須讓整組都成功，任一操作失敗就全部回復。
batch｜每個請求獨立執行，一筆失敗時其他筆仍可能成功。收到結果後逐筆檢查 response.status。
searchset｜搜尋結果用 entry 容納命中和隨附資源，link 提供翻頁位置。
同一份出院病摘，兩種處理需求
要交付可閱讀的病摘，Composition.section.entry 把檢查章節連到結果。若工作是同時建立新病人和檢查資料，可在交易中讓 Patient 的 fullUrl 使用暫時的 urn:uuid，再讓 Observation.subject.reference 指向同一個值。
交易送到 FHIR 基址。成功後從 transaction-response 各筆的 response.location 取回正式位置，不能沿用暫時識別碼當作病歷號。

REST 操作與後端代理
HTTP 方法和網址一起決定操作。Node.js 後端可透過 Express 限制可用路由，檢查請求和授權後，再將資料送往固定的 FHIR 主機。
compare 一份 Patient 的生命週期
POST /Patient｜建立資源，一般由伺服器配置 id。201 Created 後讀 Location，再查回新紀錄。
GET /Patient/p1｜讀取目前版本並保留 ETag。找不到指定資源時可能收到 404。
PUT /Patient/p1｜提交完整新版本，本文的 id 必須與網址相符。遺漏原有資料可能造成欄位消失。
PATCH /Patient/p1｜只送要修改的部分，格式須符合伺服器支援的補丁類型。
DELETE /Patient/p1｜刪除指定紀錄。204 No Content 沒有本文，程式不應再呼叫 json()。
兩個櫃檯同時改電話
甲讀到版本 7，乙先更新成版本 8。甲把舊版 ETag 放進 If-Match 送出。支援版本檢查的伺服器可回 412。這時應重讀、合併變更，再由使用者確認。
Fetch 收到 404 仍可正常取得 Response。先檢查 ok 和 status，失敗時再讀 OperationOutcome。課堂的 npm init 與 Express 路由可用來建立測試代理。

搜尋、串聯與雙向包含
搜尋先決定哪些資源符合條件，再決定要順帶取回哪些關聯資料。從哪個資源開始查，會改變結果中的主角。
compare 以病人與量測為例
一般篩選｜Patient?name=Lin&gender=female 要求兩個條件都符合。相同參數能否逗號多選，依伺服器支援而定。
Chaining｜Patient?organization.name=Demo 沿著參照查機構名稱，篩出的仍是 Patient。
_include｜搜尋 Observation 時沿 subject 帶出病人。命中的是量測，病人是附帶資料。
_revinclude｜搜尋 Patient 時把引用該病人的 Observation 一併取回。主結果仍是病人。
一頁有三筆 entry，卻只有一位病人
以病人為主查詢，收到一筆 match 病人與兩筆 include 量測。若 Bundle.total 有值，它計算整個搜尋的符合筆數，不能用此頁 entry.length 代替。
_count 用來請求每頁的符合筆數，_sort 指定排序。下一頁沿 link.relation 為 next 的網址讀取。正常空結果也可回 200，entry 可能省略。

病人、醫師、機構與地點
門診資料要能區分接受照護者、提供照護的人、任職關係、負責單位和實際場所。分開建模後，可讓同一位醫師在不同機構執業。
map 平安診所的關係圖
Patient → Organization｜病人資料由診所管理時，managingOrganization 指向該機構。
PractitionerRole → Practitioner｜職務的 practitioner 指向李醫師本人，由人員資源維護跨機構共用的身分。
PractitionerRole → Organization｜同一職務的 organization 指向診所，院內職稱與有效期間可記在這份關係上。
Location → Organization｜診間的 managingOrganization 表示管理單位。Location 可描述實體診間或一類場所。
李醫師週一在診所，週三在醫院
維護一份 Practitioner，另建兩筆 PractitionerRole 連到不同機構。離開其中一院時，結束該職務的有效期間，就能保留在另一院任職的資料。
病人和診間都指向平安診所，只能證明管理關係。要判斷病人當次到哪間診間，還須查就醫紀錄中的地點。

預約、就醫、診斷與過敏
預約描述排程，就醫紀錄描述照護互動。診斷和過敏各有自己的狀態與時間範圍，可能延續到下一次門診。
time 王小明的一次門診
預約｜Appointment 記下預定時段與參與者。取消或未到的排程不能當成完成就診。
報到｜本案例在報到時建立 Encounter，用 subject 指向病人，再連到原預約。系統也可以預建 planned 就醫。
看診｜醫師記錄急性上呼吸道感染，以 Condition.subject 連回病人，encounter 指向本次就醫。
核對過敏｜AllergyIntolerance 描述對特定物質的不良反應風險，連到 patient。保留確認狀態和已知反應。
下週回診延續同一個問題
回診會有新的 Encounter。若醫師追蹤的是同一個持續中的問題，可以沿用既有 Condition 的脈絡。用病人和就醫兩種關係分開查，才看得出歷次差異。
過敏查詢回傳空集合，只表示這次沒有查到符合資料。明確否認、尚未詢問和權限不足要分開處理。

Observation 與 DiagnosticReport
Observation 記錄可獨立解讀的結果，DiagnosticReport 組織一份報告的結果和結論。分開儲存能兼顧單項趨勢與完整報告。
compare 由單項結果讀到報告
獨立量測｜身高 175 cm 和體重 70 kg 各自保留項目、數值、單位、subject 與量測時間，可分別搜尋。
component｜同一次血壓量測的收縮壓與舒張壓可作為同一筆 Observation 下的兩個組成項目。
result｜例如血球計數報告透過 DiagnosticReport.result 參照多筆 Observation，各筆仍有自己的狀態。
時間欄位｜effective[x] 描述臨床相關時間，issued 是這一版本結果可被取得的時間。
採檢、發布與更正
上午 9 點採檢，下午 2 點發布報告，隔天又更正其中一個數值。檢視量測趨勢要保留原檢體（Specimen）的採集脈絡，追查使用者何時看到修正版則需要發布與版本資訊。
報告狀態與各項結果的狀態分開管理。彙整前要讀取參照目標，檢查是否有更正、取消或誤登。

藥品、處方、交付與給藥
藥品描述、醫囑意圖和已發生的行為提供不同證據。整理用藥歷程時，保留每筆紀錄的來源，避免把開立時間當成服用時間。
compare 一種藥品的五種紀錄
Medication｜描述藥品本身，例如成分、劑型和強度。處方也可以直接以編碼概念表示藥品。
MedicationRequest｜記錄醫師的請求，intent 區分提案、計畫或醫囑，status 描述目前狀態。
MedicationDispense｜描述藥局交付的藥品、數量與時間。領藥後仍可能未使用。
MedicationAdministration｜記錄給藥事件。讀取 status 才能分辨已完成、進行中或未執行。
MedicationStatement｜保存病人、家屬或其他來源對用藥的陳述，可補足院外使用情形。
出院後自述沒有服藥
病歷中有 Acetaminophen 處方，藥局已有交付紀錄，病人回診時說自己未服用。三者描述不同的事，應保留交付時間與陳述來源，供照護人員核對。
查 active 的 MedicationRequest 只能篩出符合該狀態的請求。統計實際給藥次數應另外核對給藥紀錄與狀態。

服務請求、處置與照護計畫
以照護目標為起點，可以沿著計畫、請求、執行和結果追蹤一項服務。實際流程依服務種類決定要產生哪些資源。
steps 由計畫追到結果
目標與計畫｜Goal 保存預期成果，CarePlan 組織一段時間的活動、目標和參與者。
提出服務｜ServiceRequest 指明要做的檢查或服務、對象與意圖。檢驗單可由此追蹤。
記錄執行｜Procedure 描述已做或正在做的處置，例如一次內視鏡檢查。單純量測可以直接記錄結果。
回報結果｜Observation.basedOn 可指向原始請求。一張請求可產生多筆結果，報告也可連回請求。
量身高與體重的同一張單
醫師開出一張量測請求 s1，護理師記錄身高 o1 和體重 o2。兩筆結果的 basedOn 都指向 ServiceRequest/s1，subject 皆指向 Patient/p1。
清單中只有身高時，先查體重是否尚未回報、取消或無法取得。未收到結果時不能自行補零。`.split(
    "\n\n",
  ),
);
lessons.push(
  ...`從長照需求寫出 Profile
Profile 用 StructureDefinition 表達特定場景的限制。先把需求翻成可驗證的條件，再用 FSH 描述，才能看出漏掉哪一層。
steps 長照個案的緊急聯絡人
業務條件｜本課假設每位個案至少有一位聯絡人，而且每位聯絡人都要有聯絡方式。
父層基數｜Patient.contact 設為 1..*，確保至少有一筆聯絡人。只限制子欄位無法要求父層出現。
子層基數｜contact.telecom 設為 1..*。若指定必須有電話，還要限定 system 為 phone 的項目，電子郵件也算 telecom。
編譯與檢查｜用 SUSHI 編譯 FHIR Shorthand，查看產出的 differential，再以正例與缺漏反例驗證。
兩個識別碼不保證是兩種識別碼
若業務要求一個病歷號和一個機構案號，只要求 identifier 至少兩筆，仍可能收到兩個病歷號。用 slicing 依判別條件拆成兩組，再分別指定最小次數。
限制型 Profile 只能收緊基底允許的範圍。這裡的長照規則是教學情境，不能直接當成 TW Core 通用要求。

術語綁定與代碼對照
欄位可用的值由 Binding 和 ValueSet 說明，兩個系統之間的轉碼由 ConceptMap 描述。CodeSystem 提供每個代碼的定義。
compare 四種綁定強度
required｜必須用指定值集中的適用代碼表示。CodeableConcept 可另有表達同概念的其他編碼。
extensible｜值集中若有適用概念就必須採用。確實無適用概念時，才依欄位型別和指引處理替代表示。
preferred｜鼓勵採用指定值集，超出此集合不會僅因此違反該綁定。
example｜值集用來示範，不限制實際選碼範圍。
健保內科代碼轉成 SNOMED CT
TW Core 的診療科別對照表將來源字串 02 對到 419192003（Internal medicine）。先保留前導零，再讀來源、目標與對應關係。若使用 $translate，要逐一看 match 及 equivalence。
若多個院內細項都對應同一大類，從大類無法唯一推回原碼。保留原始編碼、對照表版本和轉換方向，才能稽核。

閱讀與發布 Implementation Guide
IG 把適用情境、結構約束、術語和範例組在一起。閱讀時先定版本，再從規範文字走到可執行的定義。
steps 從首頁讀到欄位
首頁與依賴｜記下 IG 的發布版本、基底 FHIR 版本與相依套件。相同網址的不同版本可能帶有不同規則。
Artifacts｜找出目標 StructureDefinition，確認 canonical URL 與 Parent。再看適用對象、用語和角色義務。
Differential｜聚焦相對基底新增或收緊的限制，適合檢查自己寫的規則有沒有生效。
Snapshot｜讀取展開後含繼承欄位的結構。需要確認完整型別、基數和綁定時，從這裡追到定義。
把課堂的長照 Profile 變成可閱讀網站
在 input/fsh 維護規則，input/pagecontent 放說明，sushi-config.yaml 設定識別與依賴。SUSHI 把規則編譯成資源，再由 IG Publisher 整合並產生可瀏覽網站。
Example 是一份具體資料。範例沒出現某欄位，並不表示該欄位被禁止，仍要回到正式定義核對。

TW Core Patient 識別碼切片
以 TW Core 1.0.0 的 Patient 為例，先讀全部識別碼的數量限制，再看不同種類各自的規則。這兩層的最小次數可以不同。
compare 逐層查看 identifier
R4 Patient｜基底的 identifier 為 0..*。只通過基底檢查，仍可能不符合本地 Profile。
TW Core Patient｜整組 identifier 收緊為 1..*，且有 MS 標記。至少要有一筆識別碼。
切片判別｜依 type.coding.system 和 type.coding.code 的值分辨種類。這裡的系統識別「種類代碼表」。
medicalRecord｜病歷號切片是 0..1。若有這個切片，它的 type、system、value 都要出現。外層的 system 識別「發號範圍」。
核對一個病歷號的兩個 system
type.coding.system 指到 v2-0203 代碼表，MR 表示種類是病歷號。identifier.system 則指到發號機構使用的命名空間。把兩者對調，會同時破壞切片判斷與院內查找。
meta.profile 只表達符合性宣告。檢查資料時要載入對應版本的套件，並確認其他欄位和跨欄位規則。

Validator、測試腳本與聯測
聯測的證據包含請求、回應、回讀內容與規範檢查。HTTP 狀態碼只交代這次操作的處理情形。
steps C1 的四階段測試腳本
Setup｜依 Track 確認送收角色、主機基址與 Profile 版本。備妥合成資料，用 POST 建立並記下 Location。
Action｜用指定 id 讀回，或依測試腳本用 identifier 搜尋。保存實際請求、狀態碼和回應本文。
Assert｜比對業務識別碼、參照目標與預期筆數，再透過驗證器或支援的 $validate 檢查指定 Profile。
Teardown｜依測試環境政策清理本次建立的資料。保留測試紀錄，讓下一組可重現流程。
定位一筆看似成功的錯誤
測試主機回傳 201，但指定驗證器顯示 Patient.identifier 最少一筆、實際零筆。先確認套件和 Profile，再沿 OperationOutcome.issue.expression 找欄位，修正後重跑同一份腳本。
severity 分辨問題程度，diagnostics 補充原因。正例通過後，再刻意移除必要欄位，確認反例真的會被攔下。

SMART on FHIR 啟動與授權
SMART 把應用程式帶進病歷情境，OAuth 2.0 控制可存取的範圍。應用程式取得授權後，仍要核對目前的病人與實際核發的權限。
compare 三種啟動情境
EHR Launch｜醫師從病歷系統開啟 App。入口取得 iss 與 launch，App 用 iss 定位 FHIR 服務，將 launch 帶入授權請求。
Standalone Launch｜App 先選擇信任的 FHIR 主機。若需要病人情境，可要求 launch/patient，再由授權端處理選擇。
Backend Services｜無人值守的程式以自身身分取得預先核准的系統權限，使用 Client Credentials 流程。私鑰留在受保護的後端。
授權碼流程中的四個交接點
探索 smart-configuration 後，App 產生 state 與 PKCE challenge。授權端回傳 code，App 核對 state，使用 verifier 換取權杖，再用 Bearer 權杖呼叫受允許的 API。
課堂信箱登入只辨識使用者身分。fhirclient.js 的 ready() 處理授權回呼後，仍需確認情境和 scope，避免沿用上位病人的畫面。

CDS Hooks 事件與建議卡
CDS Hooks 讓病歷系統在工作流程的特定時點呼叫決策支援服務。觸發事件、資料預取、顯示卡片和實際執行是各自獨立的步驟。
steps 從服務探索到採納建議
Discovery｜GET /cds-services 取得服務 id、hook 與 prefetch 範本。課堂 A3-5 的原型用 patient-view，實驗室改用 order-select。
呼叫｜開啟病歷與選取醫囑發生在不同時點。客戶端依 hook 傳入 context，並在可用時提供預取結果。
判斷｜核對病人、藥品編碼與狀態。meds.total 大於零只代表有符合該次查詢的紀錄，無法確認藥品類別。
回傳｜服務可回空 cards，或在卡片附上建議、動作和連結。在本例中，使用者採納後由 EHR 建立草稿。
血脂檢驗草稿的兩種寫入路徑
標準示範把 ServiceRequest 放進 suggestion 的 create action。替代設計是使用者確認後，後端另行授權寫入，再依回傳的 id 讀回。兩條路徑只能選一條，否則可能重複建單。
預取缺漏和查無紀錄要分開處理。示範藥碼與觸發條件只用來學習程式流程，不提供臨床建議。

B3 門診專題與 FHIR FOX 欄位對應
B3 先用 Bootstrap、HTML 與 JavaScript 建立門診表單。延伸到 FHIR FOX 時，HIS 一列資料可能同時描述人、一次就醫和多項測量。轉成 FHIR 前先標出每一欄屬於哪個實體，才能為重複來診的人建立正確關聯。
map 從來源鍵建立參照
病歷號 → Patient｜發號範圍加上病歷號，對應到 identifier。確認身分後保存來源鍵和目標 Patient.id 的對照。
就醫序號 → Encounter｜以來源就醫識別碼區分不同次門診，subject 指向已核定的 Patient。
量測 → Observation｜分別轉換項目碼與單位。subject 指向病人，encounter 指向該列所屬的門診。
報告與處方 → 臨床資源｜報告以 result 收納結果參照，開藥意圖另建 MedicationRequest。沿參照回查來源列。
同一位病人回診兩次
兩列資料同為病歷號 0007，門診序號分別是 V01 與 V02。第一次體重 70 kg，第二次 69 kg。合理產物是一位病人、兩次就醫、兩筆體重，各自保留對應的就醫參照。
沿用課程倉庫由基本資料、生命徵象到整合報告的分級順序。下方為合成的映射示範，未執行外部 FOX 情境。

Gemini 回饋摘要與人工審閱
病人回饋可能同時包含抱怨和肯定。摘要應保留原文證據、指明未提及的資訊，讓審閱者分得出事實與模型推論。
steps 從主訴到可核對的草稿
準備輸入｜課堂使用虛構回饋。後端限定傳出欄位並保管 API 金鑰，瀏覽器只與自己的服務溝通。
設計提示｜把指令與回饋內容分開，指定輸出摘要、支持句和未知項目，限制模型只使用提供的資料。
檢查格式｜解析 JSON，再檢查型別、允許欄位與缺漏值。格式合法只能證明程式可讀取。
核對原文｜確認每個結論有對應文字，檢查遺漏、過度推論和否定詞。草稿保留待審狀態。
「等很久，但說明很清楚」
如果模型只寫「病人非常滿意」，就漏掉等候時間的負面回饋。可追溯的版本同時記錄「對等待不滿」與「肯定說明」，不猜測等了幾分鐘，也不延伸為診斷。
A3-8 課堂還示範情緒與急迫性欄位。模型產生的分數不能當成經臨床驗證的分級結果。

A3-8 自動化預診與故障處理
把病人填答、後端分析和醫師調閱分成可追蹤的事件。驗收時不只看正常流程，也要確認逾時、重送與切換病人時的資料歸屬。
time A3-8 的端到端流程
病人端｜PatientView.vue 收集主訴，交給後端的 /analyze。送出時需要明確的病人情境。
後端｜課堂專案呼叫 analyzePatientFeedback，再由 saveToFHIR 將分析結果寫入 HAPI FHIR 的 Observation。
醫師端｜開啟病歷時觸發 patient-view。服務依病人查詢相關結果，由卡片呈現摘要供人員判讀。
追溯｜補強設計以 Provenance 追蹤衍生內容的來源，AuditEvent 則記錄何時由誰執行了哪些系統操作。
模型逾時仍能找回原始回答
改良版先保存 QuestionnaireResponse，另建待審工作。模型逾時時保留已收件狀態，重試沿用同一份提交識別碼。若醫師已切到別位病人，舊請求的回應不得覆蓋新畫面。
驗收可重送同一份回覆兩次，確認只建立一筆原始紀錄，再模擬分析服務失效，確認人工仍能調閱原文。`.split(
    "\n\n",
  ),
);

const chapters = lessons.map((text, i) => {
  const [title, lead, format, ...parts] = text.split("\n");
  const [kind, ...subtitle] = format.split(" ");
  const [example, story, note] = parts.splice(-3);
  return {
    title,
    lead,
    kind,
    subtitle: subtitle.join(" "),
    rows: parts.map((s) => s.split("｜")),
    example,
    story,
    note,
    decks: sourceDecks[i],
  };
});

// 快讀用短句保留各章最實用的判斷原則，與正文分開維護。
const quickNotes = `掛號和計價看 HIS，院內診療細節看 EMR，跨院追蹤看 EHR。
數字送達只代表傳輸成功。項目、單位與時間齊全，兩端才能比較。
轉床可送 v2 訊息，病歷摘要保留文件脈絡，單筆量測可用 FHIR 查詢。
先讀 /metadata。能依 id 讀取 Patient，未必能以姓名搜尋。
題目看 Questionnaire，答案看 QuestionnaireResponse，用 linkId 配對。false 也是有效答案。
可重複的 name 在 JSON 中一律用陣列。基本型別布林值不加引號。
id 定位資源，identifier 辨別業務身分，reference 連結資料，versionId 辨別版本。
先看次數，再查 MS 的角色義務。使用數值前，別漏看誤登等修飾資訊。
LOINC 說明量測項目，UCUM 指定單位。換算時同步調整數值與單位。
Extension 同一層只能用子擴充或一個值。修飾擴充需要先理解再處理。
文件先放 Composition。全部成敗綁在一起用 transaction，允許各自成功用 batch。
完整更新用 PUT，局部變更用 PATCH。帶舊版 ETag 收到 412 時先重讀。
Chaining 用關聯做篩選，include 帶回額外資料。計算命中筆數時分清兩者。
同一人可有多個職務。用 PractitionerRole 串起醫師、機構和服務地點。
預約和就診分開保存。一次就診可以有多個診斷，一個問題也能持續多次就醫。
報告用 result 指向個別結果。追趨勢看 effective[x]，查發布看 issued。
開藥、交付、給藥和自述是四種證據，時間和狀態各自保留。
一張請求有多筆結果時，每筆結果都可用 basedOn 回指原單。
先要求父層出現，再限制子層。數量管總筆數，切片管各種類別。
CodeSystem 定義概念，ValueSet 決定候選，Binding 限定選用，ConceptMap 負責對照。
找新增限制讀 Differential，查繼承後的完整結構讀 Snapshot。
TW Core 1.0.0 要求至少一筆識別碼。病歷號切片有自己的 0..1 限制。
201 只代表已建立。依 Location 讀回、比對內容，再驗證指定 Profile。
從 EHR 啟動帶入情境，獨立啟動另行取得情境。最後看實際核發的權限。
顯示卡片、採納建議、完成寫入是三個不同時點。
一個病歷號可以對到多次就醫。匯入量測要同時對人和門診。
保留原文、支持句和未知項目，讓審閱者能逐句發現遺漏或臆測。
先收件再分析。重送要查重，切換病人時要擋下過期回應。`.split("\n");
