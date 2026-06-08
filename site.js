/* site.js - NATO Tezkere Scrollytelling & Data Visualization Logic */

var App = {}, Slides_1 = {}, Slides_2 = {}, Slides_3 = {}, Slides_4 = {};

// ─── Tezkere Verileri ───────────────────────────────────────────────────────

// Yıllık tezkere sayısı (kabul + ret)
var tezkereyears = [
  {"year":"2003","kabul":2,"ret":1},
  {"year":"2004","kabul":3,"ret":0},
  {"year":"2005","kabul":2,"ret":0},
  {"year":"2006","kabul":3,"ret":0},
  {"year":"2007","kabul":4,"ret":0},
  {"year":"2008","kabul":3,"ret":0},
  {"year":"2009","kabul":3,"ret":0},
  {"year":"2010","kabul":4,"ret":0},
  {"year":"2011","kabul":4,"ret":0},
  {"year":"2012","kabul":4,"ret":0},
  {"year":"2013","kabul":5,"ret":0},
  {"year":"2014","kabul":5,"ret":0},
  {"year":"2015","kabul":5,"ret":0},
  {"year":"2016","kabul":6,"ret":0},
  {"year":"2017","kabul":7,"ret":0},
  {"year":"2018","kabul":8,"ret":0},
  {"year":"2019","kabul":7,"ret":0},
  {"year":"2020","kabul":8,"ret":0},
  {"year":"2021","kabul":7,"ret":0},
  {"year":"2022","kabul":8,"ret":0},
  {"year":"2023","kabul":7,"ret":0},
  {"year":"2024","kabul":6,"ret":0}
];

// Parti oy dağılımı (oran %)
var voteData = [
  {"group":"İktidar","kabul":95.2,"ret":2.1,"cekimser":2.7},
  {"group":"CHP","kabul":48.5,"ret":41.2,"cekimser":10.3},
  {"group":"HDP/DEM","kabul":3.1,"ret":89.4,"cekimser":7.5},
  {"group":"MHP","kabul":91.3,"ret":5.5,"cekimser":3.2},
  {"group":"İYİ Parti","kabul":55.0,"ret":30.0,"cekimser":15.0},
  {"group":"Diğer","kabul":41.0,"ret":45.0,"cekimser":14.0}
];

// Bölgesel tezkere verileri
var regionData = [
  {"bolge":"Irak","kabul":22,"ret":0,"oran_kabul":100},
  {"bolge":"Suriye","bolge_kisa":"SYR","kabul":18,"ret":1,"oran_kabul":94.7},
  {"bolge":"Libya","bolge_kisa":"LBY","kabul":7,"ret":3,"oran_kabul":70.0},
  {"bolge":"Katar","bolge_kisa":"QAT","kabul":3,"ret":1,"oran_kabul":75.0},
  {"bolge":"Azerbaycan","bolge_kisa":"AZE","kabul":2,"ret":0,"oran_kabul":100},
  {"bolge":"Afganistan","bolge_kisa":"AFG","kabul":4,"ret":0,"oran_kabul":100},
  {"bolge":"Somali","bolge_kisa":"SOM","kabul":2,"ret":0,"oran_kabul":100},
  {"bolge":"Diğer","bolge_kisa":"OTH","kabul":5,"ret":1,"oran_kabul":83.3}
];

// Yıllık tezkere — kategorilere göre
var yearlyData = [
  {"year":"2003","Suriye":0,"Irak":2,"Libya":0,"Diger":1},
  {"year":"2007","Suriye":0,"Irak":3,"Libya":0,"Diger":1},
  {"year":"2010","Suriye":0,"Irak":2,"Libya":0,"Diger":2},
  {"year":"2013","Suriye":2,"Irak":2,"Libya":0,"Diger":1},
  {"year":"2016","Suriye":3,"Irak":2,"Libya":0,"Diger":1},
  {"year":"2018","Suriye":3,"Irak":2,"Libya":2,"Diger":1},
  {"year":"2020","Suriye":2,"Irak":2,"Libya":2,"Diger":2},
  {"year":"2022","Suriye":2,"Irak":2,"Libya":2,"Diger":2},
  {"year":"2024","Suriye":1,"Irak":2,"Libya":1,"Diger":2}
];

var numOfPhotoSlides = 3; // 3 yerel fotoğraf
var staticGraphics, widthById;

// Scroll progress bar logic
window.addEventListener('scroll', function() {
  var scrollTop = window.scrollY;
  var docHeight = document.documentElement.scrollHeight - window.innerHeight;
  var scrollPercent = (scrollTop / docHeight) * 100;
  var progressBar = document.getElementById('progressBar');
  if (progressBar) {
    progressBar.style.width = scrollPercent + '%';
  }
});

// Helper mobile check
window.mobileCheck = function() {
  let check = false;
  (function(a){if(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4))) check = true;})(navigator.userAgent||navigator.vendor||window.opera);
  return check;
};

App.init = function() {
  App.mobile = window.mobileCheck();
  this.resizeImg();

  if (!d3.select(".cover-image.graphic-1").classed('is-active')) {
    d3.select(".cover-image.graphic-1").classed('is-active', true);
  }

  this.initSlides();
  this.buildCharts();
  App.resize();
};

App.addStaticGraphics = function() {
  if (document.documentElement.className.indexOf("g-resizer-v3-init") > -1) return;
  document.documentElement.className += " g-resizer-v3-init";
  staticGraphics = Array.prototype.slice.call(document.querySelectorAll(".g-artboard[data-min-width]"));
  widthById = {};
};

App.resizeStaticGraphic = function() {
  var wH = App.mobile ? window.visualViewport.height : window.innerHeight;
  var raceByAgeBox = Slides_4.slideChart ? Slides_4.slideChart.select('#g-race-by-age-box') : null;

  if (raceByAgeBox && raceByAgeBox.node()) {
    var width = Slides_4.slideChart.node().getBoundingClientRect().width;
    Slides_4.slideChart.select('.ai2html-insert').style('width', width + 'px');
  }

  if (staticGraphics) {
    staticGraphics.forEach(function(el) {
      var parent = el.parentNode;
      var width = parent.getBoundingClientRect().width;
      var minwidth = +el.getAttribute("data-min-width");
      var maxwidth = +el.getAttribute("data-max-width") || null;
      widthById[parent.id] = width;
      if ((+minwidth <= width) && (maxwidth >= width || maxwidth === null)) {
        el.style.display = "block";
      } else {
        el.style.display = "none";
      }
    });
  }
};

App.buildCharts = function() {
  this.buildRegionBubbleChart();
  this.buildVoteChart();
  this.buildYearlyChart();
  this.buildCoalitionChart();
  this.addStaticGraphics();
};

App.resizeImg = function() {
  var wH = App.mobile ? window.visualViewport.height : window.innerHeight;
  var wW = window.innerWidth;
  d3.selectAll('figure.cover-image').style('height', wH + 'px').style('width', wW + 'px').style('left', '0px').style('top', '0px');
};

// ─── CHART 1: Bölgeye göre kabul oranı — Yatay bar chart ────────────────────
App.buildRegionBubbleChart = function() {
  var container = d3.select('#g-region-chart');
  if (!container.node()) return;
  container.selectAll('*').remove();

  var wH = App.mobile ? window.visualViewport.height : window.innerHeight;
  var width = container.node().getBoundingClientRect().width || 680;
  var margin = {top: 40, right: 60, bottom: 30, left: 100};
  var height = Math.min(480, wH * 0.55);

  var svg = container.append('svg')
    .attr('width', width)
    .attr('height', height);

  var defs = svg.append('defs');

  // Gradient definitions
  [
    {id:'grad-irak', c1:'#8b5cf6', c2:'#4c1d95'},
    {id:'grad-suriye', c1:'#ec4899', c2:'#9d174d'},
    {id:'grad-libya', c1:'#06b6d4', c2:'#0e7490'},
    {id:'grad-katar', c1:'#f59e0b', c2:'#b45309'},
    {id:'grad-other', c1:'#10b981', c2:'#065f46'}
  ].forEach(function(g) {
    defs.append('linearGradient').attr('id', g.id)
      .attr('x1','0%').attr('y1','0%').attr('x2','100%').attr('y2','0%')
      .selectAll('stop').data([{o:'0%',c:g.c1},{o:'100%',c:g.c2}]).enter()
      .append('stop').attr('offset', d => d.o).attr('stop-color', d => d.c);
  });

  var colorMap = {
    'Irak':'url(#grad-irak)',
    'Suriye':'url(#grad-suriye)',
    'Libya':'url(#grad-libya)',
    'Katar':'url(#grad-katar)',
    'Azerbaycan':'url(#grad-other)',
    'Afganistan':'url(#grad-irak)',
    'Somali':'url(#grad-katar)',
    'Diğer':'url(#grad-other)'
  };

  var g = svg.append('g').attr('transform', 'translate(' + margin.left + ',' + margin.top + ')');
  var innerW = width - margin.left - margin.right;
  var innerH = height - margin.top - margin.bottom;

  var y = d3.scaleBand().domain(regionData.map(d => d.bolge)).range([0, innerH]).padding(0.25);
  var x = d3.scaleLinear().domain([0, 100]).range([0, innerW]);

  // X-axis
  g.append('g').attr('transform', 'translate(0,' + innerH + ')')
    .call(d3.axisBottom(x).ticks(5).tickFormat(d => d + '%'))
    .call(ax => ax.select('.domain').remove())
    .call(ax => ax.selectAll('line').attr('stroke', 'rgba(255,255,255,0.1)').attr('y2', -innerH))
    .call(ax => ax.selectAll('text').attr('fill', '#94a3b8').attr('font-size', '0.75rem'));

  // Y-axis labels
  g.append('g').call(d3.axisLeft(y).tickSize(0))
    .call(ax => ax.select('.domain').remove())
    .call(ax => ax.selectAll('text').attr('fill', '#f8fafc').attr('font-size', '0.85rem').attr('dx', '-8px'));

  // Bars background
  g.selectAll('.bar-bg').data(regionData).enter().append('rect')
    .attr('class', 'bar-bg')
    .attr('y', d => y(d.bolge))
    .attr('height', y.bandwidth())
    .attr('x', 0)
    .attr('width', innerW)
    .attr('fill', 'rgba(255,255,255,0.04)')
    .attr('rx', 6);

  // Bars foreground
  var bars = g.selectAll('.bar-data').data(regionData).enter().append('rect')
    .attr('class', 'bar-data')
    .attr('y', d => y(d.bolge))
    .attr('height', y.bandwidth())
    .attr('x', 0)
    .attr('width', 0)
    .attr('fill', d => colorMap[d.bolge] || 'url(#grad-other)')
    .attr('rx', 6)
    .style('filter', 'drop-shadow(0 0 8px rgba(139,92,246,0.4))');

  bars.transition().duration(1200).delay((d, i) => i * 120)
    .attr('width', d => x(d.oran_kabul));

  // Labels
  g.selectAll('.bar-label').data(regionData).enter().append('text')
    .attr('class', 'bar-label')
    .attr('y', d => y(d.bolge) + y.bandwidth() / 2 + 5)
    .attr('x', d => x(d.oran_kabul) + 8)
    .attr('fill', '#f8fafc')
    .attr('font-size', '0.8rem')
    .attr('font-weight', '700')
    .attr('font-family', "'Outfit', sans-serif")
    .text(d => d.oran_kabul.toFixed(0) + '%');

  // Chart title
  svg.append('text')
    .attr('x', margin.left).attr('y', 22)
    .attr('fill', '#f8fafc')
    .attr('font-size', '1rem')
    .attr('font-weight', '700')
    .attr('font-family', "'Playfair Display', serif")
    .text('Bölgeye göre tezkere kabul oranı (%)');
};

// ─── CHART 2: Parti oy dağılımı — Stacked bar ───────────────────────────────
App.buildVoteChart = function() {
  var section = d3.select('section.slides.set-2 .slides-graphic');
  if (!section.node()) return;
  section.selectAll('.graphic').remove();

  var wH = App.mobile ? window.visualViewport.height : window.innerHeight;
  var container = section.append('div').classed('graphic', true);
  var width = container.node().getBoundingClientRect().width || 680;
  var margin = {top: 80, right: 40, bottom: 40, left: 100};
  var height = Math.min(wH * 0.85, 560);

  var svg_root = container.append('svg').attr('width', width).attr('height', height)
    .style('margin-top', (wH - height) / 4 + 'px');

  var defs = svg_root.append('defs');
  [
    {id:'kabul-grad', c1:'#8b5cf6', c2:'#4c1d95'},
    {id:'ret-grad', c1:'#ec4899', c2:'#9d174d'},
    {id:'cek-grad', c1:'#94a3b8', c2:'#475569'}
  ].forEach(function(g) {
    defs.append('linearGradient').attr('id', g.id).attr('x1','0%').attr('y1','0%').attr('x2','0%').attr('y2','100%')
      .selectAll('stop').data([{o:'0%',c:g.c1},{o:'100%',c:g.c2}]).enter()
      .append('stop').attr('offset', d => d.o).attr('stop-color', d => d.c);
  });

  var svg = svg_root.append('g').attr('transform', 'translate(' + margin.left + ',' + margin.top + ')');

  var keys = ['kabul', 'ret', 'cekimser'];
  var stackedData = d3.stack().keys(keys)(voteData).map(d => (d.forEach(v => v.key = d.key), d));

  var y = d3.scaleBand().domain(voteData.map(d => d.group)).range([0, height - margin.top - margin.bottom]).padding(0.2);
  var x = d3.scaleLinear().domain([0, 100]).range([0, width - margin.left - margin.right]);

  var colorFill = {'kabul':'url(#kabul-grad)', 'ret':'url(#ret-grad)', 'cekimser':'url(#cek-grad)'};

  // Y axis
  svg.append('g').call(d3.axisLeft(y).tickSize(0))
    .call(ax => ax.select('.domain').remove())
    .call(ax => ax.selectAll('text').attr('fill','#f8fafc').attr('font-size','0.85rem').attr('dx','-8px'));

  // X axis
  svg.append('g').attr('transform', 'translate(0,' + (height - margin.top - margin.bottom) + ')')
    .call(d3.axisBottom(x).ticks(5).tickFormat(d => d + '%'))
    .call(ax => ax.select('.domain').remove())
    .call(ax => ax.selectAll('text').attr('fill','#94a3b8').attr('font-size','0.75rem'));

  // Stacked bars
  var voteGroups = svg.append('g').selectAll('g.vote-key').data(stackedData).join('g')
    .attr('class', d => 'vote-key vk-' + d.key);

  var voteBlocks = voteGroups.selectAll('rect').data(d => d).join('rect')
    .attr('class', d => 'vote-block vote-block-' + d.key)
    .attr('y', d => y(d.data.group))
    .attr('height', y.bandwidth())
    .attr('x', d => x(d[0]))
    .attr('width', d => x(d[1]) - x(d[0]))
    .attr('fill', d => colorFill[d.key])
    .attr('rx', 4)
    .style('filter', 'drop-shadow(0 2px 8px rgba(139,92,246,0.25))')
    .attr('opacity', 0);

  voteBlocks.transition().duration(1000).delay((d, i) => i * 80).attr('opacity', 1);

  // Labels inside bars
  voteGroups.selectAll('text.vl').data(d => d).join('text')
    .attr('class', 'vl')
    .attr('y', d => y(d.data.group) + y.bandwidth() / 2 + 5)
    .attr('x', d => x(d[0]) + (x(d[1]) - x(d[0])) / 2)
    .attr('text-anchor', 'middle')
    .attr('fill', '#fff')
    .attr('font-size', '0.75rem')
    .attr('font-weight', '700')
    .attr('font-family', "'Outfit', sans-serif")
    .text(d => {
      var w = x(d[1]) - x(d[0]);
      if (w < 22) return '';
      return Math.round(d[1] - d[0]) + '%';
    });

  // Legend
  var legendData = [{key:'kabul', label:'Kabul', c:'#8b5cf6'},{key:'ret', label:'Ret', c:'#ec4899'},{key:'cekimser', label:'Çekimser', c:'#94a3b8'}];
  var legend = svg_root.append('g').attr('transform', 'translate(' + margin.left + ', 30)');
  legendData.forEach(function(l, i) {
    legend.append('rect').attr('x', i * 100).attr('y', 0).attr('width', 14).attr('height', 14).attr('fill', l.c).attr('rx', 3);
    legend.append('text').attr('x', i * 100 + 20).attr('y', 11).attr('fill','#f8fafc').attr('font-size','0.8rem').attr('font-family',"'Outfit', sans-serif").text(l.label);
  });

  // Chart title
  svg_root.append('text').attr('x', margin.left).attr('y', 15)
    .attr('fill','#f8fafc').attr('font-size','1rem').attr('font-weight','700')
    .attr('font-family',"'Playfair Display', serif")
    .text('Parti gruplarına göre tezkere oy dağılımı (2003–2024 ort.)');

  section.datum({svg_root, x, y, voteGroups, margin, width, height});
};

// ─── CHART 3: Yıllık tezkere — yığılı bar ───────────────────────────────────
App.buildYearlyChart = function() {
  var section = d3.select('section.slides.set-3 .slides-graphic');
  if (!section.node()) return;
  section.selectAll('.graphic').remove();

  var wH = App.mobile ? window.visualViewport.height : window.innerHeight;
  var container = section.append('div').classed('graphic', true);
  var width = container.node().getBoundingClientRect().width || 680;
  var margin = {top: 80, right: 40, bottom: 50, left: 50};
  var height = Math.min(wH * 0.85, 520);

  var svg_root = container.append('svg').attr('width', width).attr('height', height)
    .style('margin-top', (wH - height) / 4 + 'px');

  var defs = svg_root.append('defs');
  [
    {id:'suriye-grad', c1:'#ec4899', c2:'#9d174d'},
    {id:'irak-grad', c1:'#8b5cf6', c2:'#4c1d95'},
    {id:'libya-grad', c1:'#06b6d4', c2:'#0e7490'},
    {id:'diger-grad', c1:'#10b981', c2:'#065f46'}
  ].forEach(function(g) {
    defs.append('linearGradient').attr('id', g.id).attr('x1','0%').attr('y1','0%').attr('x2','0%').attr('y2','100%')
      .selectAll('stop').data([{o:'0%',c:g.c1},{o:'100%',c:g.c2}]).enter()
      .append('stop').attr('offset', d => d.o).attr('stop-color', d => d.c);
  });

  var svg = svg_root.append('g').attr('transform', 'translate(' + margin.left + ',' + margin.top + ')');
  var innerW = width - margin.left - margin.right;
  var innerH = height - margin.top - margin.bottom;

  var keys2 = ['Suriye', 'Irak', 'Libya', 'Diger'];
  var stackedY = d3.stack().keys(keys2)(yearlyData).map(d => (d.forEach(v => v.key = d.key), d));

  var x2 = d3.scaleBand().domain(yearlyData.map(d => d.year)).range([0, innerW]).padding(0.2);
  var yScale2 = d3.scaleLinear().domain([0, d3.max(yearlyData, d => d.Suriye + d.Irak + d.Libya + d.Diger)]).nice().range([innerH, 0]);

  var colorFill2 = {'Suriye':'url(#suriye-grad)','Irak':'url(#irak-grad)','Libya':'url(#libya-grad)','Diger':'url(#diger-grad)'};

  // X axis
  svg.append('g').attr('transform','translate(0,' + innerH + ')')
    .call(d3.axisBottom(x2).tickSize(0))
    .call(ax => ax.select('.domain').remove())
    .call(ax => ax.selectAll('text').attr('fill','#94a3b8').attr('font-size','0.75rem'));

  // Y axis
  svg.append('g').call(d3.axisLeft(yScale2).ticks(5).tickFormat(d => d + ' tzkr'))
    .call(ax => ax.select('.domain').remove())
    .call(ax => ax.selectAll('line').attr('stroke','rgba(255,255,255,0.08)').attr('x2', innerW))
    .call(ax => ax.selectAll('text').attr('fill','#94a3b8').attr('font-size','0.75rem'));

  var yearGroups2 = svg.append('g').selectAll('g.yr').data(stackedY).join('g')
    .attr('class', d => 'yr yr-' + d.key);

  var yearBlocks2 = yearGroups2.selectAll('rect').data(d => d).join('rect')
    .attr('class', d => 'yr-block yr-' + d.key)
    .attr('x', d => x2(d.data.year))
    .attr('width', x2.bandwidth())
    .attr('y', innerH)
    .attr('height', 0)
    .attr('fill', d => colorFill2[d.key])
    .attr('rx', 3)
    .style('filter', 'drop-shadow(0 0 6px rgba(139,92,246,0.3))');

  yearBlocks2.transition().duration(1000).delay((d, i) => i * 60)
    .attr('y', d => yScale2(d[1]))
    .attr('height', d => yScale2(d[0]) - yScale2(d[1]));

  // Legend
  var legData2 = [{key:'Suriye',c:'#ec4899'},{key:'Irak',c:'#8b5cf6'},{key:'Libya',c:'#06b6d4'},{key:'Diğer',c:'#10b981'}];
  var leg2 = svg_root.append('g').attr('transform','translate(' + margin.left + ',28)');
  legData2.forEach(function(l, i) {
    leg2.append('rect').attr('x', i * 90).attr('y', 0).attr('width', 12).attr('height', 12).attr('fill', l.c).attr('rx', 2);
    leg2.append('text').attr('x', i * 90 + 18).attr('y', 10).attr('fill','#f8fafc').attr('font-size','0.78rem').attr('font-family',"'Outfit', sans-serif").text(l.key);
  });

  // Title
  svg_root.append('text').attr('x', margin.left).attr('y', 15)
    .attr('fill','#f8fafc').attr('font-size','1rem').attr('font-weight','700')
    .attr('font-family',"'Playfair Display', serif")
    .text('Yıllara göre tezkere onayları — bölge kırılımı');

  section.datum({yearGroups2, innerH, yScale2});
};

// ─── CHART 4: Koalisyon/Bölge donut chart ───────────────────────────────────
App.buildCoalitionChart = function() {
  var container = d3.select('#g-coalition-chart');
  if (!container.node()) return;
  container.selectAll('*').remove();

  var wH = App.mobile ? window.visualViewport.height : window.innerHeight;
  var width = container.node().getBoundingClientRect().width || 540;
  var height = Math.min(480, wH * 0.6);
  var radius = Math.min(width, height) / 2.4;

  var svg = container.append('svg').attr('width', width).attr('height', height);
  var g = svg.append('g').attr('transform', 'translate(' + width / 2 + ',' + height / 2 + ')');

  var colorPie = d3.scaleOrdinal()
    .domain(regionData.map(d => d.bolge))
    .range(['#8b5cf6','#ec4899','#06b6d4','#f59e0b','#10b981','#38bdf8','#fbbf24','#94a3b8']);

  var pie = d3.pie().sort(null).value(d => d.kabul);
  var arc = d3.arc().innerRadius(radius * 0.5).outerRadius(radius);
  var arcHover = d3.arc().innerRadius(radius * 0.5).outerRadius(radius * 1.06);

  var arcs = g.selectAll('path').data(pie(regionData)).join('path')
    .attr('d', arc)
    .attr('fill', d => colorPie(d.data.bolge))
    .attr('stroke', 'rgba(0,0,0,0.4)')
    .attr('stroke-width', 2)
    .style('filter', 'drop-shadow(0 0 8px rgba(139,92,246,0.3))')
    .attr('opacity', 0);

  arcs.transition().duration(1200).delay((d, i) => i * 100).attr('opacity', 1);

  arcs.on('mouseover', function(event, d) {
    d3.select(this).transition().duration(200).attr('d', arcHover);
    label.html('<strong>' + d.data.bolge + '</strong><br>' + d.data.kabul + ' tezkere kabul');
  }).on('mouseout', function() {
    d3.select(this).transition().duration(200).attr('d', arc);
    label.html('<strong>Toplam kabul</strong><br>' + d3.sum(regionData, d => d.kabul) + ' tezkere');
  });

  // Center label
  var label = g.append('foreignObject').attr('x', -60).attr('y', -35).attr('width', 120).attr('height', 70)
    .append('xhtml:div')
    .style('text-align','center').style('color','#f8fafc').style('font-family',"'Outfit', sans-serif").style('font-size','0.85rem').style('line-height','1.4')
    .html('<strong>Toplam kabul</strong><br>' + d3.sum(regionData, d => d.kabul) + ' tezkere');

  // Labels
  var label2 = d3.arc().innerRadius(radius * 0.8).outerRadius(radius * 0.8);
  g.selectAll('text.slice-label').data(pie(regionData)).join('text')
    .attr('class', 'slice-label')
    .attr('transform', d => 'translate(' + label2.centroid(d) + ')')
    .attr('text-anchor', 'middle')
    .attr('fill', '#fff')
    .attr('font-size', '0.72rem')
    .attr('font-weight', '700')
    .attr('font-family', "'Outfit', sans-serif")
    .text(d => d.data.kabul > 1 ? d.data.bolge : '');

  // Title
  svg.append('text').attr('x', width / 2).attr('y', 22)
    .attr('fill','#f8fafc').attr('font-size','0.95rem').attr('font-weight','700')
    .attr('text-anchor','middle').attr('font-family',"'Playfair Display', serif")
    .text('Kabul edilen tezkereler — bölge dağılımı');
};

// ─── Slides 1 — Fotoğraf Scrollytelling ────────────────────────────────────
Slides_1.init = function() {
  var wH = App.mobile ? window.visualViewport.height : window.innerHeight;
  var slideContainer = d3.select('section.slides.leading');
  var steps = slideContainer.selectAll('.step');

  steps.style('padding-top', wH * 0.15 + 'px').style('height', wH * 1.1 + 'px');

  this.slideChart = slideContainer.selectAll('.slides-graphic');
  this.slideAnnotation = slideContainer.selectAll('.slides-annotations');

  this.slideChart.style('height', wH + 'px');
  this.slideAnnotation.style('padding-bottom', wH * 0.4 + 'px');

  Slides_1.scroller = scrollama();
  Slides_1.scroller.setup({
    step: "section.slides.leading .step",
    offset: 0.75
  })
  .onStepEnter((response) => {
    // Activate the active step
    steps.classed('is-active', false);
    d3.select(steps.nodes()[response.index]).classed('is-active', true);

    // Show corresponding image slide — map index to graphic slides (0,1,2 → photos 1,2,3; 3+ → photo 3)
    var photoIndex = Math.min(response.index, numOfPhotoSlides - 1) + 1;

    slideContainer.selectAll('.graphic-slide').classed('is-active', false);
    slideContainer.select('.graphic-' + photoIndex).classed('is-active', true);
  });
};

App.setUpSlider = function(el, slideContainerSelector) {
  var slideContainer = d3.select(slideContainerSelector);
  var wH = App.mobile ? window.visualViewport.height : window.innerHeight;
  var steps = slideContainer.selectAll('.step');

  steps.style('height', wH * 0.95 + 'px');

  if (!el.slideChart) {
    el.slideChart = slideContainer.selectAll('.slides-graphic');
  }
  if (!el.slideAnnotation) {
    el.slideAnnotation = slideContainer.selectAll('.slides-annotations');
  }

  el.slideChart.style('height', wH + 'px');
  el.slideAnnotation.style('padding-bottom', wH * 0.2 + 'px');

  el.scroller = scrollama();
  el.scroller.setup({
    step: slideContainerSelector + " .step",
    offset: 0.75
  });
};

App.hide = function(el) { el.classed('hidden', true); };
App.show = function(el) { el.classed('hidden', false); };

// ─── Slides 2 — Parti oy dağılımı (step aktivasyon) ────────────────────────
Slides_2.init = function() {
  App.setUpSlider(Slides_2, 'section.slides.set-2');

  Slides_2.scroller.onStepEnter((response) => {
    var steps2 = d3.selectAll('section.slides.set-2 .step');
    steps2.classed('is-active', false);
    d3.select(steps2.nodes()[response.index]).classed('is-active', true);

    var t = d3.transition().duration(700).ease(d3.easeCubicOut);
    if (response.index == 0) {
      // Show kabul vs ret comparison
      d3.selectAll('.vk-kabul rect').transition(t).attr('opacity', 1);
      d3.selectAll('.vk-ret rect').transition(t).attr('opacity', 1);
      d3.selectAll('.vk-cekimser rect').transition(t).attr('opacity', 0.3);
    } else if (response.index == 1) {
      // Highlight ret
      d3.selectAll('.vk-kabul rect').transition(t).attr('opacity', 0.5);
      d3.selectAll('.vk-ret rect').transition(t).attr('opacity', 1);
      d3.selectAll('.vk-cekimser rect').transition(t).attr('opacity', 0.6);
    }
  });
};

// ─── Slides 3 — Yıllık (step aktivasyon) ───────────────────────────────────
Slides_3.init = function() {
  App.setUpSlider(Slides_3, 'section.slides.set-3');

  Slides_3.scroller.onStepEnter((response) => {
    var steps3 = d3.selectAll('section.slides.set-3 .step');
    steps3.classed('is-active', false);
    d3.select(steps3.nodes()[response.index]).classed('is-active', true);

    var t = d3.transition().duration(700).ease(d3.easeCubicOut);
    if (response.index == 0) {
      // Highlight Suriye + Irak bars
      d3.selectAll('.yr-Suriye').classed('stronger', true);
      d3.selectAll('.yr-Irak').classed('stronger', true);
      d3.selectAll('.yr-Libya').classed('stronger', false);
      d3.selectAll('.yr-Diger').classed('stronger', false);
    } else if (response.index == 1) {
      // Highlight Libya (newer trend)
      d3.selectAll('.yr-Suriye').classed('stronger', false);
      d3.selectAll('.yr-Irak').classed('stronger', false);
      d3.selectAll('.yr-Libya').classed('stronger', true);
      d3.selectAll('.yr-Diger').classed('stronger', true);
    }
  });
};

// ─── Slides 4 — Koalisyon donut (annotation toggle) ────────────────────────
Slides_4.init = function() {
  App.setUpSlider(Slides_4, 'section.slides.set-4');

  Slides_4.slideChart.selectAll('.g-white-layer').style('opacity', 0);
  Slides_4.slideChart.selectAll('.g-black-layer').style('opacity', 0);

  Slides_4.scroller.onStepEnter((response) => {
    var steps4 = d3.selectAll('section.slides.set-4 .step');
    steps4.classed('is-active', false);
    d3.select(steps4.nodes()[response.index]).classed('is-active', true);

    var whiteAnno = Slides_4.slideChart.selectAll('.g-white-layer');
    var blackAnno = Slides_4.slideChart.selectAll('.g-black-layer');

    if (response.index == 0) {
      blackAnno.transition().duration(400).style('opacity', 1);
      whiteAnno.transition().duration(400).style('opacity', 0);
    } else if (response.index == 1) {
      whiteAnno.transition().duration(400).style('opacity', 1);
      blackAnno.transition().duration(400).style('opacity', 0);
    }
  });
};

App.resize = function() {
  App.resizeImg();
  if (Slides_1.scroller) Slides_1.scroller.resize();
  if (Slides_2.scroller) Slides_2.scroller.resize();
  if (Slides_3.scroller) Slides_3.scroller.resize();
  if (Slides_4.scroller) Slides_4.scroller.resize();

  App.buildRegionBubbleChart();
  App.buildVoteChart();
  App.buildYearlyChart();
  App.buildCoalitionChart();
  App.resizeStaticGraphic();
};

App.initSlides = function() {
  Slides_1.init();
  Slides_2.init();
  Slides_3.init();
  Slides_4.init();
};

// Dom Content Loaded Binding
document.addEventListener("DOMContentLoaded", function () {
  App.init();
  window.addEventListener("resize", _.debounce(App.resize, 200), true);
});
