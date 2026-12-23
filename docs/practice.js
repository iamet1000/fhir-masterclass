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
  Bundle: {
    resourceType: "Bundle",
    type: "transaction",
    entry: [order, enc].map((resource) => ({
      resource,
      request: { method: "POST", url: resource.resourceType },
    })),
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
const smart = [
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
let db = { "Patient/p1": patient, "Observation/o1": obs },
  seq = 1;
const samples = [
  ["GET Patient/p1"],
  ["GET Observation/o1"],
  ["GET Observation?patient=p1"],
  ["GET Patient?name=Lin"],
  ["POST ServiceRequest", order],
  ["PUT Patient/p1", { ...patient, active: false }],
  ["PATCH Patient/p1", [{ op: "replace", path: "/active", value: true }]],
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

// 舊版題號來自位置。只保留來源章節，避免把錯題狀態套到另一道題上。
const legacy = [
  ...new Set(
    state.wrong
      .filter(Number.isInteger)
      .map((n) =>
        n < 112 ? Math.floor(n / 4) : [11, 12, 15, 17, 14, 24][n - 112],
      )
      .filter((i) => chapters[i]),
  ),
];
const wrongIds = () =>
  state.wrong.filter((id) => bank.some((x) => x.id === id));
function center() {
  draw(
    "<b>QUESTION BANK　 /　" +
      bank.length +
      " 題</b><h1>題庫中心</h1><p>依章節複習或跨單元練習。提交後顯示解析，答錯的題目會自動加入錯題。</p>" +
      (round
        ? "<section>" +
          btn(
            "繼續上次練習　" + (round.pos + 1) + " / " + round.list.length,
            "renderQuestion()",
            "cta",
          ) +
          "</section>"
        : "") +
      '<section><h2>選擇練習範圍</h2><label for="scope">單元或章節</label><select id="scope" onchange="poolCount()"><option value="all">全部章節</option>' +
      join(
        units,
        ([name], k) =>
          '<optgroup label="' +
          name +
          '"><option value="u' +
          k +
          '">單元 ' +
          pad(k + 1) +
          " 全部</option>" +
          join(chapters, (c, i) =>
            unit(i) === k
              ? '<option value="c' +
                i +
                '">' +
                pad(i + 1) +
                "　" +
                c.title +
                "</option>"
              : "",
          ) +
          "</optgroup>",
      ) +
      '</select><div class="shortcuts">' +
      btn("依序練習", "startRound('read')", "cta").replace(
        "<button",
        '<button id="start"',
      ) +
      btn("隨機模擬考", "startRound('shuffle')").replace(
        "<button",
        '<button id="random"',
      ) +
      "</div></section>" +
      "<section><h2>錯題複習</h2>" +
      (wrongIds().length
        ? btn("重做錯題　" + wrongIds().length + " 題", "startRound('wrong')")
        : "<p>目前沒有待複習的錯題。</p>") +
      (legacy.length
        ? "<details><summary>舊題庫的錯題章節</summary><p>題庫已改版。以下保留原錯題對應的章節，沒有計入新版錯題數。</p>" +
          join(legacy, (i) => row(i)) +
          "</details>"
        : "") +
      "</section>",
    5,
  );
  poolCount();
}
function pool() {
  const scope = $("scope").value,
    n = +scope.slice(1);
  return bank.filter(
    (x) => scope === "all" || (scope[0] === "u" ? unit(x.i) === n : x.i === n),
  );
}
function poolCount() {
  let n = pool().length;
  $("start").textContent = "依序練習　" + n + " 題";
  $("random").textContent = "隨機模擬考　" + Math.min(n, 10) + " 題";
}
function startRound(mode) {
  const group =
    mode === "wrong" ? bank.filter((x) => state.wrong.includes(x.id)) : pool();
  if (!group.length) return center();
  const list = mode === "shuffle" ? shuffle(group).slice(0, 10) : group;
  round = {
    list: list.map((x) => ({ ...x, options: shuffle(x.options), chosen: [] })),
    pos: 0,
  };
  renderQuestion();
}
function renderQuestion() {
  if (!round) return center();
  const { list, pos } = round,
    x = list[pos],
    multi = x.ans.length > 1,
    answered = x.ok !== undefined;
  const result = answered
    ? '<div class="explain" aria-live="polite"><b>' +
      (x.ok ? "答對了" : "正確答案") +
      "　" +
      esc(x.ans.map((a) => x.options.indexOf(a) + 1 + "、" + a).join("　")) +
      "</b><p>" +
      esc(x.why) +
      '</p><div class="shortcuts">' +
      btn("回看第 " + pad(x.i + 1) + " 章", "chapter(" + x.i + ")") +
      join(sources(x.i), ([name, url]) => link(url, name)) +
      "</div></div>"
    : "";
  draw(
    '<div class="shortcuts">' +
      btn("← 題庫中心", "center()") +
      '<small id="score">第 ' +
      (pos + 1) +
      " / " +
      list.length +
      " 題　 ·　答對 " +
      list.filter((t) => t.ok).length +
      ' 題</small></div><progress max="' +
      list.length +
      '" value="' +
      list.filter((t) => t.ok !== undefined).length +
      '" aria-label="作答進度"></progress>' +
      '<section class="question"><b>第 ' +
      pad(x.i + 1) +
      " 章　" +
      chapters[x.i].title +
      '　<span style="white-space:nowrap">' +
      (multi ? "複選" : x.options.length === 2 ? "是非" : "單選") +
      "</span></b><h2>" +
      esc(x.q) +
      "</h2>" +
      join(
        x.options,
        (s, j) =>
          '<label class="' +
          (answered
            ? x.ans.includes(s)
              ? "correct"
              : x.chosen.includes(s)
                ? "incorrect"
                : ""
            : "") +
          '"><input type="' +
          (multi ? "checkbox" : "radio") +
          '" name="answer" value="' +
          j +
          '" onchange="choose()" ' +
          (x.chosen.includes(s) ? "checked " : "") +
          (answered ? "disabled" : "") +
          "> " +
          (j + 1) +
          "、" +
          esc(s) +
          "</label>",
      ) +
      result +
      '<div class="shortcuts">' +
      (pos ? btn("上一題", "round.pos--;renderQuestion()") : "") +
      (answered
        ? btn(
            pos === list.length - 1 ? "查看結果" : "下一題　→",
            pos === list.length - 1
              ? "finishRound()"
              : "round.pos++;renderQuestion()",
            "cta",
          )
        : btn("確認答案", "check()", "cta").replace(
            "<button",
            '<button id="submitAnswer" ' + (x.chosen.length ? "" : "disabled"),
          )) +
      "</div></section>",
    5,
  );
}
function choose() {
  let x = round.list[round.pos];
  x.chosen = Array.from(
    document.querySelectorAll("[name=answer]:checked"),
    (e) => x.options[+e.value],
  );
  $("submitAnswer").disabled = !x.chosen.length;
}
function check() {
  const x = round.list[round.pos];
  if (!x.chosen.length || x.ok !== undefined) return;
  x.ok =
    x.chosen.length === x.ans.length &&
    x.ans.every((s) => x.chosen.includes(s));
  state.wrong = state.wrong.filter((id) => id !== x.id);
  if (!x.ok) state.wrong.push(x.id);
  save();
  renderQuestion();
}
function finishRound() {
  const { list } = round,
    missed = list.filter((x) => !x.ok);
  round = null;
  draw(
    "<b>本次結果</b><h1>答對 " +
      (list.length - missed.length) +
      " / " +
      list.length +
      " 題</h1>" +
      btn("回到題庫中心", "center()", "cta") +
      (missed.length
        ? "<h2>需要複習</h2>" +
          join(
            missed,
            (x) =>
              "<section><h3>" +
              esc(x.q) +
              "</h3><b>" +
              esc(x.ans.join("、")) +
              "</b><p>" +
              esc(x.why) +
              "</p>" +
              row(x.i) +
              "</section>",
          )
        : "<p>本次全部答對。</p>"),
    5,
  );
}
go(0);
