# FHIR Masterclass ｜ 醫療資訊交換總複習

**[進入互動教室 →](https://iamet1000.github.io/fhir-masterclass/)**

用一趟門診串起醫療資訊交換。從院內系統、表單和量測資料開始，逐步讀懂 FHIR 資源、臺灣實作規範與智慧醫療應用。

**28 章** · **5 個單元** · **156 個名詞** · **118 道練習題** · **FHIR R4**

## 建議讀法

- **課堂總複習**　從首頁選單元，先讀核心觀念與案例。程式片段、規範和講義索引可按需展開。
- **考前快速整理**　開啟「28 章快讀」串起各章重點，再用「考前速查」對照指令、狀態碼與常用資源。
- **複習後自測**　所有題目集中在「題庫中心」。可按單元或章節選題，或隨機抽取最多 10 題。提交後查看解析、回讀章節或重做錯題。

| 章節 | 單元 | 閱讀重點 |
| --- | --- | --- |
| 01–04 | 醫療資訊交換 | 系統分工、語意互通、交換標準與能力聲明 |
| 05–13 | FHIR 資料與 API | 動態問卷、型別、識別、參照、交易與搜尋 |
| 14–18 | 門診資源串聯 | 從預約、就醫到量測、處方和照護計畫 |
| 19–23 | 規範、實作與聯測 | Profile、FSH、術語對照、TW Core 切片與聯測腳本 |
| 24–28 | 應用整合與專題 | SMART、CDS Hooks、FHIR FOX、Gemini 與人工審閱 |

## 課堂實作索引

從側欄開啟「課堂實作索引」，按課程編號查看 59 份簡報中的實作步驟、原頁文字與插圖。也可在「教材與來源」逐份閱讀。

## 實作實驗室

用虛構資料讀取 Patient，沿 Observation.subject 找回病人，再比對單筆讀取和搜尋的回應。也能模擬交易、SMART 授權步驟、決策支援建議與門診欄位對應。

> [!IMPORTANT]
> 重新整理會重設實驗室及當次作答進度。閱讀完成狀態、錯題、收藏和筆記儲存在目前的瀏覽器。請勿輸入真實病歷、個資或 API 金鑰。示範僅供教學。

## 授課與離線使用

進入章節後開啟「授課模式」，按左右方向鍵換章，Esc 離開。離線使用可在 GitHub 選擇 **Code → Download ZIP**。解壓縮後開啟 `docs/index.html`，保留同一資料夾中的 JavaScript 與 CSS 檔案。外部規範連結需要網路。

## 規範與課程資源

- [HL7 FHIR R4](https://hl7.org/fhir/R4/) · [結構資料來源](https://hl7.org/fhir/R4/profiles-resources.json) · [HL7 授權資訊](https://hl7.org/fhir/R4/license.html)
- [臺灣核心實作指引](https://twcore.mohw.gov.tw/ig/twcore/) · [TW Core Patient](https://twcore.mohw.gov.tw/ig/twcore/StructureDefinition-Patient-twcore.html)
- [SMART App Launch](https://hl7.org/fhir/smart-app-launch/) · [CDS Hooks](https://cds-hooks.hl7.org/)
- [FHIR FOX 課程](https://github.com/gue0857/fhirfox-course) · [AI 整合案例](https://github.com/gue0857/A3-8)
