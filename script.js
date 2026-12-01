const icons = ["◈","✧","◉","⚖","✒","❧","✦","＋","⌘","▣"];
function cardMarkup(e){
  return `<a class="event-card ${e.accent}" href="${e.id}.html">
    <div class="card-top"><span class="card-number">${e.symbol}</span><span class="card-date">${e.date}</span></div>
    <div class="card-icon">${icons[Number(e.symbol)-1] || "✧"}</div>
    <h3>${e.name}</h3><p>${e.tagline}</p><span class="card-link">Explore event ↗</span>
  </a>`;
}
function scheduleMarkup(e){
 const title = e.id==="cognitia-prelims"?"Cognitia — Prelims":e.id==="cognitia-finale"?"Cognitia — Finale":e.id==="reel-making"?"Reel Making — Submission Deadline":e.name;
 const date = e.id==="reel-making"?"10 DEC":e.date.replace(" 2026","").replace(" DEADLINE","");
 return `<a class="schedule-item" href="${e.id}.html"><span class="schedule-date">${date}</span><span class="schedule-title">${title}</span><span class="schedule-type">${e.category}</span></a>`;
}
async function loadHome(){
 const r=await fetch("events.json");const events=await r.json();
 document.querySelector("#event-grid").innerHTML=events.map(cardMarkup).join("");
 const order = ["jam","cognitia-prelims","impersona","debate","essay","poetry","reel-making","cognitia-finale","case-presentation","paper-presentation"];
 document.querySelector("#schedule-list").innerHTML=events.slice().sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id)).map(scheduleMarkup).join("");
}
if(document.body.dataset.page==="home") loadHome();
