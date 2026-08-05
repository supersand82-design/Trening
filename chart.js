const days = ["2.7","","4.7","","","7.7","","","","11.7","","","14.7","","","17.7","","","20.7","","22.7","","24.7","","26.7","","28.7","","30.7","","1.8","","3.8","","5.8"];
const load = [71,0,76,9,0,143,0,0,0,74,22,0,0,49,33,4,29,0,26,51,0,22,28,56,59,109,11,51,11,14,0,86,89,17,10];
const ctl = [1.7,1.6,3.4,3.5,3.4,6.7,6.6,6.4,6.3,7.8,8.2,8.0,7.8,8.8,9.3,9.2,9.7,9.5,9.8,10.8,10.6,10.8,11.2,12.3,13.4,15.6,15.5,16.4,16.2,16.2,15.8,17.4,19.1,19.1,18.9];
const atl = [9.5,8.2,17.2,16.1,14.0,31.2,27.0,23.4,20.3,27.4,26.7,23.2,20.1,23.9,25.1,22.3,23.2,20.1,20.9,24.9,21.6,21.6,22.5,27.0,31.2,41.6,37.5,39.3,35.5,32.7,28.3,36.0,43.1,39.6,35.6];

new Chart(document.getElementById('loadChart'), {
  data: {
    labels: days,
    datasets: [
      {type:'bar', label:'Belastning', data: load, backgroundColor:'rgba(154,163,172,0.45)', order:2, barThickness:5, borderRadius:2},
      {type:'line', label:'Fitness (CTL)', data: ctl, borderColor:'#3e8fd0', borderWidth:2, pointRadius:0, tension:0.3, order:1},
      {type:'line', label:'Fatigue (ATL)', data: atl, borderColor:'#db7a34', borderWidth:2, pointRadius:0, tension:0.3, order:0}
    ]
  },
  options: {
    responsive:true, maintainAspectRatio:false,
    plugins:{ legend:{display:false}, tooltip:{ backgroundColor:'#21262b', borderColor:'#2c3239', borderWidth:1, titleColor:'#ecedee', bodyColor:'#9aa3ac' } },
    scales:{
      x:{ ticks:{ color:'#697280', font:{size:10.5, family:"'JetBrains Mono', monospace"}, maxRotation:0, autoSkip:false }, grid:{display:false}, border:{color:'#2c3239'} },
      y:{ ticks:{ color:'#697280', font:{size:10.5, family:"'JetBrains Mono', monospace"} }, grid:{ color:'#2c3239' }, border:{display:false} }
    }
  }
});
