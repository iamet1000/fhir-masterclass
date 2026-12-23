// 章末選讀。只呈現這個案例需要的欄位，各分頁可獨立複製。
const refs = [
  ["overview", "patient"],
  ["exchange-module", "formats"],
  ["comparison", "documents"],
  ["capabilitystatement", "http"],
  ["questionnaire", "questionnaireresponse"],
  ["json", "xml"],
  ["references", "resource"],
  ["conformance-rules", "observation"],
  ["datatypes", "observation"],
  ["extensibility"],
  ["bundle", "documents", "http"],
  ["http", "operationoutcome"],
  ["search"],
  ["practitionerrole", "organization", "location"],
  ["appointment", "encounter", "condition", "allergyintolerance"],
  ["observation", "diagnosticreport"],
  [
    "medicationrequest",
    "medicationdispense",
    "medicationadministration",
    "medicationstatement",
  ],
  ["servicerequest", "procedure", "careplan"],
  ["profiling", "structuredefinition"],
  ["terminologies", "conceptmap"],
  ["implementationguide", "structuredefinition"],
  ["patient"],
  ["validation", "testscript", "operationoutcome"],
  [],
  [],
  ["encounter"],
  [],
  ["provenance", "auditevent"],
];
const external = {
  1: [
    [
      "MDN · 表單驗證",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation",
    ],
  ],
  4: [["Vue · 表單綁定", "https://vuejs.org/guide/essentials/forms.html"]],
  11: [
    [
      "MDN · Fetch",
      "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
    ],
  ],
  18: [["FHIR Shorthand", "https://hl7.org/fhir/uv/shorthand/"]],
  19: [
    [
      "TW Core · 科別對照表",
      urls[1] + "ConceptMap-medical-treatment-department-nhi-tw.html",
    ],
  ],
  20: [["IG Publisher", "https://github.com/HL7/fhir-ig-publisher"]],
  21: [
    [
      "TW Core Patient 1.0.0",
      urls[1] + "StructureDefinition-Patient-twcore.html",
    ],
    ["結構定義 JSON", urls[1] + "StructureDefinition-Patient-twcore.json"],
  ],
  22: [
    ["TW Core", urls[1]],
    ["驗證器", urls[6]],
  ],
  23: [
    ["SMART · 啟動流程", urls[2] + "app-launch.html"],
    ["SMART · 後端授權", urls[2] + "backend-services.html"],
  ],
  24: [
    ["CDS Hooks", urls[3]],
    ["order-select", "https://cds-hooks.hl7.org/hooks/order-select/"],
  ],
  25: [["FHIR FOX 課程", urls[7]]],
  26: [
    [
      "Gemini · 文字生成",
      "https://ai.google.dev/gemini-api/docs/text-generation",
    ],
    ["A3-8", urls[10]],
  ],
  27: [
    ["A3-8 專題", urls[10]],
    ["CDS Hooks", urls[3]],
  ],
};
function sources(i) {
  return [
    ...(external[i] || []),
    ...refs[i].map((t) => ["R4 · " + t, urls[0] + t + ".html"]),
  ];
}
const demos = {
  1: {
    "JavaScript · 排除空白":
      'const raw = input.value.trim()\nif (!raw || !Number.isFinite(Number(raw))) {\n  throw Error("請輸入數值")\n}\nconst weight = {value: Number(raw), unit: "kg"}',
  },
  3: {
    查詢能力: "GET /metadata\nAccept: application/fhir+json",
    回應節錄: {
      resourceType: "CapabilityStatement",
      fhirVersion: "4.0.1",
      format: ["json"],
      rest: [
        {
          mode: "server",
          resource: [
            {
              type: "Patient",
              interaction: [{ code: "read" }, { code: "update" }],
            },
          ],
        },
      ],
    },
  },
  4: {
    題目: {
      resourceType: "Questionnaire",
      status: "active",
      item: [{ linkId: "contact", type: "boolean", text: "同意電話聯絡" }],
    },
    回覆: {
      resourceType: "QuestionnaireResponse",
      status: "completed",
      item: [{ linkId: "contact", answer: [{ valueBoolean: false }] }],
    },
    "JS · 保留否定答案":
      "if (answer !== null && answer !== undefined) {\n  item.answer = [{ valueBoolean: answer }]\n}",
  },
  5: {
    JSON: {
      resourceType: "Patient",
      active: false,
      name: [{ family: "Lin", given: ["Mei"] }],
    },
    XML: '<Patient xmlns="http://hl7.org/fhir">\n  <active value="false"/>\n  <name>\n    <family value="Lin"/>\n    <given value="Mei"/>\n  </name>\n</Patient>',
    JavaScript:
      "const p = JSON.parse(body)\nconsole.log(p.name?.[0]?.family, p.name?.[0]?.given?.[0])\n// Lin Mei",
  },
  6: {
    識別: {
      resourceType: "Patient",
      id: "p1",
      meta: { versionId: "7" },
      identifier: [{ system: "https://example.org/clinic/mrn", value: "0007" }],
    },
    參照: { subject: { reference: "Patient/p1" } },
    歷史版本:
      "GET /Patient/p1\nGET /Patient/p1/_history?_count=5\nGET /Patient/p1/_history/7",
  },
  7: {
    誤登量測: {
      resourceType: "Observation",
      status: "entered-in-error",
      code: { text: "體重" },
      valueQuantity: { value: 700, unit: "kg" },
    },
  },
  8: { 公分: height(175, "cm"), 公尺: height(1.75, "m") },
  9: {
    簡單擴充: {
      url: "https://example.org/fhir/StructureDefinition/demo-contact-consent",
      valueBoolean: true,
    },
    複合擴充: {
      url: "https://example.org/fhir/StructureDefinition/demo-certificate",
      extension: [
        { url: "category", valueCode: "demo-a" },
        { url: "level", valueCode: "demo-b" },
      ],
    },
  },
  10: {
    文件章節: {
      resourceType: "Composition",
      section: [{ title: "檢查", entry: [{ reference: "Observation/o1" }] }],
    },
    交易內部參照: {
      resourceType: "Bundle",
      type: "transaction",
      entry: [
        {
          fullUrl: "urn:uuid:ac75c4fe-4527-432e-91fb-dd213beafa82",
          resource: { resourceType: "Patient", name: [{ family: "Lin" }] },
          request: { method: "POST", url: "Patient" },
        },
        {
          resource: {
            resourceType: "Observation",
            status: "final",
            code: { text: "身高" },
            subject: {
              reference: "urn:uuid:ac75c4fe-4527-432e-91fb-dd213beafa82",
            },
            valueQuantity: { value: 175, unit: "cm" },
          },
          request: { method: "POST", url: "Observation" },
        },
      ],
    },
  },
  11: {
    條件更新:
      'PUT /Patient/p1\nIf-Match: W/"7"\nContent-Type: application/fhir+json\n\n{"resourceType":"Patient","id":"p1","active":true}',
    衝突回應: "HTTP/1.1 412 Precondition Failed",
    "Fetch 回應處理":
      "const r = await fetch(url, options)\nif (!r.ok) throw Error(await r.text() || String(r.status))\nconst body = await r.text()\nconst data = body ? JSON.parse(body) : null",
  },
  12: {
    順向包含: "GET /Observation?patient=p1&_include=Observation:subject",
    反向包含: "GET /Patient?_id=p1&_revinclude=Observation:subject",
    反向結果節錄: {
      resourceType: "Bundle",
      type: "searchset",
      total: 1,
      entry: [
        {
          resource: { resourceType: "Patient", id: "p1" },
          search: { mode: "match" },
        },
        ...["o1", "o2"].map((id) => ({
          resource: {
            resourceType: "Observation",
            id,
            subject: { reference: "Patient/p1" },
          },
          search: { mode: "include" },
        })),
      ],
    },
  },
  13: {
    職務關係: {
      resourceType: "PractitionerRole",
      practitioner: { reference: "Practitioner/dr-li" },
      organization: { reference: "Organization/clinic" },
      location: [{ reference: "Location/room1" }],
    },
    查詢所屬病人:
      "GET /Patient?organization=Organization/clinic\nGET /Patient?organization.name=Demo",
  },
  14: {
    本次診斷: {
      resourceType: "Condition",
      code: { text: "急性上呼吸道感染" },
      subject: { reference: "Patient/p1" },
      encounter: { reference: "Encounter/v1" },
    },
    歷次照護:
      "GET /Encounter?patient=p1\nGET /Condition?patient=p1\nGET /AllergyIntolerance?patient=p1",
  },
  15: {
    報告參照: {
      resourceType: "DiagnosticReport",
      status: "final",
      code: { text: "血球計數" },
      effectiveDateTime: "2026-06-10T09:00:00+08:00",
      issued: "2026-06-10T14:00:00+08:00",
      result: [
        { reference: "Observation/wbc" },
        { reference: "Observation/rbc" },
      ],
    },
  },
  16: {
    處方: {
      resourceType: "MedicationRequest",
      status: "active",
      intent: "order",
      subject: { reference: "Patient/p1" },
      medicationCodeableConcept: { text: "Acetaminophen" },
    },
    交付: {
      resourceType: "MedicationDispense",
      status: "completed",
      subject: { reference: "Patient/p1" },
      authorizingPrescription: [{ reference: "MedicationRequest/r1" }],
      medicationCodeableConcept: { text: "Acetaminophen" },
    },
  },
  17: {
    請求: {
      resourceType: "ServiceRequest",
      id: "s1",
      status: "active",
      intent: "order",
      subject: { reference: "Patient/p1" },
      code: { text: "量測身高與體重" },
    },
    量測結果: {
      resourceType: "Observation",
      id: "o1",
      status: "final",
      code: { text: "身高" },
      basedOn: [{ reference: "ServiceRequest/s1" }],
      subject: { reference: "Patient/p1" },
      valueQuantity: { value: 175, unit: "cm" },
    },
  },
  18: {
    FSH: "Profile: DemoPatient\nParent: Patient\nId: demo-patient\n* contact 1..*\n* contact.telecom 1..*",
    編譯後節錄: {
      differential: {
        element: [
          { path: "Patient.contact", min: 1 },
          { path: "Patient.contact.telecom", min: 1 },
        ],
      },
    },
  },
  19: {
    內科對照節錄: {
      code: "02",
      display: "內科",
      target: [
        {
          code: "419192003",
          display: "Internal medicine",
          equivalence: "equal",
        },
      ],
    },
    讀取轉碼結果:
      "const matches = response.parameter?.filter(p => p.name === 'match') ?? []\nfor (const match of matches) console.log(match.part)",
  },
  20: {
    專案目錄:
      "├── sushi-config.yaml\n├── input/\n│   ├── fsh/\n│   └── pagecontent/\n├── fsh-generated/resources/\n└── output/",
    編譯: "sushi .\n# 檢查產物與錯誤，再依專案設定執行 IG Publisher",
  },
  21: {
    病歷號欄位節錄: {
      identifier: [
        {
          type: {
            coding: [
              {
                system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                code: "MR",
              },
            ],
          },
          system: "https://example.org/clinic/mrn",
          value: "0007",
        },
      ],
    },
    符合性宣告: {
      meta: {
        profile: [
          "https://twcore.mohw.gov.tw/ig/twcore/StructureDefinition/Patient-twcore",
        ],
      },
    },
  },
  22: {
    模擬驗證回應: {
      resourceType: "OperationOutcome",
      issue: [
        {
          severity: "error",
          code: "required",
          diagnostics: "Patient.identifier: minimum 1, found 0",
          expression: ["Patient.identifier"],
        },
      ],
    },
    列出所有問題:
      "for (const issue of outcome.issue ?? []) {\n  console.log(issue.severity, issue.expression, issue.diagnostics)\n}",
  },
  23: {
    探索端點: "GET [FHIR base]/.well-known/smart-configuration",
    "fhirclient.js":
      'const client = await FHIR.oauth2.ready()\nif (!client.patient.id) throw Error("缺少病人情境")\nconst patient = await client.patient.read()',
  },
  24: {
    原型與改寫:
      "A3-5　patient-view → 開啟病歷\n實驗室　order-select → 選取醫囑",
    建議動作: {
      type: "create",
      description: "建立檢驗草稿",
      resource: {
        resourceType: "ServiceRequest",
        status: "draft",
        intent: "proposal",
        subject: { reference: "Patient/p1" },
        code: { text: "Lipid panel" },
      },
    },
    無建議: { cards: [] },
  },
  25: {
    來源列: "MRN    VISIT   WEIGHT_KG\n0007   V01     70\n0007   V02     69",
    關聯結果:
      "Observation/w1 ── encounter → Encounter/v1\nObservation/w2 ── encounter → Encounter/v2\n兩筆量測與兩次就醫的 subject 均指向 Patient/p1",
    FHIRPath: "Observation.encounter.reference\nObservation.subject.reference",
  },
  26: {
    提示詞:
      "只整理下方回饋，分別列出正負意見和原文證據。\n未提及的資訊填未知，禁止補寫病情或診斷。\n<feedback>等很久，但說明很清楚</feedback>",
    草稿範例: {
      positive: { summary: "肯定說明", evidence: "說明很清楚" },
      negative: { summary: "對等候不滿", evidence: "等很久" },
      waitMinutes: null,
      review: "pending",
    },
  },
  27: {
    正常處理: "提交 QR-01 → 保存回覆 → 產生草稿 → 人工核對 → 顯示已審摘要",
    服務逾時:
      "提交 QR-01 → 保存回覆 → 逾時 → 保留待審工作\n重送 QR-01 → 比對提交鍵 → 回傳既有收件紀錄",
    病人切換:
      "開啟 p1 → 切換到 p2 → p1 的回應抵達\n畫面比對提交時的病人與目前情境，丟棄過期的顯示請求。",
  },
};
function height(value, code) {
  return {
    code: { coding: [{ system: "http://loinc.org", code: "8302-2" }] },
    valueQuantity: {
      value,
      unit: code,
      system: "http://unitsofmeasure.org",
      code,
    },
  };
}
