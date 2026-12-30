window.openArchivePage=function(){
'use strict'
const crest=window.localCrest||"assets/crest.png"
document.body.insertAdjacentHTML("beforeend","<template id=\"layout-bloom\"><style>*{box-sizing:border-box}\n:root{--bg:#f6f5ef;--paper:#fffefa;--ink:#1c3432;--dim:#506664;--line:#d2ddd4;--soft:#e5eee9;--sea:#176352;--rose:#994362;--warm:#f3ead8;--gold:#81561b;--size:18px;--bar:61px;color-scheme:light;scroll-padding-top:calc(var(--bar) + 15px)}\n:root.dark{--bg:#12201f;--paper:#1c302d;--ink:#edf2e8;--dim:#b0c8bf;--line:#354e47;--soft:#213c35;--sea:#a6e5c8;--rose:#ffc6d4;--warm:#362d21;--gold:#fbd28c;color-scheme:dark}\nbody{margin:0;background:var(--bg);color:var(--ink);font:15px/1.65 \"Segoe UI\",\"Microsoft YaHei UI\",\"PingFang SC\",sans-serif;overflow-wrap:anywhere}\na{color:var(--sea);text-underline-offset:4px;text-decoration-thickness:1px}\nbutton{cursor:pointer;background:none;border:0;color:inherit;font:inherit}\nbutton:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid var(--rose);outline-offset:2px}\nbutton:hover,a:hover,summary:hover{color:var(--rose)}\nmain,.bar{width:min(1180px,94%);margin:auto}\n.mast{position:sticky;top:0;z-index:5;background:var(--bg)}\n.bar,.tools,.brand,.dlghead,.after,footer{display:flex;align-items:center;gap:9px}\n.bar,.dlghead,footer{justify-content:space-between}\n.bar{height:var(--bar)}\n.brand{text-decoration:none;font-size:18px;letter-spacing:.04em;font-weight:650;color:var(--ink)}\n.brand i{width:38px;height:38px;display:block;background:var(--sea);mask:url(assets/crest.png) center/contain no-repeat}\n.tools button,.dlghead button{border-radius:9px;border:1px solid var(--line);padding:5px 10px;min-height:36px;min-width:38px;color:var(--sea);font-weight:600}\n.tools button:hover,.dlghead button:hover{background:var(--soft)}\n.tools button:disabled{opacity:.4;cursor:default}\n.track{height:2px;background:var(--line)}\n#progress{height:100%;background:var(--rose);transform-origin:left;transform:scaleX(0)}\n#contents{display:none}\n.lead{position:relative;isolation:isolate;overflow:hidden;border-radius:16px;color:#fff8eb;background:#080d13;display:flex;align-items:center;margin:16px 0 28px;min-height:clamp(345px,38vw,474px)}\n.lead img{position:absolute;right:0;inset-block:0;width:74%;height:100%;object-fit:cover;object-position:50% 48%;z-index:-2}\n.lead:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#080d13 2%,#080d13 26%,#080d13c4 38%,transparent 63%);z-index:-1}\n.coverText{padding:clamp(28px,5vw,66px);text-shadow:0 1px 7px #070f1a}\n.over,.credit{font-size:13px;letter-spacing:.09em;color:#d6dfec}\n.over{color:#f2cb97;font-weight:600}\nh1,h2,.coda{font-family:\"Noto Serif SC\",\"Songti SC\",\"Source Han Serif SC\",\"STZhongsong\",\"Microsoft YaHei\",serif}\nh1{font-size:clamp(34px,4.2vw,57px);line-height:1.28;letter-spacing:.045em;margin:17px 0 12px;text-wrap:balance}\n.coverText p{margin:0 0 23px;color:#e6eefa;font-size:clamp(16px,1.55vw,20px);letter-spacing:.04em}\n.openlead{position:absolute;bottom:14px;right:16px;color:#f5f7fd;background:#111826bc;border:1px solid #ffffff3b;font-size:12px;padding:6px 13px;border-radius:20px}\n.openlead:hover{color:#ffe1b8;border-color:currentColor}\n.shell{display:grid;grid-template-columns:230px minmax(0,780px);gap:clamp(26px,5vw,70px);max-width:1110px;margin:auto}\n.rail{position:sticky;top:calc(var(--bar) + 13px);max-height:calc(100dvh - var(--bar) - 30px);align-self:start;overflow:auto;scrollbar-width:thin;padding-right:12px}\n.rail h2{font:600 14px/1.5 \"Microsoft YaHei\",sans-serif;letter-spacing:.16em;color:var(--dim);margin:6px 0 10px;padding-left:10px}\nnav a,.return,#resume,#smallResume a{display:flex;text-decoration:none;gap:11px;font-size:14px;padding:6px 10px;border-radius:7px;color:var(--dim);align-items:baseline}\nnav span{font-variant-numeric:tabular-nums;color:var(--rose);font-size:12px;min-width:1.6em}\nnav a[aria-current],nav a:hover,#resume,#smallResume a{background:var(--soft);color:var(--sea);font-weight:600}\n#resume{margin-bottom:11px}#resume[hidden],#smallResume{display:none}\n.return{color:var(--sea);margin-top:9px}\narticle{min-width:0;font-size:var(--size);line-height:1.98;letter-spacing:.016em}\n.chapter{border-bottom:1px solid var(--line);padding:4px 0 38px;margin-bottom:38px}\nh2{font-size:1.56em;line-height:1.48;margin:0 0 19px;text-wrap:pretty}\nh2 span{font:500 .73em Georgia,serif;color:var(--rose);margin-right:.8em;letter-spacing:.05em}\nh3{font-size:1.14em;margin:1.6em 0 .5em;color:var(--sea);line-height:1.6}\np{margin:.82em 0}\nstrong,b{font-weight:650}\narticle a{font-weight:500}\n.song{text-decoration:none}\nsup{font-size:.68em;line-height:1;white-space:nowrap}\nsup a{text-decoration:none;color:var(--rose)}\n.lineRef,.refs{font-size:14px;letter-spacing:0;color:var(--dim);line-height:1.8}\n.lineRef{display:inline-block;padding:1px 7px;margin:3px 4px;border-radius:5px;background:var(--soft)}\n.lineRef a,.refs a{text-decoration:none}\n.refs{margin:.5em 0 1.3em}\nfigure{margin:0;min-width:0}\n.pictures{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:1.45em 0}\n.n3{grid-template-columns:repeat(3,minmax(0,1fr))}\n.n1{display:block}\n.ill{position:relative;cursor:zoom-in;width:100%;padding:0;display:block;border-radius:10px;overflow:hidden;background:var(--soft)}\n.ill:after{content:'⤢';position:absolute;bottom:7px;right:7px;border-radius:6px;background:#08100fc9;color:white;line-height:24px;font-size:16px;width:24px}\n.ill img{display:block;width:100%;height:auto}\n.ill:hover{box-shadow:0 0 0 2px var(--sea)}\nfigcaption{font-size:13px;line-height:1.55;text-align:center;color:var(--dim);margin-top:6px}\nblockquote,.reading,.readkey,.facsimile,.coda{margin:1.55em 0;padding:1.1em 1.3em;border-radius:0 12px 12px 0;background:var(--paper);border-left:3px solid var(--rose)}\nblockquote p{margin:.4em 0 .6em;font-size:1.02em}\nblockquote [lang],.facsimile [lang]{font-family:\"Yu Mincho\",\"Hiragino Mincho ProN\",\"Yu Gothic\",\"Microsoft YaHei\",serif;color:var(--sea);line-height:1.85}\ncite,small{font-size:14px;line-height:1.7;font-style:normal;color:var(--dim)}\n.reading,.readkey,.facsimile{background:var(--warm);border:0;border-radius:12px;font-size:.94em}\n.reading strong{color:var(--gold)}\n.readkey,.facsimile{background:var(--soft)}\n.readkey strong{color:var(--sea)}\n.facsimile [lang]{font-size:1.14em;margin:.5em 0}\n.readkey p:last-child,.reading p:last-child{margin-bottom:0}\n.coda{color:var(--rose);font-size:1.08em}\n.pair,.events,.sleeves{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:1.45em 0}\n.pair>div,.evt,.sleeves a{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:14px;font-size:.92em}\n.pair b,.definitions b{color:var(--sea);display:block}\n.sleeves a,.evt{display:flex;gap:13px;align-items:center;text-decoration:none;line-height:1.5}\n.sleeves small{display:block;margin-top:4px}\n.sleeves img{width:31%;height:auto;border-radius:6px}\n.dates p,.definitions>div,.songtrail{display:grid;grid-template-columns:5.2em 1fr;gap:6px 16px;align-items:baseline;border-top:1px solid var(--line);margin:0;padding:.85em 0}\n.dates p{display:block;padding-left:4.1em;position:relative}\n.dates time{position:absolute;left:0;color:var(--rose);font-variant-numeric:tabular-nums}\n.definitions>div{grid-template-columns:7.7em 1fr}\n.songtrail{grid-template-columns:max-content 1fr;gap:.4em 1em;font-size:.93em;color:var(--dim)}\n.songtrail h3{grid-column:1/-1;margin:0 0 .5em}\n.evt{padding:10px 12px;font-size:.85em}\n.evt figure{width:49%}\n.evt figcaption{font-weight:650;font-size:12px;letter-spacing:.055em}\n.evt b{display:block;font-size:1.09em;margin:3px 0}\n.evt a{font-size:13px;font-variant-numeric:tabular-nums}\n.evt span{color:var(--rose)}\ndetails{border-bottom:1px solid var(--line);padding:10px 0;font-size:.95em}\nsummary{cursor:pointer;color:var(--sea);font-weight:650;line-height:1.6;padding:.4em}\n.bibliography{color:var(--rose);font-size:.87em;padding-left:2.1em}\n.bibliography li{padding:8px 6px;border-bottom:1px solid var(--line)}\n.bibliography li:target,sup:target{background:var(--warm)}\n.back{white-space:nowrap;margin-left:.5em;font-size:13px;color:var(--dim)}\nfooter{margin-bottom:52px}\ndialog{background:var(--paper);color:var(--ink);width:min(96%,1220px);max-height:94dvh;padding:14px;border:0;border-radius:14px;overscroll-behavior:contain}\ndialog::backdrop{background:#020b0de3}\nbody:has(dialog[open]){overflow:hidden}\n#mobile{width:min(420px,94%)}\n#mobile a{padding:9px 12px}\n.dlghead{background:var(--paper);gap:7px;margin-bottom:9px;position:sticky;top:-14px;padding:3px 0}\n#enlarged{display:block;width:100%;height:auto;max-height:70dvh;object-fit:contain}\n.after{flex-wrap:wrap;gap:6px 16px;margin-top:10px;font-size:14px}\n#artInfo{margin-right:auto;color:var(--dim)}\n@media(max-width:960px){\n .shell{display:block;max-width:740px}.rail{display:none}#contents{display:block}#smallResume{display:block}#smallResume a{margin:0 0 18px}\n main,.bar{width:92%}\n}\n@media(max-width:670px){\n :root{--bar:56px;--size:17px}\n .bar,.tools,.brand{gap:4px}.brand{font-size:15px;letter-spacing:0}.brand i{width:30px;height:30px}\n .tools button{font-size:14px;min-width:31px;min-height:39px;padding:4px 7px}\n .lead{align-items:end;min-height:0;aspect-ratio:auto;margin:9px 0 22px}\n .lead img{width:100%;height:auto;inset:0}\n .lead:after{background:linear-gradient(0deg,#080d13 0%,#080d13 35%,#080d138f 55%,transparent 78%)}\n .coverText{padding:45% 20px 20px}.over{font-size:12px}.credit{font-size:11px;letter-spacing:.02em}\n h1{font-size:clamp(27px,7.4vw,39px);margin:9px 0;line-height:1.24}h1 br{display:none}\n .coverText p{margin:0 0 13px;font-size:15px}.openlead{top:10px;right:10px;bottom:auto;font-size:11px;padding:6px 8px}\n h2{font-size:1.34em}.chapter{margin-bottom:24px;padding-bottom:20px}\n .events,.pair,.sleeves,.songtrail,.definitions>div{grid-template-columns:1fr}\n .songtrail span{font-size:14px;padding-left:.65em;margin:-4px 0 6px}\n .evt{padding:9px;gap:15px}.evt figure{max-width:205px}\n .sleeves img{width:76px}.pictures{gap:10px}.n3{grid-template-columns:repeat(2,minmax(0,1fr))}\n .n3:not(.gallery .n3) figure:last-child{grid-column:1/-1}\n .pictures:not(.gallery .pictures){grid-template-columns:1fr}\n .lineRef{font-size:12px}.reading,.readkey,.facsimile,blockquote,.coda{padding:15px}\n dialog{padding:10px}.dlghead button{padding:6px;min-width:34px}.dlghead{font-size:14px;top:-10px}#artTitle{flex:1;text-align:center}\n}\n@media(max-width:360px){.brand i{display:none}.tools button{padding:4px 6px}}\n@media print{.mast,.rail,dialog,.openlead,.back,#smallResume,footer{display:none!important}.shell{display:block}body{background:white;color:black}main{width:100%}article{font-size:11pt}figure,blockquote,.evt,.lead{break-inside:avoid}h2,h3{break-after:avoid}.lead{print-color-adjust:exact}.chapter{margin-bottom:15px;padding-bottom:10px}}\n\n.lead{margin-bottom:10px}\n.coverText .credit{display:grid;grid-template-columns:max-content max-content;align-items:baseline;gap:3px 1.15em;line-height:1.55;letter-spacing:.055em}\n.credit time{grid-column:1/-1;font-size:.94em;letter-spacing:.09em;opacity:.88;margin-top:4px}\n.edition,.guide,.effectBox{font-size:15px;letter-spacing:0}\n.edition{display:flex;margin:0 auto 28px;max-width:1110px;justify-content:space-between;align-items:center;color:var(--dim);gap:8px;padding:5px 0 16px;border-bottom:1px solid var(--line)}\n.edition>span{font-weight:600;color:var(--ink)}\n.edition span span{font-weight:400;color:var(--dim)}\n.bookLink{text-decoration:none}\n.edition .bookLink{border:1px solid var(--line);border-radius:8px;padding:5px 12px;font-weight:600;white-space:nowrap}\n.guide{margin-bottom:34px;line-height:1.78;color:var(--dim)}\n.guide p:first-child{margin-top:0}\n.guide details{display:inline;margin:0;padding:0;border:0}\n.guide summary{display:inline;list-style:none;padding:0;font-size:14px;text-decoration:underline;text-underline-offset:4px}\n.guide summary:before{content:'＋ '}\n.guide details[open] summary:before{content:'－ '}\n.guide details p{margin:.55em 0}\n#foldRefs{margin-left:.4em;font-size:14px;color:var(--sea);text-decoration:underline;text-underline-offset:4px}\n.lineRef button{display:none}\n.lineRef.shortRef{font-size:0;vertical-align:middle;padding:0 5px}\n.shortRef button{display:inline;font-size:12px;line-height:1.8;padding:0 3px;color:var(--sea)}\n.lineRef.shortRef a{display:none}\n.division{font-weight:600;color:var(--dim);font-size:13px;margin:12px 6px 4px;border-top:1px solid var(--line);padding:10px 0 0}\n.rail{padding-right:10px}\nnav a{padding:4px 7px;gap:6px}\n.partLabel{color:var(--sea);letter-spacing:.08em;font-weight:600;font-size:.86em;margin-bottom:12px}\n.fast,.shortcuts{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}\n.fast a,.shortcuts a{padding:5px 11px;text-decoration:none;background:var(--soft);border-radius:5px;font-size:14px}\n.fast a:hover,.shortcuts a:hover{box-shadow:inset 0 0 0 1px var(--sea)}\n.effectBox{margin:28px auto;line-height:1.6;color:var(--dim)}\ntable{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}\ncaption{font-weight:650;text-align:left;color:var(--ink);font-size:1.06em;letter-spacing:.02em;margin-bottom:10px}\ntd,th{text-align:left;padding:8px 10px;border-bottom:1px solid var(--line)}\nthead th{background:var(--soft);color:var(--sea)}\ntbody th small{display:block;font-weight:400}\ntbody tr:nth-child(n+9){background:var(--warm)}\ntd:first-of-type{color:var(--rose);font-weight:650;white-space:nowrap}\n.effectBox p{font-size:.9em}\n.albumLeaf{padding:18px;margin:24px 0;background:var(--paper);border:1px solid var(--line);border-radius:12px}\n.albumTitle{font-weight:600;color:var(--ink);line-height:1.6;text-wrap:balance}\n.leafPicker{display:flex;gap:5px;margin:12px 0}\n.leafPicker button{border-radius:6px;padding:6px 11px;line-height:1.5;font-size:14px;border:1px solid var(--line);color:var(--dim)}\n.leafPicker button[aria-pressed=true]{background:var(--sea);color:var(--bg);border-color:var(--sea)}\n.leaf.pictures{margin:.7em 0}\n.albumLeaf p{margin:0;line-height:1.7;color:var(--dim);font-size:14px}\n.leaf[hidden]{display:none}\n@media(max-width:400px){.albumLeaf{padding:10px}.leafPicker button{font-size:13px;padding:6px 7px}.albumTitle{font-size:15px}}\n@media print{.leafPicker{display:none}.leaf[hidden]{display:grid}}\ntable th:first-child{width:34%}\ntable th:nth-child(2){width:21%}\nsup a{display:inline-block;padding:4px 0}\nh3[id]:target,.chapter:target>h2 span{color:var(--rose)}\n@media(min-width:961px){\n.shell{grid-template-columns:245px minmax(0,780px);gap:clamp(20px,4vw,58px)}\n}\n@media(max-width:960px){\n.edition{max-width:740px;margin-bottom:18px}\n#mobile .division{margin:9px 12px}\n}\n@media(max-width:670px){\n.edition,.effectBox{font-size:13px}.edition span span{display:block}\n.guide{margin-bottom:21px}.guide summary,#foldRefs{font-size:13px}#foldRefs{margin-left:0}\n.partLabel{font-size:14px;letter-spacing:.03em}\ntd,th{padding:6px 4px}td:first-of-type{white-space:normal}\n.songtrail{display:block}.songtrail .song,.songtrail>span{display:block;margin:5px 0}\n.songtrail .lineRef{margin:2px 0}\n}\n@media print{\n.guide,.edition .bookLink,.shortcuts,.lineRef button{display:none!important}\n.lineRef.shortRef{font-size:10pt}\n.lineRef.shortRef a{display:inline}\n.partLabel{break-after:avoid}\ntr{break-inside:avoid}\n}\n\n.lead{background:#35222a}\n.lead:after{background:linear-gradient(90deg,#35222a 8%,#402c31 29.2%,#402c31c7 39%,transparent 56%)}\n.lead img{width:71%;object-position:50% 38%}\nh1{letter-spacing:.03em;line-height:1.36;font-size:clamp(32px,3.9vw,53px)}\n.coverText p{color:#fff4e4;font-size:clamp(15px,1.4vw,19px)}\n.credit{color:#f8dfcc}\narticle .listen{margin:1.25rem 0 1.9rem;border-block:1px solid var(--line);font-size:15px;line-height:1.65;color:var(--ink);letter-spacing:0}\n.cue{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:13px 2px}\n.cue+.cue{border-top:1px dashed var(--line)}\n.cue>div{min-width:0}\n.cue small,.cue a,.pathway small,.pathway span{color:var(--dim);font-size:13px;font-variant-numeric:tabular-nums}\n.cue a{color:var(--sea);text-decoration:none}\n.cue button{flex:none;min-width:92px;padding:6px 10px;font-size:14px;background:var(--soft);color:var(--sea);border-radius:32px;font-weight:600}\n.cue button:is(:hover,[aria-pressed=true]){color:var(--paper);background:var(--sea)}\n.pathway{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:25px 0}\n.pathway a{font-size:16px;padding:15px 18px;line-height:1.7;display:grid;gap:4px;border-radius:12px;background:var(--paper);border:1px solid var(--line);text-decoration:none}\n.pathway strong{font-size:1.15em;letter-spacing:.03em}\n.pathway a:hover{background:var(--soft)}\n.tally{font-size:15px;letter-spacing:0;line-height:1.75;margin:30px 0}\n.tally table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}\n.tally th,.tally td{border-bottom:1px solid var(--line);padding:9px 4px;text-align:center}\n.tally th{color:var(--sea)}\n.tally thead{background:var(--soft)}\n.tally caption{text-align:left;font-weight:600;padding:0 0 10px}\n.tally p{color:var(--dim);font-size:14px;margin-top:8px}\n.reread{font-size:14px;line-height:2}\n.reread a{white-space:nowrap}\narticle h3[id]{scroll-margin-top:78px}\n.forms .sum{font-weight:700;background:var(--soft)}\n.formRows details{padding:10px 0;margin:0;border:0;border-bottom:1px solid var(--line)}\n.formRows details details{margin-left:1em}\n.formRows summary{font-weight:600;cursor:pointer;color:var(--sea)}\n.formLine{display:grid;grid-template-columns:minmax(165px,29%) 1fr;gap:4px 10px;padding:8px 0;font-size:14px}\n.formLine b{font-weight:500;color:var(--dim)}\n.formLine>div{display:flex;gap:3px 10px;flex-wrap:wrap;font-variant-numeric:tabular-nums}\n.formSpelling{margin-top:10px;font-weight:600}\n@media(max-width:700px){\n .lead{background:#35222a;align-items:end}\n .lead img{width:100%;height:auto}\n .lead:after{background:linear-gradient(0deg,#35222a 0%,#35222a 42%,#35222aa1 55%,transparent 77%)}\n h1 br{display:block}\n h1{font-size:clamp(27px,8.6vw,39px);text-wrap:initial}\n .coverText{padding:49vw 5vw 25px}\n .coverText p{font-size:15px}\n .pathway{grid-template-columns:repeat(2,1fr);gap:8px}\n .pathway a{padding:12px}\n .tally table{font-size:12px;line-height:1.4}\n .tally th,.tally td{padding:8px 2px}\n .forms table{table-layout:fixed}\n .forms th:first-child{width:38%}\n .formLine{display:block}\n .formLine>div{padding-top:3px;line-height:2}\n .cue button{padding:7px 8px;min-width:84px;font-size:13px}\n}\n@media print{.cue button,.formRows{display:none}}\n\n.lead{background:#38211d}\n.lead img{object-position:50% 20%;width:64%}\n.lead:after{background:linear-gradient(90deg,#38211d 36%,#38211d85 40%,transparent 50%)}\n.coverText h1{color:#fff8e9;font-size:clamp(36px,4.5vw,62px);letter-spacing:.045em;line-height:1.24}\n.coverText p{font-size:clamp(15px,1.38vw,18px);color:#ffe8d4}\n.coverText .over,.coverText .credit{color:#ffdfb6}\narticle .facsimile [lang=ja]{font-size:1.08em}\narticle a.bookLink{text-underline-offset:4px}\n@media(min-width:701px) and (max-width:940px){\n .coverText{padding-inline:4vw}\n .lead img{width:61%;object-position:46% 20%}\n .lead:after{background:linear-gradient(90deg,#38211d 39%,#38211d70 44%,transparent 51%)}\n}\n@media(max-width:700px){\n .lead img{width:100%;height:auto}\n .openlead{inset:36vw 10px auto auto;font-size:11px;padding:5px 9px}\n .lead:after{background:linear-gradient(0deg,#38211d 0%,#38211d 43%,#38211da1 55%,transparent 66%)}\n .coverText{padding:49vw 5vw 26px}\n .coverText h1{font-size:clamp(29px,8.6vw,41px)}\n .coverText p{font-size:15px}\n}\n</style>\n<style>.mast .tools #rcButton{display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;padding:4px 12px;border:1px solid var(--line);background:var(--paper);color:var(--sea);font-size:14px;font-weight:600;line-height:1.5;border-radius:32px;min-height:32px}\n.mast .tools #rcButton:hover{background:var(--soft)}\n.rcWheel{display:inline-block;width:15px;height:15px;border-radius:50%;flex:none;background:var(--sample,conic-gradient(#e7609e 0 18%,#f8b500 18% 37%,#68be8d 37% 60%,#5383c3 60% 80%,#9d8de2 80%));box-shadow:inset 0 0 0 1px #253e311f}\n[data-reader-focus=off] .rcWheel{background:none;border:1px solid var(--dim)}\n#rcPanel{max-width:calc(100vw - 20px);width:395px;max-height:calc(100dvh - 24px);position:fixed;inset:auto;margin:0;padding:19px 20px 15px;overflow:auto;scrollbar-width:thin;border:1px solid var(--line);border-radius:18px 7px;color:var(--ink);background:var(--paper);box-shadow:0 16px 54px #142f2828;font:15px/1.5 \"Segoe UI\",\"Microsoft YaHei UI\",sans-serif;box-sizing:border-box}\n#rcPanel::backdrop{background:#1329231a}\n#rcPanel .rcHead{display:flex;align-items:center;gap:9px}\n#rcPanel .rcHead strong{font:700 21px/1.45 \"Noto Serif SC\",\"STSong\",SimSun,serif;letter-spacing:.08em}\n#rcPanel button{margin:0;border:none;background:none;cursor:pointer;font:inherit;color:inherit}\n#rcPanel button:focus-visible{outline:2px solid var(--rose);outline-offset:1px}\n#rcPanel .rcClose{margin-left:auto;width:31px;height:31px;border-radius:50%;color:var(--dim);font:23px/1 \"Segoe UI\",sans-serif}\n#rcPanel .rcClose:hover{background:var(--soft)}\n#rcPanel p{color:var(--dim);font-size:14px;margin:5px 0 15px}\n#rcPanel .rcModes,#rcPanel .rcGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 7px}\n#rcPanel .rcModes{border-radius:10px;padding:4px;background:var(--bg);border:1px solid var(--line);gap:5px}\n#rcPanel .rcModes button{padding:6px 4px;border-radius:7px;font-size:14px}\n#rcPanel .rcModes button:hover{background:var(--soft)}\n#rcPanel .rcModes button[aria-pressed=true]{background:var(--sea);color:var(--paper);font-weight:600}\n#rcPanel .rcGrid{padding:11px 0;gap:2px 6px}\n#rcPanel .rcGrid button{display:flex;align-items:center;gap:9px;min-height:39px;border-radius:7px;padding:7px 10px;text-align:left;color:var(--light)}\n.dark #rcPanel .rcGrid button{color:var(--night)}\n#rcPanel .rcGrid button:hover,#rcPanel .rcGrid [aria-pressed=true]{background:color-mix(in srgb,var(--raw) 16%,transparent)}\n#rcPanel .rcGrid [aria-pressed=true]{outline:1px solid var(--raw)}\n#rcPanel .rcGrid b{visibility:hidden;font-weight:400;margin-left:auto}\n#rcPanel .rcGrid [aria-pressed=true] b{visibility:visible}\n#rcPanel .rcGrid i{display:block;flex:none;background:var(--raw);width:12px;height:12px;border-radius:55% 10% 55% 10%;transform:rotate(-16deg);box-shadow:inset 0 0 0 1px #364a3a20}\n#rcPanel small{display:block;color:var(--dim);font-size:13px;line-height:1.75;border-top:1px solid var(--line);padding-top:10px}\n@media(max-width:700px){\n .mast .tools #rcButton{gap:4px;padding-inline:7px;font-size:13px}\n .mast .tools #rcButton svg{display:none}\n .mast .bar>.brand{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center}\n .mast .bar>.brand i{flex:none}\n .mast .tools{flex:none}\n}\n@media(max-width:460px){\n #rcPanel{padding:13px}\n #rcPanel .rcGrid button{padding:6px;gap:5px;font-size:14px}\n .mast .tools #rcButton{min-width:32px;padding-inline:6px;font-size:12px}\n .mast .tools #rcButton .rcWheel{display:none}\n .mast .tools #rcButton .rcText{max-width:4em;overflow:hidden;text-overflow:ellipsis}\n .mast .tools{gap:1px}\n .mast .tools button{font-size:13px;padding:3px 5px;min-width:30px}\n}\n@media(max-width:410px){.mast .bar>.brand{display:block;min-width:0}.mast .bar>.brand i{display:none}}\n@media(max-width:355px){#rcPanel .rcGrid button{font-size:13px}#rcPanel .rcGrid i{width:10px;height:10px}}\n@media print{#rcButton,#rcPanel{display:none!important}}\n</style>\n<header class=\"mast\"><div class=\"bar\">\n<a class=\"brand\" href=\"index.html\" aria-label=\"返回莲之空档案馆\"><i></i>莲之空档案馆</a>\n<div class=\"tools\"><button id=\"contents\" aria-controls=\"mobile\">目录</button><button id=\"smaller\" aria-label=\"缩小字号\">A−</button><button id=\"larger\" aria-label=\"放大字号\">A＋</button><button id=\"theme\" aria-label=\"切换深浅色\">◐</button></div>\n</div><div class=\"track\"><div id=\"progress\"></div></div></header>\n<main>\n<section class=\"lead\">\n<img alt=\"花帆、吟子与梢 · 今、過去、未来の三原色\" src=\"covers/card10315390.webp\" width=\"840\" height=\"544\">\n<div class=\"coverText\"><div class=\"over\">档案馆长读　／　03　　 日野下花帆</div>\n<h1>所有人都要<br>绽放吗？</h1>\n<p>花帆收到了一封信。<br>写信的人，也想知道开花的滋味。</p>\n<div class=\"credit\"><span>创作</span> <span>Morphesius</span>\n<span>整理、排版</span> <span>ChatGPT</span>\n<time datetime=\"2026-12-30\">2026.12.30</time></div></div>\n<button class=\"openlead\" data-art=\"10315390\">花帆　／　今、過去、未来の三原色　⤢</button>\n</section>\n<div class=\"edition\"><span>四部 · 十五章　<span>含 103 至 105 期毕业剧情</span></span><a class=\"bookLink\" href=\"oracle.html\">世界观长读　↗</a></div>\n<div class=\"shell\">\n<aside class=\"rail\"><a id=\"resume\" hidden></a><h2>阅读目录</h2><nav aria-label=\"章节\"><div class=\"division\">第一部 · 写信的那个人</div><a href=\"#letter\"><span>01</span>写信的人</a><a href=\"#window\"><span>02</span>不喜欢的名字</a><a href=\"#ticket\"><span>03</span>入学的车票</a><div class=\"division\">第二部 · 替谁加油</div><a href=\"#thanks\"><span>04</span>让人替你加油</a><a href=\"#nextdoor\"><span>05</span>两家甜品店</a><a href=\"#voices\"><span>06</span>九个人的口号</a><a href=\"#scale\"><span>07</span>一百万个人</a><div class=\"division\">第三部 · 十三米八的背影</div><a href=\"#plan\"><span>08</span>十三米八</a><a href=\"#colour\"><span>09</span>一个也挑不出来</a><a href=\"#bouquet\"><span>10</span>吟子的花束</a><a href=\"#glare\"><span>11</span>花帆好厉害</a><div class=\"division\">第四部 · 不来的人</div><a href=\"#step\"><span>12</span>第一步以前</a><a href=\"#answer\"><span>13</span>两句回答</a><a href=\"#tree\"><span>14</span>没有回来的人</a><a href=\"#permission\"><span>15</span>可以不养</a><div class=\"division\">附录 · 两种读法</div><a href=\"#trail\"><span>16</span>回去找一找</a><a href=\"#sources\"><span>※</span>参考资料与图源</a></nav><a class=\"return\" href=\"#top\">↑　返回开头</a></aside>\n<article>\n<div id=\"smallResume\"></div>\n<div class=\"guide\"><p>一年级的春天，花帆坐在巴士里，向刚认识的同学宣布自己要开花。快毕业的那个冬天，另一班车上，她读到一封信。我们从这里往回走，看看她有没有一句话，能回给那个写信的人。</p>\n<div class=\"fast\"><a href=\"#letter\">从头读</a><a href=\"#window\">病房的窗户</a><a href=\"#thanks\">欠下的歌</a><a href=\"#plan\">十三米八</a><a href=\"#bouquet\">吟子的花束</a><a href=\"#answer\">两句回答</a><a href=\"#permission\">留给后辈的话</a><a href=\"#trail\">重读线索</a></div>\n<p class=\"reread\">同读　<a class=\"bookLink\" href=\"names.html\">从日野下同学，到花帆 ↗</a></p>\n<details><summary>查证与听读　·　141 处剧本定位　／　12 条书目</summary>\n<p>日文引文附中文意译，叙述中的对白以中文转述。文中把「花咲く」译作「开花」。标题里的问句，是读完来信后想问花帆的话。</p>\n<p>网页与离线分享版保留卡号、语音类别、节目时间和来源，不附音视频或剧本。 原声、听写和读者感想逐处标明。<a href=\"#sources\">查书目与图源</a>。</p></details>\n<button type=\"button\" id=\"foldRefs\" aria-pressed=\"false\">简化行号</button></div>\n<section id=\"letter\" class=\"chapter\"><div class=\"partLabel\">第一部　写信的那个人</div><h2><span>01</span>我也想知道，那是什么感觉</h2><p>花帆收到一封很短的信。</p><p>开头提到花帆同学。像你一样让别人开花，我觉得我做不到。接着，写信的人解释了原因。</p><blockquote><span lang=\"ja\">だって私は、花咲いたって思えたことが、ないから。</span><p>因为我自己，从来没有觉得，啊，我开花了。</p><cite>花帆读到的邮件　<span class=\"lineRef\" data-jp=\"10501102:1070-1110\">105 期 · 第 11 话 · Part 2 · L1070-1110</span></cite></blockquote><p>来信的人看了 Starring Bloom，很感动，也想出一份力。信写到这里，忽然道了个歉。最后还有一句。</p><blockquote><span lang=\"ja\">花咲くって気持ち、知りたかったです。</span><p>我也好想知道，开花是种什么样的感觉。</p><cite>同一封邮件的末尾　<span class=\"lineRef\" data-jp=\"10501102:1110-1130\">105 期 · 第 11 话 · Part 2 · L1110-1130</span></cite></blockquote><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10501102 / L1103</small><div>花帆读信。说「我」的另有其人</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10501102 / L1120</small><div>读到最后，写信的人说想知道那是什么感觉</div></div></div></div><p>这里有个听原声时才会遇上的麻烦。读这封信的，是日野下花帆。前面有一句「我从来没觉得自己开了花」，也是用她的声音念的。要是只读中文，刚好又听过她一年级时的事，很容易以为她在讲自己。可她把信里的「私」念成了「わたし」。留心听听下一章，她讲到自己时，嘴里那个轻快的「あたし」。同一副嗓音里，原来坐着两个女孩子。</p><p>这是花帆的回忆。那天，她和吟子刚去见过一位已经退出筹备的学园偶像。<span class=\"lineRef\" data-jp=\"10501102:997-1003\">105 期 · 第 11 话 · Part 2 · L997-1003</span>回来的路上，吟子有点拿不准。大家看上去都很过意不去，我们特地跑去见人家，是不是做错了呢？手机偏在这个时候响起来。花帆认出是刚刚见过的那个人。<span class=\"lineRef\" data-jp=\"10501102:1034-1084\">105 期 · 第 11 话 · Part 2 · L1034-1084</span></p><p>见面时说不出来的话，分开以后写给了她。</p><h3>空出来的位置</h3><p>离花帆毕业还有一个月。她发起的 Bloom Garden Party 要在许多地方开起来。一块儿筹办的人结成了运营联盟。<span class=\"lineRef\" data-jp=\"10501101:246\">105 期 · 第 11 话 · Part 1 · L246</span>上一次，大家曾经追着同一个人手里的旗子跑。这一次，举旗的还是花帆。各地要办什么样的活动，怎么把自己想做的事办成，却得自己想办法了。</p><p>泉给大家解释困难在哪里。外地那许多会场，可没有莲之空女学院学园偶像俱乐部在。她嫌这句话还差一点，又说得确切了些。</p><p>那里没有花帆前辈。<span class=\"lineRef\" data-jp=\"10501102:383-514\">105 期 · 第 11 话 · Part 2 · L383-514</span></p><p>吟子一早就能想象那个人的口气。花帆前辈她们办成了那么了不起的事，轮到我来做？我跟花帆前辈可不一样。我很普通啊。她赶紧补上一句，当然，现在我已经不这么想了。<span class=\"lineRef\" data-jp=\"10501102:151-254\">105 期 · 第 11 话 · Part 2 · L151-254</span></p><p>其实就算有人退出，庆典也办得成。花帆坐着想了好久，久到沙耶香和瑠璃乃都去参加社团活动了，她还没发现已经放学。她也算得出，照现在的样子办下去，规模小些，前辈一样会回来，最初许的愿一样能实现。可要是只数最后来的人，有些半路上把梦放下的人，就谁也看不见了。<span class=\"lineRef\" data-jp=\"10501102:784-974\">105 期 · 第 11 话 · Part 2 · L784-974</span></p><p>读完信，吟子先开口。果然还是放不下吧。</p><p>花帆说，嗯！<span class=\"lineRef\" data-jp=\"10501102:1130-1168\">105 期 · 第 11 话 · Part 2 · L1130-1168</span></p><p>我想在这里停一会儿。花帆该怎么回这封信呢？把自己这三年过得有多快乐，讲给对方听吗？那个人已经看过她那样快乐地站在舞台上了。</p><p>我们先回长野去。那里也有个觉得自己开不了花的孩子。她每天从窗口往外看，偏偏就能看见一片开得很好的花。</p></section>\n<section id=\"window\" class=\"chapter\"><h2><span>02</span>窗户底下开着她的名字</h2><p>家里种花。每到春天，淡淡的、像粉彩一样的颜色一下子铺开来。爸爸妈妈看着那些洋牡丹，给女儿取名叫花帆。她后来讲起这件事，先忙着告诉梢，花可漂亮了哦。</p><p>梢听她又说，其实以前不大喜欢窗外那片景色，便问，为什么呢？<span class=\"lineRef\" data-jp=\"10300302:1035-1065\">103 期 · 第 3 话 · Part 2 · L1035-1065</span></p><p>花帆的回答里有个很不容易跟「漂亮」放在一起的词。規則正しく。规规矩矩，整整齐齐。有人照料的花，开得那么齐整。小时候的她三天两头生病，到了学校也有别人不带她一起玩的时候。对着窗外整片开得那样好的花，她怎么看，都觉得自己做不到。</p><p>连自己的名字听起来，也有点像一句嘱咐。你要好好地，照着该有的样子长大啊。<span class=\"lineRef\" data-jp=\"10300302:1076-1089\">103 期 · 第 3 话 · Part 2 · L1076-1089</span></p><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10300302 / L1083</small><div>比起那些花，小时候的自己好像差得远</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10300302 / L1089</small><div>名字让她有点为难</div></div></div></div><p>那是小花帆从自己名字里听出来的意思。我们没听见爸爸妈妈这样要求过她。相反，等她身体已经好多了，两个人最怕的还是女儿逞强，再发一次烧。上了初中，花帆觉得自己早就好了，可在爸爸妈妈眼里，自己好像还是小时候的样子。<span class=\"lineRef\" data-jp=\"10300302:992-1013\">103 期 · 第 3 话 · Part 2 · L992-1013</span></p><p>她很想跟别的孩子一起玩。可是有多少人自己愿意做那个在一旁说「花帆不行哦」的人呢？大概连当时的花帆自己，也很难找出一个该去生气的对象。</p><h3>妹妹们领她去看一朵花</h3><p>两个妹妹忽然吵着要姐姐出去散散步。她还吓唬她们，擅自跑进山里挨了骂，我可不管哦。两个小的一个说就快到了，一个催她快点。到了才知道，还是要她看花。</p><p>咦，洋牡丹？你们俩种的？</p><p>不是呀。大概是从种子长起来的吧。就这一朵！<span class=\"lineRef\" data-jp=\"10300302:1128-1260\">103 期 · 第 3 话 · Part 2 · L1128-1260</span></p><div class=\"pictures n2\"><figure><button class=\"ill\" data-art=\"10314010\" aria-label=\"放大 日野下花帆 · 水彩世界\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"日野下花帆 · 水彩世界\" src=\"covers/card10314010.webp\"></button><figcaption>日野下花帆 · 水彩世界</figcaption></figure><figure><button class=\"ill\" data-art=\"10314011\" aria-label=\"放大 日野下花帆 · 水彩世界\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"日野下花帆 · 水彩世界\" src=\"covers/card10314011.webp\"></button><figcaption>日野下花帆 · 水彩世界</figcaption></figure></div><aside class=\"reading\">日野下花帆［水彩世界］。两幅画选来对读她在故事里谈起的颜色。这里的山路和妹妹们的对白，出处是活动记录。</aside><p>后来花帆解释，她家这种花平常养在温室，在山野里自己长出来，难得一见。她学那朵花说话，「あたしはここだよ」。我在这儿哦。她还替这朵花猜了个开花的理由。「ただ自分のために」。只为了自己。<span class=\"lineRef\" data-jp=\"10300302:1293-1302\">103 期 · 第 3 话 · Part 2 · L1293-1302</span></p><p>这下似乎可以回去数落那些排得太整齐的花了。偏偏花帆讲到最后，特意回头去把温室里的也夸了一遍。</p><blockquote><span lang=\"ja\">だから、山で育ったあの一輪の花だって、温室で育てられた花だって、みんなみんな、すごいんです。</span><p>所以呀，在山里长起来的那一朵也好，在温室里让人养大的也好，每一朵、每一朵，都很了不起。</p><cite>花帆　<span class=\"lineRef\" data-jp=\"10300302:1307-1332\">103 期 · 第 3 话 · Part 2 · L1307-1332</span></cite></blockquote><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10300302 / L1302</small><div>好像在说，我在这儿哦</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10300302 / L1321</small><div>山里的一朵，温室里的花，她都数进去了</div></div></div></div><p>假如非得自己从山里长出来才叫漂亮，那个生病时让人细心照料、好不容易才长大的孩子，又要到哪里去呢？</p><p>她把两种花都留下了。给自己挑的愿望也很小。不特别也没关系，想用只有自己才有的颜色，开出自己的一朵花。</p></section>\n<section id=\"ticket\" class=\"chapter\"><h2><span>03</span>从「我」到「大家」，要说几句话</h2><p>开往莲之空的巴士上，花帆忙着向邻座宣布，到了这里，再没有什么能拦住我的梦想了。我要在这里开花！</p><p>邻座的村野沙耶香很有礼貌地问了一件急需确认的事。</p><p>请问，我们在哪里见过吗？<span class=\"lineRef\" data-jp=\"10300101:60-110\">103 期 · 第 1 话 · Part 1 · L60-110</span></p><p>那时候沙耶香还不知道，她将来有多少次要替这位邻座把话问清楚。</p><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10300101 / L1603</small><div>她以为离开家就能开花</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10300105 / L1722</small><div>我要让大家开花</div></div></div></div><p>后来花帆告诉她，来莲之空这张车票，自己跟爸爸妈妈磨了好久才拿到。万一没考上，就死了心，听话，当个不给人添麻烦的好孩子。可是，考上了呀！她看见朋友们做喜欢的事时好漂亮，心里一直羡慕。以为只要离开家，自由自在地过自己喜欢的日子，也就轮到她了。<span class=\"lineRef\" data-jp=\"10300101:1494-1625\">103 期 · 第 1 话 · Part 1 · L1494-1625</span></p><p>可学校在山里。她高高兴兴争来的那点自由，眼看着又没了。打算逃出去的路上，遇见了乙宗梢。几天里的事，别处已经<a href=\"names.html#first\">从她们头一次互报姓名讲过</a>。这里只捡一张卷子回来。</p><p>梢弹了琴，想问问还有哪里值得改。花帆先给了她一百二十分。又说，要是登台表演，感动的眼泪足以让莲之空沉到湖底。梢试图插嘴。花帆宣布，完美！这下连梢都不好意思了，听你这么说，我都有信心了。<span class=\"lineRef\" data-jp=\"10300104:419-492\">103 期 · 第 1 话 · Part 4 · L419-492</span></p><p>花帆当时还没答应自己上台。她已经想到了别的孩子。让梢前辈的歌把大家的笑容都开出来吧。后来梢叫她跟着吉他从头跳一遍。那一刻留了好久，到这学年快结束，花帆还会想起来。第一话末尾响起的，是<a class=\"song\" href=\"index.html#s504\">《水彩世界》</a>的伴奏。<span class=\"lineRef\" data-jp=\"10300104:492-502\">103 期 · 第 1 话 · Part 4 · L492-502</span><span class=\"lineRef\" data-jp=\"10300104:911-971\">103 期 · 第 1 话 · Part 4 · L911-971</span><span class=\"lineRef\" data-jp=\"10300105:1832\">103 期 · 第 1 话 · Part 5 · L1832</span><span class=\"lineRef\" data-jp=\"10301506:401-415\">103 期 · 第 15 话 · Part 6 · L401-415</span><sup id=\"mark1\"><a href=\"#ref1\" title=\"莲之空官方网站 · Dream Believers 收录《水彩世界》，现实发行资料\" aria-label=\"出处 1，莲之空官方网站 · Dream Believers 收录《水彩世界》，现实发行资料\">〔1〕</a></sup></p><h3>她把自己刚说的话改了一半</h3><p>同学们发愁，这所学校能做的事毕竟有限。花帆说，那我把学校变个样，好玩到不输给任何一座大城市。大家吓了一跳。她起了个头，「あたしが花咲いて……」。等我开了花……</p><p>说到一半又改口。嗯，不光是我。大家一块儿开花，那就更好玩了！<span class=\"lineRef\" data-jp=\"10300105:1454-1585\">103 期 · 第 1 话 · Part 5 · L1454-1585</span></p><p>过一会儿，等她在舞台侧幕把决定告诉梢，又多走了一步。她要让和自己一样觉得日子无聊的孩子也快活起来，就像梢为她做的那样。她要当个能让大家开花的学园偶像。<span class=\"lineRef\" data-jp=\"10300105:1649-1722\">103 期 · 第 1 话 · Part 5 · L1649-1722</span></p><div class=\"pair\"><div lang=\"ja\"><b>あたしはここで、花咲くんだよ！</b><p lang=\"zh-CN\">轮到我了。</p></div><div lang=\"ja\"><b>みんなで花開くの！</b><p lang=\"zh-CN\">你们也一起来呀。</p></div><div lang=\"ja\"><b>みんなを花咲かせる</b><p lang=\"zh-CN\">这一次，我想替大家做点什么。</p></div></div><aside class=\"reading\">三句下面写的是我听出的口气。第一句在巴士上，第二句在同学面前，最后一句说给梢听。最后两处，分别留意「みんなで」和「みんなを」。<span class=\"lineRef\" data-jp=\"10300101:75\">103 期 · 第 1 话 · Part 1 · L75</span><span class=\"lineRef\" data-jp=\"10300105:1566\">103 期 · 第 1 话 · Part 5 · L1566</span><span class=\"lineRef\" data-jp=\"10300105:1722\">103 期 · 第 1 话 · Part 5 · L1722</span></aside><p>写到这里，我想起那封邮件。少女花帆从「我想」走到「我们一起」，再走到「我想帮你」，顺得几乎不必想。写信的人却只好一路倒着往回问。我得先帮别人开花吗？可是我连自己开花是什么滋味，都还不知道。</p><p>我读到这里，差点替她下了结论。她和花帆之间，大概隔了一个梢前辈。</p></section>\n<section id=\"thanks\" class=\"chapter\"><div class=\"partLabel\">第二部　替谁加油</div><h2><span>04</span>花帆欠了大家一首歌</h2><p>一年级的冬天，日野下花帆给自己找了个好大的麻烦。</p><p>她想亲口谢谢给自己加油的人。一冲动，说了这次由自己写词。沙知听着觉得挺好呀。花帆急得要命，我从来没一个人填过词啊！<span class=\"lineRef\" data-jp=\"10301601:987-1011\">103 期 · 第 16 话 · Part 1 · L987-1011</span></p><p>沙知在花坛边遇见愁眉苦脸的花帆，问她，那你当时怎么会答应呢？花帆总算招供了。因为想耍个帅呀！<span class=\"lineRef\" data-jp=\"10301601:852-958\">103 期 · 第 16 话 · Part 1 · L852-958</span><span class=\"lineRef\" data-jp=\"10301601:1023-1040\">103 期 · 第 16 话 · Part 1 · L1023-1040</span></p><p>平常梢先写曲，两个人碰着头商量词。这一次梢也得等。她等得还挺高兴，跟沙知说起这个新鲜的顺序，很期待花帆会交出什么。<span class=\"lineRef\" data-jp=\"10301601:1328-1485\">103 期 · 第 16 话 · Part 1 · L1328-1485</span></p><div class=\"pictures n2\"><figure><button class=\"ill\" data-art=\"10315160\" aria-label=\"放大 日野下花帆 · Special Thanks\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"日野下花帆 · Special Thanks\" src=\"covers/card10315160.webp\"></button><figcaption>日野下花帆 · Special Thanks</figcaption></figure><figure><button class=\"ill\" data-art=\"10214160\" aria-label=\"放大 乙宗梢 · Special Thanks\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"乙宗梢 · Special Thanks\" src=\"covers/card10214160.webp\"></button><figcaption>乙宗梢 · Special Thanks</figcaption></figure></div><p>花帆从应援她的人那里听到一句奇怪的回礼。有人说，得到了力量。还有人说，得到了勇气。她想不通。明明让人家替自己加油的人，是我呀。</p><p>沙知问，这样的事，花帆自己就没碰到过吗？</p><p>有的。看其他人的配信，看舞台，看人家亮得晃眼，自己也会想更努力一点。欸，这是一回事吗？原来一直以为自己单方面从别人那里拿到的东西，会转一圈，再回去。<span class=\"lineRef\" data-jp=\"10301602:648-733\">103 期 · 第 16 话 · Part 2 · L648-733</span></p><p>沙知及时喊了停。接下去的话，请从舞台上告诉大家。用你写的词。<span class=\"lineRef\" data-jp=\"10301602:740-763\">103 期 · 第 16 话 · Part 2 · L740-763</span></p><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10301602 / L672</small><div>明明得到应援的人是我</div></div></div><div class=\"cue\"><div><small>活动记录 · 沙知　10301602 / L751</small><div>沙知请她把后面的话留到台上</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10501103 / L1431</small><div>两年后，宣传时间还没用完</div></div></div></div><h3>剩下的时间够唱一首歌</h3><p>第三段原声，比前两段晚了两年。花帆在电视节目里赢得一段宣传时间，先说，今天的话要说给筹办活动的人听。她知道有人想帮忙，又觉得做不到。请你看着我，你看我进了这所学校，一路努力，已经开出这样的花了。</p><p>说完报上姓名，道了谢，才发觉怎么还剩下这么多时间呀。啊，那我来唱首歌吧！</p><p>她报出了<a class=\"song\" href=\"index.html#s648\">《Special Thanks》</a>。<span class=\"lineRef\" data-jp=\"10501103:1251-1431\">105 期 · 第 11 话 · Part 3 · L1251-1431</span></p><p>我想，一年级时教给她的办法，这时她已经熟得不能再熟了。说话没能说完的事，留给一首歌。可这回请听歌的人换了。一年级那些给她勇气的人，主动来告诉她，自己也得到了勇气。三年级写信来的人，偏偏觉得自己做不到花帆做成的事。</p><p>同一首歌，花帆自己还是站在道谢的那一边。可坐在屏幕前的人，要怎样告诉她，我连做那个被你感谢的人，都觉得自己还不够格呢？</p><div class=\"facsimile\"><small>卡片听读 · 日野下花帆［Special Thanks］</small><p>一月的 Fes×LIVE 结束，花帆先说这是自己第一次把一整首词写完。她把这首歌说成回礼。末了那点小小的贪心我也喜欢，回过礼，还想请大家往后继续给她们加油。</p></div><div class=\"listen\"><div class=\"cue\"><div><small>日野下花帆 · 特训 1　00:00–00:31</small><div>一月的演出结束以后，花帆想把收到的心意还给大家</div><a href=\"index.html#archive/cards/1031516\">1031516 · Special Thanks ↗</a></div></div></div><aside class=\"reading\">这里说的是花帆在故事里承担的工作。唱片制作人员见官方发行页。<sup id=\"mark2\"><a href=\"#ref2\" title=\"莲之空官方网站 · Special Thanks / 青とシャボン / ミルク，唱片与现实创作者\" aria-label=\"出处 2，莲之空官方网站 · Special Thanks / 青とシャボン / ミルク，唱片与现实创作者\">〔2〕</a></sup></aside></section>\n<section id=\"nextdoor\" class=\"chapter\"><h2><span>05</span>隔壁病房的朋友，今天想吃什么</h2><p>一年级时在屋顶上，我们听花帆自己讲过小时候住院的事。二年级的文化祭，隔壁病房里那个人自己走到我们面前来了。她笑说两百年没见了。花帆说，两年吧！等到花帆把她介绍给沙耶香，她还要先证明身份，我是货真价实的せっちゃん。花帆立刻吐槽，又没冒牌的！<span class=\"lineRef\" data-jp=\"10300302:733-737\">103 期 · 第 3 话 · Part 2 · L733-737</span><span class=\"lineRef\" data-jp=\"10400708:128-145\">104 期 · 第 7 话 · Part 8 · L128-145</span><span class=\"lineRef\" data-jp=\"10400708:756-840\">104 期 · 第 7 话 · Part 8 · L756-840</span></p><p>她叫花帆「花ちゃん」。说自己和花帆算是医院里的朋友，索性把称呼缩成了「院友」。念出来是「いんとも」。那时候，两个人常常什么都聊。花帆是她最要好的院友。<span class=\"lineRef\" data-jp=\"10400708:840-904\">104 期 · 第 7 话 · Part 8 · L840-904</span></p><p>那天早些时候，这位朋友请花帆带自己逛逛文化祭。花帆一口答应，今天一定要让せっちゃん的笑容开好多好多出来。多好呀。这一次站在旁边照顾人的终于轮到她了。<span class=\"lineRef\" data-jp=\"10400708:215-257\">104 期 · 第 7 话 · Part 8 · L215-257</span></p><p>不过，等逛完回来，花帆一看，自己得去店里帮忙了。</p><p>朋友说，没关系，我一个人随便走走也很好玩。我还挺在意隔壁那家卖馅蜜的店。</p><p>唔，竞争对手。花帆挣扎了一小会儿。那就没办法了。啊，要不顺便帮我看看那家店怎么样吧？隔壁的孩子是我们的后辈，我有点惦记她们做不做得来。还有还有，等会儿也要来吃我们家的可丽饼哦！<span class=\"lineRef\" data-jp=\"10400708:915-993\">104 期 · 第 7 话 · Part 8 · L915-993</span></p><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · せっちゃん　10400708 / L869</small><div>せっちゃん给两人的交情起了个名字</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10400708 / L962</small><div>请朋友顺便看看隔壁的店</div></div></div></div><p>花帆跑去忙了。她身上还挂着一半当姐姐的架势，连后辈的店都要替人操心。可想去吃馅蜜的人自己有主意。三两句话下来，一位好好被招待的客人，成了她可以拜托去探一下店的朋友。</p><p>再过一年，她讲到这段交情，会把话说得特别简单。住在医院好无聊。せっちゃん和护士来找我玩的时候很快乐。读书的时候也会入迷。<span class=\"lineRef\" data-jp=\"10501107:1114-1145\">105 期 · 第 11 话 · Part 7 · L1114-1145</span></p><p>我们容易把一间病房想得安安静静，把一个出不去的孩子想得孤孤单单。托这家馅蜜店的福，我现在还记得，她有个能接她玩笑、会替自己挑点心的好朋友。</p><h3>还有一位刚刚认识的后辈</h3><p>更早一点，吟子看着花帆为自己奔忙，也有过疑问。我们才刚认识。我不过是个后辈，前辈为什么肯为我做到这份上？</p><p>花帆的回答快得像早就准备好了。我是前辈呀！接着她说，自己做学园偶像，就是想让像吟子这样的孩子露出笑脸。<span class=\"lineRef\" data-jp=\"10400118:661-702\">104 期 · 第 1 话 · Part 18 · L661-702</span></p><blockquote><span lang=\"ja\">それがあたしにとっての、花咲くってことだから。</span><p>因为对我来说，那就是开花呀。</p><cite>花帆　<span class=\"lineRef\" data-jp=\"10400118:695-702\">104 期 · 第 1 话 · Part 18 · L695-702</span></cite></blockquote><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10400118 / L695</small><div>想让像你这样的孩子笑。花帆给出了当时的答案</div></div></div></div><p>两个人说话时，花帆给那句话加了个很小的范围。「あたしにとって」。对我来说。</p><p>她很痛快地答过一回。快毕业时，怎么还会连一首解释「开花」的歌都写不出来呢？</p></section>\n<section id=\"voices\" class=\"chapter\"><h2><span>06</span>花帆想看清的那一张脸</h2><div class=\"pictures n3\"><figure><button class=\"ill\" data-art=\"10415040\" aria-label=\"放大 百生吟子 · Bloom the smile, Bloom the dream!\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"百生吟子 · Bloom the smile, Bloom the dream!\" src=\"covers/card10415040.webp\"></button><figcaption>百生吟子 · Bloom the smile, Bloom the dream!</figcaption></figure><figure><button class=\"ill\" data-art=\"10425040\" aria-label=\"放大 徒町小铃 · Bloom the smile, Bloom the dream!\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"徒町小铃 · Bloom the smile, Bloom the dream!\" src=\"covers/card10425040.webp\"></button><figcaption>徒町小铃 · Bloom the smile, Bloom the dream!</figcaption></figure><figure><button class=\"ill\" data-art=\"10434010\" aria-label=\"放大 安养寺姬芽 · Bloom the smile, Bloom the dream!\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"安养寺姬芽 · Bloom the smile, Bloom the dream!\" src=\"covers/card10434010.webp\"></button><figcaption>安养寺姬芽 · Bloom the smile, Bloom the dream!</figcaption></figure></div><p>把<a class=\"song\" href=\"index.html#s672\">《Bloom the smile, Bloom the dream!》</a>念出来，刚好可以分给两口气。前面是笑容，后面是梦想。听惯了连成一气的曲名，很容易忘记，真轮到九个人各说一句，大家想说的竟然没有一句一样。</p><p>姬芽想赢。小铃要使尽全力做好眼前的事。吟子念着金泽的传统。瑠璃乃觉得要是能赢，那该多有意思。沙耶香想回应大家的期待。慈说我们是第一！缀理说，我们是学园偶像。</p><p>轮到花帆，大家一起开花吧！轮到梢，去实现梦想吧！<span class=\"lineRef\" data-jp=\"10401008:245-388\">104 期 · 第 10 话 · Part 8 · L245-388</span></p><p>「珍惜此时此刻」，缀理先说了一遍，其余八人跟着念过一次。等大家各自许完愿，才轮到九个人一起说。再往下，剧本把歌名里的两截话各写在一行。<span class=\"lineRef\" data-jp=\"10401008:164-245\">104 期 · 第 10 话 · Part 8 · L164-245</span><span class=\"lineRef\" data-jp=\"10401008:409-412\">104 期 · 第 10 话 · Part 8 · L409-412</span></p><aside class=\"reading\">上图选了同名卡组里的三位一年级生。作中这首歌是怎么凑起来的，还可对照 2024 年 6 月 20 日 With×MEETS 的日文引文整理。花帆谈到三位同级生合力做歌，也从三年级前辈手里接到不少关键词。这里据かにかまのナカマ的记录概述，未把这段文字当作配信录音。<sup id=\"mark3\"><a href=\"#ref3\" title=\"かにかまのナカマ · 作品内歌曲设定整理，检索 2024/6/20《勝負だよ、さやかちゃん！》日文引文\" aria-label=\"出处 3，かにかまのナカマ · 作品内歌曲设定整理，检索 2024/6/20《勝負だよ、さやかちゃん！》日文引文\">〔3〕</a></sup><sup id=\"mark4\"><a href=\"#ref4\" title=\"莲之空官方网站 · Bloom the smile, Bloom the dream! 唱片资料\" aria-label=\"出处 4，莲之空官方网站 · Bloom the smile, Bloom the dream! 唱片资料\">〔4〕</a></sup></aside><h3>有一回，连台下的人都看不清</h3><p>说起头一年在 Love Live! 上输了，花帆很不甘心。她往下讲，自己最悔的那一件事，是站在舞台上，竟然没看见来给她们加油的人的脸。</p><p>以前一直是因为开心才想演出。自从头一回看梢站在台上，那种心情就在她心里了。自己开心，周围的人也觉得开心，笑容跟着开出来。后来，为了赢，她却一心认定，这种时候哪里还容得下开心。<span class=\"lineRef\" data-jp=\"10401005:1132-1191\">104 期 · 第 10 话 · Part 5 · L1132-1191</span></p><p>到了二年级，去看瑞河的演出，那种不安又回来了。她怕莲之空一步步做到今天的事，忽然间全都白费。她说，怎么可能呢。那些事怎么会白费呢。<span class=\"lineRef\" data-jp=\"10401005:1201-1215\">104 期 · 第 10 话 · Part 5 · L1201-1215</span></p><p>同一个花帆，既怕眼前的一切白费，又已经能替过去那个站在台上的自己分辨，我到底在为什么难过。</p><p>九个人的口号里，想赢的话，有人替她大声说了。她自己分到的一小段时间，还可以惦记看看别人的脸。</p><p>等今年决赛曲都已经选好，她又有了个主意。上一通电话结束，花帆独自想了想，拿起手机找梢。要是事情都顺利的话，到时候，我们把我们的歌<a class=\"song\" href=\"index.html#s720\">《AURORA FLOWER》</a>改一改好不好？她试着形容，结巴了几次，想把大家的力量、心意都放上去，做得特别、特别有花的感觉！<span class=\"lineRef\" data-jp=\"10401101:790\">104 期 · 第 11 话 · Part 1 · L790</span><span class=\"lineRef\" data-jp=\"10401107:492-574\">104 期 · 第 11 话 · Part 7 · L492-574</span></p><p>她用的形容词是「フラワー」。电话那头的梢前辈，又得从这一个词里猜出多少意思呢？</p></section>\n<section id=\"scale\" class=\"chapter\"><h2><span>07</span>如果其中一个人偏要逞强呢</h2><p>到三年级，花帆回头跟大家算了一笔账。两年前，自己迷迷糊糊地说过，想和一百万人一起开演唱会。那时候觉得，能做到这个，就算大家一起开花了。现在她有点明白，埋头去找这样一个大舞台，方向就已经错了。</p><blockquote><span lang=\"ja\">ひとりひとりを花咲かせること。</span><p>要让每一个人，一个一个地开花。</p><cite>花帆把原先的愿望说得细了些　<span class=\"lineRef\" data-jp=\"10500308:1382-1410\">105 期 · 第 3 话 · Part 8 · L1382-1410</span></cite></blockquote><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10500308 / L1410</small><div>花帆把一百万人拆成一个一个人</div></div></div></div><p>沙耶香替她往下想。一个人笑了，圈子就再往外扩出去一点。<span class=\"lineRef\" data-jp=\"10500308:1447\">105 期 · 第 3 话 · Part 8 · L1447</span></p><p>我初读时，把「一个一个」当成解决办法。再往下两节，第一个难题就站在花帆身边。这个人叫大泽瑠璃乃。</p><h3>她来讨一份会把自己累坏的工作</h3><p>瑠璃乃知道大家操心她。也知道有时自己一直拼到没电，反过来还要大家照看。早在一年级，花帆就说过，没电时的瑠璃乃也是瑠璃乃呀。花田里开着各式各样的花，所以才好看。<span class=\"lineRef\" data-jp=\"10300906:1304\">103 期 · 第 9 话 · Part 6 · L1304</span></p><p>她被两个同伴帮了那么多次。现在，她有一件事非讲清楚不可。要紧的时候，她不想再因为自己太弱，什么都做不了。被嫌多管闲事也好，努力过了头耗光电也好，她想随时一头扎进朋友的麻烦事里。陪在身边已经不够了。她想当大家的英雄。<span class=\"lineRef\" data-jp=\"10500310:1104-1158\">105 期 · 第 3 话 · Part 10 · L1104-1158</span></p><p>沙耶香开始跟她谈条件。自己的事你自己照管。我提要求的时候，可就不替你顾虑这些了。瑠璃乃说，做好准备了。谢谢你，沙耶香。</p><p>花帆还在旁边呜呜地叫她的名字。</p><p>瑠璃乃只好替她点破。一直受照顾，我也不愿意呀。你对梢前辈，不也有过这样的心情吗？我只比你们晚三个月进来，我想和你们做平等的伙伴。<span class=\"lineRef\" data-jp=\"10500310:1234-1335\">105 期 · 第 3 话 · Part 10 · L1234-1335</span></p><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 瑠璃乃　10500310 / L1311</small><div>瑠璃乃不愿意只当受照顾的那个人</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10500310 / L1340</small><div>花帆把这个愿望也叫作开花</div></div></div></div><p>花帆终于松口。对哦，那样才是瑠璃乃开花的样子啊！<span class=\"lineRef\" data-jp=\"10500310:1340\">105 期 · 第 3 话 · Part 10 · L1340</span></p><p>说喜欢花田里各种各样的花，也包括那个想请你少照顾她一点的朋友吗？</p><p>那年，是瑠璃乃担心会给朋友添麻烦。这一次，换花帆学着让朋友来帮忙。好在瑠璃乃可以跑到她面前，讲到她明白为止。离得远些的人，只寄得来一封信。</p></section>\n<section id=\"plan\" class=\"chapter\"><div class=\"partLabel\">第三部　十三米八的背影</div><h2><span>08</span>仰着头看一个普通的女孩子</h2><p>有段时间，花帆的身高相当可观。</p><p>十三米八。</p><p>小铃目测的。去年参加 Love Live! 决赛前，她觉得那是一场绝对不许出错的演出。花帆陪她一起发愁，一起找答案。回想起来，那时候的前辈好高大，差不多有十三米八。花帆一听，哎呀，超过鼓门啦？<span class=\"lineRef\" data-jp=\"10501105:445-472\">105 期 · 第 11 话 · Part 5 · L445-472</span></p><p>小铃给这个数字算得这样精确，叫人很难不笑。可有一件事又实在让人替花帆犯愁。</p><p>她眼下最想让大家相信的，就是我跟你们差不多高。</p><h3>第二朵花差点忘了开</h3><p>收到邮件以后，花帆给自己的计划取名叫「トリプル・フラワー・大作戦」。暂且叫它三朵花大作战吧。上电视，让人看看自己今天开成了什么样子。做配信，跟大家一路往回看。最后开一场个人演唱会，拿出一首新歌，把三年里开花的滋味唱进去。<span class=\"lineRef\" data-jp=\"10501103:1337-1383\">105 期 · 第 11 话 · Part 3 · L1337-1383</span><span class=\"lineRef\" data-jp=\"10501106:263-295\">105 期 · 第 11 话 · Part 6 · L263-295</span></p><p>她先请还在犯难的人看着自己的背影。我也是从这里出发的。你们一定也能做到。她把自己走过的路往回倒了一趟。先是后山那一朵洋牡丹，让她也想开花。然后是闪闪发亮的梢，让她更想开花。接下来，轮到我来做大家的洋牡丹啦！<span class=\"lineRef\" data-jp=\"10501102:1416-1438\">105 期 · 第 11 话 · Part 2 · L1416-1438</span><span class=\"lineRef\" data-jp=\"10501102:1743-1765\">105 期 · 第 11 话 · Part 2 · L1743-1765</span></p><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10501103 / L1360</small><div>请那些还在犹豫的人，看着我的背影</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10501105 / L545</small><div>一心帮忙，倒把自己的计划忘了</div></div></div></div><p>偏偏这场回顾开到一半，广实那头出了事。满脑子惦记着运营联盟，给鱼店进货进多了。这下可怎么办？花帆把配信停下，又开起来帮她卖鱼。<span class=\"lineRef\" data-jp=\"10501104:671-894\">105 期 · 第 11 话 · Part 4 · L671-894</span><span class=\"lineRef\" data-jp=\"10501104:937-987\">105 期 · 第 11 话 · Part 4 · L937-987</span></p><p>卖条鱼能有多热闹？瑠璃乃的英雄眼看要被打倒，花帆冲上来送了一盘煮好的鱼。瑠璃乃先说起鱼有什么营养，泉也一本正经地接着往下演。塞拉斯报上姓名，宣布结束曲是花帆刚才拜托她、她用十五分钟写出来的。歌名大意是，黑喉鱼，直到永远。<span class=\"lineRef\" data-jp=\"10501105:83-260\">105 期 · 第 11 话 · Part 5 · L83-260</span></p><p>大家七嘴八舌夸起花帆。小铃还提议出书，连书名都想好了。沙耶香想起，大雨差点搅黄校园开放日、学校限制通信，还有梢和缀理之间的事，多少次都靠花帆的点子和行动力才走了过来。<span class=\"lineRef\" data-jp=\"10501105:307-429\">105 期 · 第 11 话 · Part 5 · L307-429</span></p><p>到这里才有了那十三米八。</p><p>花帆听了一阵，忽然大叫。第二朵花！我明明得让第二朵花开起来的！我帮人帮得太入迷，给忘了！<span class=\"lineRef\" data-jp=\"10501105:479-559\">105 期 · 第 11 话 · Part 5 · L479-559</span></p><p>花帆还惦记着要不要重做一次配信。沙耶香和小铃却觉得，她刚才忙着替人解围的样子，不就正是想请大家看的那个背影吗？<span class=\"lineRef\" data-jp=\"10501105:570-644\">105 期 · 第 11 话 · Part 5 · L570-644</span></p><p>她口中那个「入迷」，日语是「夢中」。先替她记下来。再过两节，她就要费尽心思地去找这两个字了。</p></section>\n<section id=\"colour\" class=\"chapter\"><h2><span>09</span>一首歌该从三年里的哪一天写起</h2><p>花帆和吟子上了巴士。吟子原以为是去外面练习，越听越不对，这辆车究竟要开到哪里？花帆宣布，上山闭关！<span class=\"lineRef\" data-jp=\"10501106:263-338\">105 期 · 第 11 话 · Part 6 · L263-338</span></p><p>她想让听到这首歌的人，谁都忍不住向往。泉对花帆进步有多快心里有数。照平常的做法，赶一赶也许还行。可要把三年装进一首歌里，就得往自己心里潜。谁都需要时间。越深，越花时间。<span class=\"lineRef\" data-jp=\"10501106:819-869\">105 期 · 第 11 话 · Part 6 · L819-869</span></p><p>我倒觉得她的难处还有一样。她有太多很难正大光明写进一首集大成之作里的快活。</p><p>睡前跑去休息室找人说话。学习嘛，实在不太喜欢，跟朋友一起复习考试倒挺有意思。去金泽吃可丽饼，唱卡拉 OK。梢前辈家好大呀。吟子家也好宽敞，奶奶人又那么好。<span class=\"lineRef\" data-jp=\"10501107:140-319\">105 期 · 第 11 话 · Part 7 · L140-319</span></p><p>要从这里挑出一天，指给写信的女孩子看吗？你瞧，这一天，我开花了。</p><p>她挑不出来。</p><div class=\"pictures n2\"><figure><button class=\"ill\" data-art=\"10315390\" aria-label=\"放大 日野下花帆 · 今、過去、未来の三原色\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"日野下花帆 · 今、過去、未来の三原色\" src=\"covers/card10315390.webp\"></button><figcaption>日野下花帆 · 今、過去、未来の三原色</figcaption></figure><figure><button class=\"ill\" data-art=\"10315391\" aria-label=\"放大 日野下花帆 · 今、過去、未来の三原色\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"日野下花帆 · 今、過去、未来の三原色\" src=\"covers/card10315391.webp\"></button><figcaption>日野下花帆 · 今、過去、未来の三原色</figcaption></figure></div><blockquote><span lang=\"ja\">花咲くって、『夢中になること』なんだ！</span><p>原来开花，就是迷上了一件事，整个人都投进去呀！</p><cite>花帆　<span class=\"lineRef\" data-jp=\"10501107:453-497\">105 期 · 第 11 话 · Part 7 · L453-497</span></cite></blockquote><p>她忽然想到，说不定不用只选一件。画面接连翻回旧日子，卯辰山上的约定，大仓库里梢的一声「花帆さん」。原来舍不得丢掉的那些日子，全都可以带上。<span class=\"lineRef\" data-jp=\"10501107:340-423\">105 期 · 第 11 话 · Part 7 · L340-423</span>她追着梦想，入了迷，一路跑到这里。她要把这些心情全装进去。</p><p>开演以前，她主动打了个电话。妈妈，对不起，忽然想听听你的声音。</p><p>她先把自己的名字念了一遍。日野下花帆。妈妈替我取的这个名字，我喜欢哦。正因为叫花帆，我才会这样认真地去想「开花」是什么意思。现在终于想到了。所以，谢谢你。</p><p>妈妈说，我也喜欢，花帆的名字。<span class=\"lineRef\" data-jp=\"10501107:549-589\">105 期 · 第 11 话 · Part 7 · L549-589</span></p><p>小时候，窗户底下开得那么好的花，每一朵都像在催她快点长好。现在，电话那头的妈妈又提起女儿当初嫌弃学校在深山里的事。花帆一口咬定早就忘了，妈妈才说两句，她就忍不住反驳。你看，明明记得嘛。妈妈说，看你找到了自己的路，每天这么高兴，真好。一定遇到了很棒的人吧。<span class=\"lineRef\" data-jp=\"10501107:586-640\">105 期 · 第 11 话 · Part 7 · L586-640</span></p><p>到了台上，她才向观众承认，决定做新歌是前几天的事，时间完全不够用。可是，完成了哦。</p><p>她报出曲名。<a class=\"song\" href=\"index.html#s883\">《今、過去、未来の三原色》</a>。<span class=\"lineRef\" data-jp=\"10501107:726-782\">105 期 · 第 11 话 · Part 7 · L726-782</span></p><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10501107 / L485</small><div>她给自己的答案取了个名字</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10501107 / L940</small><div>个人演出末尾，又邀请了一次大家</div></div></div></div><h3>先别急着拿十一人的歌声替她答题</h3><p>第一次讲这件事，有一个人站在台上。她自己也说，今天是我的个人演唱会。后来翻到唱片，封面上印的同一行字，很容易让我们把后来听到的声音，全带回这一天。<sup id=\"mark5\"><a href=\"#ref5\" title=\"莲之空官方网站 · 今、過去、未来の三原色，发行版本与演唱名义\" aria-label=\"出处 5，莲之空官方网站 · 今、過去、未来の三原色，发行版本与演唱名义\">〔5〕</a></sup></p><p>把卡片翻过来听，梢问花帆，这是你做的曲子吧？花帆应得很快。嗯！装了好多好多心意！紧接着她又把吟子和帮过她的大家一股脑儿添了进去。梢说，光叠在一起，开得像花一样。吟子接了一句，真的发生了好多事呀，花帆前辈。花帆笑了一声。可是你看，现在笑着呢。那就好啦。</p><div class=\"listen\"><div class=\"cue\"><div><small>日野下花帆 · 特训 1　00:00–00:41</small><div>梢问起创作，吟子接过话，花帆说，瞧，现在笑着呢</div><a href=\"index.html#archive/cards/1031539\">1031539 · 今、過去、未来の三原色 ↗</a></div></div></div><aside class=\"reading\">这段对谈是同名卡片的独立语音。它能告诉我们花帆怎样谈自己的创作。第 11 话第 7 节那一刻，现场站了几个人，仍看这一节自己的剧本。</aside><p>听过后来那个版本的人，比此刻的花帆多知道一件事。这首赶在开演以前完成、已经给出答案的歌，后面还要再写。</p></section>\n<section id=\"bouquet\" class=\"chapter\"><h2><span>10</span>你连这点心情也要拿走吗</h2><p>演出之后，两个人终于有空说话。花帆有个问题，比怎么在几天内写完一首歌还棘手。她想为别人做点事，这份心意千真万确。可要是一直追到第一个愿望，那个愿望是为了她自己。<span class=\"lineRef\" data-jp=\"10501107:1109-1145\">105 期 · 第 11 话 · Part 7 · L1109-1145</span></p><p>后山那朵洋牡丹开得那么漂亮，花帆说，它只为了自己。现在这几个字从她嘴里出来，一点也不轻快。</p><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10501107 / L1114</small><div>住院那会儿，花帆最先想起来的感觉</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10501107 / L1176</small><div>见到梦想没有着落的人</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10501107 / L1206</small><div>花帆把做过的事都算给了自己</div></div></div></div><p>住院的时候，想做什么也做不了。几年以后，一见到梦想够不着、不得不放弃的人，她就想起那时候的自己。这一段，她一连数了好几种人，念得很慢。念到最后，「那时候的」后面又停了一下，才接上「我」。<span class=\"lineRef\" data-jp=\"10501107:1176-1206\">105 期 · 第 11 话 · Part 7 · L1176-1206</span></p><p>泉说过，帮别人开花这件事本身，就是花帆自己的热情，自己的欲望。花帆当时是肯认的。嗯，我想做，所以我去做。眼下她却开始担心，假如唱完这场演出，心意仍旧没有传到，会不会就是因为给人看穿了这一点？嘴上说为了大家，其实是为了自己。<span class=\"lineRef\" data-jp=\"10501106:1118-1147\">105 期 · 第 11 话 · Part 6 · L1118-1147</span><span class=\"lineRef\" data-jp=\"10501107:1255-1294\">105 期 · 第 11 话 · Part 7 · L1255-1294</span></p><h3>她拿瑠璃乃来作比较</h3><p>花帆特地讲起上个月的事。瑠璃乃为了写<a class=\"song\" href=\"index.html#s867\">《Echoes Beyond》</a>，一路去找小时候那个软弱的自己。她也伸出手，拉了一把过去的自己。说到这里，花帆连忙给瑠璃乃挑出一条和自己的区别。瑠璃乃本来就很温柔。是因为温柔才受了伤，才想变强。我跟她不一样。<span class=\"lineRef\" data-jp=\"10501107:1220-1255\">105 期 · 第 11 话 · Part 7 · L1220-1255</span></p><p>第十话第八节，天快黑了。瑠璃乃回到幼儿园，想起还不会唱歌的自己。说出曲名，配乐接进来。演出指示把瑠璃乃从画面里撤下，镜头移向教室，又转向滑梯。她的声音还留在那里。<span class=\"lineRef\" data-jp=\"10501008:923-1039\">105 期 · 第 10 话 · Part 8 · L923-1039</span></p><p>下一节，瑠璃乃自己读到一则留言。有人说，这首歌救了我。<span class=\"lineRef\" data-jp=\"10501009:183-224\">105 期 · 第 10 话 · Part 9 · L183-224</span></p><div class=\"pictures n2\"><figure><button class=\"ill\" data-art=\"10335330\" aria-label=\"放大 大泽瑠璃乃 · Echoes Beyond\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"大泽瑠璃乃 · Echoes Beyond\" src=\"covers/card10335330.webp\"></button><figcaption>大泽瑠璃乃 · Echoes Beyond</figcaption></figure><figure><button class=\"ill\" data-art=\"10335331\" aria-label=\"放大 大泽瑠璃乃 · Echoes Beyond\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"大泽瑠璃乃 · Echoes Beyond\" src=\"covers/card10335331.webp\"></button><figcaption>大泽瑠璃乃 · Echoes Beyond</figcaption></figure></div><p>后来，《花帆的音乐盒》讲到这首歌，花帆请人去留心开头、副歌前面的木吉他。一听见那个声音，就想起瑠璃乃拼命作曲的样子，觉得她那份温暖也在琴里。<sup id=\"mark6\"><a href=\"#ref6\" title=\"花帆のミュージックボックス · SOUND ONLY，首唱的樱花与瑠璃乃的吉他。时间按馆藏版日语原声\" aria-label=\"出处 6，花帆のミュージックボックス · SOUND ONLY，首唱的樱花与瑠璃乃的吉他。时间按馆藏版日语原声\">〔6〕</a></sup></p><div class=\"listen\"><div class=\"cue\"><div><small>花帆的音乐盒　18:18–18:45</small><div>她在哪里听见了瑠璃乃的木吉他</div><a href=\"https://www.youtube.com/watch?v=32frSvTNrmc\" target=\"_blank\" rel=\"noopener noreferrer\">节目来源 ↗</a></div></div></div><p>说起别人时，她明明听得出来。一个人为救小时候的自己而写的歌，也能让另一个人觉得暖和。</p><p>吟子终于听不下去了。</p><p>「ぶってもいいですか？」能让我打你一下吗？<span class=\"lineRef\" data-jp=\"10501107:1299-1319\">105 期 · 第 11 话 · Part 7 · L1299-1319</span></p><p>接着是很郑重的声明。你觉得是在为自己做的那些事，都帮到了别人。一个人难过，你也像自己难过一样，不伸手帮一把就坐不住。这样还要把所有的事都归到为了自己，未免太贪心了。<span class=\"lineRef\" data-jp=\"10501107:1323-1338\">105 期 · 第 11 话 · Part 7 · L1323-1338</span></p><blockquote><span lang=\"ja\">この気持ちは、花帆先輩にだって、ぜったいあげない。</span><p>这份心情，就算是花帆前辈来要，我也绝对不给。</p><cite>吟子说，那是她自己最珍贵、最珍贵的花束。<span class=\"lineRef\" data-jp=\"10501107:1348-1382\">105 期 · 第 11 话 · Part 7 · L1348-1382</span></cite></blockquote><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 吟子　10501107 / L1302</small><div>吟子问了个吓人的问题</div></div></div><div class=\"cue\"><div><small>活动记录 · 吟子　10501107 / L1358</small><div>她为相处的两年作证</div></div></div><div class=\"cue\"><div><small>活动记录 · 吟子　10501107 / L1365</small><div>自己的花束，她谁也不给</div></div></div></div><p>一年多前，她还在问，前辈为什么肯为我做到这个地步。今天花帆终于交代，里面也有一点为了我自己的缘故。照说吟子拿到了她当年想问的答案。她为什么这么生气？</p><p>因为花帆顺手连她那一份也回答了。花帆决定自己是为了什么来帮她，可以。跟花帆一起过了两年，自己有没有因此得救，得让百生吟子自己说。</p><p>花帆道了谢，夸吟子的花真漂亮。</p><p>吟子想了想。嗯，大概是种出这朵花的花农，手艺好吧。<span class=\"lineRef\" data-jp=\"10501107:1382-1414\">105 期 · 第 11 话 · Part 7 · L1382-1414</span></p><p>这一天学会的事情，很快就要再用一回。得救了，由吟子自己说。没能得到勇气的人，难道就不能也由自己说吗？</p></section>\n<section id=\"glare\" class=\"chapter\"><h2><span>11</span>还会继续给你加油的</h2><p>广实把手机举给花帆看。花帆愣了一下，欸？</p><p>剧本留下一条演出说明。这里要让人感觉到一下子涌来大量消息。紧跟着，写着几行很短的话。<span class=\"lineRef\" data-jp=\"10501108:691-779\">105 期 · 第 11 话 · Part 8 · L691-779</span></p><div class=\"facsimile\"><small>手机画面的文案记录 · 节取三处</small><p lang=\"ja\">『花咲くって、あんなに大変なの？』</p><div>开花有那么辛苦吗？</div><p lang=\"ja\">『花帆ちゃんは、すごい』</p><div>花帆好厉害。</div><p lang=\"ja\">『これからも応援してます』</p><div>以后也会继续给你加油的。</div><small>剧本把这些句子留在带注释符号的消息行。顺序依文件，不能据此认定它们出自同一人，也不把它们当成三句有配音的台词。</small><span class=\"lineRef\" data-jp=\"10501108:729\">105 期 · 第 11 话 · Part 8 · L729</span><span class=\"lineRef\" data-jp=\"10501108:767-775\">105 期 · 第 11 话 · Part 8 · L767-775</span></div><p>这三句里，我最舍不得轻轻带过的是最后一句。</p><p>以后也会继续给你加油的。</p><p>头一年，收到这种话，花帆会很高兴。她还写过一首歌，想谢谢给她加油的人。今天要是有人愿意继续坐在台下，却不打算再来参加筹备会，她能不能也好好收下这句加油呢？</p><p>我们不知道究竟是哪一位留下了这句话。能知道的只有，最近缺席会议的人变多了。小铃和姬芽去听大家说话，广实接到她们的消息，才请花帆来。小铃很难过，自己怎么说加油，怎么保证有我陪着你，对方都听不进去。还有些人住得远，想去见也去不了。<span class=\"lineRef\" data-jp=\"10501108:796-887\">105 期 · 第 11 话 · Part 8 · L796-887</span></p><h3>站在台下的人，收到的东西各不相同</h3><p>姬芽先说清自己站在哪一边。她看了花帆的演出，心里热乎乎的。广实也一样。对那些早就下了决心的人，花帆的办法确实管用。</p><p>花帆却从中听出了另一半。有人看了我，觉得那是自己伸手也够不着的东西。<span class=\"lineRef\" data-jp=\"10501108:905-1017\">105 期 · 第 11 话 · Part 8 · L905-1017</span></p><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10501108 / L997</small><div>花帆想到，有人觉得自己永远够不着</div></div></div><div class=\"cue\"><div><small>活动记录 · 姫芽　10501108 / L1047</small><div>姬芽说，前辈有时太耀眼</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10501108 / L1345</small><div>花帆还是要把「大家」说一遍</div></div></div></div><p>姬芽去年五月也怕过。前辈的梦太大太有劲，卷着她一路往前跑，说不定什么都不用她做，连她自己的梦都一块儿实现了。那时她怕自己走得太省力。眼下，也有人看了同一个背影，觉得这辈子走不到。<span class=\"lineRef\" data-jp=\"10500208:419-480\">105 期 · 第 2 话 · Part 8 · L419-480</span><span class=\"lineRef\" data-jp=\"10501108:1034-1054\">105 期 · 第 11 话 · Part 8 · L1034-1054</span></p><p>小铃抢着说，她靠花帆的梦得救过好多次，自己敢去找广实也是为这个。花帆前辈的梦早就成了徒町的梦了。姬芽说我也是啊。她跟花帆一次一次单独较量，才把梦想一起养得这样大。她可喜欢这个梦了。可是，也有人不这么想。<span class=\"lineRef\" data-jp=\"10501108:1069-1127\">105 期 · 第 11 话 · Part 8 · L1069-1127</span></p><p>谈这场演出，日文读者たこらいす说，自己大概会站到退后的那一边。小时候见到厉害的人，会觉得那是另一个世界的人，很少因此想成为对方。みずゆう却从花帆身上认出了另一件事，回头去看，也许自己早就已经开过花了。两篇读后感恰好可以放在一起读。<sup id=\"mark7\"><a href=\"#ref7\" title=\"たこらいす · 一歩踏み出すWin-Winウインク，第 11 话读后感。作者如何看待别人耀眼的成绩\" aria-label=\"出处 7，たこらいす · 一歩踏み出すWin-Winウインク，第 11 话读后感。作者如何看待别人耀眼的成绩\">〔7〕</a></sup><sup id=\"mark8\"><a href=\"#ref8\" title=\"みずゆう · 私もとっくに花咲いていたんだ，第 11 话读后感\" aria-label=\"出处 8，みずゆう · 私もとっくに花咲いていたんだ，第 11 话读后感\">〔8〕</a></sup></p><h3>「大家」少了一个人，还能不能这么叫</h3><p>广实说，想救所有人，恐怕本来就办不到。</p><p>花帆有许多话能接在后面。比如，我知道。比如，辛苦了。其实她刚才还在道歉，广实也在道歉，每个人都想把自己的那份过错先认下来。可她听完那句「全員」，只肯再说一遍，自己想让「大家」都开花。<span class=\"lineRef\" data-jp=\"10501108:1148-1345\">105 期 · 第 11 话 · Part 8 · L1148-1345</span></p><p>日文剧本特意给「みんな」套了引号。刚读到这里，我也觉得花帆实在太不肯放过自己了。可是那封邮件还在。要是现在改口说，能来的人已经够多了，那个鼓足勇气才发来消息的人，下回要到哪里去找她呢？</p><p>姬芽带小铃和广实走了。金泽站前剩下花帆一个人。她回过身，抬起头。</p><p>鼓门。</p><p>刚才小铃说，前辈你有十三米八。现在站在鼓门底下的人，要仰起头，才能看见它。<span class=\"lineRef\" data-jp=\"10501108:1380-1381\">105 期 · 第 11 话 · Part 8 · L1380-1381</span><span class=\"lineRef\" data-jp=\"10501108:1524-1525\">105 期 · 第 11 话 · Part 8 · L1524-1525</span><span class=\"lineRef\" data-jp=\"10501108:1583-1595\">105 期 · 第 11 话 · Part 8 · L1583-1595</span></p><p>剧本忽然叫我们又听了一遍那个刚到金泽的声音。商店好多！楼好高！我开花的人生，就从这里开始啦！</p><p>后面接着快毕业的她。中间明明还很顺利。要是最后那场演唱会把事情弄成了这样，难道我的答案错了吗？说到「大家」，她只重复了一遍，就哭得再也说不下去。<span class=\"lineRef\" data-jp=\"10501108:1441-1470\">105 期 · 第 11 话 · Part 8 · L1441-1470</span><span class=\"lineRef\" data-jp=\"10501108:1584-1758\">105 期 · 第 11 话 · Part 8 · L1584-1758</span></p><p>前面我写，花帆和写信的人之间隔了一个梢前辈。这里得改一改了。</p><p>她们都抬头望过一个亮得晃眼的舞台。演出散了，花帆跟梢说了声再见。等她回到房间，独自一个人，最先想到的也是，前辈那么亮，再看看我自己……<span class=\"lineRef\" data-jp=\"10300102:2215-2272\">103 期 · 第 1 话 · Part 2 · L2215-2272</span></p><p>她后来是从哪里迈出下一步的呢？</p></section>\n<section id=\"step\" class=\"chapter\"><div class=\"partLabel\">第四部　不来的人</div><h2><span>12</span>还没上过台的花帆，已经帮过一个人</h2><p>镜头里还藏着三个熟人。</p><p>花帆把「开花就是入迷」唱给大家听的时候，しいな听懂了，跟着把那个答案说了一遍。えな对びわこ说，幸好来了。我们从花帆的个人演出里，清清楚楚听到了台下的声音。<span class=\"lineRef\" data-jp=\"10501107:911-940\">105 期 · 第 11 话 · Part 7 · L911-940</span></p><p>还记得她刚入学，打听莲之空有什么好玩的吗？就是这几个孩子，轮流告诉她，学习，写作业，自习。花帆当时听得心都要凉了。<span class=\"lineRef\" data-jp=\"10300103:136-172\">103 期 · 第 1 话 · Part 3 · L136-172</span></p><p>如今她又要走了。她说，びわこ，梢前辈，吟子，沙耶香，瑠璃乃……大家就算没有我，也一定……</p><p>びわこ没等她说完。<span class=\"lineRef\" data-jp=\"10501109:725-754\">105 期 · 第 11 话 · Part 9 · L725-754</span></p><p><a class=\"bookLink\" href=\"names.html#biwako\">称呼篇写过那串名字里，为什么びわこ排在梢的前头。</a>这一次，想请大家听她说完「当时」。</p><p>刚入学时，觉得到了这所学校只好认命，我也一样。那时你跟我说，加油吧，一起开花吧。我能迈出第一步，是因为那时候有你。<span class=\"lineRef\" data-jp=\"10501109:768-783\">105 期 · 第 11 话 · Part 9 · L768-783</span></p><p>她后来去报了合唱部。如今三个朋友约好考同一所大学，唯独她没考上。冬夜的屋顶上，她跟花帆说，就算去不了同一所学校，也可以另外组个社团呀。说起现在的事，她已经有办法了。她不能忍受的，是花帆连当年自己得到过的勇气也打算一起否定掉。<span class=\"lineRef\" data-jp=\"10501109:500-525\">105 期 · 第 11 话 · Part 9 · L500-525</span><span class=\"lineRef\" data-jp=\"10501109:578-649\">105 期 · 第 11 话 · Part 9 · L578-649</span><span class=\"lineRef\" data-jp=\"10501109:743-754\">105 期 · 第 11 话 · Part 9 · L743-754</span></p><p>可为了给她这一点勇气，当时的花帆有过什么成绩呢？</p><p>她还没办过一场个人演唱会。没上过那档节目。没一个人填过一整首词。甚至，连「我要做学园偶像」都还没亲口告诉梢。</p><p>这一次，剧本给了我们一个很好的核对办法。把她想起来的那几句话，拿回一年级去找。</p><div class=\"pair\"><div><b>一年级 · 跟同学们说</b><p lang=\"ja\">あたしが花咲いて……</p><p>等我开了花……</p><span class=\"lineRef\" data-jp=\"10300105:1505-1566\">103 期 · 第 1 话 · Part 5 · L1505-1566</span></div><div><b>三年级 · 被同学提醒</b><p lang=\"ja\">ううん、あたしだけじゃなくて！</p><p>不，不光是我！</p><span class=\"lineRef\" data-jp=\"10501109:812-831\">105 期 · 第 11 话 · Part 9 · L812-831</span></div></div><p>两边都有那次小小的改口。连后面那句「那样一定会更好玩」也回来了。再往后翻，才轮到花帆在音乐堂找到梢，说出自己要入部的决定。<span class=\"lineRef\" data-jp=\"10300105:1649-1722\">103 期 · 第 1 话 · Part 5 · L1649-1722</span></p><p>她想做大家的洋牡丹，想把花开到最漂亮的一天，才有资格转过身，招呼身后的人跟上。可是早在她还只顾着冲同学打包票，自己也不很清楚明天要怎么做的时候，身旁已经有人跟她一起往前走了。</p><h3>写完以后，才发现少写了开头</h3><p>花帆终于想清楚了。「夢中になること」这个答案，她还要。可是先要有一个人，走进一间陌生的部室，在报名表上留下名字，去试一件不知道自己做不做得好的事。后来才谈得上入迷。</p><p>她忽然说，我还得把迈出那一步的勇气也唱进去呀！<span class=\"lineRef\" data-jp=\"10501109:868-885\">105 期 · 第 11 话 · Part 9 · L868-885</span><span class=\"lineRef\" data-jp=\"10501109:1189-1225\">105 期 · 第 11 话 · Part 9 · L1189-1225</span></p><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10501109 / L1220</small><div>她发觉自己还有一件事没有唱</div></div></div></div><p>难怪用三年写完的歌还会短一点。花帆漏掉的那一天，她连入部的第一句话，都还没来得及对梢说。</p></section>\n<section id=\"answer\" class=\"chapter\"><h2><span>13</span>我放弃。可是我绝不放弃</h2><p>花帆去找大家商量。她一直说想做一座让所有人开花的舞台，到了今天，才知道自己运气很好。认识了大家，一路有人支撑她、拉着她往前走。有件更要紧的事，眼下非说不可。说出口了，也许连那座舞台都做不成了。<span class=\"lineRef\" data-jp=\"10501110:237-374\">105 期 · 第 11 话 · Part 10 · L237-374</span></p><p>村野沙耶香叫住了她。</p><p>那是为了让你自己开花才许下的愿望吧？我们每一个人，都是把自己的心意放在这个梦上，一路走到这里来的。能做的都做过了，最后还是没能实现，那没办法。可你到了今天，要放弃这个梦吗？<span class=\"lineRef\" data-jp=\"10501110:398-425\">105 期 · 第 11 话 · Part 10 · L398-425</span></p><p>别急着替花帆辩解。换成你是沙耶香，接过那面旗子，也曾经替她举过很长一段路，现在她说要放下，你大概也想听清楚。</p><blockquote><span lang=\"ja\">あたしは夢を、諦めるよ。</span><p>我的梦想，我要放弃。</p><cite>花帆　<span class=\"lineRef\" data-jp=\"10501110:439\">105 期 · 第 11 话 · Part 10 · L439</span></cite></blockquote><p>中间隔着吟子的惊愕。</p><blockquote><span lang=\"ja\">でもーーぜったいに、諦めない。</span><p>可是，我绝对不会放弃。</p><cite>仍然是花帆　<span class=\"lineRef\" data-jp=\"10501110:455-471\">105 期 · 第 11 话 · Part 10 · L455-471</span></cite></blockquote><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · さやか　10501110 / L425</small><div>沙耶香想要一个正面回答</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10501110 / L439</small><div>花帆的第一句回答</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10501110 / L471</small><div>等她把第二句也说完</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10501110 / L542</small><div>这一刻做不到的事，往后还想做</div></div></div></div><p>还记得她上山以前，打算往新歌里写什么吗？</p><p>我在这三年里开了花。大家只要努力三年，也一定能开花。这是她上车时给吟子讲的意思。<span class=\"lineRef\" data-jp=\"10501106:263-295\">105 期 · 第 11 话 · Part 6 · L263-295</span></p><p>等她下了山，唱过歌，受了挫，哭了一场，来给朋友们解释自己这两句回答，用的时间还是三年。</p><blockquote><span lang=\"ja\">あたしは、この花を咲かせるまで……3年間も、かかっちゃった。</span><p>我让这朵花开起来……足足花了三年呢。</p><cite>花帆　<span class=\"lineRef\" data-jp=\"10501110:508-542\">105 期 · 第 11 话 · Part 10 · L508-542</span></cite></blockquote><p>读第二遍，最让我吃惊的就是这个「も」。以前的三年可以送给每个人当保证。现在她看着自己用掉的日子，才知道三年有多长。</p><p>也许有人上个月才看见她的演出，昨天才第一次想报名，今天刚敢来问一问。离三月的庆典，只剩几周。花帆自己走了三年的那条路，怎么能要人家赶在她毕业以前走完呢？</p><p>她肯放掉的是「今この瞬間」。这一刻。她还是想让全世界的人都笑起来。至于把这件事做到哪一天，她把原先定在自己毕业那个月的期限撤掉了。</p><h3>二月十九日，给没能参加的人</h3><p>在活动记录里，花帆把即将对外说的话拉了个长音。接下来，我们看见小铃、瑠璃乃、吟子的反应。花帆开口拜托大家，一起来帮我吧，我想把话送出去。<span class=\"lineRef\" data-jp=\"10501110:601-835\">105 期 · 第 11 话 · Part 10 · L601-835</span></p><p>要听她预备怎么跟那个一直不敢向前走的人说话，得先离开这间部室，去看 2026 年 2 月 19 日的 With×MEETS《伝えたいことがあるんだ！》。这场原定要闲聊。花帆借用了这段时间，伙伴也一个个通过事先录好的影像露面，讲各自的第一步。<sup id=\"mark9\"><a href=\"#ref9\" title=\"日文听写 · 2026.02.19《伝えたいことがあるんだ！》本篇，meguangel 发布。非官方逐字稿\" aria-label=\"出处 9，日文听写 · 2026.02.19《伝えたいことがあるんだ！》本篇，meguangel 发布。非官方逐字稿\">〔9〕</a></sup><sup id=\"mark10\"><a href=\"#ref10\" title=\"れんこん · 過去の活動（配信）紹介③ 105期編，按场次对照二月节目和成员发言背景\" aria-label=\"出处 10，れんこん · 過去の活動（配信）紹介③ 105期編，按场次对照二月节目和成员发言背景\">〔10〕</a></sup></p><p>照日文听写记录，花帆说到不妨把自己的梦想写出来。读到别人的梦，要是心里动了一下，也可以去跟那个人打个招呼。这是 STEP UP Flower 里，那棵要把大家写下的愿望连起来的树。</p><p>临到收尾，她又补了一句。要是听完这些，仍然没有勇气，仍然没有信心，最终没能参加 Bloom Garden Party，也别责怪自己。你的人生和我的人生，都还要过下去。<sup><a href=\"#ref9\" title=\"日文听写 · 2026.02.19《伝えたいことがあるんだ！》本篇，meguangel 发布。非官方逐字稿\" aria-label=\"出处 9，日文听写 · 2026.02.19《伝えたいことがあるんだ！》本篇，meguangel 发布。非官方逐字稿\">〔9〕</a></sup></p><aside class=\"reading\">这一场据日文听写和场次介绍转述。上面这段是中文概意。紧接着的活动记录证实了配信和参加情况，没有交代每一位来信者的去向。<span class=\"lineRef\" data-jp=\"10501111:82-164\">105 期 · 第 11 话 · Part 11 · L82-164</span></aside><p>我想把节目快结束时的这句叮嘱，寄给最初那位写信的人。见面时，吟子看出大家满脸的歉意。等到分别了，邮件里又真真切切地写着一句对不起。</p></section>\n<section id=\"tree\" class=\"chapter\"><h2><span>14</span>还差几个人，要不要等</h2><p>广实打来消息。看了花帆的 With×MEETS，有不少人新加入筹备的行列。也有好多人回来了。</p><blockquote><span lang=\"ja\">さすがに全員ってわけにはいかなかったみたい、だけど。</span><p>不过，好像到底还是没能全都回来。</p><cite>花帆　<span class=\"lineRef\" data-jp=\"10501111:82-139\">105 期 · 第 11 话 · Part 11 · L82-139</span></cite></blockquote><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10501111 / L139</small><div>有人回来了，花帆也把例外说了出来</div></div></div><div class=\"cue\"><div><small>活动记录 · さやか　10501111 / L197</small><div>沙耶香又问，相遇也算自己的力量吗</div></div></div></div><p>提起回来的人时声音还很亮。转到没能全部回来之前，听得见她换了口气。讲完了，没有人跑来告诉她，等一下，还有最后一个好消息。</p><p>沙耶香倒问起了另一个难题。说到能让自己的人生开花的只有自己，如果一个人因为遇见另一个人而开了花，那么这场相遇也算她自己的力量吗？<span class=\"lineRef\" data-jp=\"10501111:159-201\">105 期 · 第 11 话 · Part 11 · L159-201</span></p><p>我到现在还喜欢这个问题。妹妹们要是那天没来约她散步，花帆哪会知道山里有一株洋牡丹？可姐姐也真的跟着两个小的跑进山里了。</p><p>花帆想，那大概就是为什么要迈出去吧。去找相遇的机会，试各种事情，跑进自己向往的世界里。也许这次办的活动，能让谁跟谁先认识一下。<span class=\"lineRef\" data-jp=\"10501111:246-410\">105 期 · 第 11 话 · Part 11 · L246-410</span></p><p>沙耶香说，都这时候了还临时加办活动，真吓了一跳。瑠璃乃接得很快。花帆根本一点都没有放弃嘛！<span class=\"lineRef\" data-jp=\"10501111:513-545\">105 期 · 第 11 话 · Part 11 · L513-545</span></p><h3>三月，一位觉得道理讲得太多的读者</h3><p>写到这里，也该留个位置，给不大喜欢这一话的人。</p><p>かまぼっこ的读后感里有一层不满，我一直记得。看见一个人投入地做事，观众自己也许会想去试一试。可一旦人物把其中的道理整整齐齐讲出来，动人之处反而会少掉。这位读者认可花帆从病房里的往事讲起自己的动机，却对为什么要由泉先点出来有所保留。把愿望放到将来，这个结尾倒很合这位读者的心意。只是梦说得那么大，读来很难跟着花帆一起动心。<sup id=\"mark11\"><a href=\"#ref11\" title=\"かまぼっこ · すまん………【105期第11話】，对故事的说理方式提出异议的读者\" aria-label=\"出处 11，かまぼっこ · すまん………【105期第11話】，对故事的说理方式提出异议的读者\">〔11〕</a></sup></p><p>要是你也有这种感觉，我建议先回去看看那盘鱼。花帆忘了自己的宣传任务，为一间鱼店忙了半天。那一回她根本没想好「开花」的定义，我们早就知道她在做什么了。</p><p>我舍不得删掉这场配信的理由，却在她临收尾又多说的那一句。感动了的人可以自己去报名。觉得自己没用的人，未必能只凭看她忙进忙出，就知道没能来也不必向她道歉。那句话值得花帆亲口说一次。</p><h3>妈妈听见了一棵奇怪的树</h3><p>花帆向妈妈报告自己的新志愿。我在想呀，说不定我一直想当一棵树。野地里单独开着的一朵花也好，可大树有粗壮的树干，能托着许多人，枝上能开好多花。再说一棵树能开的花还是有限，跟许多同伴连在一起，就有一座更大的花园。</p><p>她要当一棵洋牡丹树。<span class=\"lineRef\" data-jp=\"10501112:124-166\">105 期 · 第 11 话 · Part 12 · L124-166</span></p><p>妈妈把女儿说的花名慢慢念了一遍，最后那个「树」字，像是刚刚才到了她眼前。真有这么一种树，简直像童话。上大学以后，花帆想学办大活动。还想接着做眼下的活动，另外再开些新的，能多一些让人开花的机会就好了。<span class=\"lineRef\" data-jp=\"10501112:178-266\">105 期 · 第 11 话 · Part 12 · L178-266</span></p><p>妈妈有点可惜。她还很期待看女儿上台呢。</p><p>花帆早想好了。我是一棵会唱歌、会跳舞的洋牡丹树！<span class=\"lineRef\" data-jp=\"10501112:331-374\">105 期 · 第 11 话 · Part 12 · L331-374</span></p><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10501112 / L166</small><div>花帆打算长成一棵树</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆母　10501112 / L178</small><div>妈妈重复了一次树的名字</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10501112 / L365</small><div>这棵树自己也要唱歌跳舞</div></div></div><div class=\"cue\"><div><small>活动记录 · 花帆　10501112 / L1195</small><div>舞台的名字里多了几个字</div></div></div></div><p>听到最后一段，请留心她在「总有一天一定」那里，特意把几个字念得很清楚。也别漏了这之前的那点私心。她说自己还有一天要盖购物中心。同伴们异口同声，你还在讲这个！？<span class=\"lineRef\" data-jp=\"10501112:1110-1205\">105 期 · 第 11 话 · Part 12 · L1110-1205</span></p><p>我很高兴，她连这个愿望也没舍得丢。</p></section>\n<section id=\"permission\" class=\"chapter\"><h2><span>15</span>瑠璃乃又替她多说了一点</h2><p>有两首全员曲，很容易在春天的热闹里混成一件事。</p><p>先有那首已经唱过的个人曲。花帆说，想把迈出第一步的心情也写进去，做出完整版。要是做成了，大家愿不愿意一块儿唱呢？她甚至有点心虚，怕自己学了瑠璃乃和沙耶香的做法。一开始各自的愿望很不一样，走到一起，却能一道为同一个梦着迷。既然这是自己找到的答案，比起一个人唱，当然想让大家一块儿来。<span class=\"lineRef\" data-jp=\"10501112:812-957\">105 期 · 第 11 话 · Part 12 · L812-957</span></p><p>讲到这里，大家已经听明白了。花帆拖了个尾音。还有……还有一条。</p><p>因为我想和大家一起唱！</p><p>小铃感叹，哇，好大的欲望。泉笑她是个叫人痛快的俗人。塞拉斯说，花花，我们一起唱吧！<span class=\"lineRef\" data-jp=\"10501112:1001-1086\">105 期 · 第 11 话 · Part 12 · L1001-1086</span></p><p>前些天，跟吟子说起那束花的时候，花帆还在发愁。追到最初，许多事都是为了自己，这样也可以吗？现在她把自己的那点私心说给了满屋子的人听。当场就有人答应了。</p><p>把这段话跟《今、過去、未来の三原色》的唱片放在一起，可以确认从个人演唱走到大家合唱的方向。至于那首歌究竟添改过哪一个字，哪一段旋律，眼下这些材料没有给出能逐句比对的两份底稿。<sup><a href=\"#ref5\" title=\"莲之空官方网站 · 今、過去、未来の三原色，发行版本与演唱名义\" aria-label=\"出处 5，莲之空官方网站 · 今、過去、未来の三原色，发行版本与演唱名义\">〔5〕</a></sup></p><div class=\"pictures n2\"><figure><button class=\"ill\" data-art=\"10325371\" aria-label=\"放大 村野沙耶香 · 今、過去、未来の三原色\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"村野沙耶香 · 今、過去、未来の三原色\" src=\"covers/card10325371.webp\"></button><figcaption>村野沙耶香 · 今、過去、未来の三原色</figcaption></figure><figure><button class=\"ill\" data-art=\"10335361\" aria-label=\"放大 大泽瑠璃乃 · 今、過去、未来の三原色\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"大泽瑠璃乃 · 今、過去、未来の三原色\" src=\"covers/card10335361.webp\"></button><figcaption>大泽瑠璃乃 · 今、過去、未来の三原色</figcaption></figure></div><p>再听一小段卡片对白。有人把大家的目光引向舞台前的光。花帆先说「我们」，顿了一下，接着连说两次「大家」。</p><div class=\"listen\"><div class=\"cue\"><div><small>日野下花帆 · 特训 2　00:26–00:47</small><div>再听一次花帆说的「大家」。她们面前，光一直铺到舞台</div><a href=\"index.html#archive/cards/1031539\">1031539 · 今、過去、未来の三原色 ↗</a></div></div></div><p>另有一首为庆典开幕准备的新曲。开场再加一场演出，是缀理提的。要再为全员写一首歌，是梢接着说的。后来由 Cerise Bouquet 牵头。梢听着花帆和吟子做歌，感慨她们这一年进步得不得了。花帆说，还有前辈留下来的笔记呀，作曲那部分写得特别细。<span class=\"lineRef\" data-jp=\"10501202:1363-1447\">105 期 · 第 12 话 · Part 2 · L1363-1447</span><span class=\"lineRef\" data-jp=\"10501204:67-110\">105 期 · 第 12 话 · Part 4 · L67-110</span><span class=\"lineRef\" data-jp=\"10501205:84-212\">105 期 · 第 12 话 · Part 5 · L84-212</span></p><p>馆内把这段创作经过连到<a class=\"song\" href=\"index.html#s889\">《ハナ咲けばユメ駆ける》</a>。剧本在这里还只叫它「新曲」。和<a class=\"song\" href=\"index.html#s891\">《光の中で花咲いて》</a>同张发行的电影插曲单曲，可以查到正式曲名和唱片上的演唱名义。<sup id=\"mark12\"><a href=\"#ref12\" title=\"莲之空官方网站 · Bloom Garden Party 电影插曲单曲「ハナ咲けばユメ駆ける / 光の中で花咲いて」\" aria-label=\"出处 12，莲之空官方网站 · Bloom Garden Party 电影插曲单曲「ハナ咲けばユメ駆ける / 光の中で花咲いて」\">〔12〕</a></sup></p><div class=\"pictures n2\"><figure><button class=\"ill\" data-art=\"19315020\" aria-label=\"放大 日野下花帆 · 光の中で花咲いて\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"日野下花帆 · 光の中で花咲いて\" src=\"covers/card19315020.webp\"></button><figcaption>日野下花帆 · 光の中で花咲いて</figcaption></figure><figure><button class=\"ill\" data-art=\"19315021\" aria-label=\"放大 日野下花帆 · 光の中で花咲いて\"><img width=\"840\" height=\"544\" loading=\"lazy\" alt=\"日野下花帆 · 光の中で花咲いて\" src=\"covers/card19315021.webp\"></button><figcaption>日野下花帆 · 光の中で花咲いて</figcaption></figure></div><h3>最后一次点名</h3><p>三月，第四回看见樱花，花帆问，樱花呀，你看我现在开得漂亮吗？</p><p>这一次，她没等人家回答。那个答案，我自己最清楚。<span class=\"lineRef\" data-jp=\"10501201:67-148\">105 期 · 第 12 话 · Part 1 · L67-148</span></p><p>听《花帆的音乐盒》，她说一提起春天，脑子里最先出现的是<a class=\"song\" href=\"index.html#s548\">《謳歌爛漫》</a>。第一次唱的时候，樱花真的在飞，自己身上也正穿着樱花颜色的衣服。她讲到好好穿着那套衣服，还郑重其事地换了个说法，才自己笑起来。<sup><a href=\"#ref6\" title=\"花帆のミュージックボックス · SOUND ONLY，首唱的樱花与瑠璃乃的吉他。时间按馆藏版日语原声\" aria-label=\"出处 6，花帆のミュージックボックス · SOUND ONLY，首唱的樱花与瑠璃乃的吉他。时间按馆藏版日语原声\">〔6〕</a></sup></p><div class=\"listen\"><div class=\"cue\"><div><small>花帆的音乐盒　03:00–03:22</small><div>初次演唱《謳歌爛漫》的春天，樱花和演出服恰好同色</div><a href=\"https://www.youtube.com/watch?v=32frSvTNrmc\" target=\"_blank\" rel=\"noopener noreferrer\">节目来源 ↗</a></div></div></div><p>跟后辈们道别时，话说到历届毕业生的心意，花帆用了一回「背负」。她想想，嫌重。你们就把它们当成种子吧。</p><p>有些已经发芽开花。有些往后长成什么样，看你们的了。</p><blockquote><span lang=\"ja\">育ててもいいし、育てなくてもいい。新しく種を植えたって、いい。</span><p>可以养大它们，也可以不养。想种下新的种子，也好呀。</p><cite>花帆　<span class=\"lineRef\" data-jp=\"10501213:614-721\">105 期 · 第 12 话 · Part 13 · L614-721</span></cite></blockquote><p>听起来，这篇文章写到这里，似乎就可以回答题目了。可花帆这句话有个范围。她指的是学姐们留下来的种子。比如明年是不是还办这场庆典，吟子自己就很想办，而且已经开口约花帆回来了。<span class=\"lineRef\" data-jp=\"10501213:540-563\">105 期 · 第 12 话 · Part 13 · L540-563</span></p><p>还有一件事，花帆自己未必舍得明说。往后呢？想在新学年里快活地过日子，能不能连「开花」这个字眼也不用？</p><p>沙耶香说，在她看来，至少我们亲手养起来的这些，已经开出了很美的花。瑠璃乃也请大家继续好好享受做学园偶像，享受开花。接下去，她又补了一句。</p><blockquote><span lang=\"ja\">花咲くっていうのも、花帆ちゃんが言い出した言葉だからさ。それだって自由でいいんだよ。</span><p>说起来，「开花」也是花帆先这么说起来的嘛。就连这件事，你们也可以自己决定呀。</p><cite>瑠璃乃　<span class=\"lineRef\" data-jp=\"10501213:779-824\">105 期 · 第 12 话 · Part 13 · L779-824</span></cite></blockquote><div class=\"listen\"><div class=\"cue\"><div><small>活动记录 · 花帆　10501213 / L714</small><div>花帆说，也可以不接着养</div></div></div><div class=\"cue\"><div><small>活动记录 · 瑠璃乃　10501213 / L816</small><div>瑠璃乃把选择留给了后辈</div></div></div></div><p>我喜欢这句话由瑠璃乃来说。她曾经要费很大的劲，才让花帆听懂，自己也想做一个能叫朋友放心来麻烦的人。如今她替后辈多留了一点余地。就连花帆最心爱的那个词，也可以留在花帆这里。</p><p>再读一遍花帆想朝全世界喊的那句话。「みんな、花咲けるんだ、って！」大家都能开花。<span class=\"lineRef\" data-jp=\"10501110:569-573\">105 期 · 第 11 话 · Part 10 · L569-573</span></p><p>题目里那个「要」字，是我添上去的。</p><p>说话的人满心想着「你也能」。听的人望着十三米八那么高的她，心里想的却可能是，大家都能，怎么偏偏我做不到？花帆花了三年，终于能把开花的滋味讲给别人听。至于听完这话的人，何时出发，往哪儿走，愿不愿意把那一天叫作开花，她肯让人家自己慢慢想了。</p><h3>傍晚的巴士</h3><p>再看一眼那封邮件。</p><p>开头我说，花帆念到那个「我」字，很像在讲她自己。如今我想把那封信还回去。写信的人只说自己没体会过开花的感觉，很想知道。她没有说讨厌这个愿望，也没有答应下个月一定会来。我们读到的消息里，始终没有一份可以查到她名字的归队名单。</p><p>能不能不替她填上这一格呢？</p><p>三年前的早晨，剧本在巴士里安排了两个女孩子。一个刚刚离开家，信心十足地说，我要在这里开花。另一个连她叫什么都不知道。</p><p>快三年后的傍晚，坐在她身边的人换成了吟子。两个人去看过一位退出筹备的学园偶像，在回程的车上收到这封信。</p><p>剧本两次调入同一个车厢背景，编号都是 050。第二次，车窗单独换成了雪中的黄昏。<span class=\"lineRef\" data-jp=\"10300101:50-110\">103 期 · 第 1 话 · Part 1 · L50-110</span><span class=\"lineRef\" data-jp=\"10501102:997-1070\">105 期 · 第 11 话 · Part 2 · L997-1070</span></p><p>我想象那个还在发愁的女孩子坐在过道对面。她说，我还不知道那是什么感觉。</p><p>这回，花帆有足够长的时间听她往下讲了。</p></section>\n<section id=\"trail\" class=\"chapter\"><div class=\"partLabel\">附录　两种读法</div><h2><span>16</span>把同一句话读两次</h2><h3>从窗外到电话那头</h3><div class=\"pathway\"><a href=\"#window\"><small>103 期 · 春</small><strong>不大喜欢</strong><span>妈妈取的名字 →</span></a><a href=\"#colour\"><small>105 期 · 二月</small><strong>我喜欢哦</strong><span>开演前的电话 →</span></a><a href=\"#tree\"><small>又一通电话</small><strong>树？</strong><span>妈妈的回答 →</span></a></div><h3>留意三个容易混在一起的「我」</h3><p><a href=\"#letter\">读信的花帆</a>用了来信者的第一人称。<a href=\"#bouquet\">说为了自己的花帆</a>谈的是做事最初的动机。<a href=\"#permission\">独唱之后又来邀人的花帆</a>已经肯在自己写的歌里，给别人留出开口的地方。</p><h3>不在同一个现场的几个人</h3><p><a href=\"#glare\">公园里的手机消息</a>和<a href=\"#letter\">巴士上的私人邮件</a>，发件人没有一一对应的依据。<a href=\"#answer\">二月的 With×MEETS</a>有独立场次记录。花帆的音乐盒是另一次回顾。卡片语音各有卡号和解锁类别。文中把它们排在一起，为了听清同一个人怎样谈起这件事。</p><p>想追另一条线，可以接着读<a class=\"bookLink\" href=\"names.html#equal\">花帆怎么把「我会每天给你发消息」改成一句请求</a>，或是<a class=\"bookLink\" href=\"oracle.html#garden\">一张相片里最后装进了多少人的照片</a>。</p></section>\n<section id=\"sources\" class=\"chapter\">\n<h2><span>※</span>参考资料与图源</h2>\n<p>正文依《Link！Like！LoveLive！》日文活动记录写成。查来信的结尾，可以在 105 期第 11 话 Part 2 的 <code>story_main_10501102.txt</code> 找到。行号从文件第一行起算，包含演出指示。对照场景与卡面是本文的读法，卡图不代表当场的演出截图。</p>\n<p>原声索引含 43 条角色台词、3 段卡片语音和两段《花帆的音乐盒》。游戏声音依馆藏 R2606100 核对，单句之间的声音、音乐和转场略去。节目时间按馆藏版本标注。网页与离线分享版保留卡号、语音类别、节目时间和来源，不附音视频或剧本。</p>\n<p>二月十九日的 With×MEETS 据日文听写与场次介绍转述，未核听这期原声。相关唱片页可核对收录曲与演唱名义。人物如何写歌、为什么想唱，请循各段的活动记录回读。</p>\n<p>全篇 15 个图号取自游戏卡面。封面为日野下花帆［今、過去、未来の三原色］初始画面。点击可查图号与同曲卡片。<a href=\"https://github.com/vertesan/link-like-diff/blob/main/CardDatas.yaml\" target=\"_blank\" rel=\"noopener noreferrer\">卡片编号表 ↗</a>。图像与节目权利归原权利人。</p>\n<p>书目按首次引用排序。日文读者的感想随文署名。点脚注到这里，再点条目后的「回正文」可回到刚才的位置。</p>\n<ol class=\"bibliography\"><li id=\"ref1\"><a href=\"https://www.lovelive-anime.jp/hasunosora/music/01/\" target=\"_blank\" rel=\"noopener noreferrer\">莲之空官方网站 · Dream Believers 收录《水彩世界》，现实发行资料 ↗</a> <a class=\"back\" href=\"#mark1\" aria-label=\"回到出处 1 首次引用\">回正文</a></li><li id=\"ref2\"><a href=\"https://www.lovelive-anime.jp/hasunosora/music/13/\" target=\"_blank\" rel=\"noopener noreferrer\">莲之空官方网站 · Special Thanks / 青とシャボン / ミルク，唱片与现实创作者 ↗</a> <a class=\"back\" href=\"#mark2\" aria-label=\"回到出处 2 首次引用\">回正文</a></li><li id=\"ref3\"><a href=\"https://note.com/fine_marten430/n/nf561126af117#2394b418-e288-4859-8f15-58e9d000199a\" target=\"_blank\" rel=\"noopener noreferrer\">かにかまのナカマ · 作品内歌曲设定整理，检索 2024/6/20《勝負だよ、さやかちゃん！》日文引文 ↗</a> <a class=\"back\" href=\"#mark3\" aria-label=\"回到出处 3 首次引用\">回正文</a></li><li id=\"ref4\"><a href=\"https://www.lovelive-anime.jp/hasunosora/music/18/\" target=\"_blank\" rel=\"noopener noreferrer\">莲之空官方网站 · Bloom the smile, Bloom the dream! 唱片资料 ↗</a> <a class=\"back\" href=\"#mark4\" aria-label=\"回到出处 4 首次引用\">回正文</a></li><li id=\"ref5\"><a href=\"https://www.lovelive-anime.jp/hasunosora/music/cd/?p=01_5686\" target=\"_blank\" rel=\"noopener noreferrer\">莲之空官方网站 · 今、過去、未来の三原色，发行版本与演唱名义 ↗</a> <a class=\"back\" href=\"#mark5\" aria-label=\"回到出处 5 首次引用\">回正文</a></li><li id=\"ref6\"><a href=\"https://www.youtube.com/watch?v=32frSvTNrmc\" target=\"_blank\" rel=\"noopener noreferrer\">花帆のミュージックボックス · SOUND ONLY，首唱的樱花与瑠璃乃的吉他。时间按馆藏版日语原声 ↗</a> <a class=\"back\" href=\"#mark6\" aria-label=\"回到出处 6 首次引用\">回正文</a></li><li id=\"ref7\"><a href=\"https://note.com/tako_ri_ce/n/n1d63d0c29807\" target=\"_blank\" rel=\"noopener noreferrer\">たこらいす · 一歩踏み出すWin-Winウインク，第 11 话读后感。作者如何看待别人耀眼的成绩 ↗</a> <a class=\"back\" href=\"#mark7\" aria-label=\"回到出处 7 首次引用\">回正文</a></li><li id=\"ref8\"><a href=\"https://note.com/super_prawn6249/n/nce659ceced69\" target=\"_blank\" rel=\"noopener noreferrer\">みずゆう · 私もとっくに花咲いていたんだ，第 11 话读后感 ↗</a> <a class=\"back\" href=\"#mark8\" aria-label=\"回到出处 8 首次引用\">回正文</a></li><li id=\"ref9\"><a href=\"https://note.com/meguangel/n/nf118f1284f6b\" target=\"_blank\" rel=\"noopener noreferrer\">日文听写 · 2026.02.19《伝えたいことがあるんだ！》本篇，meguangel 发布。非官方逐字稿 ↗</a> <a class=\"back\" href=\"#mark9\" aria-label=\"回到出处 9 首次引用\">回正文</a></li><li id=\"ref10\"><a href=\"https://note.com/long_slug5097/n/n00c6a4e39837\" target=\"_blank\" rel=\"noopener noreferrer\">れんこん · 過去の活動（配信）紹介③ 105期編，按场次对照二月节目和成员发言背景 ↗</a> <a class=\"back\" href=\"#mark10\" aria-label=\"回到出处 10 首次引用\">回正文</a></li><li id=\"ref11\"><a href=\"https://note.com/joyous_eel346/n/n79ab6e911764\" target=\"_blank\" rel=\"noopener noreferrer\">かまぼっこ · すまん………【105期第11話】，对故事的说理方式提出异议的读者 ↗</a> <a class=\"back\" href=\"#mark11\" aria-label=\"回到出处 11 首次引用\">回正文</a></li><li id=\"ref12\"><a href=\"https://www.lovelive-anime.jp/hasunosora/music/cd/?p=01_5950\" target=\"_blank\" rel=\"noopener noreferrer\">莲之空官方网站 · Bloom Garden Party 电影插曲单曲「ハナ咲けばユメ駆ける / 光の中で花咲いて」 ↗</a> <a class=\"back\" href=\"#mark12\" aria-label=\"回到出处 12 首次引用\">回正文</a></li></ol>\n</section>\n<footer><a href=\"index.html\">← 莲之空档案馆</a><a class=\"bookLink\" href=\"oracle.html\">让前辈再一次站上舞台</a><a href=\"#top\">回到开头 ↑</a></footer>\n</article></div>\n</main>\n<dialog id=\"mobile\" aria-label=\"阅读目录\"><div class=\"dlghead\"><strong>阅读目录</strong><button data-close>关闭</button></div><nav><div class=\"division\">第一部 · 写信的那个人</div><a href=\"#letter\"><span>01</span>写信的人</a><a href=\"#window\"><span>02</span>不喜欢的名字</a><a href=\"#ticket\"><span>03</span>入学的车票</a><div class=\"division\">第二部 · 替谁加油</div><a href=\"#thanks\"><span>04</span>让人替你加油</a><a href=\"#nextdoor\"><span>05</span>两家甜品店</a><a href=\"#voices\"><span>06</span>九个人的口号</a><a href=\"#scale\"><span>07</span>一百万个人</a><div class=\"division\">第三部 · 十三米八的背影</div><a href=\"#plan\"><span>08</span>十三米八</a><a href=\"#colour\"><span>09</span>一个也挑不出来</a><a href=\"#bouquet\"><span>10</span>吟子的花束</a><a href=\"#glare\"><span>11</span>花帆好厉害</a><div class=\"division\">第四部 · 不来的人</div><a href=\"#step\"><span>12</span>第一步以前</a><a href=\"#answer\"><span>13</span>两句回答</a><a href=\"#tree\"><span>14</span>没有回来的人</a><a href=\"#permission\"><span>15</span>可以不养</a><div class=\"division\">附录 · 两种读法</div><a href=\"#trail\"><span>16</span>回去找一找</a><a href=\"#sources\"><span>※</span>参考资料与图源</a></nav><a class=\"return\" href=\"#top\">↑　返回开头</a></dialog>\n<dialog id=\"viewer\" aria-label=\"卡面大图\"><div class=\"dlghead\"><button id=\"prev\" aria-label=\"上一幅\">←</button><strong id=\"artTitle\"></strong><button id=\"next\" aria-label=\"下一幅\">→</button><button data-close>关闭</button></div>\n<img id=\"enlarged\" alt=\"\"><div class=\"after\" aria-live=\"polite\"><span id=\"artInfo\"></span><a id=\"cardWiki\" target=\"_blank\" rel=\"noopener noreferrer\">日文卡片资料 ↗</a><a id=\"original\" target=\"_blank\" rel=\"noopener noreferrer\">查看原图 ↗</a></div></dialog>\n<script type=\"application/json\" id=\"artdata\">{\"10315390\":{\"ids\":[\"10315390\"],\"title\":\"今、過去、未来の三原色\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315390.webp\",\"wiki\":\"index.html#gallery/s883\",\"song\":\"s883\"},\"10314010\":{\"ids\":[\"10314010\"],\"title\":\"水彩世界\",\"who\":\"日野下花帆\",\"file\":\"covers/card10314010.webp\",\"wiki\":\"index.html#gallery/s504\",\"song\":\"s504\"},\"10314011\":{\"ids\":[\"10314011\"],\"title\":\"水彩世界\",\"who\":\"日野下花帆\",\"file\":\"covers/card10314011.webp\",\"wiki\":\"index.html#gallery/s504\",\"song\":\"s504\"},\"10315160\":{\"ids\":[\"10315160\"],\"title\":\"Special Thanks\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315160.webp\",\"wiki\":\"index.html#gallery/s648\",\"song\":\"s648\"},\"10214160\":{\"ids\":[\"10214160\"],\"title\":\"Special Thanks\",\"who\":\"乙宗梢\",\"file\":\"covers/card10214160.webp\",\"wiki\":\"index.html#gallery/s648\",\"song\":\"s648\"},\"10415040\":{\"ids\":[\"10415040\"],\"title\":\"Bloom the smile, Bloom the dream!\",\"who\":\"百生吟子\",\"file\":\"covers/card10415040.webp\",\"wiki\":\"index.html#gallery/s672\",\"song\":\"s672\"},\"10425040\":{\"ids\":[\"10425040\"],\"title\":\"Bloom the smile, Bloom the dream!\",\"who\":\"徒町小铃\",\"file\":\"covers/card10425040.webp\",\"wiki\":\"index.html#gallery/s672\",\"song\":\"s672\"},\"10434010\":{\"ids\":[\"10434010\"],\"title\":\"Bloom the smile, Bloom the dream!\",\"who\":\"安养寺姬芽\",\"file\":\"covers/card10434010.webp\",\"wiki\":\"index.html#gallery/s672\",\"song\":\"s672\"},\"10315391\":{\"ids\":[\"10315391\"],\"title\":\"今、過去、未来の三原色\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315391.webp\",\"wiki\":\"index.html#gallery/s883\",\"song\":\"s883\"},\"10335330\":{\"ids\":[\"10335330\"],\"title\":\"Echoes Beyond\",\"who\":\"大泽瑠璃乃\",\"file\":\"covers/card10335330.webp\",\"wiki\":\"index.html#gallery/s867\",\"song\":\"s867\"},\"10335331\":{\"ids\":[\"10335331\"],\"title\":\"Echoes Beyond\",\"who\":\"大泽瑠璃乃\",\"file\":\"covers/card10335331.webp\",\"wiki\":\"index.html#gallery/s867\",\"song\":\"s867\"},\"10325371\":{\"ids\":[\"10325371\"],\"title\":\"今、過去、未来の三原色\",\"who\":\"村野沙耶香\",\"file\":\"covers/card10325371.webp\",\"wiki\":\"index.html#gallery/s883\",\"song\":\"s883\"},\"10335361\":{\"ids\":[\"10335361\"],\"title\":\"今、過去、未来の三原色\",\"who\":\"大泽瑠璃乃\",\"file\":\"covers/card10335361.webp\",\"wiki\":\"index.html#gallery/s883\",\"song\":\"s883\"},\"19315020\":{\"ids\":[\"19315020\"],\"title\":\"光の中で花咲いて\",\"who\":\"日野下花帆\",\"file\":\"covers/card19315020.webp\",\"wiki\":\"index.html#gallery/s891\",\"song\":\"s891\"},\"19315021\":{\"ids\":[\"19315021\"],\"title\":\"光の中で花咲いて\",\"who\":\"日野下花帆\",\"file\":\"covers/card19315021.webp\",\"wiki\":\"index.html#gallery/s891\",\"song\":\"s891\"}}</script>\n\n<style>/* Keep both editions' book layout, table of contents and font-size controls intact. */\n:root:not(.dark){--bg:#fcf9f2;--paper:#fffdf8;--ink:#193f36;--sea:#19594b;--rose:#994a5e;--soft:#e7f0eb;--line:#ddd9c9;--gold:#896029;--dim:#526c62}\n:root{--bar:50px;scrollbar-color:var(--line) var(--bg);scrollbar-width:thin}\n.mast{background:color-mix(in srgb,var(--bg) 95%,transparent);backdrop-filter:blur(12px)}\n.bar{height:var(--bar);width:min(92%,1180px)}\n.brand{font:600 15px/1.4 \"Noto Serif SC\",\"STSong\",SimSun,serif;letter-spacing:.09em}\n.brand i{width:8px;height:8px;background:var(--gold);mask:none;transform:rotate(45deg)}\n.tools button,.dlghead button{border-color:transparent;min-width:34px;min-height:34px;padding:3px 8px;border-radius:50px}\n.tools{gap:4px}\n.track{height:1px}\n#progress{background:linear-gradient(90deg,var(--gold),var(--rose))}\nnav a[aria-current]{box-shadow:inset 2px 0 var(--gold)}\n@media(max-width:560px){.brand{font-size:12px;letter-spacing:0;gap:5px}.bar{gap:4px}.tools{gap:0}.tools button{padding:3px 6px;min-width:31px}}\n@media print{.mast{display:none}}\n</style></template>".replaceAll("assets/crest.png",crest))
const springBooks={"bloom":function(){
'use strict'
const byId=id=>document.getElementById(id)
const root=document.documentElement
const prefix='hasu-bloom-v1.'
function saved(key){try{return localStorage.getItem(prefix+key)}catch{return null}}
function keep(key,value){try{localStorage.setItem(prefix+key,value)}catch{}}
function theme(value){
  root.classList.toggle('dark',value==='dark')
  document.querySelectorAll('a[href^="index.html"]').forEach(a=>{
    const link=new URL(a.href);link.searchParams.set('theme',value)
    a.setAttribute('href','index.html'+link.search+link.hash)
  })
}
const preference=new URLSearchParams(location.search).get('theme')||saved('theme')
theme(preference||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))
byId('theme').onclick=()=>{const style=root.classList.contains('dark')?'light':'dark';theme(style);keep('theme',style)}
window.addEventListener('message',e=>{
  if(e.origin===location.origin&&e.source===parent&&['dark','light'].includes(e.data?.songTheme))theme(e.data.songTheme)
})
if(location.protocol!=='file:') document.querySelectorAll('.lineRef a').forEach(a=>a.replaceWith(a.textContent.replace(' ↗','')))
let size=Number(saved('size'))||parseInt(getComputedStyle(root).getPropertyValue('--size'),10)
function fitSize(v){
  size=Math.min(24,Math.max(15,v))
  root.style.setProperty('--size',size+'px')
  byId('smaller').disabled=size<=15;byId('larger').disabled=size>=24
}
fitSize(size)
byId('smaller').onclick=()=>{fitSize(size-1);keep('size',size)}
byId('larger').onclick=()=>{fitSize(size+1);keep('size',size)}
const chapters=[...document.querySelectorAll('article .chapter')]
const rail=[...document.querySelectorAll('.rail nav a')]
const mobile=byId('mobile'),viewer=byId('viewer')
const last=chapters.findIndex(c=>c.id===saved('chapter'))
if(last>0&&last<chapters.length-1&&!location.hash){
  const a=byId('resume')
  a.textContent='续读 · '+rail[last].lastChild.textContent
  a.href='#'+chapters[last].id;a.hidden=false
  const copy=a.cloneNode(true);copy.removeAttribute('id');byId('smallResume').append(copy)
}
let active=-2,pending=false
function refresh(){
  pending=false
  const idx=chapters.findLastIndex(c=>c.getBoundingClientRect().top<innerHeight*.26+50)
  const progress=scrollY/Math.max(root.scrollHeight-innerHeight,1)
  byId('progress').style.transform='scaleX('+Math.min(1,Math.max(0,progress))+')'
  if(idx===active)return
  active=idx
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.hash==='#'+chapters[active]?.id)a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
  if(idx>=0&&idx<chapters.length-1&&scrollY>80)keep('chapter',chapters[idx].id)
  if(idx>=0){
    const pane=rail[idx].closest('.rail'),y=rail[idx].offsetTop-pane.scrollTop
    if(y<0||y>pane.clientHeight-45)pane.scrollTop=rail[idx].offsetTop-pane.clientHeight/2
  }
}
function update(){if(!pending){requestAnimationFrame(refresh);pending=true}}
for(const event of ['load','scroll','resize','hashchange'])window.addEventListener(event,update,{passive:true})
new ResizeObserver(update).observe(document.querySelector('main'))
byId('contents').onclick=()=>{mobile.showModal();mobile.querySelector('[aria-current]')?.focus()}
for(const dialog of [mobile,viewer]){
  dialog.querySelector('[data-close]').onclick=()=>dialog.close()
  dialog.addEventListener('click',e=>{
    const box=dialog.getBoundingClientRect()
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()
  })
}
mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobile.close()))
const art=JSON.parse(byId('artdata').textContent),all=[...new Set([...document.querySelectorAll('[data-art]')].map(b=>b.dataset.art))]
let current=0
function showCard(index){
  current=(index+all.length)%all.length
  const row=art[all[current]]
  byId('artTitle').textContent=row.who+' · '+row.title
  byId('artInfo').textContent=[(current+1)+' / '+all.length,row.mode,row.trait,row.appeal,'图号 '+row.ids.join('、')].filter(Boolean).join('　')
  byId('cardWiki').href=row.wiki
  byId('original').href=row.file
  byId('enlarged').alt=row.who+' · '+row.title;byId('enlarged').src=row.file
}
document.querySelectorAll('[data-art]').forEach(b=>b.onclick=()=>{showCard(all.indexOf(b.dataset.art));viewer.showModal()})
byId('next').onclick=()=>showCard(current+1)
byId('prev').onclick=()=>showCard(current-1)
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')showCard(current-1);if(e.key==='ArrowRight')showCard(current+1)}
const originalDetails=[]
window.addEventListener('beforeprint',()=>document.querySelectorAll('details:not([open])').forEach(d=>{originalDetails.push(d);d.open=true}))
window.addEventListener('afterprint',()=>originalDetails.splice(0).forEach(d=>d.open=false))
refresh()

const leaves=[...document.querySelectorAll('[data-spread]')]
function readLeaf(choice){
  for(const button of leaves){
    button.setAttribute('aria-pressed',button===choice?'true':'false')
    byId(button.getAttribute('aria-controls')).hidden=button!==choice
  }
}
leaves.forEach(button=>button.onclick=()=>readLeaf(button))
readLeaf(leaves[0])
function describePicture(){
  const row=art[all[current]]
  const link=byId('cardWiki')
  link.textContent=row.song?'查看同曲卡面 ↗':'日文卡片资料 ↗'
  if(row.song){
    const url=new URL(row.wiki,location.href)
    url.searchParams.set('theme',root.classList.contains('dark')?'dark':'light')
    link.href=url.href
  }
}
new MutationObserver(describePicture).observe(byId('enlarged'),{attributeFilter:['src']})
const noteMarkers=[...document.querySelectorAll('sup a[href^="#ref"]')]
noteMarkers.forEach((a,i)=>{
  const mark=a.parentNode
  if(!mark.id)mark.id='mention'+i
  a.addEventListener('click',()=>{
    const back=byId(a.hash.slice(1)).querySelector('.back')
    back.href='#'+mark.id
    back.setAttribute('aria-label','返回刚才读到的引文 '+a.textContent)
  })
})
function openTarget(hash){
  const anchor=byId(hash.slice(1))
  if(!anchor)return
  let parent=anchor.closest('details')
  while(parent){parent.open=true;parent=parent.parentElement.closest('details')}
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]')
  if(!a)return
  if(a.getAttribute('href').startsWith('#'))openTarget(a.hash)
  if(a.classList.contains('bookLink')){
    const target=new URL(a.href)
    target.searchParams.set('theme',root.classList.contains('dark')?'dark':'light')
    a.setAttribute('href',target.pathname.split('/').pop()+target.search+target.hash)
  }
},true)
openTarget(location.hash)
window.addEventListener('hashchange',()=>openTarget(location.hash))
const refButton=byId('foldRefs')
const refs=[...document.querySelectorAll('.lineRef')]
refs.forEach(span=>{
  const expand=document.createElement('button')
  expand.type='button'
  expand.textContent='原文'
  expand.title=span.innerText.trim()
  expand.setAttribute('aria-label','展开 '+expand.title)
  expand.onclick=()=>{span.classList.remove('shortRef');span.querySelector('a')?.focus()}
  span.append(expand)
})
function compact(state){
  refButton.setAttribute('aria-pressed',String(state))
  refButton.textContent=state?'显示全部行号':'简化行号'
  refs.forEach(span=>span.classList.toggle('shortRef',state))
}
compact(saved('compact')==='1')
refButton.onclick=()=>{
  const next=refButton.getAttribute('aria-pressed')!=='true'
  compact(next);keep('compact',next?'1':'0')
}

}}
const layout=new URLSearchParams(location.search).get('view')

window.archivePeople={"K":{"cn":"日野下花帆","file":"covers/member01.png","year":"103 期","color":"#f8b500","ink":"#8d5400","night":"#ffca58","unit":"スリーズブーケ","intro":"花帆爱读故事，也爱自己编。一听说有好玩的事，她就想一头扎进去。她盼着有一天，自己也能像花儿一样，开得漂漂亮亮。","id":"K","portrait":"covers/portrait01.webp","head":31.6},"S":{"cn":"村野沙耶香","file":"covers/member02.png","year":"103 期","color":"#5383c3","ink":"#295b9b","night":"#93bdff","unit":"DOLLCHESTRA","intro":"从小练花样滑冰的沙耶香，连车站卖的便当也会认真研究。她总放心不下身边的人，偶尔自己却会迷糊得叫人忍俊不禁。","id":"S","portrait":"covers/portrait02.webp","head":28.2},"Z":{"cn":"乙宗梢","file":"covers/member03.png","year":"102 期","color":"#68be8d","ink":"#206946","night":"#8cd9af","unit":"スリーズブーケ","intro":"梢生在音乐世家，喜欢学园偶像，也爱观星、做茶点。若问她擅长什么，她把「不放弃」和古典芭蕾、力量训练写在了一起。","id":"Z","portrait":"covers/portrait03.webp","head":19.8},"T":{"cn":"夕雾缀理","file":"covers/member04.png","year":"102 期","color":"#ba2636","ink":"#a52032","night":"#ff929c","unit":"DOLLCHESTRA","intro":"缀理说话有自己的节奏，连用词也常叫人意想不到。台上人人夸她是天才，台下她喜欢听别人讲话，自己一个人又容易寂寞。","id":"T","portrait":"covers/portrait04.webp","head":18},"R":{"cn":"大泽瑠璃乃","file":"covers/member05.png","year":"103 期","color":"#e7609e","ink":"#a52067","night":"#ff99c9","unit":"みらくらぱーく！","intro":"钓鱼、唱歌、夜里荡秋千，瑠璃乃总有办法玩得开心。她很在意身边的人，照顾着大家的心情，自己的电量也会一点点见底。","id":"R","portrait":"covers/portrait05.webp","head":33.6},"M":{"cn":"藤岛慈","file":"covers/member06.png","year":"102 期","color":"#c8c2c6","ink":"#655563","night":"#e4dbe2","unit":"みらくらぱーく！","intro":"慈从小就在镜头前工作，知道自己有多可爱。为了让大家看得入迷，连不起眼的剪辑她也肯下足功夫。轮到功课就另当别论了。","id":"M","portrait":"covers/portrait06.webp","head":27.6},"G":{"cn":"百生吟子","file":"covers/member07.png","year":"104 期","color":"#a2d7dd","ink":"#286575","night":"#a2d7dd","unit":"スリーズブーケ","intro":"吟子家在金泽经营加贺刺绣工坊。她会刺绣，也会跳日本舞。想跟她聊上几句，昭和老歌、和服和街角的咖啡馆都是好话头。","id":"G","portrait":"covers/portrait07.webp","head":22.6},"U":{"cn":"徒町小铃","file":"covers/member08.png","year":"104 期","color":"#fad764","ink":"#7a5e00","night":"#ffe587","unit":"DOLLCHESTRA","intro":"小铃很会发现别人的长处，说起自己却偶尔会没底气。失败了怎么办？给自己喊一声「ちぇすとー！」，再去试一回。","id":"U","portrait":"covers/portrait08.webp","head":39.5},"H":{"cn":"安养寺姬芽","file":"covers/member09.png","year":"104 期","color":"#9d8de2","ink":"#6747a3","night":"#c5b3ff","unit":"みらくらぱーく！","intro":"姬芽爱打游戏，也做直播。要论起有什么值得推荐给全世界，除了游戏，就是みらくらぱーく！遇到劲敌，她反倒想好好较量一场。","id":"H","portrait":"covers/portrait09.webp","head":17},"C":{"cn":"塞拉斯·柳田·利林菲尔德","file":"covers/member10.png","year":"105 期","color":"#f56455","ink":"#ae3c26","night":"#ff9e89","unit":"Edel Note","intro":"塞拉斯爱撒娇，喜欢有人陪。她会拉小提琴，也爱看恐怖片。平时说话做事总有些出人意料，认真起来却一点也不含糊。","id":"C","portrait":"covers/portrait10.webp","head":34.6},"I":{"cn":"桂城泉","file":"covers/member11.png","year":"105 期","color":"#1ebecd","ink":"#006870","night":"#62d4df","unit":"Edel Note","intro":"泉擅长短跑，也喜欢观察别人。许多事交到她手里都能做得很漂亮。至于究竟是什么能让自己心头一热，她还在找答案。","id":"I","portrait":"covers/portrait11.webp","head":16.8},"A":{"cn":"锦上マイカ","file":"covers/member12.png","year":"106 期","color":"#ff9900","ink":"#a44700","night":"#ffb26b","unit":"スリーズブーケ","intro":"マイカ会弹吉他，也擅长长跑。她说话直，认定的事很难叫她改口。即使不知该说些什么，看见别人犯难，她也肯伸手帮忙。","id":"A","portrait":"covers/portrait12.webp","head":19.3},"B":{"cn":"令泽葵","file":"covers/member13.png","year":"106 期","color":"#eefbc3","ink":"#596921","night":"#e3f6a6","unit":"みらくらぱーく！","intro":"一聊起莲之空的学园偶像，葵的语速就快得停不下来。她在前辈面前很会撒娇，也总记得回过头，替好友マイカ解围。","id":"B","portrait":"covers/portrait13.webp","head":23.8},"N":{"cn":"紫轮みおん","file":"covers/member14.png","year":"106 期","color":"#6461bf","ink":"#4541a5","night":"#adadff","unit":"","intro":"みおん最爱看魔术，也爱给别人惊喜。偶尔捉弄人挨了训，她连对方生气的反应都要仔细琢磨，好让下一次的惊喜更有趣。","id":"N","portrait":"covers/portrait14.webp","head":17.2}};
document.head.appendChild(document.createElement("style")).textContent="#memberPreview{--mpPaper:#fffef9;--mpText:#263f3c;--mpMute:#47625f;--mpAccent:var(--mpInk);box-sizing:border-box;display:grid;grid-template-columns:33% minmax(0,1fr);position:fixed;isolation:isolate;width:min(392px,calc(100vw - 16px));max-height:calc(100dvh - 16px);margin:0;overflow:auto;z-index:20000;border-radius:19px;box-shadow:0 13px 42px #1928212d,0 2px 10px #11251d16;border:1px solid color-mix(in srgb,var(--mpTone) 38%,var(--mpPaper));font:14px/1.62 \"Segoe UI\",\"Microsoft YaHei UI\",sans-serif;text-align:left;text-decoration:none;color:var(--mpText);background:var(--mpPaper);opacity:0;transform:translateY(4px);transition:opacity .16s, transform .16s;pointer-events:none;overscroll-behavior:contain}\n#memberPreview[hidden]{display:none!important}\n#memberPreview.mpShow{opacity:1;transform:translateY(0);pointer-events:auto}\n.dark #memberPreview{--mpPaper:#182927;--mpText:#fff8eb;--mpMute:#c5d8d2;--mpAccent:var(--mpNight)}\n#memberPreview:focus-visible{outline:3px solid var(--mpInk);outline-offset:2px}\n#memberPreview .mpStage{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(155deg,color-mix(in srgb,var(--mpTone) 30%,var(--mpPaper)),var(--mpTone));border-radius:17px 45% 45% 17px / 17px 17% 17% 17px}\n#memberPreview .mpStage:before{content: \"\";position:absolute;inset:8px;border:1px solid #ffffff80;border-radius:100px}\n#memberPreview img{display:block;width:100%;height:auto;max-width:none;object-fit:cover;position:absolute;inset:auto 0 0;margin:0;border-radius:0;clip-path:none;filter:drop-shadow(0 5px 6px #2b292215)}\n#memberPreview .mpStage img{width:157%;left:-28.5%;top:calc(19px - var(--head)*1.57cqw);bottom:auto}\n#memberPreview .mpBody{display:flex;flex-direction:column;gap:4px;justify-content:center;padding:18px 17px 15px 16px}\n#memberPreview .mpMeta{color:var(--mpMute);font-size:11px;letter-spacing:.12em;display:flex;align-items:center;gap:7px}\n#memberPreview .mpMeta:before{content: \"\";width:9px;height:9px;background:var(--mpTone);box-shadow:inset 0 0 0 1px #0001;border-radius:50%}\n#memberPreview strong{color:var(--mpText);font:700 24px/1.32 \"Noto Serif SC\",\"Songti SC\",SimSun,serif;letter-spacing:.04em}\n#memberPreview.mpLong strong{font-size:18px;overflow-wrap:anywhere}\n#memberPreview .mpUnit{font:600 13px/1.4 \"Segoe UI\",\"Yu Gothic UI\",sans-serif;color:var(--mpAccent)}\n#memberPreview .mpIntro{margin:4px 0;font-size:13px;line-height:1.7;text-wrap:pretty}\n#memberPreview .mpGo{display:flex;align-items:center;gap:8px;color:var(--mpAccent);font-size:13px;font-weight:600}\n#memberPreview .mpGo span{font:20px/1 serif}\n#memberPreview:hover .mpGo{text-decoration:underline;text-underline-offset:3px}\n#rcPanel .mpPrefs{margin-top:10px;border-top:1px solid var(--line);padding-top:10px;display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:14px}\n#rcPanel .mpPrefs label{display:flex;align-items:center;gap:5px;cursor:pointer}\n#rcPanel .mpPrefs input{accent-color:var(--sea)}\n@media(max-width:390px){#memberPreview .mpBody{padding:12px 11px}#memberPreview .mpStage img{width:179%;left:-39.5%;top:calc(20px - var(--head)*1.79cqw)}}\n@media(prefers-reduced-motion:reduce){#memberPreview{transition:none}}\n";
// Use the reader's existing text ranges. No wrappers in the original prose.
;(() => {
  const entries = window.archivePeople
  if (!entries) return
  window.mountMemberPreview = (locate, settings) => {
    const link = document.createElement('a')
    link.id='memberPreview'
    link.hidden=true
    link.setAttribute('aria-live','polite')
    document.body.append(link)
    const preference='hasu-archive.memberPreview'
    let enabled=true
    try{enabled=localStorage.getItem(preference)!=='off'}catch{}
    let pending, shown, timer, closing, remove, finger, suppressUntil=0
    const clear = () => {clearTimeout(timer);pending=null}
    function close(instant=false){
      clear()
      clearTimeout(closing)
      closing=null
      if(!shown && !instant)return
      shown=null
      link.classList.remove('mpShow')
      clearTimeout(remove)
      if(instant)link.hidden=true
      else remove=setTimeout(()=>link.hidden=true,180)
    }
    const leave = () => {
      clear()
      if(shown&&!closing)closing=setTimeout(()=>{closing=null;close()},215)
    }
    const stay = () => {clearTimeout(closing);closing=null}
    function open(hit, touch){
      clear()
      if(!hit.range.startContainer.isConnected||!enabled||document.querySelector('dialog[open]')||!getSelection()?.isCollapsed)return
      const m=entries[hit.id]
      if(!m)return
      const r=hit.rect
      stay()
      clearTimeout(remove)
      shown=hit.range
      link.style.setProperty('--head',m.head)
      link.style.setProperty('--mpTone',m.color)
      link.style.setProperty('--mpInk',m.ink)
      link.style.setProperty('--mpNight',m.night)
      link.href='index.html#profile/'+m.id
      link.setAttribute('aria-label','阅读'+m.cn+'的人物档案')
      link.innerHTML='<span class="mpStage"><img alt=""><span class="mpShade"></span></span>'+
        '<span class="mpBody"><span class="mpMeta"></span><strong></strong><span class="mpUnit"></span>'+
        '<span class="mpIntro"></span><span class="mpGo">阅读人物志 <span aria-hidden="true">⟶</span></span></span>'
      link.querySelector('.mpMeta').textContent=m.year+'　／　人物档案'
      link.querySelector('strong').textContent=m.cn
      link.querySelector('.mpUnit').textContent=m.unit || '小队未标明'
      link.querySelector('.mpIntro').textContent=m.intro
      link.querySelector('img').src=m.portrait||m.file
      link.classList.toggle('mpLong',m.cn.length>8)
      link.hidden=false
      const w=link.offsetWidth,h=link.offsetHeight, gap=8
      const clamp=(x,max)=>Math.max(gap,Math.min(x,max-gap))
      let top=r.bottom+gap,left=r.left+r.width/2-w*.38
      if(top+h+gap>innerHeight){
        if(r.top>=h+gap*2)top=r.top-h-gap
        else{
          top=r.top-h/2
          if(r.right+w+gap*2<=innerWidth)left=r.right+gap
          else if(r.left-w-gap*2>=0)left=r.left-w-gap
          else top=innerHeight-r.bottom>r.top?r.bottom+gap:r.top-h-gap
        }
      }
      link.style.left=clamp(left,innerWidth-w)+'px'
      link.style.top=clamp(top,innerHeight-h)+'px'
      link.classList.add('mpShow')
      if(touch)suppressUntil=performance.now()+1000
    }
    function schedule(hit,touch=false){
      if(!enabled||!hit||!entries[hit.id])return leave()
      if(shown===hit.range){stay();clear();return}
      if(pending===hit.range)return
      close()
      pending=hit.range
      timer=setTimeout(()=>open(hit,touch),500)
    }
    function move(e,hit){
      if(!enabled)return
      if(link.contains(e.target)){stay();return}
      if(e.buttons||!getSelection()?.isCollapsed)return close()
      schedule(hit)
    }
    link.addEventListener('pointerenter',stay)
    link.addEventListener('pointerleave',leave)
    link.addEventListener('focus',stay)
    link.addEventListener('blur',leave)
    // Embedded readers hand ordinary links to inside.js. The outer song page
    // can navigate directly, preserving the current scroll position.
    document.addEventListener('click',e=>{
      if(link.contains(e.target)){
        if(window.openArchiveProfile && !e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
          e.preventDefault()
          window.openArchiveProfile(link.hash.slice(1))
        }
        close(true)
      }else if(performance.now()<suppressUntil && locate(e)){
        e.preventDefault()
        e.stopImmediatePropagation()
        suppressUntil=0
      }
    },true)
    document.addEventListener('pointerdown',e=>{
      if(link.contains(e.target))return
      close(true)
      if(e.pointerType!=='touch'||!enabled||!e.isPrimary)return
      const hit=locate(e)
      if(!hit)return
      finger={x:e.clientX,y:e.clientY,id:e.pointerId}
      schedule(hit,true)
    },true)
    document.addEventListener('pointermove',e=>{
      if(finger?.id===e.pointerId&&Math.hypot(finger.x-e.clientX,finger.y-e.clientY)>9){finger=null;close(true)}
    },{passive:true})
    for(const type of ['pointerup','pointercancel'])document.addEventListener(type,e=>{
      if(finger?.id===e.pointerId){finger=null;clear()}
    })
    document.addEventListener('contextmenu',e=>{if(finger&&shown)e.preventDefault()})
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&shown){e.preventDefault();e.stopPropagation();close()}
    },true)
    document.addEventListener('pointerout',e=>{if(!e.relatedTarget&&e.pointerType==='mouse')leave()})
    document.addEventListener('scroll',e=>{if(!link.contains(e.target))close(true)},true)
    for(const type of ['resize','blur','hashchange','pagehide','spring-page','spring-render'])window.addEventListener(type,()=>close(true))
    window.addEventListener('message',e=>{if(e.source===parent&&e.data?.spring==='hide')close(true)})
    document.addEventListener('visibilitychange',()=>close(true))
    if(settings){
      const row=document.createElement('div')
      row.className='mpPrefs'
      row.innerHTML='<label><input type="checkbox"> 悬浮名片</label><a href="index.html#profiles">人物档案 ↗</a>'
      const checkbox=row.querySelector('input')
      checkbox.checked=enabled
      checkbox.onchange=()=>{
        enabled=checkbox.checked;close(true)
        try{localStorage.setItem(preference,enabled?'on':'off')}catch{}
      }
      settings.append(row)
    }
    window.addEventListener('storage',e=>{
      if(e.key===preference){
        enabled=e.newValue!=='off'
        if(settings)settings.querySelector('.mpPrefs input').checked=enabled
        if(!enabled)close(true)
      }
    })
    return {move,close}
  }
})()


;(()=>{
  const kinds={
    direct:['原作确认','所引日文剧本、核听的原声或官方记录明说的事实','#1e7056','#94e3bf'],
    support:['资料佐证','有相关记录可以对照，结论限于它能说明的部分','#295c91','#a2d3ff'],
    secondary:['间接资料','据听写、字幕、笔记或其他转述整理','#855419','#f5c581'],
    analysis:['个人考据','阅读者的解释、比较或推想','#754980','#e8b8f4'],
    pending:['尚待核实','缺少关键出处，或现有资料还不能下结论','#595f65','#c5cfd4']
  }
  const css=Object.entries(kinds).map(([k,[,,light,dark]])=>
    '[data-evidence="'+k+'"]{--ev:'+light+'}#song [data-evidence="'+k+'"],#album [data-evidence="'+k+'"]{--ev:'+light+'}.dark [data-evidence="'+k+'"],[data-theme="dark"] [data-evidence="'+k+'"]{--ev:'+dark+'}'
  ).join('')+
  '.evGroup{display:inline-flex;flex-wrap:wrap;vertical-align:middle;align-items:center;max-width:100%;gap:5px;margin:5px 6px 5px 0}'+
  'body .evGroup a.evTag[data-evidence]{display:inline-flex;align-items:center;gap:.4em;color:var(--ev);font:600 13px/1.65 system-ui,sans-serif;letter-spacing:.04em;padding:1px 9px;text-decoration:none;border:1px solid color-mix(in srgb,var(--ev) 32%,transparent);border-radius:2em;background:color-mix(in srgb,var(--ev) 6%,transparent);white-space:nowrap}'+
  '.evGroup .evTag:before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}'+
  'body .evGroup a.evTag:hover,body .evGroup a.evTag:focus-visible{border-color:currentColor;text-decoration:underline;text-underline-offset:3px}'+
  '.evBook{font:15px/1.8 system-ui,sans-serif;display:block;margin:.8em 0 0;text-wrap:pretty} .evBook a{color:inherit;text-decoration:underline;text-underline-offset:3px}'
  document.head.append(Object.assign(document.createElement('style'),{textContent:css}))
  window.evidenceTags=ids=>'<span class="evGroup">'+[...new Set(ids)].map(k=>{
    const [name,desc]=kinds[k]
    return '<a class="evTag" href="index.html#principles" title="'+desc+' · 查看编纂原则" data-evidence="'+k+'">'+name+'</a>'
  }).join('')+'</span>'
  window.markReader=()=>{
    const tools=document.getElementById('foldRefs')
    if(!tools||document.querySelector('.evBook'))return
    tools.insertAdjacentHTML('afterend','<div class="evBook">'+window.evidenceTags(['direct'])+'日文剧本所记的台词与动作　'+
      window.evidenceTags(['secondary'])+'署名转述　'+window.evidenceTags(['analysis'])+'文中的对读与解释　<a href="index.html#contact">纠错与联系</a></div>')
  }
})()

// 只标当前段落的证据。故事、剧中分工、唱片署名和配信口述不能互相借用等级。
;(() => {
  'use strict'
  const direct='direct', support='support', secondary='secondary', analysis='analysis', pending='pending'
  const order=[direct,support,secondary,analysis,pending]
  function merge(...groups){
    const ids=new Set(groups.flat())
    const result=order.filter(id=>ids.has(id))
    return result.length?result:[pending]
  }
  // 文案只能提示保留疑问，不能使条目升级。新剧本定位须单独核对歌曲与事件的对应。
  const uncertain=text=>/待考|待核|待确认|待查|未核实|未能确认|尚未找到|尚无依据|尚无资料|暂不确定|不足以确认|无法确认|未说明最后|没有交代最初/.test(text||'')?pending:null
  const scene=new Set([
    's503','s504','s541','s544','s616','s632','s647','s648','s649','s652','s666',
    's719','s729','s734','s735','s754','s781','s811','s861','s867','s890'
  ])
  // 逐条核对有剧本定位的混合条目。若关键曲名或分工出自转述，不用「原作确认」概括整段。
  const mixed={
    s502:[direct,analysis], s505:[secondary,pending], s565:[direct,support],
    s657:[direct,pending], s662:[support], s667:[secondary], s672:[secondary],
    s684:[secondary], s715:[direct,analysis], s720:[direct,pending], s732:[pending],
    s739:[support,secondary], s740:[secondary], s743:[secondary], s752:[support,secondary],
    s787:[support,secondary], s835:[secondary,analysis], s854:[secondary],
    s883:[direct,support], s889:[support]
  }
  function sceneEvidence(id){
    return scene.has(id)?[direct]:Object.hasOwn(mixed,id)?mixed[id]:[pending]
  }
  function song(s){
    const story=s.story
    if(!story?.text) return s.source&&['一般翻唱','系列翻唱','配信翻唱'].includes(s.kind)?[secondary]:[pending]
    const cue=uncertain(story.text)
    if(s.id==='s806'&&story.type==='卡片语音') return [direct]
    if(story.refs?.length) return merge(sceneEvidence(s.id),cue)
    if(story.type==='发行资料'){
      if(s.id==='s868') return [support,secondary,pending]
      const unresolved=['s730','s736','s887','s891','s898','s934','s937'].includes(s.id)
      return merge(support,cue,unresolved?pending:null)
    }
    if(story.type==='舞台记录'&&s.id==='s507') return [support,pending]
    if(story.type==='小说转述'||story.type==='小说线索') return [secondary,pending]
    if(s.id==='g204301'&&story.type==='翻唱回忆') return classify('musicbox',s.musicBox)
    return merge(secondary,cue)
  }
  // 人物、分工与歌名必须同时可核。剧中只提到歌名或播放过伴奏的，不据此认定作者。
  const roleProof=new Set([
    's504/创作/Z','s648/作词/K','s649/创作/R','s666/作词/S','s811/作词/I',
    's861/创作/M','s867/创作/R','s883/原曲创作/K','s890/共同创作/KSR'
  ])
  function credit(row,work){
    if(!row?.role||row.role.endsWith('待考')) return [pending]
    if(uncertain(row.role)) return [secondary,pending]
    if(work?.id==='s806'&&row.role==='作词'&&row.people==='G') return [direct]
    if(work?.story?.refs?.length){
      if(roleProof.has(work.id+'/'+row.role+'/'+row.people)) return [direct]
      if(['s662','s889'].includes(work.id)) return [support]
    }
    return [secondary]
  }
  const voice=entry=>/另核日语原声|原声核对/.test(entry.method||entry.basis||'')
  function wm(n){
    if(n.notes?.length) return classify('wm',n.notes)
    if(n.heard&&n.start!=null&&n.end>n.start) return [direct]
    if(!n.mode) return [pending]
    if(n.mode==='原声核对'&&n.text?.includes('推定为')) return [analysis,pending]
    if((n.mode==='音乐盒'||n.mode==='原声核对')&&voice(n)) return [direct]
    return merge(secondary,uncertain(n.text))
  }
  function memory(m){
    switch(m.level){
      case '花帆口述 · 已对照原片':
      case '配信原声 · 明确提到歌名': return voice(m)?[direct]:[pending]
      case '配信原声 · 曲名推定': return [analysis,pending]
      case '剧本定位 · 曲名与背景另核': return merge(sceneEvidence(m.song),uncertain(m.text))
      case '口述与资料对照': return merge(support,secondary,uncertain(m.text))
      case '声优谈话 · 二手整理':
      case '二手整理': return merge(secondary,uncertain(m.text))
      default: return [pending]
    }
  }
  function first(r){
    if(r.rows) return merge(classify('first',r.rows),uncertain(r.state))
    if(!r.mode||!r.url) return [pending]
    // 只核发行、试听或公开的视频本身。官方发行日不能推出更早的首唱日。
    const publication=['发行','预定发行'].includes(r.mode)&&r.url.startsWith('https://www.lovelive-anime.jp/hasunosora/')
    const preview=['唱片试听','翻唱公开'].includes(r.mode)&&r.url.startsWith('https://www.youtube.com/')
    return merge(publication?direct:preview?support:secondary,uncertain(r.title),r.mode.endsWith('最早')?pending:null)
  }
  function relation(r){
    if(r.level==='编辑对读') return [analysis]
    if(r.level!=='资料关联') return [pending]
    switch(r.a+'/'+r.b){
      case 's592/s917': case 's720/s723': return [secondary,pending] // 会员小说
      case 's739/s740': case 's740/s752': return [secondary] // 底稿与曲名依赖卡片整理
      case 's503/s616': case 's647/s735': return [direct]
    }
    if(r.url?.startsWith('https://note.com/lovelive_hasu/')) return [support]
    if(r.url==='https://www.youtube.com/watch?v=32frSvTNrmc') return [support]
    return merge(secondary,uncertain(r.text))
  }
  function classify(kind,r){
    if(!r||typeof r!=='object') return [pending]
    if(Array.isArray(r)) return merge(...r.map(row=>classify(kind,row)))
    switch(kind){
      case 'song': return song(r)
      case 'cards':
        // 特训语音的索引可以佐证卡片存在。故事是转述，不能凭有播放按钮升级。
        if(r.noVoice) return [secondary]
        if(r.stories?.length) return merge(...r.stories.map(x=>classify('cards',x)))
        if(r.evidence&&r.basis) return [r.evidence]
        if(r.stage&&r.text) return merge(secondary,uncertain(r.text))
        return r.id&&r.song?[support]:[pending]
      case 'heritage':
        if(['s502','s541','s544'].includes(r.song)) return [direct]
        if(['s592','s917','s928','s723'].includes(r.song)) return [secondary,pending]
        if(r.song==='s507') return [support,pending]
        return r.song?merge(secondary,uncertain(r.level),uncertain(r.text)):[pending]
      case 'bookMeta':
        return r.jp&&r.date&&r.parts?.length&&r.parts.every(href=>href.startsWith('https://note.com/lovelive_hasu/'))?[direct]:[pending]
      case 'books':
        // 题名与分节可在刊载页查到，正文转述单独标记。
        return r.jp||r.review?[secondary,pending]:[pending]
      case 'wm': return wm(r)
      case 'bonds':
        if(!r.proof) return [pending]
        if(r.proof.startsWith('小说')) return [secondary,analysis,pending]
        if(r.proof.startsWith('剧情')||r.proof.startsWith('音乐盒')) return merge(r.song==='s740'?secondary:support,analysis)
        return merge(secondary,analysis,uncertain(r.text))
      case 'credits': case 'authors':
        if(r.roles) return merge(...r.roles.map(row=>credit(row,r.work?.id===r.song?r.work:null)))
        return credit(r,r.work)
      case 'first': return first(r)
      case 'memory': return memory(r)
      case 'musicbox':
        if(r.parts) return classify('musicbox',r.parts)
        return voice(r)?[direct]:[pending]
      case 'relation': return relation(r)
      default: return [pending]
    }
  }
  window.archiveEvidence=Object.freeze({classify,html:(kind,r)=>window.evidenceTags(classify(kind,r))})
})()

;(() => {
  'use strict'
  const storageKey = 'hasu.archive.motion.v1'
  const modes = ['system', 'on', 'off']
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const frameOrigin = window.origin === 'null' ? '*' : window.origin
  const embedded = parent !== window && ['details','reference','oracle','names','bloom']
    .includes(new URLSearchParams(location.search).get('view'))
  let mode = 'system', saved = true
  try {
    const savedMode = localStorage.getItem(storageKey)
    if (modes.includes(savedMode)) mode = savedMode
  } catch { saved = false }

  const enabled = () => mode === 'system' ? !reduced.matches : mode === 'on'
  window.archiveMotion = enabled
  window.archiveMotionMode = () => mode

  // Every view uses inline styles from the archive. Only override the dedicated
  // motion queries; leave viewport, pointer and colour preferences untouched.
  const motionRules = new Map()
  function syncStyles() {
    for (const [rule,animate] of motionRules) {
      rule.media.mediaText = enabled() === animate ? 'all' : 'not all'
    }
  }
  window.mountMotionStyles = () => {
    for (const sheet of document.styleSheets) {
      if (sheet.href) continue
      for (const rule of sheet.cssRules) {
        if (!(rule instanceof CSSMediaRule)) continue
        const match = /^\(prefers-reduced-motion: *(reduce|no-preference)\)$/.exec(rule.media.mediaText)
        if (match) motionRules.set(rule, match[1] === 'no-preference')
      }
    }
    syncStyles()
  }
  const style = document.createElement('style')
  style.textContent='html[data-motion=off] *,html[data-motion=off] *::before,html[data-motion=off] *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'
  document.head.append(style)

  function send(target) {
    target?.postMessage({archiveMotion: mode}, frameOrigin)
  }
  function apply() {
    document.documentElement.dataset.motion = enabled() ? 'on' : 'off'
    syncStyles()
    refresh()
    if (!embedded) {
      for (const frame of document.querySelectorAll('#docPane iframe')) send(frame.contentWindow)
    }
    window.dispatchEvent(new CustomEvent('archive-motion-change', {detail:{mode, enabled:enabled()}}))
  }
  // file origins can have separate storage. The owning shelf tells only its own
  // reading frames, including cached frames and those newly mounted after a change.
  window.addEventListener('message', event => {
    if (event.origin !== window.origin || !event.source) return
    if (embedded) {
      const next = event.data?.archiveMotion
      if (event.source === parent && modes.includes(next) && next !== mode) {
        mode = next
        apply()
      }
    } else if (event.data?.archiveMotionRequest === true &&
      [...document.querySelectorAll('#docPane iframe')].some(f => f.contentWindow === event.source)) {
      send(event.source)
    }
  })
  if (embedded) parent.postMessage({archiveMotionRequest:true}, frameOrigin)
  else window.addEventListener('storage', event => {
    if (event.key !== storageKey && event.key !== null) return
    mode = modes.includes(event.newValue) ? event.newValue : 'system'
    apply()
  })
  reduced.addEventListener('change', apply)
  function refresh() {
    const button = document.getElementById('archiveMotionButton')
    const dialog = document.getElementById('archiveMotionDialog')
    if (!button || !dialog) return
    const status = enabled() ? '已开启' : '已关闭'
    button.title = '动效设置 · ' + (mode === 'system' ? '跟随系统，' : '') + status
    for (const option of dialog.querySelectorAll('input')) option.checked = option.value === mode
    dialog.querySelector('#archiveSystemHint').textContent = reduced.matches ?
      '系统已请求减少动态效果，选此项会关闭动画。' : '系统允许动态效果，选此项会开启动画。'
    dialog.querySelector('#archiveMotionStatus').textContent =
      '动效' + status + (saved ? '，仅影响档案馆。' : '，仅本次打开有效。')
  }
  apply()
  window.addEventListener('spring-page', event => {
    if (event.detail?.key !== 'lobby') return
    const nav = document.querySelector('#lobby .haTop nav')
    if (!nav || document.getElementById('archiveMotionButton')) return
    const icon = '<svg class="haIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55" aria-hidden="true"><path d="M9 3Q9.8 11.2 17 12Q9.8 12.8 9 21Q8.2 12.8 1 12Q8.2 11.2 9 3ZM18 1v7m-3.5-3.5h7M19 16v5m-2.5-2.5h5"/></svg>'
    const button = document.createElement('button')
    button.type = 'button'
    button.id = 'archiveMotionButton'
    button.setAttribute('aria-label','动效设置')
    button.setAttribute('aria-haspopup','dialog')
    button.setAttribute('aria-controls','archiveMotionDialog')
    button.innerHTML = icon + '动效'
    nav.insertBefore(button, nav.querySelector('b') || nav.querySelector('[data-full]'))

    const dialog = document.createElement('dialog')
    dialog.id = 'archiveMotionDialog'
    dialog.setAttribute('aria-labelledby','archiveMotionTitle')
    dialog.innerHTML = [
      '<form method="dialog">',
      '<header>',icon,'<h2 id="archiveMotionTitle">动效设置</h2>',
      '<button type="submit" aria-label="关闭">×</button></header>',
      '<fieldset aria-label="动效偏好">',
      '<label><input type="radio" name="archiveMotion" value="system"><span>跟随系统<small id="archiveSystemHint"></small></span></label>',
      '<label><input type="radio" name="archiveMotion" value="on"><span>开启<small>显示黑胶抽出、封面翻转和卡面缩放。</small></span></label>',
      '<label><input type="radio" name="archiveMotion" value="off"><span>关闭<small>直接切换页面和图片，省略过渡动画。</small></span></label>',
      '</fieldset>',
      '<footer><span id="archiveMotionStatus" role="status"></span><button id="archiveMotionDone" type="submit">完成</button></footer>',
      '</form>'
    ].join('')
    document.getElementById('lobby').append(dialog)
    button.onclick = () => {
      dialog.showModal()
      dialog.querySelector('input:checked').focus({preventScroll:true})
    }
    dialog.addEventListener('change', e => {
      if (e.target.name !== 'archiveMotion' || !modes.includes(e.target.value)) return
      mode = e.target.value
      try {
        localStorage.setItem(storageKey, mode)
        saved = true
      } catch { saved = false }
      apply()
    })
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() })
    refresh()
  })
})()


function mount(id){
  document.body.append(document.getElementById('layout-'+id).content)
  window.mountMotionStyles()
}
if(layout==='reference'||layout==='details'){
  mount('reference')
  if(layout==='details'){
    document.body.classList.add('desk')
    mount('decoration')
  }
  loadReference()
}else if(Object.hasOwn(springBooks,layout)){
  document.body.id='top'
  document.body.dataset.book=layout
  mount(layout)
  window.markReader()
  springBooks[layout]()
  wireBook()
}else{
  mount('home')
  loadArchive()
}
document.querySelectorAll('body>template').forEach(t=>t.remove())

;(() => {
  'use strict'
  // Colour samples from the member page of the Hasunosora official site.
  // https://www.lovelive-anime.jp/hasunosora/shared/css/member.css
  // Original hue for the rule, adjusted ink for paper and night mode.
  const cast = [
    ['K','日野下花帆','花帆','f8b500','8d5400','ffca58','日野下花帆 乙宗花帆 花帆 日野下 かほちゃん かほさん かほ'],
    ['S','村野沙耶香','沙耶香','5383c3','295b9b','93bdff','村野沙耶香 村野さやか 沙耶香 さやか 村野 沙耶 さや'],
    ['Z','乙宗梢','梢','68be8d','206946','8cd9af','乙宗梢 乙宗 小梢 こずえ こずたん こず 梢'],
    ['T','夕雾缀理','缀理','ba2636','a52032','ff929c','夕雾缀理 夕霧綴理 夕雾 夕霧 缀理 綴理 つづり'],
    ['R','大泽瑠璃乃','瑠璃乃','e7609e','a52067','ff99c9','大泽瑠璃乃 大沢瑠璃乃 大澤瑠璃乃 瑠璃乃 小瑠璃 大泽 大沢 大澤 るりの るりちゃん'],
    ['M','藤岛慈','慈','c8c2c6','655563','e4dbe2','藤岛慈 藤島慈 藤岛 藤島 小慈 慈 めぐちゃん めぐみ'],
    ['G','百生吟子','吟子','a2d7dd','286575','a2d7dd','百生吟子 乙宗吟子 百生 吟子'],
    ['U','徒町小铃','小铃','fad764','7a5e00','ffe587','徒町小铃 徒町小鈴 徒町 小铃 小鈴'],
    ['H','安养寺姬芽','姬芽','9d8de2','6747a3','c5b3ff','安养寺姬芽 安養寺姫芽 安养寺 安養寺 姬芽 姫芽'],
    ['C','塞拉斯·柳田·利林菲尔德','塞拉斯','f56455','ae3c26','ff9e89','塞拉斯·柳田·利林菲尔德 セラス・柳田・リリエンフェルト 塞拉斯 セラス'],
    ['I','桂城泉','泉','1ebecd','006870','62d4df','桂城泉 桂城 泉'],
    ['A','锦上マイカ','マイカ','ff9900','a44700','ffb26b','锦上マイカ 錦上マイカ マイカ'],
    ['B','令泽葵','葵','eefbc3','596921','e3f6a6','令泽葵 令沢葵 令澤葵 令泽 令沢 葵'],
    ['N','紫轮みおん','みおん','6461bf','4541a5','adadff','紫轮みおん 紫輪みおん 紫轮 紫輪 みおん']
  ].map(([id,full,short,color,ink,night,words])=>({id,full,short,color:'#'+color,ink:'#'+ink,night:'#'+night,words:words.split(' ')}))
  const whom = new Map(cast.map(m=>[m.id,m]))
  const aliases = new Map(cast.flatMap(m=>m.words.map(w=>[w,m.id])))
  const one = s=>document.querySelector(s)
  const root = document.documentElement
  const book = !!one('article .chapter') && !!one('.mast .tools')
  const shell = !!one('#pages #lobby')
  const embedded = parent!==window && !shell
  const origin = window.origin==='null'?'*':window.origin
  const storageKey = 'hasu.reader.memberColors.v1'
  const valid = id=>id==='all'||id==='off'||whom.has(id)
  let mode='all',trigger,dialog,hover
  try{ const saved=localStorage.getItem(storageKey);if(valid(saved))mode=saved }catch{}
  const prose=[
    'article .chapter p','article .guide>p','article .chapter li','article .chapter blockquote',
    'article .chapter .cue>div>div','article .chapter .pair>div','article .chapter .facsimile',
    'article .chapter .coda','article .chapter .songtrail>span','#song .sg-prose>p',
    '#profiles .pfProse>p','#profiles .pfLead','#profiles .pfIntro',
    '#story>p','#musicbox .moment','#musicbox .check','#arcGrid .arcBlock p','#memGrid .memoryCard p',
    '.branches .branch p','.rootCaption p','.chapterBlock .chapter p','.calendarGrid .dated p'
  ].join(',')
  const ignore=[
    'nav','footer','header','aside','a','button','input','label','summary','dialog','code','pre','script','style',
    'h1','h2','h3','h4','h5','table','sup','figcaption','mark','[aria-hidden=true]','[contenteditable]',
    '#sources','#concordance','#reverse','.links','.tag','.proof','.lineRef','.back','.bibliography','.credit',
    '.lyrow','.legend','.partLabel','.pathway','.formLine','.tally','.noteLink'
  ].join(',')
  const surnames=new Set('乙宗 村野 日野下 藤岛 藤島 夕霧 夕雾 徒町 桂城 百生 大泽 大沢 大澤 安养寺 安養寺 令泽 令沢 令澤 紫轮 紫輪 锦上 錦上'.split(' '))
  const words=[...aliases.keys()].sort((a,b)=>b.length-a.length)
  const spelled=words.map(word=>{
    const family=[...surnames].find(s=>word.length>s.length&&word.startsWith(s))
    if(family)return family+'[ 　]*'+word.slice(family.length)
    return word.replace(/[·・]/g,'(?:[·・]|[ 　]+)')
  })
  const matchNames=new RegExp(spelled.join('|'),'gu')
  function member(hit,line){
    const word=hit[0].replace(/[ 　]/g,'')
    const id=/^(?:セラス|塞拉斯)/.test(word)?'C':aliases.get(word)
    if(!id)return null
    const before=line.slice(0,hit.index),after=line.slice(hit.index+hit[0].length)
    if(word==='泉'&&(/[温溫源清喷噴涌山甘黄黃酒矿礦冷灵靈一眼]/.test(before.slice(-1))||/^(?:水(?!平)|源|眼|州|涌|湧|城|质|質|奈)/.test(after)))return null
    if(word==='梢'&&(/[树樹眉枝发髮末眼叶葉柳鞭竹]/.test(before.slice(-1))||/^头/.test(after)))return null
    if(word==='慈'&&(/[仁恩家大悲]/.test(before.slice(-1))||/^(?:善|祥|悲|爱|愛|母|父|怀|懷|悯|憫)/.test(after)))return null
    if(word==='葵'&&(/(?:向日|秋|冬|蒲|天竺)$/.test(before)||/^(?:花|籽)/.test(after)))return null
    if(surnames.has(word)&&/^(家|氏族|一族|车站|駅)/.test(after))return null
    if(word==='こずえ'&&/(?:念作|读音也是)[「“]?$/.test(before))return null
    if(['さや','かほ','こず'].includes(word)&&!(/^(?:ちゃん|さん|先輩|せんぱい|[とはがにをのも」』，、。！？ 　]|$)/.test(after)||/[「『 　]$/.test(before)||!before))return null
    return id
  }

  // Highlights never rewrite a paragraph. The browser can still find and copy
  // complete sentences, and a search result has priority over colour hints.
  if(!window.Highlight||!window.CSS?.highlights)return
  const high = new Map()
  const sheet=document.createElement('style')
  const key=id=>'reader-member-'+id.toLowerCase()
  sheet.textContent='.rcOver{cursor:pointer}\n'+cast.map(m=>{
    const selector='::highlight('+key(m.id)+')'
    return selector+'{color:'+m.ink+';text-decoration:underline solid '+m.color+' 1px}'+
      ':root.dark '+selector+'{color:'+m.night+'}'+
      ':root[data-reader-focus="'+m.id+'"] '+selector+'{background-color:'+m.color+'23;text-decoration-thickness:2px}'+
      ':root.dark[data-reader-focus="'+m.id+'"] '+selector+'{background-color:'+m.color+'1f}'+
      ':root.dark #song '+selector+'{color:'+m.ink+'}'
  }).join('\n')
  document.head.append(sheet)
  let addresses=new WeakMap()
  function scan(){
    high.clear()
    addresses=new WeakMap()
    if(!shell||!one('#song').hidden||!one('#profiles').hidden){
      const visited=new WeakSet()
      for(const area of document.querySelectorAll(prose)){
        if(area.closest(ignore)||area.closest('[hidden], details:not([open])[data-term]'))continue
        const walk=document.createTreeWalker(area,NodeFilter.SHOW_TEXT)
        let node
        while((node=walk.nextNode())){
          if(visited.has(node)||node.parentElement.closest(ignore))continue
          visited.add(node)
          const value=node.data
          for(const hit of value.matchAll(matchNames)){
            const id=member(hit,value)
            if(!id)continue
            const range=new Range()
            range.setStart(node,hit.index)
            range.setEnd(node,hit.index+hit[0].length)
            if(!high.has(id)){
              const h=new Highlight()
              h.priority=-1
              high.set(id,h)
            }
            high.get(id).add(range)
            if(!addresses.has(node))addresses.set(node,[])
            addresses.get(node).push({id,range})
          }
        }
      }
    }
    paint()
  }
  function paint(){
    preview?.close(true)
    if(hover){hover.classList.remove('rcOver');hover=null}
    root.dataset.readerFocus=mode
    for(const m of cast){
      if(high.has(m.id)&&(mode==='all'||mode===m.id))CSS.highlights.set(key(m.id),high.get(m.id))
      else CSS.highlights.delete(key(m.id))
    }
    if(!trigger)return
    const item=whom.get(mode)
    const text=mode==='off'?'原文':item?item.short:'人物色'
    trigger.querySelector('.rcText').textContent=text
    trigger.style.setProperty('--sample',item?.color||'')
    const label=item?'只突出'+item.full:mode==='all'?'全部成员上色':'已关闭人物色'
    trigger.title=label+' · 点击切换'
    trigger.setAttribute('aria-label','人物色设置，'+label)
    for(const btn of dialog.querySelectorAll('[data-choice]'))btn.setAttribute('aria-pressed',String(mode===btn.dataset.choice))
  }
  function publish(){
    for(const f of document.querySelectorAll('#docPane iframe'))f.contentWindow?.postMessage({readerColor:mode},origin)
  }
  function change(next,notify=true){
    if(!valid(next))return
    mode=next
    paint()
    if(notify){
      try{localStorage.setItem(storageKey,mode)}catch{}
      if(embedded)parent.postMessage({readerPick:mode},origin)
    }
    if(shell)publish()
  }
  window.addEventListener('message',e=>{
    if(e.origin!==window.origin)return
    if(shell&&e.source&&[...document.querySelectorAll('#docPane iframe')].some(f=>f.contentWindow===e.source)){
      if(e.data?.readerSync)e.source.postMessage({readerColor:mode},origin)
      if(valid(e.data?.readerPick))change(e.data.readerPick)
    }else if(embedded&&e.source===parent&&valid(e.data?.readerColor))change(e.data.readerColor,false)
  })
  window.addEventListener('storage',e=>{
    if(e.key===storageKey&&valid(e.newValue))change(e.newValue,false)
  })
  function setup(){
    const icon='<i aria-hidden="true" class="rcWheel"></i>'
    trigger=document.createElement('button')
    trigger.type='button'
    trigger.id='rcButton'
    trigger.setAttribute('aria-haspopup','dialog')
    trigger.setAttribute('aria-controls','rcPanel')
    trigger.innerHTML=icon+'<span class="rcText">人物色</span><svg width="11" height="8" viewBox="0 0 11 8" aria-hidden="true"><path stroke="currentColor" stroke-width="1.4" fill="none" d="m1 2 4.5 4 4.5-4"/></svg>'
    one('.mast .tools').insertBefore(trigger,one('#smaller'))
    dialog=document.createElement('dialog')
    dialog.id='rcPanel'
    dialog.setAttribute('aria-labelledby','rcHeading')
    dialog.innerHTML='<div class="rcHead">'+icon+'<strong id="rcHeading">人物色</strong><button aria-label="关闭" class="rcClose">×</button></div>'+
      '<p>选择一位成员，只突出她的名字。</p>'+
      '<div class="rcModes"><button data-choice="all">全部成员</button><button data-choice="off">关闭着色</button></div>'+
      '<div class="rcGrid">'+cast.map(m=>'<button data-choice="'+m.id+'" style="--raw:'+m.color+';--light:'+m.ink+';--night:'+m.night+'" title="'+m.full+'" aria-label="'+m.full+'"><i></i><span>'+(m.id==='C'?m.short:m.full)+'</span><b aria-hidden="true">✓</b></button>').join('')+'</div>'+
      '<small>也可以直接点正文里的人名，再点一次恢复全部。</small>'
    document.body.append(dialog)
    trigger.onclick=()=>{
      if(dialog.open)return dialog.close()
      dialog.showModal()
      const rect=trigger.getBoundingClientRect(),w=dialog.offsetWidth,h=dialog.offsetHeight
      dialog.style.left=Math.max(8,Math.min(innerWidth-w-10,rect.right-w+12))+'px'
      dialog.style.top=Math.max(8,Math.min(innerHeight-h-10,rect.bottom+10))+'px'
      dialog.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
    }
    dialog.addEventListener('click',e=>{
      const button=e.target.closest('[data-choice]')
      if(button){change(button.dataset.choice);dialog.close();return}
      if(e.target.closest('.rcClose'))dialog.close()
      if(e.target===dialog){
        const r=dialog.getBoundingClientRect()
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
      }
    })
    window.addEventListener('resize',()=>{if(dialog.open)dialog.close()})
  }

  // Limit click handling to the actual text rectangles, excluding adjacent
  // punctuation, links, references and drag selections.
  function at(x,y){
    const point=document.caretPositionFromPoint?.(x,y)
    const node=point?point.offsetNode:document.caretRangeFromPoint?.(x,y)?.startContainer
    if(!node)return
    for(const item of addresses.get(node)||[]){
      const rect=[...item.range.getClientRects()].find(r=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom)
      if(rect)return {id:item.id,range:item.range,rect}
    }
  }
  function fromProse(e){
    return e.target instanceof Element&&e.target.closest(prose)&&!e.target.closest(ignore)
  }
  const locate=e=>fromProse(e)&&at(e.clientX,e.clientY)
  let preview
  document.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||!high.size)return
    const hit=locate(e)
    preview?.move(e,hit)
    const target=hit&&mode!=='off'?e.target:null
    if(hover!==target){hover?.classList.remove('rcOver');target?.classList.add('rcOver');hover=target}
  },{passive:true})
  document.addEventListener('click',e=>{
    if(!high.size||mode==='off'||e.defaultPrevented||e.button!==0||e.altKey||e.metaKey||e.shiftKey||e.ctrlKey||!getSelection()?.isCollapsed||!fromProse(e))return
    const id=at(e.clientX,e.clientY)?.id
    if(id)change(mode===id?'all':id)
  })
  let frame
  function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(scan)}
  if(book)setup()
  preview=window.mountMemberPreview?.(locate,dialog)
  if(embedded)parent.postMessage({readerSync:true},origin)
  if(shell){
    window.addEventListener('spring-page',e=>{if(['song','profiles'].includes(e.detail.key)||high.size)schedule()})
    window.addEventListener('profile-fold',schedule)
  }
  if(!book&&!shell){
    const watch=new MutationObserver(schedule)
    for(const s of ['#discover','#entry'])if(one(s))watch.observe(one(s),{childList:true,subtree:true})
    window.addEventListener('spring-render',schedule)
    window.addEventListener('spring-replace',schedule)
  }
  scan()
})()

function wireBook(){
;(() => {
  'use strict'
  // A constructed sheet and the Highlight API leave the reader's chapter markup,
  // selection, type size and progress tracking intact.
  const styles = (
    '::highlight(spring-hit){background-color:#ffe1a0;color:#423120}' +
    '.dark ::highlight(spring-hit){background-color:#895e30;color:#fff9dc}' +
    '.locatedHit{outline:2px solid #bf8154;outline-offset:3px;scroll-margin:16px;' +
      'animation:springArrival 850ms cubic-bezier(.2,.75,.35,1) both}' +
    '.dark .locatedHit{outline-color:#f2bf82}' +
    '@keyframes springArrival{0%{outline-offset:9px;outline-color:transparent}' +
      '36%{outline-offset:2px;outline-color:#e19c66}100%{outline-offset:3px}}' +
    'html[data-motion=off] .locatedHit{animation:none}'
  )
  if ('adoptedStyleSheets' in document && CSSStyleSheet.prototype.replaceSync) {
    const sheet = new CSSStyleSheet()
    sheet.replaceSync(styles)
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet]
  }
  const one = s => document.querySelector(s)
  const all = s => [...document.querySelectorAll(s)]
  // Mirror the parent index's simplified/Japanese spelling equivalents.
  const variants = new Map(Array.from('蓮綴霧澤沢島鈴養姫錦輪學園專輯話聲樂圖譜愛櫻會憶錄發與場關係間體',
    (c,i) => [c,'莲缀雾泽泽岛铃养姬锦轮学园专辑话声乐图谱爱樱会忆录发与场关系间体'[i]]))
  const norm = value => String(value ?? '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'')
    .replace(/[蓮綴霧澤沢島鈴養姫錦輪學園專輯話聲樂圖譜愛櫻會憶錄發與場關係間體]/g, c => variants.get(c))
  let frame = 0
  function reset() {
    cancelAnimationFrame(frame)
    CSS.highlights?.delete('spring-hit')
    for (const node of all('.locatedHit')) node.classList.remove('locatedHit')
  }
  function score(value, terms) {
    const normalized = norm(value)
    return terms.reduce((n, t) => n + (normalized.includes(t) ? 1 + t.length : 0), 0)
  }
  function best(nodes, terms, fallback) {
    let top = 0, winner = fallback
    for (const el of nodes) {
      const points = score(el.textContent, terms)
      if (points > top) { winner = el; top = points }
    }
    return winner
  }
  // Map normalized characters back to the original UTF-16 boundaries. A range
  // can cross inline links and punctuation without wrapping the source text.
  function mark(node, terms, fallback) {
    if (!CSS.highlights || !window.Highlight) return
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
    let part, flat = ''
    const positions = []
    while ((part = walker.nextNode())) {
      if (part.parentElement.closest('script,style,[hidden],[aria-hidden=true]')) continue
      let start = 0
      for (const char of part.data) {
        const normalized = norm(char)
        const end = start + char.length
        for (let i = 0; i < normalized.length; i++) positions.push({part,start,end})
        flat += normalized
        start = end
      }
    }
    const highlight = new Highlight()
    for (const term of terms) {
      for (let i = flat.indexOf(term); i >= 0; i = flat.indexOf(term, i + term.length)) {
        const a = positions[i], b = positions[i + term.length - 1]
        const range = new Range()
        range.setStart(a.part,a.start)
        range.setEnd(b.part,b.end)
        highlight.add(range)
      }
    }
    if (!highlight.size && fallback) {
      const range = new Range()
      range.selectNodeContents(fallback)
      highlight.add(range)
    }
    if (highlight.size) CSS.highlights.set('spring-hit', highlight)
  }

  function gallery(focus) {
    // Song and event pages bypass the gallery filters. Reset only the full wall.
    const input = one('#photoQ')
    if (input) {
      if (input.value) {
        input.value = ''
        input.dispatchEvent(new Event('input'))
      }
      const tab = focus.suit ? '服装' : focus.photo.includes('/card') ? '卡面' : '舞台'
      all('#photoTabs button').find(b => b.dataset.wall === tab)?.click()
    }
    if (focus.suit) return all('#photoWall [data-suit]').find(el => el.dataset.suit === focus.suit)
    return all('#photoWall .photoTile img').find(img => img.getAttribute('src') === focus.photo)?.closest('.photoTile')
  }
  function lyric(terms) {
    const picker = one('#mv')
    if (!picker) return null
    const versions = songMap.get(selected)?.lyrics || []
    let top = -1, index = 0
    versions.forEach((v,i) => {
      const points = Math.max(0, ...v.items.map(row => score(row[1], terms))) + score(v.gameId, terms)
      if (points > top) { top = points; index = i }
    })
    if (picker.selectedIndex !== index) {
      picker.selectedIndex = index
      picker.dispatchEvent(new Event('change'))
    }
    const row = best(all('#cands .lyrow'), terms, one('#cands .lyrow'))
    const seek = one('#seek')
    if (row && seek) {
      // The native input renders a single local still. Never click playback.
      seek.value = row.dataset.frame
      seek.dispatchEvent(new Event('input'))
    }
    return row || one('#frames')
  }
  function target(focus, terms) {
    if (focus.record) return window.locateRecord?.(focus)
    if (focus.book) {
      const chapter = document.getElementById(focus.book)
      if (!chapter) return null
      const lines = [...chapter.querySelectorAll('h1,h2,h3,p,blockquote,figcaption,li,tr,summary,.partLabel,a,span,dd,dt')]
      const line = best(lines,terms,chapter.querySelector('h2,h1') || chapter)
      for(let group=line.closest('details');group;group=group.parentElement?.closest('details'))group.open=true
      return line
    }
    if (focus.photo || focus.suit) return gallery(focus)
    if (focus.lyrics) return lyric(terms)
    if (focus.story) return best(all('#story > p,#story .ref,#story details small,#story .links a,#story h3'),
      terms,one('#story > p') || one('#story'))
    if (focus.box) return best(all('#musicbox .moment,#musicbox .check,#musicbox h3,#story > .ref'),
      terms,one('#musicbox .moment') || one('#musicbox'))
    if (focus.show) return best(all('.showGrid .showTrack,.showGrid .pageHeading,.showGrid p'),
      terms,one('.showGrid .pageHeading') || one('.showGrid .showTrack'))
    return null
  }
  function locate({focus, words}) {
    if (!focus) return
    const terms = [...new Set((Array.isArray(words) ? words : []).map(norm).filter(Boolean))]
    const node = target(focus, terms)
    if (!node) return
    if (!focus.book) {
      const group = node.closest('details')
      if (group) group.open = true
      node.classList.add('locatedHit')
    }
    mark(node, terms, focus.book ? node : null)
    if (focus.record) return // locateRecord already centered and outlined the article.
    const block = node.offsetHeight > innerHeight * .82 ? 'start' : 'center'
    node.scrollIntoView({block, inline:'nearest', behavior:'instant'})
  }
  window.addEventListener('message', event => {
    if (event.source !== parent || event.origin !== window.origin) return
    const {spring, value} = event.data || {}
    if (spring === 'hide' || spring === 'show') reset()
    if (spring !== 'locate') return
    reset()
    frame = requestAnimationFrame(() => locate(value || {}))
  })
  window.addEventListener('hashchange', reset)
  window.addEventListener('spring-replace', reset)
  window.addEventListener('spring-render', reset)
})()

;
// The outer window owns navigation. Local documents keep their DOM, reading position and filters.
;(()=>{
 'use strict'
 const book=document.body.dataset.book,embedded=parent!==window
 const root=document.documentElement
 const outer=new URL('index.html',location.href)
 const target=window.origin==='null'?'*':window.origin
 const send=(type,value)=>{if(embedded)parent.postMessage({spring:type,value},target)}
 const routeName=()=>book?book+location.hash:location.hash.slice(1)
 let showing=true, rendering=false
 function visit(value,another=false){
   const name=value.replace(/^#/,'')||'lobby'
   if(!embedded||another){
     outer.hash=name
     if(another)window.open(outer.href,'_blank','noopener')
     else location.assign(outer.href)
   }else send('open',name)
 }
 window.springVisit=visit
 function update(){
   window.dispatchEvent(new Event('spring-render'))
   if(window.archiveMotion()){
     const pane=document.querySelector('#discover:not([hidden]),#record:not([hidden]),#songPane:not([hidden])')
     pane?.animate([{opacity:.35,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:310,easing:'ease-out'})
   }
 }
 function hide(){
   showing=false
   if(!book)stopSpoken()
   document.querySelectorAll('audio,video').forEach(m=>m.pause())
   document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 }
 // A clip may finish buffering just after its frame has been hidden.
 document.addEventListener('play',event=>{
   if(!showing&&event.target.matches('audio,video'))event.target.pause()
 },true)
 function navigate(value){
   showing=true
   if(routeName()===value)return
   const hash=book?value.slice(book.length):'#'+value
   const url=new URL(location.href)
   url.hash=hash
   rendering=true
   try{
     history.replaceState(null,'',url)
     if(book){
       window.dispatchEvent(new Event('hashchange'))
       const anchor=document.getElementById(hash.slice(1)||'top')
       if(anchor)anchor.scrollIntoView({block:'start'})
     }else{
       route()
       update()
       const key=location.hash.slice(1)
       if(pageMap[root.dataset.view])scrollTo(0,pageScroll.get(key)||0)
     }
   }finally{rendering=false}
 }
 window.addEventListener('message',e=>{
   if(!embedded||e.source!==parent||e.origin!==window.origin)return
   const m=e.data
   if(m?.spring==='hide')hide()
   if(m?.spring==='show'&&typeof m.value==='string')navigate(m.value)
 })
 window.addEventListener('spring-replace',()=>{
   if(rendering||!showing)return
   root.dataset.view=location.hash.slice(1).split('/')[0]
   send('replace',routeName())
 })
 window.addEventListener('hashchange',()=>{
   if(!book){route();update()}
   if(!rendering)send('replace',routeName())
 })
 function follow(e){
   if(e.defaultPrevented||e.button>1||e.altKey)return
   const a=e.target.closest('a[href]:not([download])')
   if(!a)return
   const raw=a.getAttribute('href')
   let name
   if(raw[0]==='#'){
     if(book){
       if(!embedded)return
       e.preventDefault()
       if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.button){
         if(location.hash!==a.hash)history.replaceState(null,'',new URL(a.hash,location.href))
         const item=document.getElementById(a.hash.slice(1))
         if(item){item.scrollIntoView({block:'start'});send('replace',routeName())}
         return
       }
       name=book+a.hash
     }else name=raw.slice(1)
   }else if(/^(?:\.\/)?(?:oracle|names|bloom)\.html\b/.test(raw))name=raw.replace(/^\.\//,'').split('.')[0]+a.hash
   else if(/^index\.html\b/.test(raw)||(book&&a.href.startsWith(new URL('index.html',location.href).href)))name=a.hash.slice(1)||'lobby'
   if(!name)return
   e.preventDefault()
   if(!book&&name.startsWith('track/')&&!name.split('/')[4])name=name.split('/')[3]
   if(a.closest('dialog'))a.closest('dialog').close()
   visit(name,e.ctrlKey||e.metaKey||e.shiftKey||e.button===1)
 }
 document.addEventListener('click',follow)
 document.addEventListener('auxclick',follow)
 document.addEventListener('keydown',e=>{
   if(!embedded||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||document.querySelector('dialog[open]')||e.target.matches('input,select,textarea,[contenteditable]'))return
   const action=({'/':'find','f':'full','F':'full','Escape':'back'})[e.key]
   if(action){e.preventDefault();send('action',action)}
 })
 const syncTheme=()=>send('night',root.classList.contains('dark'))
 new MutationObserver(syncTheme).observe(root,{attributeFilter:['class']})
 syncTheme()
 if(book){
   const brand=document.querySelector('.brand')
   brand.lastChild.textContent={oracle:'世界观长读　·　第二版',names:'人物长读',bloom:'花帆篇'}[book]
   brand.href='index.html#story'
   brand.setAttribute('aria-label','返回故事馆')
   if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'start'}))
 }else update()
 send('ready',routeName())
})()

}
}