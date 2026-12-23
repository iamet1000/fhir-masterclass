const $ = (id) => document.getElementById(id),
  esc = (x) =>
    String(x)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;"),
  json = (x) => JSON.stringify(x, null, 2),
  btn = (s, c, k = "") =>
    '<button class="' + k + '" onclick="' + c + '">' + s + "</button>",
  join = (a, f) => a.map(f).join(""),
  pad = (x) => String(x).padStart(2, "0"),
  state = JSON.parse(
    localStorage.fhirStudy || '{"done":[],"fav":[],"notes":{},"wrong":[]}',
  ),
  save = () => (localStorage.fhirStudy = JSON.stringify(state));
const art = `<svg viewBox="0 0 400 300" aria-hidden="true"><defs><pattern id="g" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#72cfea" opacity=".35"/></pattern><linearGradient id="a" x2="1" y2="1"><stop stop-color="#5affdc"/><stop offset="1" stop-color="#2572d7"/></linearGradient></defs><path fill="url(#g)" d="M0 0H400V300H0Z"/><g stroke="#57edd7" fill="none"><path d="M0 140H38L50 113 62 171 75 140H150M270 172H340L370 146H400M40 229H88L128 190M272 90L310 53H370"/><circle cx="40" cy="229" r="4"/><circle cx="370" cy="53" r="4"/></g>${[66, 33, 0].map((y) => '<g transform="translate(0 ' + y + ')"><path d="M85 112v14Q85 132 95 138L194 193Q205 199 216 193L315 138Q325 132 325 126v-14" fill="#155287" stroke="#48bee9"/><path d="M94 102L194 47Q205 41 216 47L316 102Q333 112 316 122L216 177Q205 183 194 177L94 122Q77 112 94 102" fill="url(#a)" fill-opacity=".8" stroke="#9dffff" stroke-width="2"/></g>').join("")}<path transform="translate(205 108) scale(1 .56) rotate(45)" d="M-19-62H19V-19H62V19H19V62H-19V19H-62V-19H-19Z" fill="#eaffff"/></svg>`;
function deck(i) {
  if (typeof lectureDeck === "function") return lectureDeck(i);
  return (
    "<details><summary>" +
    esc(decks[i][0]) +
    " · " +
    decks[i][1] +
    " 頁</summary>" +
    (window.slides
      ? join(
          slides[i],
          (p, j) =>
            "<details><summary>P." +
            (j + 1) +
            " " +
            esc(p.slice(0, 36) || "圖解") +
            "</summary>" +
            esc(p.trim() || "請回看原簡報圖解") +
            "</details>",
        )
      : "請回看原檔") +
    "</details>"
  );
}
function hi(x) {
  return esc(x).replace(/"([^"]*)"(\s*:)?/g, (m, s, c) =>
    c ? "<b>" + m + "</b>" : m,
  );
}
function structure(t) {
  return (
    "<details><summary>" +
    t +
    " · 展開 R4 結構樹</summary>" +
    join(
      fields[t],
      ([p, c, y, s]) =>
        "<p><b>└ " + p + "</b>　" + c + "　" + y + "<br>" + esc(s) + "</p>",
    ) +
    "</details>"
  );
}
const unit = (i) => units.findLastIndex((u) => u[2] <= i);
const link = (u, t) =>
  '<a target="_blank" rel="noopener" href="' + u + '">' + esc(t) + " ↗</a>";
const pages = [
  "複習首頁",
  "28 章快讀",
  "實作實驗室",
  "名詞與資源",
  "記憶卡",
  "題庫中心",
  "收藏與筆記",
  "考前速查",
  "教材與來源",
  "課堂實作索引",
];
const navGroups = [
  ["課程複習", 0, 1, 7, 6],
  ["學習工具", 3, 4, 2],
  ["測驗", 5],
  ["延伸閱讀", ...(typeof activityIndex === "function" ? [9] : []), 8],
];
let current = -1,
  round = null,
  selectedUnit = 0;
function draw(html, t = -1) {
  current = t >= 100 ? t - 100 : -1;
  $("page").innerHTML = html;
  const nav = $("nav"),
    y = nav.parentElement.scrollTop;
  nav.innerHTML =
    join(
      navGroups,
      ([title, ...items]) =>
        "<small>" +
        title +
        "</small>" +
        join(items, (n) =>
          btn(
            pages[n] +
              (n === 5
                ? '<span class="right">' + bank.length + " 題</span>"
                : ""),
            "go(" + n + ")",
            t === n ? "active" : "",
          ),
        ),
    ) +
    "<small>分章閱讀</small>" +
    join(
      units,
      ([u], k) =>
        "<details " +
        (unit(current) === k ? "open" : "") +
        "><summary>" +
        pad(k + 1) +
        "　" +
        u +
        "</summary>" +
        join(chapters, (c, i) =>
          unit(i) === k
            ? btn(
                pad(i + 1) + "　" + c.title,
                "chapter(" + i + ")",
                current === i ? "active" : "",
              )
            : "",
        ) +
        "</details>",
    );
  nav.parentElement.scrollTop = y;
  document.body.classList.remove("menu");
  if (t !== -1) $("find").value = "";
  scrollTo(0, 0);
}
function go(n) {
  $("find").value = "";
  switch (n) {
    case 0:
      return home();
    case 1:
      return overview();
    case 2:
      return lab();
    case 3:
      return dictionary();
    case 4:
      return flash();
    case 5:
      return center();
    case 6:
      return draw(
        "<h1>收藏與筆記</h1>" +
          (join(chapters, (_, i) =>
            state.fav.includes(i) || state.notes[i]
              ? row(i) +
                '<p class="my-note">' +
                esc(state.notes[i] || "") +
                "</p>"
              : "",
          ) || "<p>在章節中按「收藏」或寫下筆記，就能在這裡再次找到。</p>"),
        6,
      );
    case 7:
      return cheat();
    case 9:
      return activityIndex();
    case 8:
      return draw(
        "<h1>教材與來源</h1>" +
          join(
            urls,
            (u, i) =>
              "<p>" +
              link(
                u,
                [
                  "FHIR R4 4.0.1",
                  "TW Core 1.0.0",
                  "SMART 2.2.0",
                  "CDS Hooks 2.0.1",
                  "Sandbox · 未讀取",
                  "SMART Server · 未讀取",
                  "Validator · 入口",
                  "FHIR FOX · README",
                  "門診情境 · 未讀取",
                  "Gazelle · 未讀取",
                  "A3-8 · 後端路由及服務",
                ][i],
              ) +
              "</p>",
          ) +
          "<h2>原課簡報 · 59 份</h2>" +
          join(decks, (_, i) => deck(i)),
        8,
      );
  }
}
function home() {
  let n = state.done.length,
    i = chapters.findIndex((_, j) => !state.done.includes(j));
  if (i < 0) i = 0;
  selectedUnit = unit(i);
  draw(
    "<article>" +
      art +
      "<div><b>FHIR R4　 /　 MASTERCLASS</b><h1>醫療資訊交換總複習</h1><p>從一份轉診摘要到一套智慧門診，循序讀懂資料如何交換。</p>" +
      btn(
        (n === 28 ? "重新閱讀" : n ? "繼續複習" : "開始複習") + "　→",
        "chapter(" + i + ")",
        "cta",
      ) +
      " " +
      btn("28 章快讀", "overview()", "glass") +
      '<p class="meter">已完成 ' +
      n +
      ' / 28 章 <progress aria-label="閱讀進度" max="28" value="' +
      n +
      '"></progress></p></div></article><h2>按單元閱讀</h2><div id="paths"></div><div class="shortcuts">' +
      btn("考前速查　↗", "go(7)") +
      btn("名詞與資源　↗", "go(3)") +
      btn("題庫中心　↗", "go(5)") +
      "</div>",
    0,
  );
  paths(selectedUnit);
}
function paths(k) {
  selectedUnit = k;
  $("paths").innerHTML =
    '<div class="paths">' +
    join(units, ([u], j) =>
      btn(
        "<small>UNIT " + pad(j + 1) + "</small>" + u,
        "paths(" + j + ")",
        k === j ? "selected" : "",
      ),
    ) +
    "</div><p>" +
    units[k][1] +
    "</p>" +
    join(chapters, (_, i) => (unit(i) === k ? row(i, true) : ""));
}
function row(i, tag = false) {
  const c = chapters[i];
  return btn(
    "<b>" +
      pad(i + 1) +
      "</b><span>" +
      c.title +
      "</span>" +
      (tag ? "<small>" + esc(c.subtitle) + "</small>" : "") +
      '<span class="end">' +
      (state.done.includes(i) ? "✓" : "→") +
      "</span>",
    "chapter(" + i + ")",
    "row",
  );
}
function overview() {
  draw(
    '<b>QUICK REVIEW</b><h1>28 章快讀</h1><p>每章一個核心觀念。點章名展開完整教材。</p><div class="shortcuts">' +
      join(units, ([u], k) => '<a href="#unit' + k + '">' + u + "</a>") +
      "</div>" +
      join(
        units,
        ([u], k) =>
          '<h2 id="unit' +
          k +
          '">' +
          pad(k + 1) +
          "　" +
          u +
          "</h2>" +
          join(chapters, (c, i) =>
            unit(i) === k
              ? btn(
                  "<b>" +
                    pad(i + 1) +
                    "　" +
                    c.title +
                    "</b><span>" +
                    esc(quickNotes[i]) +
                    "</span>",
                  "chapter(" + i + ")",
                  "digest",
                )
              : "",
          ),
      ),
    1,
  );
}
function demoPanel(i, n = 0) {
  const titles = Object.keys(demos[i]),
    x = demos[i][titles[n]];
  return (
    '<div class="shortcuts">' +
    join(titles, (title, j) =>
      btn(
        esc(title),
        "document.getElementById('demo').innerHTML=demoPanel(" +
          i +
          "," +
          j +
          ")",
        j === n ? "selected" : "",
      ),
    ) +
    '</div><pre id="sample">' +
    hi(typeof x === "string" ? x : json(x)) +
    "</pre>" +
    btn("複製片段", "copySample(this)") +
    "　<small>教學節錄，僅列相關內容。</small>"
  );
}
async function copySample(b) {
  try {
    await navigator.clipboard.writeText($("sample").textContent);
    b.textContent = "已複製";
  } catch {
    window.getSelection().selectAllChildren($("sample"));
    b.textContent = "已選取，請手動複製";
  }
}
function mark(k, i, b) {
  if (state[k].includes(i)) state[k] = state[k].filter((j) => j !== i);
  else state[k].push(i);
  save();
  b.textContent = markLabel(k, i);
}
function markLabel(k, i) {
  return k === "fav"
    ? state.fav.includes(i)
      ? "★ 已收藏"
      : "☆ 收藏"
    : state.done.includes(i)
      ? "✓ 已完成"
      : "標記完成";
}
function chapter(i) {
  const c = chapters[i],
    k = unit(i);
  const shape =
    c.kind === "map"
      ? "關聯"
      : c.kind === "time"
        ? "歷程"
        : c.kind === "steps"
          ? "步驟"
          : "比較";
  const reading =
    '<div class="lesson"><div class="eyebrow"><a href="#" onclick="go(0);paths(' +
    k +
    ');return false">' +
    units[k][0] +
    "</a>　 /　 第 " +
    pad(i + 1) +
    " 章</div><h1>" +
    esc(c.title) +
    '</h1><p class="lead">' +
    esc(c.lead) +
    "</p>" +
    '<div class="read"><div><h2 id="core">' +
    esc(c.subtitle) +
    '</h2><dl class="concepts ' +
    c.kind +
    '">' +
    join(
      c.rows,
      ([label, body], idx) =>
        "<div><dt>" +
        (["steps", "time"].includes(c.kind)
          ? "<small>" + pad(idx + 1) + "</small>"
          : "") +
        esc(label) +
        "</dt><dd>" +
        esc(body) +
        "</dd></div>",
    ) +
    "</dl>" +
    '<section class="scene" id="scene"><b>案例</b><h2>' +
    esc(c.example) +
    "</h2><p>" +
    esc(c.story) +
    "</p>" +
    (demos[i]
      ? "<details><summary>展開範例　·　" +
        esc(Object.keys(demos[i]).join(" ／ ")) +
        '</summary><div id="demo">' +
        demoPanel(i) +
        "</div></details>"
      : "") +
    "</section>" +
    '<div class="tip">' +
    esc(c.note) +
    "</div>" +
    '<details id="src"><summary>規範與課堂資料</summary><div class="shortcuts">' +
    join(sources(i), ([name, u]) => link(u, name)) +
    "</div>" +
    join(c.decks, deck) +
    "</details>" +
    '<details id="notes" ' +
    (state.notes[i] ? "open" : "") +
    '><summary>我的筆記</summary><textarea aria-label="章節筆記" placeholder="儲存在這個瀏覽器，請勿填入個資" oninput="state.notes[' +
    i +
    ']=this.value;save()">' +
    esc(state.notes[i] || "") +
    "</textarea></details>" +
    '<div class="shortcuts chapterbar">' +
    (i ? btn("← 上一章", "chapter(" + (i - 1) + ")") : "") +
    btn(markLabel("done", i), "mark('done'," + i + ",this)") +
    btn(
      i < 27 ? "下一章　→" : "回到首頁",
      i < 27 ? "chapter(" + (i + 1) + ")" : "go(0)",
      "cta",
    ) +
    "</div>" +
    (i < 27
      ? "<small>接續閱讀　" +
        pad(i + 2) +
        "　" +
        chapters[i + 1].title +
        "</small>"
      : "") +
    '</div><div class="toc"><b>本章導覽</b><a href="#core">' +
    shape +
    '重點</a><a href="#scene">案例' +
    (demos[i] ? "與實作" : "") +
    '</a><a href="#src" onclick="document.getElementById(\'src\').open=true">規範與課堂資料</a><a href="#notes" onclick="document.getElementById(\'notes\').open=true">筆記</a></div></div></div>';
  draw(
    '<div class="shortcuts tools">' +
      (round ? btn("返回作答進度", "renderQuestion()") : "") +
      btn(markLabel("fav", i), "mark('fav'," + i + ",this)") +
      "</div>" +
      reading,
    100 + i,
  );
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.body.classList.remove("show", "menu");
  if (
    e.target.matches("input,textarea,select") ||
    !document.body.classList.contains("show") ||
    current < 0
  )
    return;
  if (e.key === "ArrowRight" && current < 27) chapter(current + 1);
  if (e.key === "ArrowLeft" && current > 0) chapter(current - 1);
});
function dictionary() {
  draw(
    '<h1>名詞與資源百科</h1><input placeholder="篩選中英文關鍵詞" aria-label="篩選名詞" oninput="lookup(this.value)"><div id="list"></div>',
    3,
  );
  lookup("");
}
function lookup(q) {
  const hit = (s) => s.toLowerCase().includes(q.toLowerCase());
  $("list").innerHTML =
    join(terms, ([t, m, i]) =>
      hit(t + m)
        ? '<div class="line">' +
          btn(pad(i + 1), "chapter(" + i + ")") +
          "<b>" +
          t +
          "</b>" +
          m +
          "</div>"
        : "",
    ) + join(Object.keys(fields).sort(), (t) => (hit(t) ? structure(t) : "")) ||
    "<p>找不到符合的名詞。</p>";
}
$("find").oninput = (e) => {
  const q = e.target.value.toLowerCase().trim();
  if (!q) return go(0);
  const hit = (s) => s.toLowerCase().includes(q);
  const results =
    join(chapters, (c, i) =>
      hit(
        [
          c.title,
          quickNotes[i],
          c.lead,
          c.subtitle,
          c.rows,
          c.example,
          c.story,
          c.note,
          JSON.stringify(demos[i]),
          terms.filter((t) => t[2] === i),
        ].join(),
      )
        ? row(i)
        : "",
    ) +
    join(Object.keys(fields), (t) => (hit(t) ? structure(t) : "")) +
    join(decks, ([a], i) =>
      hit(a + (window.slides?.[i] || []).join()) ? deck(i) : "",
    );
  draw(
    "<h2>教材搜尋</h2>" +
      (results || "<p>找不到符合的教材。可改用資源英文名稱搜尋。</p>"),
  );
};
function flash(i = 0) {
  const [t, m, j] = terms[i];
  draw(
    "<b>記憶卡　" +
      (i + 1) +
      " / " +
      terms.length +
      "</b><article><h1>" +
      t +
      '</h1><details><summary style="color:white">點擊翻面</summary><h2>' +
      m +
      "</h2></details></article>" +
      btn("上一張", "flash(" + ((i + terms.length - 1) % terms.length) + ")") +
      " " +
      btn("隨機", "flash(Math.floor(Math.random()*terms.length))") +
      " " +
      btn("下一張 →", "flash(" + ((i + 1) % terms.length) + ")", "cta") +
      row(j),
    4,
  );
}
function cheat() {
  const tables = [
    [
      "交換目的",
      [
        "異動通知 · HL7 v2 ADT",
        "完整臨床文件 · CDA 或 FHIR document",
        "單筆存取 · FHIR REST",
      ],
    ],
    [
      "識別資料",
      [
        "主機內的位置 · [base]/Patient/p1",
        "病歷號 · identifier.system + value",
        "跨資源參照 · subject.reference",
      ],
    ],
    [
      "門診紀錄",
      [
        "預約 → 就醫 → 診斷",
        "Appointment → Encounter → Condition",
        "醫囑 → 結果 → 報告",
        "ServiceRequest → Observation → DiagnosticReport",
      ],
    ],
    [
      "REST 指令",
      [
        "GET /Patient/p1　讀取",
        "GET /Patient?name=Lin　搜尋",
        "POST /Patient　新增",
        "PUT /Patient/p1　整筆更新",
        "PATCH /Patient/p1　局部修改",
        "DELETE /Patient/p1　刪除",
      ],
    ],
    [
      "回應碼",
      [
        "200 成功　201 已建立　204 無本文",
        "400 請求錯誤　401 缺有效認證",
        "403 禁止　404 找不到　410 已移除",
        "412 前提不符　422 無法處理內容",
        "500 伺服器內部錯誤",
      ],
    ],
    [
      "規範與整合",
      [
        "TW Core · 比版本、看切片、驗證正反例",
        "SMART · 探索、授權、交換權杖、查詢",
        "CDS · 事件、預取、建議、採納",
        "AI · 保存原文、核對證據、人工審閱",
      ],
    ],
  ];
  draw(
    "<h1>FHIR R4 考前速查</h1>" +
      btn("列印", "print()") +
      '<div class="sheet">' +
      join(
        tables,
        ([t, list]) =>
          "<section><h3>" + t + "</h3>" + list.join("<br>") + "</section>",
      ) +
      "</div>",
    7,
  );
}
