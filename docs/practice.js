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
  add(q, [r], [r, wrongAnswers[i]], p);
  add(
    "名詞解釋 · " + z[0][1] + "，對應哪個術語？",
    [z[0][0]],
    z.map((e) => e[0]),
    z.map((e) => e[0]+" 表示 "+e[1]).join("，") + "。" + p,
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
        (s, position) =>
          '<label><input type="' +
          (x.ans.length > 1 ? "checkbox" : "radio") +
          '" name="q' +
          k +
          '" value="' +
          x.options.indexOf(s) +
          '"> ' +
          (position + 1) + "、" + esc(s) +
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
      "</h1><p>自編複習題庫 " +
      bank.length +
      " 題　·　" +
      ids.length +
      ' 題待作答</p><b id="score"></b>' +
      questions(-1, ids) +
      btn("重新練習", "go(" + t + ")"),
    t,
  );
}
go(0);
