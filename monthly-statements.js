// Presentation only. Keep settlement amounts and actions owned by the original pages.
(() => {
const layouts = {};
layouts['teacher'] = `<style>
*{box-sizing:border-box}
main{color:#224737;font:15px/1.45 "Noto Sans CJK SC"}
main{width:366px;flex:none;box-shadow:0 4px 12px #72522b35;border-radius:17px}
main{position:relative;background:#fff5da url(assets/finance/paper.webp);padding:10px 11px 13px;border:2px solid #86532e;border-radius:14px 18px 13px 17px;box-shadow:inset 0 0 0 3px #f5d391, inset 0 0 0 4px #bc874a,0 3px #a76f40,0 6px 10px #72522b45}
header{background:#275644 url(assets/finance/paper.webp);background-blend-mode:multiply;position:relative;border:4px solid #d59a53;border-radius:9px 7px 5px 6px;box-shadow:0 0 0 1.5px #90522a,0 3px 0 #955122,inset 0 1px 6px #142d23cc;text-align:center;color:#fff8df;padding:7px 0 10px}
h1{font:900 26px/1.3 "Noto Serif CJK SC";letter-spacing:2px;margin:0}
header svg{position:absolute;inset:0;width:100%;height:100%}
small{color:#ffe29b;font-weight:700;letter-spacing:2px;font-size:14px}
.art{display:block;width:100%;margin:10px 0 5px}
section{margin:0 4px;position:relative}
h2{margin:0;color:#64381e;font:900 18px/1.75 "Noto Serif CJK SC";display:flex;align-items:center;gap:6px;border-bottom:3px double #a8916b}
h2 svg{width:27px;height:27px}
.stamp{margin-left:auto;transform:rotate(-7deg);font:700 13px/1.5 "Noto Serif CJK SC";border:1.6px solid;border-radius:4px;letter-spacing:1px;padding:0 6px;color:#b8452c;box-shadow:inset 0 0 0 1px #ffefd6,inset 0 0 0 2px #c4503666;margin-right:5px;margin-bottom:4px}
.row,summary,.line{min-height:36px;display:flex;align-items:center;gap:8px;font-weight:600;border-bottom:1px solid #93afab99;padding:0 4px}
.row:before{content:"";width:11px;height:6px;border:solid #be5032;border-width:0 0 2.4px 2.4px;transform:rotate(-50deg) skew(-15deg);margin:-3px 2px 0 1px;border-radius:1px}
b{font:700 17px Arial;margin-left:auto;color:#2c4937;letter-spacing:.3px;padding:0 4px}
.row:first-child b{color:#88411e}
.row:nth-child(2) b{background:linear-gradient(175deg,transparent 32%,#ffdf85 33% 90%,transparent 93%);font-size:19px}
article{margin:5px 4px}
summary{cursor:pointer;border-bottom:1px dashed #c6ab7a}
summary:before{content:'';border:5px solid transparent;border-left:7px solid #42654a;margin:0 0 0 5px}
details[open] summary:before{transform:rotate(90deg)}
details small{color:inherit;letter-spacing:0;font-weight:400}
table{font-size:13px;width:100%}th{text-align:left}td{text-align:right}
.line{font-size:14px;min-height:33px;border-bottom:1px dashed #c6ab7a}
.line span{margin-left:auto;font-weight:400}
.line:before{content:'';width:7px;height:7px;border:1px solid #a87324;border-radius:50%;margin:0 3px;background:#e7ae45}
.note{font-size:12px;text-align:center;margin:8px 0 9px;color:#675338}
button:not(.close){display:block;margin:auto;width:96%;border:1.7px solid #6e8044;border-radius:13px 10px 14px 9px;color:#234731;background:#eef0cb url(assets/finance/paper.webp);background-blend-mode:multiply;font:700 16px/2.3 "Noto Sans CJK SC";box-shadow:0 2px 0 #89945c}
footer{display:flex;align-items:center;gap:9px;margin:10px 6px 0}
footer svg{width:43px;flex:none}
footer button:not(.close){font-size:21px;line-height:2.05;color:#532f18;background-color:#ffd464;border:2px solid #b17a25;box-shadow:inset 0 0 0 2px #ffea91,0 2px 0 #be8433;border-radius:25px}
</style>
<main>
<header><button class="close" aria-label="关闭">×</button><small>小 学 教 师</small><h1></h1>
<svg viewBox="0 0 330 70" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" stroke="#ffecba">
<path d="M15 26l36-13-12 29-8-10-7 5 1-10 24-13-18 18zM16 33q-15 14 3 18t7-4q-7-3-6 6t22 7" stroke-dasharray="100 3 3 4 3 3 3 3 3 3 3 3 3 3"/>
<path stroke="#fadc83" d="M280 15l5 9 10 1-8 7 2 10-10-5-9 4 2-10-7-7 11-1zM306 8v10m-5-5h10M53 43v8m-4-4h8M123 64q49-3 93 0"/>
<path stroke="#fffadc" stroke-width="5" d="M261 67h16"/><path stroke="#eda99b" stroke-width="5" d="M236 67h17"/><path fill="#aa6c3b" d="M285 67v-9h30v9Z" stroke="#e6b064"/>
</svg></header>
<img class=art src="assets/school-career/review-20261211/group-discussion.webp">
<section><h2><svg viewBox="0 0 30 30" stroke="#723919" stroke-width="1.6" stroke-linejoin="round"><path fill="#e7ad52" d="M2 6Q9 3 15 8Q21 3 28 6V26Q20 23 15 27Q8 23 2 26Z"/><path fill="#fff6dc" d="M4 3Q9 2 15 6Q21 2 26 3V22Q20 20 15 24Q9 20 4 22Z"/><path d="M15 6V24M7 9l5 1m-5 4 5 1m6-5 5-1m-5 6 5-1" stroke="#a16e3c"/></svg>教师月末记录<span class=stamp>已结算</span></h2><div id=rows></div></section>
<article></article>
<div class=note>住房、生活、兴趣与机会按实付汇总，已付项目不再扣款。</div>
<button></button><footer>
<svg viewBox="0 0 46 44" stroke="#794420" stroke-width="1.6" stroke-linejoin="round"><path fill="#ffd565" d="M5 38L9 26 31 4Q35 2 40 10L17 34Z"/><path fill="#ffedcb" d="M5 38L9 26 17 34Z"/><path fill="#da7351" d="M26 9L32 3Q39 3 41 10L35 16Z"/><path d="M13 30L29 13M5 38L10 36 7 32Z"/></svg>
<button></button>
<svg viewBox="0 0 46 44" stroke="#75451c" stroke-width="1.5" stroke-linejoin="round"><path fill="#e5a147" d="M4 27h36l-2 10H5Q0 32 4 27Z"/><path fill="#fff6ce" d="M7 29H39V35H7Q3 32 7 29Z"/><path fill="#86a469" d="M8 18H39Q45 21 40 27H8Z"/><path fill="#fff4d7" d="M8 20H37V25H8Z"/><path fill="#e67543" d="M23 5Q10 1 14 13Q18 21 23 18Q31 21 33 10Q33 1 23 5Z"/><path fill="#82a348" d="M23 7Q22 0 32 2Q28 7 23 6L20 1"/></svg></footer>
</main>`;
layouts['coffee'] = `<style>
*{box-sizing:border-box}main{color:#254635;font:15px/1.45 "Noto Sans CJK SC"}
main{width:366px;flex:none;box-shadow:0 4px 9px #68421e44;border-radius:15px;overflow:hidden;position:relative}

main{background:#fff5d9 url(assets/finance/paper.webp);border:2px solid #80471e;box-shadow:inset 0 0 0 3px #e7b469,inset 0 0 0 4.5px #af692d,0 4px 9px #68421e44;padding:0 12px 14px}
.awning{display:flex;margin:0 -12px 6px;filter:drop-shadow(0 2px 1px #78421c55)}
.awning i{flex:1;background:#456c4e url(assets/finance/paper.webp);background-blend-mode:multiply;border-bottom:2px solid #684624;height:27px;border-radius:0 0 17px 17px;box-shadow:inset 0 -6px #0001}
.awning i:nth-child(even){background-color:#fff4c8}
.top{text-align:center;position:relative;color:#75401e;font-weight:600;font-size:14px;letter-spacing:1px}
.close{position:absolute;left:2px;top:2px;display:grid;place-items:center;border:1.4px solid #96652d;border-radius:50%;font:21px/1 Arial;width:32px;height:32px;color:#244531}
h1{font:900 27px/1.45 "Noto Serif CJK SC";letter-spacing:2px;display:flex;align-items:center;justify-content:center;gap:9px;margin:0 0 4px}
h1 img{width:36px;filter:contrast(1.17) brightness(1.08);mix-blend-mode:multiply}h1 img:last-child{transform:scaleX(-1)}
.art{display:block;width:100%;border-radius:10px;margin-bottom:8px}
.ticket{position:relative;background:#fffae9 url(assets/finance/paper.webp);border:1.5px solid #bd9057;padding:9px 13px 12px;border-radius:9px;box-shadow:0 2px 1px #95632d30}
h2{margin:0 0 3px;display:flex;align-items:center;gap:7px;font:900 18px/1.5 "Noto Serif CJK SC";color:#633b1e}
h2 img{width:45px;filter:contrast(1.17) brightness(1.08);mix-blend-mode:multiply}
.stamp{margin-left:auto;transform:rotate(-7deg);color:#b3542c;border:1.5px solid;border-radius:6px;font:700 14px/1.6 "Noto Serif CJK SC";box-shadow:inset 0 0 0 2px #fff3db,inset 0 0 0 3px #bb6239aa;padding:2px 9px;letter-spacing:2px}
.row{min-height:36px;display:flex;align-items:center;gap:10px;font-weight:500}
.row:after{content:'';flex:1;border-bottom:2px dotted #b59a6f;order:1;margin-top:6px}
.row span{order:2;font:700 17px Arial}
.total{display:flex;align-items:center;justify-content:space-between;border-top:2px dashed #bb8d57;margin-top:5px;padding:7px 0 2px;position:relative;font-size:16px;font-weight:bold}
.total:before,.total:after{content:'';position:absolute;top:-9px;background:#f6e5c5;width:8px;height:15px;border:1px solid #bc9057}
.total:before{left:-15px;border-left:0;border-radius:0 10px 10px 0}.total:after{right:-15px;border-right:0;border-radius:10px 0 0 10px}
strong{font:800 27px/1.2 Arial;color:#204934;background:linear-gradient(176deg,transparent 49%,#ffda8188 50% 91%,transparent 92%)}
.note{font-size:13px;margin-top:4px;color:#755638}
.time{margin:14px 5px 12px}
.time h2:after{content:'';flex:1;border-top:3px double #b8915b}
#pay .row{min-height:31px}
#pay .subtotal{border-top:1px dashed #ae8554;font-weight:700;margin-top:3px;padding-top:3px}
#pay .minus span{color:#a4492a}
#pay .plus span{color:#33704a}
.time .row{margin:0 6px}.time span{font:600 15px "Noto Sans CJK SC"}
footer{display:flex;align-items:center;gap:10px;justify-content:center}
button:not(.close){width:76%;font:700 18px/2.3 "Noto Sans CJK SC";border-radius:25px;border:2px solid #905419;background:#ffd56b url(assets/finance/paper.webp);background-blend-mode:multiply;color:#543017;box-shadow:inset 0 0 0 2px #ffeb9f,0 2px #ad772d}
footer svg{width:30px;height:34px}footer svg:last-child{transform:scaleX(-1)}
</style>
<main><div class=awning></div>
<div class=top><button class="close" aria-label="关闭">×</button><span id=billDate></span></div>
<h1><img src="assets/career-crayon/profile-reviewed/sprig.webp">咖啡师月结单<img src="assets/career-crayon/profile-reviewed/sprig.webp"></h1>
<img class=art src="assets/career-crayon/profile-reviewed/barista.webp">
<div class=ticket>
<h2><img src="assets/career-crayon/profile-reviewed/latte.webp">收入明细<span class=stamp></span></h2>
<div id=pay></div><div class=total>税前合计<strong></strong></div><div class=note></div>
</div>
<div class=time><h2><svg width="30" height="30" viewBox="0 0 32 32" stroke="#70431c" stroke-width="1.9" stroke-linecap="round"><circle cx="16" cy="16" r="14" fill="#df9e42"/><circle cx="16" cy="16" r="11" fill="#fff7d4" stroke-width="1.2"/><path d="M16 8v8l6 3" fill="none"/><circle cx="16" cy="16" r="1" fill="#9f5427"/></svg>工作时间</h2><div id=hours></div></div>
<footer><svg viewBox="0 0 34 36" stroke="#673712" stroke-width="1.6"><g transform="rotate(-36 11 12)"><ellipse cx="11" cy="12" rx="7" ry="10" fill="#b86a34"/><path d="M11 2Q6 10 11 12T11 22" fill="none" stroke="#ffe0a0"/></g><g transform="rotate(38 23 25)"><ellipse cx="23" cy="25" rx="6" ry="9" fill="#955027"/><path d="M23 16Q19 21 23 25T23 34" fill="none" stroke="#ffda91"/></g></svg><button>返回房屋</button><svg viewBox="0 0 34 36" stroke="#673712" stroke-width="1.6"><g transform="rotate(-36 11 12)"><ellipse cx="11" cy="12" rx="7" ry="10" fill="#b86a34"/><path d="M11 2Q6 10 11 12T11 22" fill="none" stroke="#ffe0a0"/></g><g transform="rotate(38 23 25)"><ellipse cx="23" cy="25" rx="6" ry="9" fill="#955027"/><path d="M23 16Q19 21 23 25T23 34" fill="none" stroke="#ffda91"/></g></svg></footer>
</main>`;
const medicalBase = `
*{box-sizing:border-box}main{color:#21463b;font:15px/1.45 "Noto Sans CJK SC"}
main{width:366px;border-radius:17px;box-shadow:0 4px 10px #754b2140;flex:none}
main{position:relative;padding:9px 7px 8px;background:#69a696 url(assets/finance/paper.webp);background-blend-mode:multiply;border:2px solid #365f51;box-shadow:inset 0 0 0 2px #aad2b5,0 3px 0 #395a46,0 5px 10px #58381655}
.paper{background:#fff5de url(assets/finance/paper.webp);border:1.5px solid #66593a;border-radius:9px 8px 12px 9px;padding:19px 9px 10px;box-shadow:0 2px #fff4d6}
header{position:relative;text-align:center}
.title{font-weight:700;font-size:15px;letter-spacing:3px;color:#376b56}
h1{margin:0 0 5px;font:900 25px/1.4 "Noto Serif CJK SC";letter-spacing:1px}
.close{position:absolute;top:2px;right:0;border:1px solid #8b8358;color:#436754;border-radius:50%;width:30px;height:30px;font:22px/27px Arial}
section{margin:8px 0 4px}
h2{display:flex;align-items:center;gap:7px;font-size:17px;margin:0 1px 5px}
.stamp{margin-left:auto;display:flex;align-items:center;gap:4px;background:#dfecd1;border:1px solid #90ac79;color:#335d43;border-radius:20px;padding:2px 10px;font-size:13px}
.stamp:before{content:"";display:block;width:9px;height:5px;transform:rotate(-45deg);border-bottom:2px solid;border-left:2px solid;margin:-3px 2px 0 0}
#rows{border:1.5px solid #749c82;border-radius:11px 9px 10px 8px;overflow:hidden}
.row,.line,summary{display:flex;align-items:center;justify-content:space-between;font-weight:600;min-height:34px;padding:0 11px}
.row{background:#fffdf445}.row+.row{border-top:1px dashed #a5bca3}
.row:nth-child(2){background:#dceccbc9}
b{font:700 17px Arial;letter-spacing:.3px}
.row:nth-child(2) b{font-size:19px;color:#144e3d}
article{margin:0 2px}
summary,.line{justify-content:flex-start;gap:8px;border-bottom:1px solid #c8b98d;padding:0 3px}
summary{cursor:pointer;min-height:36px}
summary:before{content:"";width:7px;height:7px;border:solid #447761;border-width:2px 2px 0 0;transform:rotate(45deg);margin:0 5px 0 2px}
details[open] summary:before{transform:rotate(135deg)}
.line{font-size:14px}.line span{margin-left:auto;font-weight:400}
.line:before{content:"";width:7px;height:7px;border-radius:50%;border:1px solid #a9682d;background:#e8ad5c;margin:0 3px}
table{width:100%;font-size:13px}th{text-align:left}td{text-align:right}
.note{text-align:center;font-size:12px;margin:8px 0;color:#6a5436}
button:not(.close){width:98%;display:block;margin:auto;font:700 16px/2.35 "Noto Sans CJK SC";border-radius:14px 12px 15px 11px;border:1.5px solid #4e8362;background:#e0efd4 url(assets/finance/paper.webp);background-blend-mode:multiply;color:#21463b;box-shadow:0 1px #5d875c}
footer{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:9px}
footer button:not(.close){font-size:20px;line-height:2.1;background-color:#ffda70;color:#58361b;border-radius:25px;border:2px solid #b47721;box-shadow:inset 0 0 0 2px #ffe792,0 2px #ba873b}
footer svg{width:45px;flex:none}
`;
layouts['rehab-therapist'] = `<style>

${medicalBase}

.clip{position:absolute;width:122px;height:32px;left:50%;top:-8px;transform:translateX(-50%);filter:drop-shadow(0 2px 1px #442c1438)}
.walk{position:absolute;left:5px;top:6px;width:40px;transform:rotate(20deg)}
.scene{background:url(assets/career/hospital/rehab-therapist/training.png) center -70px/336px auto no-repeat;height:137px;border-radius:11px 12px 10px 12px;box-shadow:0 0 0 1px #c9ab78}
.band{width:33px;height:25px;background:url(assets/career/hospital/rehab-therapist/training.png) -67px -29px/265px auto;filter:contrast(1.12) brightness(1.08);mix-blend-mode:multiply}
</style>
<main>
<svg class=clip viewBox="0 0 122 32" stroke="#625238" stroke-width="1.5"><path d="M3 27V14Q3 8 10 8H44Q49 1 55 1H67Q74 1 78 8H113Q119 8 119 14V27Z" fill="#bbccbd"/><circle cx="61" cy="8" r="3.5" fill="#faf2de"/><rect x="2" y="16" width="118" height="13" rx="5" fill="#8aa69e"/><path stroke="#e4f3db" d="M8 19H114"/><path d="M23 22h76M23 25h76" stroke="#607b70"/></svg>
<div class=paper><header>
<svg class=walk viewBox="0 0 44 46" stroke="#855226" fill="#f1ac53" stroke-width="1.4"><path d="M6 31C-3 18 6 9 12 14Q19 17 16 30Z M7 35L16 34C18 45 7 46 7 35Z"/><path fill="#7fba92" stroke="#356c57" d="M28 19C24 12 27 1 34 2Q44 4 38 20ZM28 23L37 24C35 35 26 33 28 23Z"/></svg>
<div class=title>康复治疗师</div><h1></h1><button class="close" aria-label="关闭">×</button></header>
<div class=scene></div>
<section><h2><i class=band></i>本月收支记录<span class=stamp>已结算</span></h2><div id=rows></div></section><article></article>
<div class=note>住房、生活、兴趣与机会按实付汇总，已付项目不再扣款。</div>
<button></button><footer>
<svg viewBox="0 0 46 46" stroke="#3f6a76" stroke-width="1.6" fill="none"><circle cx="23" cy="23" r="18" fill="#97cee0"/><path d="M6 19Q16 3 35 10M5 25Q16 7 39 15M7 31Q20 12 41 21M10 36Q23 19 40 27M15 39Q28 26 38 33" stroke="#518ba4"/><path stroke="#f6fbf2" stroke-width="3" stroke-linecap="round" d="M11 16Q14 11 19 10"/></svg>
<button></button>
<svg viewBox="0 0 46 46" stroke="#754925" stroke-width="1.6"><g transform="rotate(-30 23 23)"><rect x="3" y="19" width="40" height="8" rx="3" fill="#f5c26b"/><rect x="7" y="11" width="9" height="24" rx="4" fill="#ef9466"/><rect x="30" y="11" width="9" height="24" rx="4" fill="#ef9466"/><path d="M10 15v10M33 15v10" stroke="#ffe4af" stroke-linecap="round"/></g></svg>
</footer></div></main>`;
layouts['doctor'] = `<style>
${medicalBase}
main{padding:5px;background-color:#9fbbc5;border-color:#476373;box-shadow:0 3px #3d5d6f,inset 0 0 0 2px #d3e2dc,0 4px 10px #79522645}
.paper{padding:11px 10px 13px;border-radius:11px;border-color:#586e64}
.title{display:flex;justify-content:center;align-items:center;gap:9px;color:#365f69;letter-spacing:2px}
.title svg{width:46px;height:17px}
h1{font-size:26px;letter-spacing:2px;margin-bottom:6px}
.stetho{position:absolute;width:47px;left:2px;top:2px;transform:rotate(-12deg)}
.scene{background:url(assets/career/hospital/doctor/profile-reviewed.webp) center -51px/381px auto no-repeat;height:106px;border-radius:14px}
h2{margin:11px 1px 7px;gap:6px;color:#264e53}
h2:after{content:'';flex:1;order:1;border-bottom:3px double #84a49d}
.stamp{order:2;border-color:#669584;transform:rotate(-4deg);border-radius:6px;background:#deebdc}
#rows{background:repeating-linear-gradient(90deg,transparent 0 11px,#7696a512 11px 12px),repeating-linear-gradient(0deg,transparent 0 11px,#7696a512 11px 12px);border-color:#89a6a7}
.row{min-height:36px}.row:nth-child(2){background:#cee4e3b0}.row:nth-child(2) b{color:#1c5260}
button:not(.close){background-color:#dcece9;color:#264f56;border-color:#668e95;box-shadow:0 1px #668e95}
footer{justify-content:center}footer button:not(.close){width:76%;margin:0}
</style>
<main><div class=paper><header>
<svg class=stetho viewBox="0 0 52 56" stroke="#385b62" stroke-width="3" fill="none" stroke-linecap="round"><path d="M11 5H6Q0 29 15 30Q30 29 24 5H20" stroke="#905935"/><path d="M15 30C12 52 44 58 42 27"/><g fill="#e3b15a" stroke="#794420" stroke-width="1.6"><circle cx="11" cy="5" r="3"/><circle cx="20" cy="5" r="3"/><circle cx="42" cy="21" r="7"/></g><circle cx="42" cy="21" r="3" fill="#d2e7e0" stroke-width="1.5"/></svg>
<div class=title><svg viewBox="0 0 50 18"><path id="beat" d="M1 10H13L17 6 21 15 26 1 31 13 35 10H49" fill="none" stroke="#bb6948" stroke-linejoin="round" stroke-width="2"/></svg>住院医师<svg viewBox="0 0 50 18"><use href="#beat"/></svg></div><h1></h1><button class="close" aria-label="关闭">×</button></header>
<div class=scene></div>
<section><h2><svg width="26" height="27" viewBox="0 0 26 27" stroke="#754728" stroke-width="1.4"><rect x="3" y="4" width="20" height="22" rx="3" fill="#e8ae57"/><rect x="6" y="7" width="14" height="16" fill="#fff6db"/><rect x="9" y="1" width="8" height="7" rx="2" fill="#94beb8"/><path d="M9 12h8M9 16h8M9 20h5"/></svg>本月收支记录<span class=stamp>已结算</span></h2><div id=rows></div></section><article></article>
<div class=note>住房、生活、兴趣与机会按实付汇总，已付项目不再扣款。</div>
<button></button><footer><svg viewBox="0 0 46 46" stroke="#663e20" stroke-width="1.7"><rect x="16" y="6" width="14" height="10" rx="3" fill="none" stroke-width="3"/><rect x="4" y="13" width="38" height="26" rx="6" fill="#cd8649"/><path d="M5 20Q22 26 41 20" fill="none"/><path d="M20 18h6v5h5v6h-5v5h-6v-5h-5v-6h5z" fill="#fff3ca"/></svg><button></button>
<svg viewBox="0 0 46 46" stroke="#894828" stroke-width="1.7"><path fill="#ef9873" d="M23 39C-14 14 13 -1 23 14C34 -1 59 14 23 39Z"/><use href="#beat" transform="translate(6 17) scale(.68)" style="stroke:white"/></svg>
</footer></div></main>`;
layouts['nurse'] = `<style>


${medicalBase}
main{padding:6px;background-color:#ecc084;border-color:#985b2a;box-shadow:inset 0 0 0 2px #f8d99b,0 3px #955a2e,0 4px 10px #71401044}
.paper{padding:0 10px 12px;border-color:#ad722d;border-radius:12px;overflow:hidden}
header{margin:0 -10px 10px;min-height:118px;display:flex;align-items:center;justify-content:flex-end;background:linear-gradient(90deg,transparent 42%,#fff1d700 44%,#fff2d9 49%,transparent 56%),url(assets/career/hospital/nurse/profile.png) -38px -23px/400px auto no-repeat;background-size:auto,400px auto;isolation:isolate;border-bottom:2px solid #bf7c3e}
.side{width:50%;background:url(assets/finance/paper.webp);align-self:stretch;padding-top:13px}
.title{font-size:14px;color:#2a6056;letter-spacing:1px}
h1{font-size:23px;letter-spacing:0;line-height:1.4;margin:3px 0}
.close{top:0;left:0;background:#fff8e1;width:51px;height:31px;border-radius:0 0 15px 0}
.cap{width:57px;display:block;margin:0 auto 4px}
h2{margin:9px 0 6px;color:#37552c;gap:6px}
h2:after{content:"";border-bottom:2px dotted #b4ae77;flex:1;order:1}
.stamp{order:2;color:#38562c}
.icon{background:url(assets/career/hospital/nurse/profile.png) -132px -279px/356px auto;width:42px;height:40px;border-radius:6px;mix-blend-mode:multiply;filter:brightness(1.08)}
#rows{border-color:#baa261}
.row{min-height:39px;justify-content:flex-start;gap:10px}
.row:before{content:"";width:11px;height:6px;border:solid #bc6739;border-width:0 0 2px 2px;transform:rotate(-48deg);margin-top:-4px}
.row b{margin-left:auto}
.row:nth-child(2){background:#e9edbd}
footer{justify-content:center}footer button:not(.close){width:63%;margin:0}
.monitor,.heart{background:url(assets/career/hospital/nurse/profile.png) -19px -311px/400px auto;width:51px;height:44px;mix-blend-mode:multiply;filter:brightness(1.07)}
.heart{background-position:-269px -313px;width:58px}
</style>
<main><div class=paper><header>
<div class=side><svg class=cap viewBox="0 0 60 36" fill="none" stroke-width="2" stroke-linecap="round"><path stroke="#d89621" d="M6 11L2 8M14 7L11 2M23 5L22 1M54 11L58 8M46 7L49 2M37 5L38 1"/><path fill="#fffef2" stroke="#83411c" d="M5 16Q30 2 55 16L47 33Q30 27 13 33Z"/><path stroke="#dc784b" stroke-width="4" d="M30 15V25M25 20H35"/></svg>
<div class=title>注册护士 · RN</div><h1></h1></div><button class="close" aria-label="关闭">×</button></header>
<section><h2><i class=icon></i>月末收支核对单<span class=stamp>已结算</span></h2><div id=rows></div></section><article></article>
<div class=note>住房、生活、兴趣与机会按实付汇总，已付项目不再扣款。</div>
<button></button><footer><i class=monitor></i><button></button><i class=heart></i>
</footer></div></main>`;

// Isolate each illustrated sheet from the global event, room and career styles.
// The existing dialog still owns navigation, locks and settlement callbacks.
const style = document.createElement('style');
style.textContent = `
  body .card.event.event-active:has(#eventData > .month-sheet),
  body .career-overlay.income-redraw .career-paper:has(> .month-sheet) {
    display:block!important; width:min(382px,100vw - 8px)!important;
    max-width:100%!important;height:auto!important; min-height:0!important;
    max-height:calc(100dvh - 24px - env(safe-area-inset-top) - env(safe-area-inset-bottom))!important;
    overflow:auto!important;scrollbar-width:thin;scrollbar-color:#75947a transparent;
    padding:0!important;background:none!important;border:none!important;box-shadow:none!important;
    border-radius:0!important;overscroll-behavior:contain
  }
  body .card.event.event-active:has(#eventData > .month-sheet) {left:0!important;right:0!important}
  .event:has(#eventData > .month-sheet) > :not(#eventData),
  #eventData:has(> .month-sheet) > :not(.month-sheet),
  .career-paper:has(> .month-sheet) > :not(.month-sheet) {display:none!important}
  body .event.event-active #eventData:has(> .month-sheet) {
    padding:0!important;margin:0!important;overflow:visible!important;max-height:none!important
  }
  .income-redraw .career-paper:has(> .month-sheet)::before,
  .income-redraw .career-paper:has(> .month-sheet)::after {content:none!important}
  .month-sheet {display:block;width:100%;padding:4px 0 6px;container-type:inline-size}
  .month-sheet[data-kind="rehab-therapist"] {padding-top:8px}
`;
document.head.append(style);

function sheet(kind) {
  const host = document.createElement('div');
  host.className = 'month-sheet';
  host.dataset.kind = kind;
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = layouts[kind] + `<style>
.parts{margin:4px 0 0;padding:2px 8px 3px 10px;border-bottom:1px dashed #b89452;background:linear-gradient(96deg,#ffe6a769,#ffe6a722)}
.parts div{display:flex;gap:8px;align-items:center;font:500 14px/1.85 "Noto Sans CJK SC";color:#5a482f}
.parts div:before{content:"";width:6px;height:6px;background:#edb84e;border:1px solid #ac722d;border-radius:50%}
.parts span{margin-left:auto;font:600 15px Arial;letter-spacing:.3px}
.parts div+div span{color:#367252}
.promotion{margin:4px 0;display:flex;gap:9px;align-items:center;padding:5px 9px;background:linear-gradient(95deg,#ffdc8399,#ffe49a42);border-block:1px dashed #c69750;color:#714520;font:700 15px/1.45 "Noto Sans CJK SC"}
.promotion svg{width:33px;flex:none}
.promotion div{flex:1}
.promotion p{margin:0;display:flex;justify-content:space-between;align-items:center;font:500 13px/1.5 "Noto Sans CJK SC";color:#34523d}
.promotion strong{font:700 17px Arial;color:#88411e;letter-spacing:.3px}
    main {margin:0 auto;text-align:left;letter-spacing:normal}
    .line span {white-space:pre-line}
    button, summary {cursor:pointer}
    .close {padding:0;background-color:#fff7e5;z-index:1}
    :host([data-kind=teacher]) .close {position:absolute;right:1px;top:1px;width:28px;height:28px;
      background:#275644;color:#fff6cf;border:1px solid #ffedac;border-radius:50%;font:20px/1 Arial}
    .line {flex-wrap:wrap;overflow-wrap:anywhere;padding-block:4px}
    .line span {min-width:0;text-align:right}
    .wl-panel {padding:7px;border-bottom:1px dashed #a68d62;font-size:14px}
    .wl-panel p,.wl-panel h3 {margin:3px 0}
    .wl-panel b {font-size:14px}
    table {table-layout:fixed;overflow-wrap:anywhere}
    td {width:41%;text-align:right}
    th,td {padding:5px 1px;border-bottom:1px dotted #c5b893}
    .row {flex-wrap:wrap;overflow-wrap:anywhere}
    .row b {margin-left:auto}
    .row span {min-width:0}
    .total {flex-wrap:wrap}
    [hidden] {display:none!important}
  </style>`;
  return {host, root, find:selector=>root.querySelector(selector)};
}

function bind(button, original) {
  if (!original) {button.hidden=true;return;}
  button.type='button';
  button.disabled=original.disabled;
  if (!button.classList.contains('close')) button.textContent=original.textContent;
  button.onclick=()=>{if(original.isConnected) original.click();};
}

function row(parent,label,value,tag='span',css='row') {
  const line=document.createElement('div'),amount=document.createElement(tag);
  line.className=css;
  amount.textContent=value;
  line.append(label,amount);
  parent.append(line);
}

function mount(parent,host) {
  // Keep the artwork and its hit areas aligned on narrow phones.
  const main=host.shadowRoot.querySelector('main');
  const fit=()=>{main.style.zoom=Math.min(1,(host.clientWidth-4)/366);};
  parent.append(host);
  fit();
  if(!window.ResizeObserver) return;
  const observer=new ResizeObserver(()=>{
    if(!host.isConnected) observer.disconnect();
    else if(host.clientWidth) fit();
  });
  observer.observe(host);
  parent.parentElement.scrollTop=0;
  if (parent.classList.contains('career-paper')) parent.scrollTop=0;
  host.shadowRoot.querySelector('.close').focus({preventScroll:true});
}

function audit(s,cashSummary) {
  if(s.chefMonthBill || s.serverPay || s.careerIncome) return;
  const job=s.payrollJob || s.jobChange?.from || state.job;
  if(!job) return;
  const leaveRole=s.coffeeLeaveRole;
  if(leaveRole && !s.grossSalary) return coffeeLeave(s,cashSummary,leaveRole);
  const kind=window.SchoolCareer?.role(job)?'teacher':window.HospitalCareers?.roleFor(job);
  if(!layouts[kind]) return;
  const data=$('eventData'),{host,root,find}=sheet(kind);
  find('h1').textContent='第 '+s.month+(kind==='nurse'?' 月账单':' 月收支账单');
  if(kind==='nurse') find('.title').textContent=job.replace(' RN',' · RN');
  if(kind==='rehab-therapist') find('.title').textContent=job;
  if(kind==='teacher') find('header small').textContent=job;
  const stage=kind==='teacher' && SchoolCareer.role(job);
  if(s.grossSalary>0 && (stage?.allowance || s.nursePay || s.mhaPercent)){
    const parts=document.createElement('div');
    parts.className='parts';
    const base=s.nursePay ? roundCash(s.nursePay.base/12) :
      s.mhaPercent ? roundCash(s.grossSalary*100/(100+s.mhaPercent)) : roundCash(stage.base/12);
    const total=s.nursePay ? roundCash(s.nursePay.annual/12) :
      stage ? roundCash(base+stage.allowance/12) : s.grossSalary;
    const label=s.nursePay ? '护理博士加薪（10%）' :
      s.mhaPercent ? 'MHA 津贴（'+s.mhaPercent+'%）' : stage.name+'岗位津贴';
    row(parts,'基本工资',priceText(base),'span','part');
    row(parts,label,'+'+priceText(roundCash(total-base)),'span','part');
    const extra=(s.schoolSkillAllowance||0)+(s.schoolDoctorateAllowance||0)+(s.schoolTransferRaise||0)+(s.schoolAnnualBonus||0);
    const delta=roundCash(s.grossSalary-total-extra);
    if(delta)row(parts,'其他工资调整',(delta>0?'+':'−')+priceText(Math.abs(delta)),'span','part');
    if(extra)row(parts,'其他加薪及津贴奖励','+'+priceText(roundCash(extra)),'span','part');
    find('#rows').before(parts);
  }
  if(s.promotionPay){
      const note=document.createElement('aside');
      note.className='promotion';
      note.innerHTML='<svg viewBox="0 0 40 48" stroke="#885029" stroke-width="1.7" stroke-linejoin="round"><path fill="#d97547" d="M10 24L4 44l9-4 4 6 4-18 5 18 4-7 8 4-8-21z"/><circle fill="#f6be4e" cx="20" cy="18" r="16"/><circle fill="#ffe399" stroke="#c88638" cx="20" cy="18" r="12.5"/><path fill="#fff8d2" d="M20 8l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/></svg><div><span></span><p>下月起岗位月薪<strong></strong></p></div>';
      note.querySelector('span').textContent='晋升为'+s.promotionPay.job;
      note.querySelector('strong').textContent=priceText(s.promotionPay.monthly);
      find('#rows').after(note);
  }
  if(kind==='doctor'){
    const title=find('.title');
    title.replaceChildren(title.firstElementChild,job.split(' /')[0],title.lastElementChild);
  }
  for(const [label,value] of [['本月税前工资',s.grossSalary],...cashSummary])
    row(find('#rows'),label,priceText(value),'b');
  const article=find('article');
  // Preserve conditional pay breakdowns, rewards, teamwork, equity and every audit row.
  for(const block of data.querySelectorAll(':scope > .wl-panel:not(.chef-bill-summary),details'))
    article.append(block.cloneNode(true));
  for(const heading of data.querySelectorAll(':scope > h3')){
    const lines=[];
    for(let el=heading.nextElementSibling;el?.tagName==='P';el=el.nextElementSibling) lines.push(el.textContent);
    row(article,heading.textContent,lines.join('\n'),'span','line');
  }
  const actions=Array.from($('actions').children);
  const [allocate,advance]=root.querySelectorAll('button:not(.close)');
  bind(allocate,actions.length>1?actions[0]:null);
  bind(advance,actions.at(-1));
  bind(find('.close'),$('eventClose'));
  mount(data,host);
}

function coffee(paper,role,receipt) {
  const {host,find}=sheet('coffee');
  find('.awning').innerHTML='<i></i>'.repeat(11);
  find('#billDate').textContent=paper.querySelector('header span').textContent;
  const title={shiftLead:'值班主管',manager:'店长',partner:'合伙人'}[role] || '咖啡师';
  find('h1').childNodes[1].textContent=title+'月结单';
  for(const tr of paper.querySelectorAll('tbody tr')) row(find('#pay'),tr.cells[0].textContent,tr.cells[1].textContent);
  find('strong').textContent=paper.querySelector('.income-summary strong').textContent;
  find('.stamp').textContent=paper.querySelector('.income-state').textContent;
  find('.note').textContent=paper.querySelector('.career-note').textContent;
  // The automatic arrival receipt, including in older saves, may contain only careerIncome.
  const settled=receipt?.month===state.lastSettlement?.month ? state.lastSettlement : receipt;
  if(settled?.careerIncome && Number.isFinite(settled.grossSalary)){
    const {grossSalary:gross,kContrib=0,tax=0,cafeDividend=0}=settled;
    const net=roundCash(gross-kContrib-tax);
    const pay=find('#pay');
    row(pay,'税前工资',priceText(gross),'span','row subtotal');
    if(kContrib)row(pay,'401(k) 缴费','−'+priceText(kContrib),'span','row minus');
    if(tax)row(pay,'工资税','−'+priceText(tax),'span','row minus');
    if(cafeDividend){
      row(pay,'工资到账',priceText(net),'span','row subtotal');
      row(pay,'门店分红','+'+priceText(cafeDividend),'span','row plus');
    }
    find('.total').firstChild.textContent=cafeDividend?'合计到账':'工资到账';
    find('strong').textContent=priceText(roundCash(net+cafeDividend));
    find('.note').textContent='已计入本月现金，生活等支出另列。';
  }
  for(const item of paper.querySelectorAll('.career-row')) row(find('#hours'),item.firstChild.textContent,item.lastChild.textContent);
  bind(find('.close'),paper.querySelector('header button'));
  bind(find('footer button'),paper.querySelector('.career-back'));
  mount(paper,host);
}
function coffeeLeave(s,summary,role){
 const data=$('eventData'),{host,root,find}=sheet('coffee');
 find('.awning').innerHTML='<i></i>'.repeat(11);
 find('#billDate').textContent='第'+Math.ceil(s.month/12)+'年 · '+((s.month-1)%12+1)+'月';
 find('h1').childNodes[1].textContent=({shiftLead:'值班主管',manager:'店长',partner:'合伙人'}[role]||'咖啡师')+'月结单';
 find('.stamp').textContent='已结算';
 row(find('#pay'),'出勤状态','整月请假');
 row(find('#pay'),'本月工作时间','0 小时');
 find('.total').firstChild.textContent='工资到账';
 find('strong').textContent=priceText(s.grossSalary);
 find('.note').textContent='本月未出勤，工资、小费及全勤奖金均为零。';
 const delegated=Object.values(state.cafeEquity?.stores||{}).map(a=>a.months?.[s.month-1]).find(m=>m?.leaveManagementCost);
 if(delegated){
   find('.note').textContent='本月由店长临时代管，代管费已计入门店成本。';
   row(find('#pay'),'门店代管费',priceText(delegated.leaveManagementCost));
 }
 const time=find('.time');
 find('.time h2').lastChild.textContent='现金收支';
 for(const [label,value] of summary){
   row(find('#hours'),label,priceText(value));
   if(value<0)find('#hours').lastChild.lastChild.classList.add('debit');
 }
 for(const el of data.querySelectorAll(':scope > .wl-panel:not(.chef-bill-summary),details'))time.append(el.cloneNode(true));
 for(const h of data.querySelectorAll(':scope > h3')){
   const lines=[];
   for(let item=h.nextElementSibling;item?.tagName==='P';item=item.nextElementSibling)lines.push(item.textContent);
   row(time,h.textContent,lines.join(' '),'span','line');
 }
 const style=document.createElement('style');
 style.textContent='main .time{margin:9px 4px} .time .row{min-height:29px;font-size:14px;margin:0 3px}.time .row span{font:700 16px Arial;color:#254734}.time .row span.debit{color:#844026}.time .row:first-child span{background:#ffde8580}.row:first-child span{color:#97521d;font:700 15px "Noto Sans CJK SC"} .line,summary{display:flex;gap:6px;align-items:center;min-height:30px;border-bottom:1px dashed #c7ac83;font-size:14px}.line span{margin-left:auto}summary:before{content:"▸"}details[open] summary:before{content:"▾"}details{font-size:13px}table{table-layout:fixed;width:100%}th{text-align:left}td{text-align:right}.allocate:not(.close){width:96%;display:block;margin:7px auto 8px;background-color:#e0e9cc;color:#254734;border:1px solid #6d874c;border-radius:11px;font-size:15px}';
 root.append(style);
 const actions=[...$('actions').children],allocate=document.createElement('button');
 allocate.className='allocate';find('footer').before(allocate);
 bind(allocate,actions.length>1?actions[0]:null);
 bind(find('footer button'),actions.at(-1));
 bind(find('.close'),$('eventClose'));
 mount(data,host);
}
window.MonthlyStatements={audit,coffee};
})();
