const snippets = [
  "const sameKey = (a, b) => Boolean(a.system && a.value && a.system === b.system && a.value === b.value)\n// 僅比對識別碼，仍須確認身分",
  'const raw = input.value.trim()\nif (!raw || !Number.isFinite(Number(raw))) throw Error("請輸入數值")',
  'const type = data.resourceType\nif (type === "Bundle" && data.type === "document") {\n  console.log(data.entry?.[0]?.resource?.resourceType)\n}',
  'const cap = await fetch(base + "/metadata", {headers:{Accept:"application/fhir+json"}}).then(r => r.json())\nconsole.log(cap.rest?.flatMap(r => r.resource || []))',
  "const item = questions.map(q => ({\n  linkId: q.linkId,\n  answer: [{valueBoolean: answers[q.linkId]}]\n})) // 限已填寫的單層布林題",
  "const p = JSON.parse(body)\nconsole.log(p.name?.[0]?.family, typeof p.active)",
  "GET /Patient/p1/_history?_count=5\nGET /Patient/p1/_history/2",
  'const count = patient.identifier?.length ?? 0\nif (count < 1) throw Error("示範 Profile 至少要求一筆識別碼")',
  'const height = obs.code.coding?.some(c =>\n  c.system === "http://loinc.org" && c.code === "8302-2")',
  "const findExtension = (resource, url) =>\n  resource.extension?.filter(e => e.url === url) ?? []",
  "for (const e of bundle.entry ?? []) {\n  console.log(e.response?.status, e.response?.location)\n}",
  'const r = await fetch(base + "/Patient/p1")\nif (!r.ok) throw Error(String(r.status))\nconst patient = await r.json()',
  'const query = new URLSearchParams({patient:"p1", _include:"Observation:subject"})\nconsole.log("Observation?" + query)',
  "GET /Patient?organization=Organization/clinic\nGET /Patient?organization.name=Demo",
  "GET /Encounter?patient=p1\nGET /Condition?patient=p1\nGET /AllergyIntolerance?patient=p1",
  "const q = obs.valueQuantity\nconsole.log(q?.value, q?.system, q?.code)",
  "GET /MedicationRequest?patient=p1&status=active\nGET /MedicationStatement?patient=p1",
  'const basedOn = [{reference:"ServiceRequest/s1"}]\nconst result = {...obs, basedOn}',
  "Profile: DemoPatient\nParent: Patient\nId: demo-patient\n* identifier 1..* MS",
  'const matches = response.parameter?.filter(p => p.name === "match") ?? []\nfor (const m of matches) console.log(m.part)',
  "sushi .\n# 核對 fsh-generated/resources 下的 StructureDefinition，再執行 IG Publisher",
  "const declared = patient.meta?.profile ?? []\nconsole.log(declared.includes(profileUrl)) // 只查宣告",
  "for (const i of outcome.issue ?? []) {\n  console.log(i.severity, i.expression, i.diagnostics)\n}",
  "const client = await FHIR.oauth2.ready()\nconst patient = await client.patient.read() // 需病人情境與讀取權限",
  'const entries = body.prefetch?.activeMeds?.entry ?? []\nconst active = entries.filter(e => e.resource?.status === "active")\n// 還要檢查 subject、藥品編碼及資料完整性',
  'const identifier = [{system:"https://example.org/mrn", value:his.mrn}]\nconst subject = {reference:"Patient/" + saved.id}',
  'const prompt = "僅依原文摘要，附支持句，不補充診斷。" + syntheticFeedback\n// 後端呼叫範例見 server.cjs 的 /feedback',
  'const record = {responseId, review:"pending", draft:null}\ntry { record.draft = await summarize() }\ncatch { record.review = "manual" }',
];
function snippet(i) {
  return (
    '<h3>實作片段</h3><small>依情境使用 JavaScript、HTTP、FSH 或終端機指令。變數由呼叫端提供。</small><pre id="codeblock">' +
    hi(snippets[i]) +
    "</pre>" +
    btn(
      "複製片段",
      "navigator.clipboard.writeText(document.getElementById('codeblock').textContent)",
    )
  );
}
let current = -1;
document.addEventListener("keydown", (e) => {
  if (e.target.matches("input,textarea,select")) return;
  if (e.key === "Escape") document.body.classList.remove("show", "menu");
  if (!document.body.classList.contains("show") || !$("sample")) return;
  if (e.key === "ArrowRight" && current < 27) chapter(current + 1);
  if (e.key === "ArrowLeft" && current > 0) chapter(current - 1);
});
