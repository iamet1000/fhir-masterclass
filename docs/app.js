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
const units = [
    "醫療資訊基礎",
    "FHIR 核心架構",
    "臨床資源",
    "規範與臺灣實作",
    "智慧醫療與系統整合",
  ],
  starts = [0, 4, 13, 18, 23, 28],
  unit = (i) => starts.findLastIndex((n) => n <= i);
const tabs = [
  "◫　學習總覽",
  "☷　課程目錄",
  "⌘　實作實驗室",
  "▤　名詞與資源",
  "▱　記憶卡",
  "◎　模擬測驗",
  "↻　錯題複習",
  "☆　收藏與筆記",
  "⚡　考前速查",
  "▧　教材與來源",
];
const terms = lessons.flatMap((l, i) =>
  l[6].split(" ").map((t) => [...t.split("="), i]),
);
const ref = (i) =>
    urls[
      [21, 22].includes(i)
        ? 1
        : i === 23
          ? 2
          : i === 24
            ? 3
            : i === 25
              ? 7
              : i >= 26
                ? 10
                : 0
    ],
  spec = (t) => urls[0] + t.toLowerCase() + ".html",
  link = (u, t) =>
    '<a target="_blank" rel="noopener" href="' + u + '">' + t + " ↗</a>";
function draw(s, t = -1) {
  $("page").innerHTML = s;
  $("nav").innerHTML =
    join(
      tabs,
      (a, j) =>
        (j === 0
          ? "<small>學習空間</small>"
          : j === 4
            ? "<small>複習工具</small>"
            : j === 9
              ? "<small>參考資料</small>"
              : "") + btn(a, "go(" + j + ")", t === j ? "active" : ""),
    ) +
    "<small>章節導覽</small>" +
    join(lessons, ([a], i) =>
      btn(
        pad(i + 1) + "　" + a,
        "chapter(" + i + ")",
        t === 100 + i ? "active" : "",
      ),
    );
  document.body.classList.remove("menu");
  scrollTo(0, 0);
}
const art = `<svg viewBox="0 0 400 300" aria-hidden="true"><defs><pattern id="g" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#72cfea" opacity=".35"/></pattern><linearGradient id="a" x2="1" y2="1"><stop stop-color="#5affdc"/><stop offset="1" stop-color="#2572d7"/></linearGradient></defs><path fill="url(#g)" d="M0 0H400V300H0Z"/><g stroke="#57edd7" fill="none"><path d="M0 140H38L50 113 62 171 75 140H150M270 172H340L370 146H400M40 229H88L128 190M272 90L310 53H370"/><circle cx="40" cy="229" r="4"/><circle cx="370" cy="53" r="4"/></g>${[66, 33, 0].map((y) => '<g transform="translate(0 ' + y + ')"><path d="M85 112v14Q85 132 95 138L194 193Q205 199 216 193L315 138Q325 132 325 126v-14" fill="#155287" stroke="#48bee9"/><path d="M94 102L194 47Q205 41 216 47L316 102Q333 112 316 122L216 177Q205 183 194 177L94 122Q77 112 94 102" fill="url(#a)" fill-opacity=".8" stroke="#9dffff" stroke-width="2"/></g>').join("")}<path transform="translate(205 108) scale(1 .56) rotate(45)" d="M-19-62H19V-19H62V19H19V62H-19V19H-62V-19H-19Z" fill="#eaffff"/></svg>`;
function go(t) {
  $("find").value = "";
  if (t === 0 || t === 1) {
    let n = state.done.length,
      i = lessons.findIndex((l, j) => !state.done.includes(j));
    if (i < 0) i = 0;
    draw(
      (t
        ? "<h1>課程目錄</h1>"
        : "<article>" +
          art +
          "<div><b>FHIR R4　/　MASTERCLASS</b><h1>醫療資訊交換總複習</h1><p>從一筆門診紀錄出發，串起 28 堂課的觀念與實作。</p>" +
          btn(
            (n ? "繼續複習" : "開始複習") + "　→",
            "chapter(" + i + ")",
            "cta",
          ) +
          '　 <small style="color:white">' +
          n +
          ' / 28 章完成</small><progress max="28" value="' +
          n +
          '"></progress></div></article><h2>快速練習</h2><div class="grid">' +
          join([2, 4, 5], (j, k) =>
            btn(
              '<span class="right">↗</span><i>' +
                ["&lt;/&gt;", "▱", "◎"][k] +
                "</i><br>" +
                tabs[j].slice(2) +
                "<small>" +
                [
                  "送出請求，讀懂 JSON 回應",
                  "翻卡回想中英文關鍵詞",
                  "隨機抽取 10 題，即時解析",
                ][k] +
                "</small>",
              "go(" + j + ")",
              "tile",
            ),
          ) +
          "</div><h2>課程地圖　<small>5 單元</small></h2>") +
        join(
          units,
          (u, k) =>
            "<details " +
            (t || k === unit(i) ? "open" : "") +
            "><summary><b>UNIT " +
            pad(k + 1) +
            "</b>　" +
            u +
            "　<small>" +
            (starts[k + 1] - starts[k]) +
            " 章</small></summary>" +
            join(lessons, ([a], j) => (unit(j) === k ? row(j) : "")) +
            "</details>",
        ),
      t,
    );
  } else if (t === 2) lab();
  else if (t === 3) dictionary();
  else if (t === 4) flash();
  else if (t === 5 || t === 6) exam(t);
  else if (t === 7)
    draw(
      "<h1>收藏與筆記</h1>" +
        (join(lessons, (_, i) =>
          state.fav.includes(i) || state.notes[i]
            ? row(i) + esc(state.notes[i] || "")
            : "",
        ) || "在章節中按 ☆ 或寫下筆記。"),
      t,
    );
  else if (t === 8)
    draw(
      "<h1>FHIR R4 速查表</h1>" +
        btn("列印", "print()") +
        "<section>GET /Patient/p1　讀取　·　GET /Patient?name=Lin　搜尋<br>POST /Patient　建立　·　PUT /Patient/p1　整筆更新<br>PATCH /Patient/p1　局部修改　·　DELETE /Patient/p1　刪除<br>200 成功　201 已建立　204 無內容　400 請求錯誤　401 缺有效認證　403 禁止　404 找不到　410 已移除　412 前提不符　422 語意或規則錯誤　500 伺服器錯誤</section>" +
        join(
          [6, 7, 10, 15, 16, 19, 21, 23, 24],
          (i) => "<p><b>" + lessons[i][0] + "</b>　" + lessons[i][3] + "</p>",
        ) +
        "<details><summary>28 章易錯觀念</summary>" +
        join(lessons, (l) => "<p>" + l[4] + " " + l[5] + "</p>") +
        "</details>",
      t,
    );
  else
    draw(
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
      9,
    );
}
function row(i) {
  return btn(
    "<b>" +
      pad(i + 1) +
      "</b>　" +
      lessons[i][0] +
      '<span class="right">' +
      (state.done.includes(i) ? "✓" : "›") +
      "</span>",
    "chapter(" + i + ")",
    "row",
  );
}
function deck(i) {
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
function toggle(k, i) {
  let a = state[k];
  if (a.includes(i)) a.splice(a.indexOf(i), 1);
  else a.push(i);
  save();
  chapter(i);
}
function hi(x) {
  return esc(x).replace(/"([^"]*)"(\s*:)?/g, (m, s, c) =>
    c ? "<b>" + m + "</b>" : m,
  );
}
function chapter(i) {
  current = i;
  let [a, d, t, p, q, r, v] = lessons[i],
    ex = examples[t] || { resourceType: t },
    code = json(ex);
  draw(
    "<b>" +
      units[unit(i)] +
      "　/　" +
      pad(i + 1) +
      "</b><h1>" +
      a +
      '</h1><div class="read"><div><section id="core"><small>本章目標　能回答以下情境題</small><h3>' +
      esc(q) +
      "</h3><p>" +
      p +
      "</p><h3>課堂實作與補充</h3><p>" +
      supplements[i] +
      "</p><details><summary>揭曉考點與面試答法</summary>" +
      r +
      "</details>" +
      join(
        v.split(" "),
        (s) =>
          '<div class="line"><b>' +
          s.split("=")[0] +
          "</b>" +
          s.split("=")[1] +
          "</div>",
      ) +
      '</section><h2 id="data">讀懂 ' +
      t +
      "</h2>" +
      link(ref(i), "單元來源") +
      "　" +
      link(spec(t), "R4 欄位規範") +
      "<p>先辨認 resourceType，對照下方欄位的次數與型別。範例為結構節錄，未經 Profile 驗證。</p>" +
      btn(
        "複製 JSON",
        "navigator.clipboard.writeText(document.getElementById('sample').textContent)",
      ) +
      '<pre id="sample">' +
      hi(code) +
      "</pre>" +
      snippet(i) +
      structure(t) +
      flows(i) +
      '<h2 id="quiz">章節測驗</h2>' +
      questions(i) +
      '<h2 id="src">回看課堂</h2>' +
      join(d.split(" "), (j) => deck(+j)) +
      '<h2>我的筆記</h2><textarea placeholder="只保存在本機，請勿輸入個資" oninput="state.notes[' +
      i +
      ']=this.value;save()">' +
      esc(state.notes[i] || "") +
      "</textarea>" +
      btn(
        state.done.includes(i) ? "✓ 已完成" : "標記完成",
        "toggle('done'," + i + ")",
        "cta",
      ) +
      " " +
      (i < 27 ? btn("下一章 →", "chapter(" + (i + 1) + ")") : "") +
      '</div><section class="toc">' +
      btn(
        state.fav.includes(i) ? "★ 已收藏" : "☆ 收藏章節",
        "toggle('fav'," + i + ")",
      ) +
      '<p>本章目錄</p><a href="#core">觀念與情境</a><a href="#data">資源與流程</a><a href="#quiz">章節測驗</a><a href="#src">課堂簡報</a>' +
      btn("進入實驗室", "lab()") +
      "</section></div>",
    100 + i,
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
function dictionary(q = "") {
  draw(
    '<h1>名詞與資源百科</h1><input placeholder="篩選中英文關鍵詞" oninput="lookup(this.value)"><div id="list"></div>',
    3,
  );
  lookup(q);
}
function lookup(q) {
  let hit = (s) => s.toLowerCase().includes(q.toLowerCase());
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
    ) + join(Object.keys(fields).sort(), (t) => (hit(t) ? structure(t) : ""));
}
$("find").oninput = (e) => {
  let q = e.target.value.toLowerCase();
  if (!q) return go(0);
  draw(
    "<h2>搜尋結果</h2>" +
      join(bank, (x, k) =>
        (x.q + x.why).toLowerCase().includes(q)
          ? btn(esc(x.q), "chapter(" + x.i + ")", "row")
          : "",
      ) +
      join(lessons, (l, i) =>
        (l.join() + supplements[i] + terms.filter((e) => e[2] === i).join())
          .toLowerCase()
          .includes(q)
          ? row(i)
          : "",
      ) +
      join(Object.keys(fields), (t) =>
        t.toLowerCase().includes(q) ? structure(t) : "",
      ) +
      join(decks, ([a], i) =>
        (a + (window.slides?.[i] || []).join()).toLowerCase().includes(q)
          ? deck(i)
          : "",
      ),
  );
};
function flash(i = 0) {
  let [t, m, j] = terms[i];
  draw(
    "<b>記憶卡　" +
      (i + 1) +
      " / " +
      terms.length +
      "</b><article><h1>" +
      t +
      '</h1><details><summary style="color:white">點擊翻面</summary><h2>' +
      m +
      "</h2>" +
      lessons[j][3] +
      "</details></article>" +
      btn("上一張", "flash(" + ((i + terms.length - 1) % terms.length) + ")") +
      " " +
      btn("隨機", "flash(Math.floor(Math.random()*terms.length))") +
      " " +
      btn("下一張 →", "flash(" + ((i + 1) % terms.length) + ")", "cta") +
      row(j),
    4,
  );
}
