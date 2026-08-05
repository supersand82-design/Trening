const week5 = [
  {date:"Man 3.8", title:"Pendling + Zwift Mad Monday", desc:"Morgen- og ettermiddagspendling, kveldens Zwift-race med gjentatte høyintensive drag.", zone:"vo2", status:"done"},
  {date:"Tir 4.8", title:"Rolig langtur", desc:"84 min i sone 2, aktiv restitusjon etter mandagens race.", zone:"end", status:"done"},
  {date:"Ons 5.8", title:"Pendling, rolig", desc:"Kun sone 1–2 på jobbveien. Hold igjen — belastningen har vært høy uten hviledager.", zone:"rec", status:"today"},
  {date:"Tor 6.8", title:"Terskeløkt: 3 × 12 min", desc:"290–305 W, 5 min lett mellom drag. Pendling som oppvarming/nedjogging.", zone:"thr", status:"plan"},
  {date:"Fre 7.8", title:"Hviledag", desc:"Kun pendling i sone 1. Ingen strukturert økt — la formen bygge seg opp før helgen.", zone:"rec", status:"plan"},
  {date:"Lør 8.8", title:"Langtur med Oliver", desc:"2,5–3 t i sone 2, jevnt drag. God base-økt før neste ukes intensitet.", zone:"end", status:"plan"},
  {date:"Søn 9.8", title:"VO2max: 5 × 4 min", desc:"350–365 W, 4 min lett mellom drag. Første VO2max-økt i blokken.", zone:"vo2", status:"plan"},
];

const week6 = [
  {date:"Man 10.8", title:"Pendling + Zwift Mad Monday", desc:"Fast ukentlig race — god VO2max-stimulus i tillegg til planlagt intensitet.", zone:"vo2", status:"plan"},
  {date:"Tir 11.8", title:"Terskeløkt: 2 × 20 min", desc:"285–300 W, 8 min lett mellom drag. Klassisk terskelbygger.", zone:"thr", status:"plan"},
  {date:"Ons 12.8", title:"Rolig pendling", desc:"Sone 1–2 begge veier. Hold pulsen lav selv om beina føles fine.", zone:"rec", status:"plan"},
  {date:"Tor 13.8", title:"VO2max: 6 × 3 min", desc:"355–366 W, 3 min lett mellom drag. Tyngste økta i blokken så langt.", zone:"vo2", status:"plan"},
  {date:"Fre 14.8", title:"Hviledag", desc:"Fri eller lett pendling. Prioriter søvn foran helgens langtur.", zone:"rec", status:"plan"},
  {date:"Lør 15.8", title:"Langtur, sone 2", desc:"2,5 t jevnt, gjerne med litt terreng for muskulær utholdenhet.", zone:"end", status:"plan"},
  {date:"Søn 16.8", title:"Terskel eller rolig, følelsesbasert", desc:"3 × 10 min @ 290 W hvis beina er friske — ellers rolig sone 2. Lytt til kroppen inn mot uke 7.", zone:"tem", status:"plan"},
];

const zoneClass = {rec:"z-rec", end:"z-end", tem:"z-tem", ss:"z-ss", thr:"z-thr", vo2:"z-vo2"};
const statusTag = {
  done: '<span class="d-tag tag-done">Gjennomført</span>',
  today: '<span class="d-tag tag-today">I dag</span>',
  plan: '<span class="d-tag tag-plan">Planlagt</span>',
};

function renderWeek(containerId, days){
  const el = document.getElementById(containerId);
  el.innerHTML = days.map(d => `
    <div class="day ${zoneClass[d.zone]}">
      <div class="d-date"><b>${d.date.split(' ')[0]}</b>${d.date.split(' ')[1]}</div>
      <div class="d-body">
        <div class="d-title">${d.title}</div>
        <div class="d-desc">${d.desc}</div>
      </div>
      ${statusTag[d.status]}
    </div>
  `).join('');
}

renderWeek('week5', week5);
renderWeek('week6', week6);
