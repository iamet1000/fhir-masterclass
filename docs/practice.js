const patient = {
    resourceType: "Patient",
    id: "p1",
    name: [{ family: "Lin" }],
    active: true,
  },
  subject = { reference: "Patient/p1" },
  obs = {
    resourceType: "Observation",
    id: "o1",
    status: "final",
    code: { coding: [{ system: "http://loinc.org", code: "8302-2" }] },
    subject,
    valueQuantity: {
      value: 175,
      unit: "cm",
      system: "http://unitsofmeasure.org",
      code: "cm",
    },
  },
  order = {
    resourceType: "ServiceRequest",
    status: "draft",
    intent: "proposal",
    code: { text: "Lipid panel" },
    subject,
  },
  enc = {
    resourceType: "Encounter",
    status: "finished",
    class: {
      system: "http://terminology.hl7.org/CodeSystem/v3-ActCode",
      code: "AMB",
    },
    subject,
  };
const examples = {
  Patient: patient,
  Observation: obs,
  ServiceRequest: order,
  Encounter: enc,
  Organization: {
    resourceType: "Organization",
    id: "clinic",
    name: "平安診所",
  },
  QuestionnaireResponse: {
    resourceType: "QuestionnaireResponse",
    status: "completed",
    subject,
    item: [
      { linkId: "feedback", answer: [{ valueString: "等很久，但說明清楚" }] },
    ],
  },
  MedicationRequest: {
    resourceType: "MedicationRequest",
    status: "active",
    intent: "order",
    subject,
    medicationCodeableConcept: { text: "Acetaminophen" },
  },
  Composition: {
    resourceType: "Composition",
    status: "final",
    type: { text: "出院病摘" },
    section: [{ title: "檢查", entry: [{ reference: "Observation/o1" }] }],
  },
  Bundle: {
    resourceType: "Bundle",
    type: "transaction",
    entry: [order, enc].map((resource) => ({
      resource,
      request: { method: "POST", url: resource.resourceType },
    })),
  },
  StructureDefinition: {
    resourceType: "StructureDefinition",
    type: "Patient",
    differential: { element: [{ path: "Patient.identifier", min: 1 }] },
  },
  ConceptMap: {
    resourceType: "ConceptMap",
    status: "draft",
    group: [
      {
        element: [
          {
            code: "HT",
            target: [{ code: "8302-2", equivalence: "equivalent" }],
          },
        ],
      },
    ],
  },
  ImplementationGuide: {
    resourceType: "ImplementationGuide",
    status: "draft",
    fhirVersion: ["4.0.1"],
  },
  CapabilityStatement: {
    resourceType: "CapabilityStatement",
    fhirVersion: "4.0.1",
    format: ["json"],
  },
  OperationOutcome: {
    resourceType: "OperationOutcome",
    issue: [
      { severity: "error", code: "required", diagnostics: "Missing status" },
    ],
  },
};
const shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const bank = [];
lessons.forEach(([a, d, t, p, q, r, v], i) => {
  let z = terms.slice(i * 4, i * 4 + 4),
    add = (q, ans, options, why, url = ref(i)) =>
      bank.push({ i, q, ans, options, why, url });
  add(q, [r], [r, wrongAnswers[i]], p + supplements[i]);
  add(
    "名詞解釋 · " + z[0][1] + "，對應哪個術語？",
    [z[0][0]],
    z.map((e) => e[0]),
    z.map((e) => e.join(" 表示 ")).join("，") + "。" + p,
  );
  add(
    "複選 · 哪兩項分別指「" + z[1][1] + "」和「" + z[3][1] + "」？",
    [z[1][0], z[3][0]],
    z.map((e) => e[0]),
    z.map((e) => e[0] + " 代表" + e[1]).join("，") + "。" + p,
  );
  let [path, c, y, s] = fields[t][i % fields[t].length];
  add(
    "R4 規範判讀 · " + path + " 的基數為何？",
    [c],
    [...new Set([c, "1..1", "0..1", "0..*", "1..*"])],
    s +
      "。型別 " +
      y +
      "，最少 " +
      c[0] +
      " 筆，最多 " +
      (c.endsWith("*") ? "不限" : c.at(-1)) +
      "。套用 Profile 後可能更嚴格。",
    spec(t),
  );
});
[
  [
    11,
    "GET /Patient/p1 回傳 404，fetch 一定進入 catch？",
    "否",
    "HTTP 錯誤仍可能正常取得 Response，檢查 response.ok。",
  ],
  [
    12,
    "GET /Patient?name=Lin 的成功搜尋回應類型？",
    "Bundle",
    "搜尋會包成 searchset，即使只找到一人。",
    "Patient",
    "Observation",
  ],
  [
    15,
    "JSON 中 valueQuantity.value 為 175，哪個欄位標示機器可辨認的單位碼？",
    "valueQuantity.code",
    "搭配 system 指向 UCUM，unit 用於顯示。",
    "valueQuantity.unit",
    "code.text",
  ],
  [
    17,
    "要新增一張檢驗請求，送出哪個操作？",
    "POST /ServiceRequest",
    "POST 到類型端點由伺服器配置 id。",
    "GET /ServiceRequest",
    "POST /Observation",
  ],
  [
    14,
    "已預約尚未報到，排程用哪個資源？",
    "Appointment",
    "Encounter 描述就醫互動，Appointment 管理預約。",
    "Condition",
    "Observation",
  ],
  [
    24,
    "if (meds.total > 0) 能確認藥品為 Statin？",
    "否",
    "數量沒有傳達藥碼、有效狀態或分類，需另行比對。",
  ],
].forEach(([i, q, a, w, ...o]) =>
  bank.push({
    i,
    q,
    ans: [a],
    options: o.length ? [a, ...o] : ["是", "否"],
    why: w,
    url: ref(i),
  }),
);
function questions(i, ids = bank.flatMap((x, k) => (x.i === i ? [k] : []))) {
  return join(ids, (k, n) => {
    let x = bank[k];
    return (
      "<section><small>第 " +
      (n + 1) +
      " 題　·　第 " +
      (x.i + 1) +
      " 章</small><h3>" +
      esc(x.q) +
      "</h3>" +
      join(
        shuffle(x.options),
        (s) =>
          '<label><input type="' +
          (x.ans.length > 1 ? "checkbox" : "radio") +
          '" name="q' +
          k +
          '" value="' +
          x.options.indexOf(s) +
          '"> ' +
          esc(s) +
          "</label>",
      ) +
      btn("確認答案", "check(" + k + ",this)") +
      '<div id="a' +
      k +
      '"></div></section>'
    );
  });
}
function check(k, b) {
  let x = bank[k],
    a = Array.from(
      document.querySelectorAll("[name=q" + k + "]:checked"),
      (e) => x.options[e.value],
    );
  if (!a.length) return;
  document
    .querySelectorAll("[name=q" + k + "]")
    .forEach((e) => (e.disabled = true));
  let ok = a.length === x.ans.length && a.every((s) => x.ans.includes(s));
  state.wrong = state.wrong.filter((j) => j !== k);
  if (!ok) state.wrong.push(k);
  save();
  $("a" + k).innerHTML =
    "<b>" +
    (ok ? "答對了" : "再想想") +
    "　" +
    esc(x.ans.join("、")) +
    "</b><p>" +
    esc(x.why) +
    "</p>" +
    link(x.url, "參考來源");
  b.disabled = true;
  b.dataset.result = +ok;
  if ($("score"))
    $("score").textContent =
      "答對 " +
      document.querySelectorAll('[data-result="1"]').length +
      " 題，已答 " +
      document.querySelectorAll("[data-result]").length +
      " 題";
}
function exam(t) {
  let ids = t === 5 ? shuffle(bank.keys()).slice(0, 10) : state.wrong;
  draw(
    "<h1>" +
      tabs[t] +
      "</h1><p>題庫 " +
      bank.length +
      " 題　·　" +
      ids.length +
      ' 題待作答</p><b id="score"></b>' +
      questions(-1, ids) +
      btn("重新練習", "go(" + t + ")"),
    t,
  );
}
const routes = [
    ["門診表單", "Vue 收集輸入，檢查空值與型別"],
    ["後端代理", "確認授權、限制資源類型、轉換來源欄位"],
    ["FHIR Server", "驗證資源並保存，回傳 id 與版本"],
    ["醫師端", "重新查詢並核對病人和就醫紀錄"],
  ],
  smart = [
    ["啟動", "EHR 帶入 iss 與 launch，獨立模式先選擇 FHIR 端點"],
    ["探索", "讀取 .well-known/smart-configuration，找到授權與權杖端點"],
    ["授權", "帶 state、aud、scope 與 PKCE challenge，交由授權端處理登入同意"],
    ["交換", "核對 state，以 code 與 verifier 換取 access token"],
    ["讀取", "確認實際授權與病人情境後，帶 Bearer token 請求資源"],
  ];
function flow(a) {
  return (
    "<section>" +
    join(
      a,
      ([s, m], i) =>
        (i ? " → " : "") +
        btn(
          s,
          "this.parentElement.lastElementChild.textContent=this.title",
        ).replace("<button", '<button title="' + m + '"'),
    ) +
    "<p>" +
    a[0][1] +
    "</p></section>"
  );
}
function flows(i) {
  return (
    "<h2>系統與資料流程</h2>" +
    flow(
      i === 23
        ? smart
        : i === 24
          ? [
              ["Discovery", "GET /cds-services"],
              ["order-select", "帶入 context 與 prefetch"],
              ["Card", "回傳 suggestions"],
              ["確認", "採納後才執行 action"],
            ]
          : routes,
    ) +
    flow([
      ["來源", lessons[i][3]],
      ["資源", lessons[i][2]],
      ["驗收", lessons[i][5]],
    ])
  );
}
let db = { "Patient/p1": patient, "Observation/o1": obs },
  seq = 1;
const samples = [
  ["GET Patient/p1"],
  ["GET Observation/o1"],
  ["GET Observation?patient=p1"],
  ["GET Patient?name=Lin"],
  ["POST ServiceRequest", order],
  ["PUT Patient/p1", { ...patient, active: false }],
  ["PATCH Patient/p1", [{ op: "replace", path: "/active", value: false }]],
  ["DELETE Patient/p1"],
  ["POST /", examples.Bundle],
];
function lab() {
  draw(
    '<b>LAB　/　FHIR R4</b><h1>實作實驗室</h1><p>離線沙盒，重新整理即重設。僅使用虛構資料，支援下列操作子集。</p><section><select id="pick" onchange="preset()">' +
      join(samples, ([s]) => "<option>" + s + "</option>") +
      "</select> " +
      btn("送出請求 →", "send()", "cta") +
      '<p>請求內容 · GET 與 DELETE 不使用本文</p><textarea id="edit" oninput="preview()"></textarea><details open><summary>JSON 即時預覽</summary><pre id="preview"></pre></details><h3>HTTP 回應</h3><pre id="out">等待請求</pre></section><h2>門診資源參照</h2>' +
      flow([
        ["Observation/o1", "subject.reference = Patient/p1"],
        ["Patient/p1", "病歷主體，亦可由 Encounter.subject 連入"],
        ["Encounter", "反向查詢 Encounter?patient=p1"],
      ]) +
      "<h2>SMART 授權流程</h2>" +
      flow(smart) +
      '<h2>CDS Hooks · order-select</h2><section><select id="med"><option>未提供預取資料</option><option>其他藥品</option><option>示範 Statin 代碼</option></select> ' +
      btn("觸發 Hook", "hook()") +
      '<div id="card"></div></section><h2>FHIR FOX · 門診欄位對應</h2><section>模擬 HIS 病歷號 <input id="mr" value="demo-01">' +
      btn("轉換與核對", "convert()") +
      '<pre id="converted"></pre>核對 Patient.identifier 與 Encounter.subject，再依 TW Core 驗證。此為課程練習，未連線 FOX。</section>',
    2,
  );
  preset();
}
function convert() {
  let id = $("mr").value.trim();
  $("converted").textContent = id
    ? json([
        {
          ...patient,
          identifier: [{ system: "https://example.org/mrn", value: id }],
        },
        enc,
      ])
    : "缺少病歷號";
}
function hook() {
  let n = $("med").selectedIndex;
  $("card").innerHTML =
    "<p>課堂筆數條件 → " +
    (n ? "觸發" : "資料不足") +
    "　｜　藥碼條件 → " +
    (n === 2 ? "符合示範碼" : "無法確認") +
    "</p>" +
    (n === 2
      ? "<h3>檢視 Lipid Panel 建議</h3>虛構規則，僅供程式教學。" +
        btn("確認建立草稿", "accept(this)")
      : '<pre>{"cards":[]}</pre>');
}
function accept(b) {
  let r = api("POST ServiceRequest", order);
  b.disabled = true;
  b.parentElement.insertAdjacentHTML(
    "beforeend",
    "<pre>201 Created → GET " +
      r[2] +
      "\n" +
      hi(json(api("GET " + r[2])[1])) +
      "</pre>",
  );
}
function preset() {
  $("edit").value = json(samples[$("pick").selectedIndex][1] || {});
  preview();
}
function preview() {
  try {
    $("preview").innerHTML = hi(json(JSON.parse($("edit").value)));
  } catch {
    $("preview").textContent = "JSON 語法錯誤";
  }
}
function api(req, x) {
  let [m, url] = req.split(" "),
    [path, q] = url.split("?"),
    [type, id] = path.split("/"),
    error = (s, d) => [
      s,
      {
        resourceType: "OperationOutcome",
        issue: [{ severity: "error", code: "processing", diagnostics: d }],
      },
    ];
  if (m === "GET" && !id) {
    let params = new URLSearchParams(q),
      a = Object.values(db).filter(
        (r) =>
          r.resourceType === type &&
          (!params.has("patient") ||
            r.subject?.reference === "Patient/" + params.get("patient")) &&
          (!params.has("name") ||
            r.name?.some((n) => n.family === params.get("name"))),
      );
    return [
      200,
      {
        resourceType: "Bundle",
        type: "searchset",
        total: a.length,
        ...(a.length ? { entry: a.map((resource) => ({ resource })) } : {}),
      },
    ];
  }
  if (id && !db[path]) return error(404, "找不到資源");
  if (m === "GET") return [200, db[path]];
  if (m === "DELETE") {
    delete db[path];
    return [204];
  }
  if (m === "PATCH") {
    if (
      x?.[0]?.path != "/active" ||
      x.length !== 1 ||
      x[0].op !== "replace" ||
      typeof x[0].value !== "boolean"
    )
      return error(400, "僅支援 replace /active 布林值");
    return [200, (db[path] = { ...db[path], active: x[0].value })];
  }
  if (path === "/") {
    if (
      x?.type !== "transaction" ||
      x.resourceType !== "Bundle" ||
      !x.entry?.length ||
      !Array.isArray(x.entry) ||
      x.entry.some(
        (e) =>
          e?.request?.method !== "POST" ||
          !["ServiceRequest", "Encounter"].includes(e.request.url),
      )
    )
      return error(400, "只接受範例交易類型");
    let old = { ...db },
      entry = [];
    for (let e of x.entry) {
      let r = api("POST " + e.request.url, e.resource);
      if (r[0] !== 201) {
        db = old;
        return error(400, "整筆回復，檢查資源與必填欄位");
      }
      entry.push({ response: { status: "201 Created", location: r[2] } });
    }
    return [
      200,
      { resourceType: "Bundle", type: "transaction-response", entry },
    ];
  }
  if (
    x?.resourceType !== type ||
    (id && x.id !== id) ||
    (type === "ServiceRequest" && (!x.status || !x.intent || !x.subject)) ||
    (type === "Encounter" && (!x.class || !x.status))
  )
    return error(422, "請核對類型、id 與必填欄位");
  let key = id || "s" + seq++,
    loc = type + "/" + key;
  return [id ? 200 : 201, (db[loc] = { ...x, id: key }), loc];
}
function send() {
  let req = $("pick").value;
  try {
    let [s, x, l] = api(
      req,
      /GET|DELETE/.test(req) ? null : JSON.parse($("edit").value),
    );
    $("out").innerHTML =
      "HTTP " +
      s +
      (l ? "　Location: " + esc(l) : "") +
      "\n" +
      (x ? hi(json(x)) : "No Content");
  } catch {
    $("out").textContent = "請檢查 JSON 格式";
  }
}
go(0);
