// 每題依序為章號、題幹、正解、干擾選項、解析。多個正解以「／」分開。
// 編號用章號與題目代號固定，調整顯示順序不會把錯題指向其他題目。
const bank =
  `01a|診所的批價、排程與掛號要由哪一層協調？|HIS|EMR|EHR|HIS 串起院務和臨床作業，單一病歷或長期健康紀錄都不足以管理收費流程。
01b|醫師想調出上週在本院簽署的完整門診病歷，最直接的來源是什麼？|本院 EMR|跨院索引中的機構名單|批價收據|EMR 保存當次臨床紀錄與簽署脈絡。索引提供位置，收據則記載費用。
01c|跨院追蹤多年照護歷程時，哪兩項資訊最有助於判斷紀錄的出處與先後？|來源機構／臨床事件日期|掛號櫃檯編號|下載檔案的檔名排序|EHR 整合多個來源，必須能辨識由哪裡產生以及何時發生，檔名順序無法代表臨床時序。
01d|診所要把轉診資料同時供掛號與接診使用，應先做哪件事？|分別列出兩個角色完成工作所需的欄位|向所有人提供完整病歷|只傳批價代碼|身分核對和診療需要的資訊範圍不同，先釐清用途再決定交換內容。
02a|表單讀到空字串，直接執行 Number("") 會留下什麼風險？|空白被轉成數值 0|自動帶入上一筆量測|瀏覽器保證拋出錯誤|空字串轉為數值後是 0，因此要在轉型前先排除空白。
02b|伺服器讀懂 JSON，卻把每分鐘 70 次存成體重。出錯的是哪一層？|資料語意|網域名稱解析|版面配置|傳輸和解析已完成，項目及單位的意義沒有正確對應。
02c|使用者按送出後，負責讀取 DOM 欄位和執行數值檢查的是什麼？|JavaScript|CSS 樣式表|Bootstrap 格線|JavaScript 能在事件發生時取得欄位值並判斷，格線和樣式處理顯示。
02d|兩端已約定傳送數值和時間，還應一起送出哪兩項才能分辨量測的意義？|量測項目／計量單位|畫面按鈕顏色|輸入框寬度|下游只有收到項目和單位，才有依據決定能否合併趨勢。
03a|院內既有 v2 系統要通知病人轉床，應優先查哪種訊息？|ADT|CDA 文件範本|FHIR searchset|ADT 涵蓋入院、出院及轉床等事件，適合即時通知接收系統。
03b|哪兩項有助於辨認一份 XML 是否符合 CDA？|ClinicalDocument 根元素與命名空間／文件所遵循的規範|檔名含有 report|檔案使用 UTF-8|其他格式也可使用 XML 和 UTF-8，要看實際結構與約束。
03c|HL7 v3 以模型衍生交換結構，課堂所稱的參考資訊模型縮寫是什麼？|RIM|REST|DOM|RIM 用來描述共通資訊概念。DOM 表示網頁文件結構，REST 是架構風格。
03d|既有出院摘要保留完整敘事，新 App 只需近期血壓，哪個方案最合適？|保留原文件，另提供可查詢的 Observation|只讓 App 擷取截圖文字|將每筆血壓包成轉床訊息|完整文件和可搜尋的個別量測服務不同用途，可以同時保留。
04a|初次串接未知的 R4 伺服器，先用哪個請求了解支援能力？|GET /metadata|GET /Patient/metadata|POST /CapabilityStatement|伺服器基址下的 metadata 互動會回傳能力聲明。第二個位置只是在讀特定 Patient。
04b|Patient 的 interaction 僅列 read，已知 p1 時哪個操作有明確支援依據？|GET /Patient/p1|GET /Patient?name=Lin|PATCH /Patient/p1|read 支援按 id 讀取。搜尋和局部修改各有獨立的互動宣告。
04c|開發姓名查詢功能前，應核對 Patient 的哪兩項宣告？|search-type／name 搜尋參數|delete 互動|patchFormat|前者確認類型搜尋，後者確認支援姓名這個條件。
04d|伺服器宣告支援 PATCH，客戶端還要確認哪些資訊才能選擇補丁格式？|patchFormat|病人的 meta.lastUpdated|Bundle.total|patchFormat 描述可接受的補丁表示法，與查詢筆數及修改時間無關。
05a|問卷調整題目順序後，要用哪個欄位把回答對回題目？|linkId|題目陣列位置|題目的顯示字體|linkId 保留題目連結，陣列順序會因重排改變。重複群組還要保留層次。
05b|布林題已回答「否」，下列哪個表示法正確？|{"valueBoolean":false}|{"valueString":"false"}|省略整個答案|布林值 false 是有效回答。用字串會改變型別，省略會失去已回答的資訊。
05c|動態表單要讓父元件傳入題型、子元件回報變更，對應的兩個 Vue 概念是什麼？|props／emit|_include|request.method|props 傳入資料，emit 通知父層。兩者分開後，父層可集中維護填答狀態。
05d|同一份問卷給十人各填一次，最能保留每次回答的是哪種做法？|一份 Questionnaire 配十份 QuestionnaireResponse|直接用最後一人的答案覆蓋題目|把十個回答都改成題目選項|共用題目定義並分開存回覆，可保留不同填答者與各自的結果。
06a|哪段 Patient JSON 同時符合 active 的型別與 name 的重複規則？|{"active":false,"name":[{"family":"Lin"}]}|{"active":"false","name":[{"family":"Lin"}]}|{"active":false,"name":{"family":"Lin"}}|active 要用布林值。name 可重複，因此只有一筆時仍要用陣列。
06b|given 為 ["Mei","Yu"]，讀取 p.name[0].given[1] 得到什麼？|Yu|Mei|整個姓名物件|陣列索引從零開始，第二個名字對應索引 1。
06c|FHIR XML 的布林欄位通常如何表示？|<active value="false"/>|<active>false</active>|<active type="false"/>|FHIR XML 的基本值採用 value 屬性。JSON 則直接使用原生布林值。
06d|要選出正式姓名時，可以直接假設 name[0] 一定是正式姓名嗎？|否|是|順序不保證用途，應檢視 HumanName.use 與可用的時間等資訊。
07a|甲乙兩院的病歷號皆為 0007，識別碼比對時首先要加上哪個欄位？|identifier.system|Patient.active|meta.versionId|system 界定發號範圍。只有 value 相同不足以判定為同一人。
07b|哪段內容讓量測結果指向 Patient/p1？|{"subject":{"reference":"Patient/p1"}}|{"id":"Patient/p1"}|{"status":"p1"}|subject 透過 Reference 表示量測對象，id 則屬於量測自己。
07c|已知資源版本識別碼是 v7，要直接取得那一版應送出哪個請求？|GET /Patient/p1/_history/v7|GET /Patient/p1/_history|GET /Patient/v7|在 _history 後帶版本是 vread。只到 _history 會取回歷史集合。
07d|哪兩個 meta 欄位可用於顯示版本識別與伺服器最後修改時間？|versionId／lastUpdated|given|reference|versionId 辨認版本，lastUpdated 反映系統更新時間。兩者都不能取代真正的量測時間。
08a|某欄位的 Card 為 0..1 且標示 MS，正確解讀為何？|最多一筆，另依 IG 查支援義務|一律必填一筆|可以任意重複|MS 的責任由 IG 界定，不能直接改寫最小次數。
08b|規格要求至少一組聯絡人且可有多組，應選哪個基數？|1..*|0..*|1..1|左側 1 要求存在，右側星號表示沒有固定上限。
08c|Observation.status 是 entered-in-error，趨勢圖應如何處理這筆資料？|排除於有效量測之外|數值存在就照常計入|自動改成 final|誤登狀態改變了解讀方式。直接使用或覆寫狀態都會誤導讀者。
08d|兩個欄位各自都能省略，但聯合規則要求至少填其中一個。要再查哪種規則？|Invariant|語言偏好|顯示名稱|跨欄位限制無法完全靠單一欄位的基數表達，應查看結構定義中的條件。
09a|身高 175 cm 中，哪組代碼描述量測項目本身？|LOINC 8302-2|UCUM cm|status final|LOINC 指出量身高，UCUM 表示公分，final 是結果狀態。
09b|175 cm 轉換為 1.75 m，哪兩處必須反映新單位？|valueQuantity.code／valueQuantity.unit|Observation.status|subject.reference|數值已換算時，機器使用的代碼和人讀的單位也要一致。
09c|一個檢查項目同時有院內碼和標準碼，兩者確實表示相同概念，適合放在哪裡？|同一個 CodeableConcept 的 coding 陣列|同一個 code 字串用空白串接|兩個不同的 subject|每一組 Coding 可保留各自的 system、code 和 display。
09d|兩個系統顯示名稱相同，哪一對欄位是開始比對代碼的依據？|system 和 code|display 和文字長度|id 和 versionId|不同系統可重複使用相同代碼。先確認命名空間和代碼，必要時再核對版本。
10a|新需求出現時，建立專屬 Extension 前應先檢查什麼？|基底欄位與既有擴充|只看畫面有無空位|先換掉 resourceType|優先重用語意相符的定義，讓接收端能以既有規則處理。
10b|同一個 Extension 同時出現子 extension 與 valueString，應如何判讀？|違反同層擴充的互斥規則|只有 valueString 有效|兩者必須同時存在|同層只能選子擴充或一個 value[x]。複合擴充的值在子項裡。
10c|遇到無法理解、且會影響當前處理的 modifierExtension，應如何做？|先停止使用受影響內容，查明定義|刪掉後當原資料正確|當作一般說明文字|修飾擴充可能改變原意，略過可能導致錯誤判讀。
10d|擴充中的 url 主要用來辨認什麼？|擴充定義|病人的照片|伺服器回傳碼|定義記錄語意、可用位置及允許的值型別，須依其規則解讀。
11a|出院病摘打包成 document Bundle，第一個 entry 的資源類型為何？|Composition|Patient|MessageHeader|Composition 組織脈絡與章節，再透過參照串起文件內容。
11b|批次建立互不相依的資源，允許部分成功，應選什麼類型？|batch|transaction|searchset|batch 各項獨立處理，應逐筆讀回結果。transaction 要求整體成功。
11c|同一交易新建 Patient 和 Observation，尚無正式 id 時以哪兩個位置建立關聯？|病人的 entry.fullUrl／量測的 subject.reference|病人的 name.text|量測的 status|交易內可讓兩處使用同一個 urn:uuid，伺服器處理時解析參照。
11d|transaction 中第三項失敗，前兩項應留下什麼變更？|全部回復|只保留第一項|保留前兩項|原子性要求整組成功或整組失敗。若可各自成敗才用 batch。
12a|只想局部修改聯絡電話且伺服器支援此互動，應選哪個方法？|PATCH|DELETE|GET|PATCH 提交修改指令。PUT 需考慮替換整筆資料的影響。
12b|帶舊版 If-Match 更新收到 412，下一步應做什麼？|重讀目前版本並核對差異|移除版本條件強制覆寫|改用 POST 建第二名病人|412 表示前提未滿足。重讀才能保留別人剛完成的修改。
12c|收到 204 No Content，哪段邏輯最恰當？|略過本文解析|強制執行 response.json()|將它當成一份空 Patient|沒有回應本文時，呼叫 json() 可能因空字串解析失敗。
12d|PUT /Patient/p1 要保留未修改的姓名和住址，本文該怎麼準備？|以最新完整內容修改，id 維持 p1|只送 id 和更改的欄位|將 id 換成 p2|PUT 的目標為同一資源，未提供的欄位可能被移除。局部更新可另看 PATCH。
12e|await fetch(url) 收到 HTTP 404，哪項描述正確？|仍可能回傳 Response，需檢查 ok|一定跳進 catch|代表 JSON 解析成功|HTTP 失敗狀態與傳輸失敗是兩回事，需檢查狀態並處理錯誤本文。
13a|搜尋一名病人並要帶出引用他的量測，應在 Patient 搜尋後加什麼？|_revinclude=Observation:subject|_include=Observation:subject|_sort=subject|主結果是 Patient，要反向找指向他的 Observation，使用 _revinclude。
13b|一頁有 1 筆 match 和 2 筆 include，這一頁命中條件的主資源有幾筆？|1|2|3|include 是順帶取回的關聯資料，不計入符合條件的主要筆數。
13c|Patient?organization.name=Demo 的主要結果是哪種資源？|Patient|Organization|Location|串聯查詢使用關聯機構名稱篩選病人，沒有改變搜尋的主要類型。
13d|伺服器已提供下一頁網址，應優先採用什麼方式翻頁？|使用 link 中 relation 為 next 的網址|自行把最後的 id 加一|把 total 當成下一頁網址|伺服器可能在網址內保存游標和狀態，依指示讀取才能延續查詢。
13e|GET /Observation?patient=p1 成功但沒有符合結果，哪一種回應合理？|200 與空 searchset|201 與新量測|204 與病人全文|搜尋成功可回空 Bundle，entry 可能省略。這和按 id 讀取不存在的資源不同。
14a|同一位醫師在兩院執業，哪個資源適合各建一筆來描述不同職務？|PractitionerRole|Practitioner|Patient|Practitioner 保存人員本身，PractitionerRole 可分別連到兩家機構。
14b|要描述平安診所的第二診間，優先選哪個資源？|Location|Organization|Condition|診間是服務地點。管理單位才是 Organization。
14c|Patient.managingOrganization 與 Location.managingOrganization 指向同一家診所，能直接推定病人就在該診間嗎？|否|是|兩個參照說明管理關係。要找實際診間需查就醫及其地點資訊。
14d|一份 PractitionerRole 要連出醫師和任職單位，應查看哪兩個欄位？|practitioner／organization|name|birthDate|職務的兩個參照分別連到人員和機構，使人員資料能跨院重用。
15a|預約取消且未進行診療，排程狀態最適合記在哪裡？|Appointment|Condition|AllergyIntolerance|Appointment 記錄排程和參與狀態。取消預約不能當成診斷或已完成就診。
15b|同一位病人兩次回診追蹤同一個持續中的問題，應如何保留時間脈絡？|區分兩次 Encounter，保留原問題的關聯|每次新建一個 Patient|覆蓋第一次就醫|同一個健康問題可跨越多次接觸，兩次到診各自有時間與地點。
15c|AllergyIntolerance 查詢沒有結果，能安全得出哪個結論？|這次沒有查到符合資料|已確認沒有過敏|病人已完成過敏評估|查無資料可能是尚未記錄或可見範圍有限，不能推論成明確否認。
15d|Condition 需要同時指出罹病者和診斷時的就醫紀錄，選哪兩個欄位？|subject／encounter|result|authorizingPrescription|subject 指病人，encounter 表示與該問題紀錄相關的就醫情境。
15e|要跨次看診保存特定物質可能造成的不良反應風險，優先選哪個資源？|AllergyIntolerance|Appointment|Location|過敏與不耐風險需要物質、確認狀態和反應等資訊，與單次排程分開。
16a|報告要連結三筆已存在的量測，應寫在哪個欄位？|DiagnosticReport.result|DiagnosticReport.issued|Observation.status|result 可以放多個指向 Observation 的參照，保留單項結果的識別與狀態。
16b|上午 9 點採檢，下午 2 點發布。要依臨床相關時間繪製趨勢，先查什麼？|effective[x]|issued|meta.versionId|effective[x] 表達臨床相關時間，issued 指這一版可取得的時點。
16c|同一次血壓觀察中的收縮壓和舒張壓，適合以哪個結構表達？|Observation.component|Patient.identifier|Bundle.link|component 讓同一次觀察內不同子項分別帶代碼和數值，並共享主要脈絡。
16d|要讓身高與體重可被單獨查詢，哪個設計最直接？|兩筆有各自項目碼的 Observation|把兩個值都寫在病人姓名欄|只留一段沒有項目碼的描述|獨立資源有各自的識別、項目和時間，後續可按量測類別搜尋。
16e|報告隔天更正其中一項結果，準備彙整時應優先核對哪兩項？|報告目前的狀態／各筆 result 參照所指的結果狀態|報告列印頁數|病人姓名長度|整份報告與每一項檢查都各有狀態，必須回到實際參照確認更正或誤登情形。
17a|只有一筆 active 的 MedicationRequest，可以確認哪件事？|有一筆目前處於 active 的用藥請求|已完成所有給藥|病人已領取全部藥品|請求狀態描述醫囑本身，交付和給藥有各自紀錄。
17b|藥局交給病人三天的藥，最適合記錄交付的是什麼？|MedicationDispense|MedicationStatement|Medication|Dispense 記錄藥品如何供應。Medication 描述藥品，Statement 保存用藥陳述。
17c|護理師需記錄實際給藥事件與完成狀態，應選哪個資源？|MedicationAdministration|MedicationRequest|MedicationDispense|Administration 記給藥過程，仍需讀 status 才能確認是否完成。
17d|病人回診表示在家沒有使用已領取的藥，應如何保留這項資訊？|另存有來源的用藥陳述|刪掉原領藥紀錄|把藥品名稱改成未使用|MedicationStatement 可保存自述資訊。實際領藥與自述未服用可同時成立。
18a|照護團隊要組織一段期間的活動並連到照護目標，優先選哪個資源？|CarePlan|Observation|Medication|CarePlan 組織活動和參與者，並可參照 Goal 表達預期成果。
18b|內視鏡已實際執行，描述這個處置本身最適合用什麼？|Procedure|ServiceRequest|Goal|Procedure 記錄執行的行為，ServiceRequest 則記錄要求做什麼。
18c|同一張檢驗單產生兩筆結果，如何讓每一筆都可回查原單？|兩筆 Observation.basedOn 都指向原 ServiceRequest|讓兩筆 Observation 共用同一個 id|把原單改成第二筆結果|basedOn 保留結果依據哪個請求產生，各項結果仍有獨立 id。
18d|身高已回報、體重仍未收到，匯入程式應採取什麼做法？|保留缺漏狀態並追查請求進度|自動填入 0 kg|沿用身高數值|未回報有多種可能，零是具體量測值，不能用來代替未知。
18e|要在 FHIR 主機新增一筆檢驗請求，應送出哪個操作？|POST /ServiceRequest|GET /ServiceRequest|POST /Observation|POST 到 ServiceRequest 類型端點建立請求，Observation 表達的是觀察結果。
19a|長照 Profile 只寫 contact.telecom 1..*，能強制每個 Patient 至少出現一位聯絡人嗎？|否|是|如果父層 contact 可以省略，子層限制沒有機會生效。父層也要設最小次數。
19b|要求病歷號與機構案號各一筆，只規定 identifier 2..* 仍可能收到什麼？|兩筆同類別的病歷號|必定各有一筆|兩筆都被禁止|整組次數只管總量，需用 slicing 和個別基數約束種類。
19c|執行 sushi . 後，應優先檢查哪種產物來確認 Profile 限制？|StructureDefinition 的 differential|瀏覽器的 CSS|病人的歷史 Bundle|SUSHI 將 FSH 編譯成規範資源，差異區能看出新限制的路徑和數值。
19d|基底元素是 1..1，限制型 Profile 可以改成 0..1 嗎？|否|是|放寬最低次數會讓基底不接受的實例通過，違反限制型 Profile 的衍生原則。
20a|院內想從既有代碼系統挑出門診可選的概念集合，應定義什麼？|ValueSet|ConceptMap|Patient|ValueSet 選出適用概念。CodeSystem 定義原始代碼，ConceptMap 則描述對照。
20b|值集已有適合概念時必須採用，沒有時可依規則另行表達，這是哪種綁定？|extensible|required|example|extensible 允許在集合無合適概念時擴展。required 更嚴格，example 只提供示例。
20c|$translate 一次回傳多個候選時，哪兩項資訊能幫助判斷是否可採用？|對應方向／每一項的 equivalence|回應字數|第一個選項的位置|轉換有來源和目標，候選之間還可能是較廣或較窄的關係，不能固定取第一個。
20d|健保科別代碼 02 應如何保存，才能在轉碼後追溯？|保留原字串、來源系統和映射版本|轉成數字 2 後只存目標文字|只保存目標大類|代碼的前導零可能有意義，而且映射可能多對一，單憑目標無法還原來源。
21a|要快速找出子 Profile 對父層收緊了哪些欄位，優先讀哪裡？|Differential|Example|首頁導覽列|Differential 呈現相對基底的更動，能直接對照新增限制。
21b|想查包含所有繼承欄位的展開結構，優先選哪個視圖？|Snapshot|Differential|變更紀錄|Snapshot 合併了從基底沿用的定義，適合檢查完整結構。
21c|範例沒有出現某欄位，能據此判斷欄位被禁止嗎？|否|是|範例只是其中一種合法或示範寫法，禁止與否須看正式規則，例如最大次數是否為零。
21d|已完成 FSH 規則，還要把說明頁與規範整合成網站，應使用哪個工具？|IG Publisher|Postman|Vue 元件檢查器|SUSHI 負責編譯 FSH，IG Publisher 整合規範資源、文字與範例並發布網站。
22a|R4 Patient 省略 identifier，在 TW Core Patient 1.0.0 的這項限制下會如何？|不符合整組最少一筆的要求|仍允許零筆|必須有四種識別碼|基底為 0..*，TW Core 的整組基數是 1..*。這不等於每個切片都必填。
22b|TW Core Patient 的病歷號切片是 0..1，如何解讀？|此切片可省略，出現時最多一筆|整組 identifier 最多一筆|病歷號可無限重複|切片的基數只約束該種類，還需同時滿足整組規則。
22c|範例中要分辨 identifier 種類，切片判別依據是哪兩個值？|type.coding.code／type.coding.system|identifier.value|Patient.id|TW Core 以類型代碼及其代碼系統區分切片，外層 identifier.system 則標識發號範圍。
22d|在 meta.profile 填入正確的 canonical URL，能直接證明符合 TW Core 嗎？|否|是|宣告不會執行驗證。仍要按目標版本檢查切片、基數和其他條件。
23a|POST 已回 201，哪個動作能進一步確認寫入的是預期病人？|沿 Location 讀回並核對 identifier|只記錄狀態碼|看到回應很快就判定成功|201 表示建立成功，無法單靠它判定身分與內容都符合腳本。
23b|要找到驗證錯誤落在哪個欄位並了解原因，最直接的兩項線索為何？|issue.expression／issue.diagnostics|Bundle.total|Patient.name|expression 可指出元素路徑，diagnostics 可補充錯誤情境，另可參考 severity。
23c|移除 TW Core Patient 全部識別碼後，驗證器仍通過，首先應核對什麼？|驗證模組、套件版本及目標 Profile|瀏覽器配色|HTTP 請求速度|若只驗 R4 基底，identifier 可以省略。這個反例有助確認實際使用的規則。
23d|為避免下一組測試查到舊的合成紀錄，應在哪個階段依規定清理？|Teardown|Setup 的資料建立|Action 的查詢|Teardown 負責測試結束後清理資料，同時應留存驗證證據。
24a|醫師從 EHR 開啟 App，入口常收到哪兩個啟動參數？|iss／launch|ETag|fullUrl|iss 提供服務基址，launch 將啟動情境連結到接下來的授權請求。
24b|獨立開啟的 App 希望由授權端協助選擇病人，可以請求什麼範圍？|launch/patient|_include|patient-view|Standalone App 可要求病人啟動情境，實際可用範圍仍以授權結果為準。
24c|授權碼流程採 PKCE，換取權杖時應提供與先前 challenge 對應的哪一項？|code_verifier|病歷號|用藥清單|授權端依先前的 challenge 確認 verifier。state 則用來核對此次回呼。
24d|沒有互動使用者的後端排程服務，要依事先授權取得系統層級權限，適合哪種流程？|Client Credentials|把醫師登入畫面嵌進排程|只傳病人 id|後端服務以自己的身分取得核准的系統權限，不能把私鑰放到前端。
25a|要先得知 CDS 服務的 hook 和預取範本，客戶端應呼叫哪個端點？|GET /cds-services|GET /metadata|POST /ServiceRequest|CDS Discovery 列出服務及其預取需求，FHIR metadata 描述的是 FHIR 伺服器能力。
25b|實驗室只想在使用者選取醫囑時觸發，應訂閱哪種事件？|order-select|patient-view|_history|order-select 對應選取醫囑。A3-5 原型所用 patient-view 對應開啟病歷。
25c|建議卡內含 create action，使用者尚未採納。可從這張卡確認什麼？|服務提出建立建議|FHIR 主機已產生 id|檢驗已執行完畢|卡片帶的是待執行的建議。寫入成功要以實際回應及回讀為準。
25d|為避免一張建議建立兩張檢驗單，應採用什麼設計？|確認後只由指定一端執行並記錄處理結果|EHR 與後端各寫一次|每次重新整理都送 POST|兩條寫入路徑同時執行會重複建單。需指定執行者並防止重送。
25e|if (meds.total > 0) 能否單獨證明病人正在使用 Statin？|否|是|一般用藥查詢的筆數不能辨認藥品類別，還要核對病人、有效狀態和藥品編碼。
26a|同一位病人有 V01、V02 兩筆門診，目標資料應建立什麼組合？|一份 Patient、兩次 Encounter|兩份 Patient、一次 Encounter|一份 Patient、僅保留 V02|病人和每次就醫各有自己的識別範圍，應保留兩次接觸的脈絡。
26b|來源病歷號為 0007，轉入目標系統後配置 id 為 p1。Encounter.subject.reference 應填什麼？|Patient/p1|Patient/0007|Encounter/p1|參照要使用已建立的目標資源位置，0007 放在對應的業務識別碼內。
26c|兩筆體重都指向同一位病人，用哪個欄位能分出各自的門診？|Observation.encounter|Observation.subject|Observation.status|subject 表示量測對象。encounter 保留這次量測發生的就醫情境。
26d|檢查轉檔成效時，哪兩項可以直接抓出量測接錯門診的問題？|對照來源就醫序號／解析結果的 encounter 參照|只看檔案大小|只看 HTTP 200|要從來源列追到目標就醫，再核對該筆結果實際連到哪裡。
27a|原文「等很久，但說明很清楚」被摘要為「非常滿意」，主要問題是什麼？|漏掉負面回饋並過度推論|未翻譯成英文|沒有填寫診斷|原文同時表達等待不滿與對說明的肯定，單一正面標籤會扭曲語意。
27b|輸出符合 JSON 格式，下一步還要做哪兩種檢查？|核對欄位型別與缺漏／逐項比對支持原文|自動列入診斷|刪除原始回覆|結構正確與內容有依據是不同檢查，格式合格也可能出現幻覺。
27c|課堂網站要呼叫 Gemini，API 金鑰應放在哪裡？|受控後端環境|公開的前端 JavaScript|學生下載的 HTML|瀏覽器中的內容可被讀取，後端應限制外送資料並管理憑證。
27d|原文只說等很久，模型卻填了精確分鐘數。應如何修正？|改成未知並保留原句|保留推算值當事實|將分鐘數寫成診斷|資料不足時不能創造精確數字，保留證據有助審閱。
28a|要讓分析服務暫停時仍能調閱問卷，改良版第一步應做什麼？|先保存原始 QuestionnaireResponse|等模型完成才存檔|只存模型分數|把原始回覆與衍生草稿分開，失敗後仍可人工閱讀或重新分析。
28b|網路逾時導致同一份回覆重送，哪個機制最能防止重複收件？|依同一個提交識別碼查重|每次重送都產生新識別碼|只依病人姓名刪重|同一病人可有多份回覆，去重依據應指向同一次提交。
28c|醫師已切換到 p2，較慢的 p1 回應才抵達，介面應如何處理？|核對當前情境並忽略過期回應|用最新抵達的文字覆蓋畫面|將兩位病人的文字合併|請求完成順序不等於畫面順序，顯示前要核對目標病人和這次請求。
28d|要追溯 AI 草稿用到哪些來源，並記錄誰曾操作系統，分別需要哪兩類紀錄？|Provenance／AuditEvent|Medication|Location|Provenance 關注內容如何形成，AuditEvent 記下系統操作與參與者。`
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [id, q, correct, ...rest] = line.split("|");
      const why = rest.pop(),
        ans = correct.split("／");
      return {
        id,
        i: Number(id.slice(0, 2)) - 1,
        q,
        ans,
        options: [...ans, ...rest],
        why,
      };
    });
