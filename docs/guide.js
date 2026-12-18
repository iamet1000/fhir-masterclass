const codes = decks.map(([name])=>name.match(/[ABC]\d-\d+/)?.[0] || (name.includes("補充")?"B3+":"B3"));
const slides = window.slides = codes.map(k=>sourcePages[k][1].map(([s])=>s));
const activities = `B1-2 13 HTML 標題與段落
B1-2 19 文字強調與註解
B1-2 27 超連結與新分頁
B1-2 35 圖片、替代文字與寬度
B1-8 3-11 學生成績計算機與偵錯
B2-2 41 建立小美的 Patient JSON
B2-2 42 建立王大夫的 Practitioner JSON
B2-3 16 Postman 讀取指定 Patient
B2-3 17-36 Patient 新增、讀取、更新與刪除
B2-4 18-30 用 Fetch 讀取並顯示病人資料
B2-7 4-10 姓名、識別碼、多條件、排序與鏈結查詢
B2-9 5-8 _include 與 _revinclude
B2-10 5-8 歷史版本、近期修改與筆數限制
B2-12 8-13 春日健檢中心｜掛號新增 Patient
B2-12 14-18 健檢量測｜將 62 公斤的 Observation 連回病人
B2-13 4-9 讀取資料後用 PUT 更新
B2-14 4-8 刪除指定資源與按鈕事件
B3 2-4 期末專題｜門診情境、參照與 Postman 測試
B3 5-12 門診表單與取值
B3+ 2-8 補充｜信箱註冊與登入
A1-1 22-31 NPM 與彩色日誌專案
A1-2 9-14 Express 伺服器與啟動指令
A1-4 2-5 建立 Vue 專案
A1-5 2-9 飲料訂購單與元件溝通
A1-6 3-16 Express 路由與 GET、POST 測試
A1-8 3-16 動態問卷、資料轉換與提交
A2-1 4-17 問卷前後端與 FHIR 代理
A2-1 18-19 延伸題｜新增病人、建立與查詢機構
A2-3 13-19 FSH 限制、切片與擴充
A2-4 2-9 SUSHI 建置與檢視輸出
A2-5 4-16 產生 IG、編輯首頁與目錄
A2-6 9-17 ConceptMap 對照與加入 IG
A2-7 6-16 組合出院病摘與上傳驗證
A2-9 14 交易一｜連鎖新增病人與生理徵象
A2-9 15 交易二｜混合 POST 與 PUT
A2-9 16 交易三｜條件式新增
A3-3 3-18 fhirclient.js 與 SMART 啟動測試
A3-4 9-25 CDS Hooks 服務與沙盒測試
A3-4 26-28 回家練習｜季節提醒與已知過敏
A3-5 2-12 patient-view 用藥紀錄與建議卡範例
A3-7 6-10 Gemini API 測試與更換詞句
A3-8 2-11 整合專案｜病人主訴、Observation 與醫師端提示
C1-3 4-5 聯測讀取與建立資源
C1-5 5-6 Base 與指定 Profile 的比較
C1-6 9-14 本機驗證與結果判讀
C1-7 5-17 交換案例｜機構、地點、病人與關聯查詢`.split("\n").map(line=>{
 const [k,p,...words]=line.split(" "), [a,b=a]=p.split("-").map(Number);
 return {k,p,a,b,title:words.join(" "),i:codes.indexOf(k)};
});
function pageView(i,j,open=false){
 const k=codes[i], s=slides[i][j], pics=figures[k+":"+(j+1)]||[];
 return '<details '+(open?'open':'')+'><summary><b>P.'+(j+1)+'</b>　'+esc(s.split("\n")[0].slice(0,50)||"原頁圖解")+'</summary><div class="original">'+esc(s)+'</div>'+
 join(pics,name=>'<a target="_blank" rel="noopener" href="lecture-media/'+name+'"><img loading="lazy" alt="簡報插圖" src="lecture-media/'+name+'"></a>')+
 (sourcePages[k][1][j][1]>pics.length||(!s&&!pics.length)?'<small>完整畫面請見原簡報第 '+(j+1)+' 頁。</small>':'')+'</details>';
}
function original(i){
 return location.protocol==="file:"?link(sourcePages[codes[i]][0],"開啟本機簡報"):"";
}
function deck(i){
 return '<details><summary>'+esc(decks[i][0])+' · '+slides[i].length+' 頁</summary>'+original(i)+join(slides[i],(_,j)=>pageView(i,j))+'</details>';
}
function activity(x){
 return '<details><summary><b>'+x.k+'　P.'+x.p+'</b>　'+x.title+'</summary>'+original(x.i)+join(slides[x.i].slice(x.a-1,x.b),(_,j)=>pageView(x.i,x.a-1+j,j===0))+'</details>';
}
function lab(){
 draw('<h1>課堂實作索引</h1><p>依講義整理練習題、示範與專題。展開可看原頁文字與插圖，圖片可點開放大。程式碼縮排、表格與版面請對照原檔。</p><small>僅供閱讀。伺服器回應為上課時的示例，請勿輸入真實個資或金鑰。</small>'+
 join(["B1 網頁基礎","B2 FHIR API","B3 期末專題","A1 Node.js 與 Vue","A2 代理、規範與交易","A3 SMART、CDS Hooks 與 AI","C1 聯測"],group=>'<h2>'+group+'</h2>'+join(activities.filter(x=>x.k.startsWith(group.slice(0,2))),activity)),2);
}
