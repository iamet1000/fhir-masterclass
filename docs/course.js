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
const lessons =
  `醫院系統如何分工|36 26|Patient|轉診時，掛號與計價由院內系統協調，病歷由臨床端記載。跨院追蹤需要核對身分與紀錄來源。|兩家院所病歷號相同，能直接合併嗎？|不能，先核對發號機構與身分。|HIS=整合院務與臨床作業 EMR=單一機構電子病歷 EHR=跨照護歷程的健康紀錄 DNS=將網域解析為位址
互通性與網頁基礎|26 27 28 29 30 25 31 32|Observation|B1-8 第 3–11 頁以學生成績計算機示範讀取輸入、轉型、計算、分級、顯示結果與偵錯。|兩院都傳 70，為何還不能比較？|缺少測量項目與單位，即使傳輸成功也可能誤讀。|DOM=瀏覽器中的文件節點樹 Bootstrap=提供格線與元件的框架 HTTP=請求與回應協定 Semantic=語意層次
從 HL7 v2 到 FHIR|36|Composition|入院通知常用 v2 的 ADT 訊息，出院摘要可用 CDA 文件。FHIR 能查單筆資料，也能封裝完整文件。|收到 XML 就能判定是 CDA 嗎？|不能，XML 只表達結構，還要查根元素、命名空間與文件規範。|ADT=入出轉院訊息 CDA=臨床文件架構 RIM=HL7版本三參考資訊模型 DICOM=醫學影像交換標準
FHIR 的設計取捨|44 36|CapabilityStatement|先讀伺服器的 GET /metadata，再決定能用哪些資源、搜尋條件與操作。規範定義可能性，部署決定支援範圍。|每台 R4 主機都接受 PATCH 嗎？|不一定，需查 interaction 與 patchFormat。|FHIR=快速健康照護互通資源 REST=以資源介面操作狀態的架構風格 CapabilityStatement=系統能力聲明 R4=本課使用的第四版系列
資源與動態問卷|6 7 2 3 4|QuestionnaireResponse|用 Vue 的 v-for 走訪題目，v-model 保存輸入。依題型組出 answer.valueString 或 valueBoolean，回應以 linkId 對回原題。|題目重新排序後，還能靠索引配答案嗎？|用 linkId 配對並保留巢狀結構，陣列位置會改變。|Questionnaire=問卷定義 QuestionnaireResponse=填答紀錄 Props=父元件傳入資料 Emit=子元件發送事件
JSON、XML 與型別|44 32|Patient|JSON 的 name 即使只有一筆也用陣列。XML 可重複 name 節點，基本值常寫在 value 屬性。|{"active":"false"} 能表示停用嗎？|此處需要布林值 false，雙引號會變成字串。|HumanName=姓名結構 Period=起訖區間 Quantity=帶單位的數量 boolean=真假型別
識別碼與版本追蹤|35 47 37|Patient|Patient/p1 是相對位置。病歷號用 identifier.system 與 value 配對。讀取 Patient/p1/_history/2 可追指定版本。|搬到另一台主機後，p1 仍指同一人嗎？|邏輯 id 受伺服器與資源類型限定，搬移要重建對照。|id=資源邏輯識別碼 Identifier=業務識別碼 Reference=資源參照 versionId=版本識別碼
讀懂欄位限制|41 9|Patient|先看最少與最多出現次數，再讀 IG 對送方及收方的處理義務。遇到修飾元素要確認它如何改變解讀。|0..1 標示 MS 就一定要填嗎？|最少次數仍是零，另依指引確認有值時的義務。|Cardinality=出現次數限制 MustSupport=指引規定的支援義務 Modifier=會改變解讀的元素 Invariant=跨欄位等一致性規則
代碼如何保留語意|34|Observation|量身高時用 LOINC 8302-2 表示項目，UCUM 的 cm 表示單位。CodeableConcept 可容納多個表達同一概念的編碼。|只比較 display 可靠嗎？|翻譯與拼字會變動，應比對 system、code，必要時加版本。|Coding=一組系統與代碼 CodeableConcept=可含多組編碼與文字的概念 LOINC=檢驗與觀察項目編碼 UCUM=機器可讀的單位系統
擴充與修飾擴充|41 10|Patient|長照問卷需要額外屬性時先查既有欄位及擴充。以 url 指定定義，依定義選 value[x] 或子擴充。|不理解 modifierExtension 時能略過嗎？|可能反轉語意，須先處理或停止依賴受影響內容。|Extension=標準擴充容器 modifierExtension=改變語意的擴充 canonical=指向規範資源的標準識別網址 Context=允許使用的情境
Bundle 與出院病摘|38 42 14 15 16|Bundle|文件首筆為 Composition，章節透過 section.entry 指向內容。一起新增病人和就醫時可用 transaction，透過 urn:uuid 串起暫時參照。|有一筆失敗就要全數回復，用哪種？|transaction 保障原子性，batch 的獨立項目可分別成敗。|Composition=臨床文件章節組織 fullUrl=條目的完整識別網址 batch=獨立操作集合 transaction=整組成敗的交易
REST 與後端代理|45 46 39 40 33 0 1 5 8|ServiceRequest|Node.js 用非同步 I/O 等待上游，Express 路由限制可存取的資源。先 GET 完整資料再 PUT，使用 If-Match 防止覆蓋新版本。|await fetch(url) 沒拋錯就代表成功嗎？|404 也可得到 Response，先檢查 ok，204 時跳過 JSON 解析。|NPM=管理套件與腳本 Express=後端路由框架 PATCH=局部修改 PUT=以完整內容更新目標
搜尋與雙向關聯|48 49 58|Observation|Observation?patient=p1&_include=Observation:subject 從量測帶出主體。從 Patient 出發可用 _revinclude=Observation:subject 找回指資料。|搜尋沒有符合結果應預期 404 嗎？|正常搜尋可回 200 與空 searchset，entry 可能省略。|_count=每頁要求的符合筆數 _sort=排序條件 _include=順向包含參照目標 _revinclude=反向包含引用者
人員、病人與機構|35 58|Organization|平安診所管理病人，Patient.managingOrganization 指向診所。醫師與院所的職務關係可獨立建模，診間則有自己的位置。|醫師在兩院執業，怎麼分別記錄？|用 PractitionerRole 分別連到人員與機構，避免複製人員身分。|Patient=接受照護者 Practitioner=醫療人員 Organization=組織機構 Location=實體或服務地點
就醫、診斷與過敏|50|Encounter|王小明預約後報到才產生本次就醫紀錄。診斷連回病人與本次就醫，過敏風險另存以供後續看診使用。|查不到過敏紀錄等於已確認無過敏嗎？|缺漏與明確否認是不同資訊，需確認來源與查詢範圍。|Appointment=預約 Encounter=就醫接觸 Condition=健康問題或診斷 AllergyIntolerance=過敏或不耐風險
身高、體重與報告|50 57|Observation|175 cm 與 70 kg 分別記錄項目、數值、單位與量測時間。報告可透過 result 彙整多筆觀察，保留各自狀態。|報告發布時間能替代採檢時間嗎？|issued 記發布，effective[x] 描述臨床相關時間，兩者可能相隔數日。|Observation=單項觀察或量測 DiagnosticReport=診斷報告 Specimen=檢體 component=觀察內的子項目
處方與實際用藥|50 21|MedicationRequest|醫師開立 Acetaminophen 代表處方意圖。藥局交付與護理給藥是不同事件，病人自述另保留資訊來源。|有處方可以推論病人已服藥嗎？|處方只能證明開立，需查給藥事件或用藥陳述。|Medication=藥品描述 MedicationRequest=用藥請求 MedicationStatement=用藥陳述 MedicationAdministration=給藥事件
從醫囑到照護計畫|50 21|ServiceRequest|量身高的請求指向病人。完成後可在 Observation.basedOn 連回請求，使系統能核對哪張單已有結果。|檢驗單已開立，結果要填在哪裡？|數值放 Observation，請求本身描述要做的服務。|ServiceRequest=服務請求 Procedure=執行處置 CarePlan=照護計畫 Goal=照護目標
長照 Profile 與 FSH|9 10 11|StructureDefinition|先列表整理長照需求，再用 FSH 描述限制。例如 Parent: Patient 搭配 * identifier 1..*。執行 sushi . 後檢查產出。|可以把基底 1..1 放寬為 0..1 嗎？|限制型 Profile 只能縮小允許集合，仍須符合基底。|FSH=撰寫FHIR規範的簡寫語言 SUSHI=編譯FSH的工具 Slicing=依判別條件切分重複欄位 StructureDefinition=結構定義
術語綁定與對照|13 34|ConceptMap|院內碼轉標準碼時，先指定來源與目標系統，再用 $translate 檢查 match 和 equivalence。多個候選要保留供判讀。|對照到較廣概念能無損反推嗎？|多個細項可能共用同一大類，需保留原碼及映射版本。|CodeSystem=定義代碼語意 ValueSet=限定可選概念集合 Binding=欄位與值集的綁定 ConceptMap=概念間的方向性對照
閱讀與發布 IG|12 41 11|ImplementationGuide|從目錄找 Artifacts，確認 Parent 和版本。先讀差異，再看完整規則。SUSHI 產出定義後由 IG Publisher 組成網站。|只讀 Differential 能看到所有繼承欄位嗎？|它聚焦差異，完整展開要看 Snapshot。|IG=實作指引 Differential=相對基底的差異 Snapshot=展開後的結構 Publisher=產製指引網站的工具
TW Core 閱讀實戰|43 56 57|Patient|進入臺灣核心指引，選 Patient，記下 canonical 與版本。展開 identifier 切片，比對 system、次數及綁定，再拿範例驗證。|meta.profile 寫對就代表通過嗎？|這是符合性宣告，還須檢查資料內容及指定套件版本。|Profile=對基底的具體限制 Slice=切分後的一組元素 Discriminator=區分切片的判別條件 Example=示範實例
驗證與聯測腳本|52 53 54 55 56 57 58|OperationOutcome|C1-3 示範讀取與建立資源，C1-4 核對 HTTP 狀態碼與內容。C1-6 說明本機驗證，C1-7 整理交換案例與查詢。|201 是否足以證明聯測通過？|它只表示建立成功，還要核對內容、Profile 與腳本斷言。|Track=聯測主題 TestScript=測試腳本 OperationOutcome=操作診斷報告 severity=問題嚴重度
SMART 啟動與 OAuth|17 18 19 51|Patient|EHR 啟動帶 iss 和 launch，獨立啟動由 App 選主機並請求情境。用授權碼與 PKCE 換取權杖，fhirclient 的 ready() 接手回呼。|登入信箱後就能讀所有病歷嗎？|登入識別身分，讀取仍受核發範圍、病人情境與伺服器政策限制。|iss=啟動來源FHIR基址 scope=請求的權限範圍 PKCE=授權碼交換證明 ClientCredentials=系統身分授權流程
CDS Hooks 建議卡|20 21|ServiceRequest|A3-5 第 6–9 頁以 patient-view 觸發，預取狀態為 active 的 MedicationRequest。範例只檢查筆數，無法據此判定特定藥物。|回傳 create action 就已建單嗎？|卡片是建議，由使用者確認後交給客戶端執行。直接寫入另需授權、去重及稽核。|Discovery=探索服務清單 Prefetch=事先取得的資料 Card=決策支援卡片 Suggestion=可採納的建議
B3 門診期末專題|50 51|Encounter|B3 第 2–4 頁從預約、報到、診斷到量測與處方。兩筆 Observation 的 basedOn 都指向同一張 ServiceRequest。第 5 頁起用 Bootstrap、HTML 和 JavaScript 建立表單。|同一病人回診兩次該建立幾筆就醫？|保留一個病人參照與兩次 Encounter，避免把不同次的量測混在一起。|Mapping=來源到目標的對應 FHIRPath=選取資源元素的運算語言 Chaining=沿參照篩選資料 Bundle=資源集合容器
Gemini 與病人回饋|22 23|Observation|A3-6 討論病人情緒分析的用途與限制。A3-7 第 6–10 頁示範呼叫 Gemini API，更換輸入詞句後觀察輸出。|模型輸出合法 JSON 就能直接存為診斷嗎？|格式不能證明事實，須回查原文、標示不確定性並人工確認。|Prompt=模型任務指令 Hallucination=生成缺乏依據的敘述 Redaction=遮蔽敏感片段 Proxy=代為呼叫上游的服務
A3-8 自動化預診專題|24|Observation|A3-8 第 5–6、9 頁分成寫入和讀取兩條路徑。病人輸入主訴，後端呼叫 Gemini，將分析結果轉成 Observation 存入 HAPI FHIR。醫師開啟病歷時，CDS 服務查詢該病人的紀錄並依範例條件回傳提示卡。|A3-8 中，醫師端如何取得病人端的分析結果？|CDS 服務依病人 ID 查詢已儲存的 Observation，再依條件回傳卡片。|Provenance=資料產生來源 AuditEvent=系統稽核事件 Idempotency=重試不新增額外效果 Timeout=等待超時`
    .split("\n")
    .map((s) => s.split("|"));
