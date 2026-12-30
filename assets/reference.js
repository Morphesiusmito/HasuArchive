window.openArchivePage=function(){
'use strict'
const crest=window.localCrest||"assets/crest.png"
document.body.insertAdjacentHTML("beforeend","<template id=\"layout-reference\"><style>\n*{box-sizing:border-box}\n:root{--bg:#f7f6f1;--paper:#fffefa;--ink:#213e39;--dim:#526e68;--line:#dbe4dd;--soft:#e9f2ec;--sea:#136452;--pink:#fae5e9;--rose:#9f435f;--sun:#f9b52d;--warm:#fff2cf;--brown:#875509;color-scheme:light}\n:root.dark{--bg:#152321;--paper:#1d302c;--ink:#ecf5ee;--dim:#b2cbc2;--line:#38514a;--soft:#28453b;--sea:#9ce3c3;--pink:#50323e;--rose:#ffc2d3;--warm:#59421b;--brown:#ffdd87;color-scheme:dark}\nbody{margin:0;background:var(--bg);color:var(--ink);font:15px/1.65 \"Segoe UI\",\"Microsoft YaHei UI\",\"Yu Gothic UI\",sans-serif}\nmain{max-width:1440px;margin:auto;padding:clamp(14px,3vw,44px)}.desk main{padding:2px}\nbutton,input,select,a{font:inherit;color:inherit}button,a,select{cursor:pointer}button,input,select,.link{border:1px solid var(--line);border-radius:10px;background:var(--paper);padding:7px 12px}\nbutton:hover,.link:hover,select:hover{border-color:var(--sea);color:var(--sea)}\na{color:var(--sea);text-underline-offset:3px}a:hover{text-decoration:underline}\n:focus-visible{outline:3px solid var(--sun);outline-offset:2px}\n.flex,header,nav,.links,.controls,.meta{display:flex;align-items:center;flex-wrap:wrap;gap:8px}\nheader{justify-content:space-between;margin-bottom:18px}header svg{width:43px;height:43px;margin-right:6px}\n.identity{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:18px}\n.hasuCrest{--crest:url(\"assets/crest.png\");width:112px;aspect-ratio:1;background:var(--sea);-webkit-mask:var(--crest) center/contain no-repeat;mask:var(--crest) center/contain no-repeat}\n.dark .hasuCrest{background:#fff}\n@media(max-width:760px){.identity{gap:10px}.hasuCrest{width:88px}}\n@media(max-width:505px){.identity h1{font-size:clamp(16px,4.7vw,21px);letter-spacing:.02em}.hasuCrest{width:clamp(62px,19vw,84px)}}\nh1,h2,h3,p{margin:0}h1{font-size:clamp(21px,2.4vw,30px);letter-spacing:.07em;line-height:1.35}h2{font-size:clamp(23px,2.8vw,36px);line-height:1.28;letter-spacing:.01em;margin-top:8px;text-wrap:pretty}\nh3{font-size:17px;margin-bottom:8px}.muted,small,.meta{color:var(--dim);font-size:13px}small{display:block}\nnav{margin-bottom:14px;gap:6px}nav button{font-size:14px;padding:6px 13px;border-radius:30px}\nnav button.on{color:var(--paper);background:var(--sea);border-color:var(--sea);font-weight:650}.dot{display:inline-block;background:var(--sun);border-radius:50%;width:9px;height:9px;margin-right:6px}\n#layout{display:grid;grid-template-columns:minmax(277px,30%) minmax(0,1fr);align-items:start;gap:16px}\naside,article{border:1px solid var(--line);border-radius:18px;background:var(--paper);overflow:hidden}\naside{position:sticky;top:10px;min-width:0;display:flex;flex-direction:column;max-height:calc(100vh - 30px)}\n.find{padding:14px;display:grid;gap:9px;border-bottom:1px solid var(--line)}#q{width:100%;min-width:0;background:var(--bg)}select{max-width:100%;min-width:0;font-size:13px}\n.find .flex{justify-content:space-between}.fine{font-size:13px;padding:3px 9px;border:0;color:var(--sea)}\n#list{overflow:auto;min-height:110px;scrollbar-width:thin;scrollbar-color:var(--line) transparent}\n.row{display:block;border:none;width:100%;border-bottom:1px solid var(--line);padding:11px 15px;text-align:left;border-radius:0;overflow-wrap:anywhere}\n.row strong{font-size:15px}.row[aria-current=true]{background:var(--soft);box-shadow:inset 4px 0 var(--sea);color:var(--sea)}.row:hover{background:var(--soft)}\n.row small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:3px}\narticle{padding:clamp(16px,2.5vw,32px);overflow-wrap:anywhere;scroll-margin-top:10px}\n.badge{display:inline-block;background:var(--soft);color:var(--sea);padding:2px 9px;border-radius:20px;font-size:12px;font-weight:600}\n.gold{background:var(--warm);color:var(--brown)}.rose{background:var(--pink);color:var(--rose)}\n.links{margin-top:16px}.link{font-size:14px;text-decoration:none;font-weight:600;display:inline-block}.primary{color:var(--paper);background:var(--sea);border-color:var(--sea)}.primary:hover{background:var(--soft)}\nsection{border-top:1px solid var(--line);padding-top:18px;margin-top:19px}\n#story{border:none;background:var(--soft);padding:18px 20px;border-radius:12px}#story p{line-height:1.9}\n#musicbox{background:var(--warm);border:0;border-radius:14px;padding:16px 18px;line-height:1.8}\n#musicbox h3{color:var(--brown);margin:0}#musicbox .links{margin-top:9px}\n#musicbox .moment{margin:12px 0}#musicbox .moment button{padding:3px 9px;font-size:13px;letter-spacing:.02em;color:var(--brown);font-variant-numeric:tabular-nums;font-weight:650;margin:0 6px 4px 0}\n#musicbox .moment button[aria-pressed=true]{background:var(--brown);color:var(--paper)}\n#musicbox video{display:block;width:100%;max-height:52vh;background:#161716;border-radius:10px;margin:10px auto}\n#musicbox .check{border-left:3px solid var(--sun);padding-left:10px;font-size:14px}\ndetails{margin-top:10px}summary{cursor:pointer;color:var(--sea);font-weight:600;font-size:14px}\n.ref{margin:11px 0;padding-left:11px;border-left:2px solid var(--sea);font-size:14px}.ref b{display:block;font-weight:500;font-size:12px;color:var(--dim)}\n.version{padding:10px 0;border-bottom:1px dashed var(--line);font-size:14px}.version:last-child{border:0}.version b{font-size:15px}\n#screen{display:block;width:100%;aspect-ratio:16/9;background:var(--bg);object-fit:contain;border-radius:10px;margin:10px 0}\n.controls input{flex:1;min-width:70px;accent-color:var(--sea);padding:0}.controls button{padding:4px 10px}\n#cands{max-height:245px;overflow:auto;margin-top:10px;scrollbar-width:thin}.lyrow{display:flex;align-items:baseline;border:0;width:100%;padding:7px;gap:12px;text-align:left;font-family:\"Yu Gothic UI\",\"Microsoft YaHei UI\",sans-serif}\n.lyrow.on,.lyrow:hover{background:var(--soft)}.lyrow small{min-width:44px;color:var(--sea);font-variant-numeric:tabular-nums}\npre{white-space:pre-wrap;font:inherit}footer{margin:20px 0;color:var(--dim);font-size:13px}\n#toList{display:none}#empty{padding:24px}.desk #theme{display:none}\narticle{container-type:inline-size}\n.find{grid-template-columns:minmax(0,1fr)}\n.find select{white-space:nowrap;text-overflow:ellipsis}\n.find>.flex:first-of-type{display:grid;grid-template-columns:minmax(0,1fr) auto}\n.find>select{width:100%;color:var(--sea);background:var(--soft);border-color:transparent}\n.find>select:valid{border-color:var(--sea)}\n.songHead{display:grid;grid-template-columns:minmax(0,1fr) clamp(104px,28cqi,168px);gap:0 clamp(12px,4cqi,28px);align-items:start}\n.jacket{grid-area:1/2/3/3;width:100%;text-align:center}\n.art{display:block;width:100%;padding:0;border:0;border-radius:10px;background:var(--bg);cursor:zoom-in;overflow:hidden;box-shadow:0 4px 13px #0e231e22}\n.art img{display:block;aspect-ratio:1;width:100%;object-fit:contain}\n.art:hover{outline:2px solid var(--sea)}\n.albumTitle{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.45;color:var(--sea);font-size:14px;font-weight:650;width:100%;padding:0;margin:8px 0 0;border:0;border-radius:0}\n.albumTitle:hover,.jump:hover{text-decoration:underline}\n.pills{margin-top:11px;gap:6px}.pills button{border:0}\n.release{display:grid;grid-template-columns:68px minmax(0,1fr);gap:14px;padding:13px 0;border-bottom:1px dashed var(--line);align-items:start}\n.release:last-of-type{border-bottom:0}.release .art{border-radius:6px}.release .links,.set .links{margin-top:7px}\n.release .link,.release button:not(.art),.set .link,.set button{font-size:13px;padding:4px 9px}\n.release .links,.set .links{gap:6px}\n.set{padding:9px 0;border-top:1px dashed var(--line);margin:0}\n.set summary small{font-weight:400;margin-left:16px;color:var(--ink)}\n.set[open]{padding-bottom:16px}.set[open] summary{margin-bottom:6px}\n.tracks{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}\n.tracks button{text-align:left;line-height:1.5}\n.tracks button[aria-current=true]{background:var(--soft);color:var(--sea);border-color:var(--sea)}\n.tracks b{color:var(--sea);font-size:12px;margin-right:5px}\n.set .tracks button small{display:block;font-size:12px}\n#entry section{scroll-margin-top:12px}\ndialog{border:1px solid var(--line);border-radius:14px;background:var(--paper);color:var(--ink);padding:15px;width:min(660px,93vw);overflow-wrap:anywhere}\ndialog::backdrop{background:#091714bb}\ndialog img{width:100%;max-height:66vh;object-fit:contain;display:block;margin:12px auto}\ndialog .flex{justify-content:space-between;flex-wrap:nowrap}dialog .links{margin-top:8px}dialog h3{margin:0}\n#closeArt{flex:none}#artChoices button[aria-pressed=true]{color:var(--sea);background:var(--soft)}\n@container(max-width:520px){.songHead>.links{grid-column:1/-1}.jacket{grid-row:1}.songHead>.links .link{padding:6px 10px}.release{grid-template-columns:56px minmax(0,1fr);gap:10px}}\n@container(max-width:360px){.songHead{grid-template-columns:minmax(0,1fr) 93px}.albumTitle{font-size:12px}.songHead h2{font-size:22px}.songHead .meta{gap:4px 7px}.songHead .meta span{display:block}.songHead .pills{display:grid;justify-items:start}.songHead .pills button{padding:2px 6px;text-align:left}}\n@media(max-width:760px){#layout{grid-template-columns:1fr}aside{position:static;max-height:345px}#toList{display:inline-block;float:right}header{margin-bottom:10px}.row{padding-block:8px}nav button{font-size:13px;padding:5px 9px}#story{padding:14px}header svg{display:none}}\n@media(max-width:760px){aside{max-height:380px}.find{padding:11px;gap:6px}.find select{padding:6px 8px}#toList{float:none;margin-top:6px;padding:2px 0}}\n[hidden]{display:none!important}\n.modes{display:flex;padding:4px;background:var(--soft);border-radius:13px;gap:3px;align-items:center}\n.modes a{display:flex;align-items:center;gap:7px;padding:7px 14px;color:var(--sea);font-size:14px;font-weight:600;text-decoration:none;border-radius:10px}\n.modes a[aria-current=page]{background:var(--sea);color:var(--paper)}\n.modes svg{width:17px;height:17px;margin:0}\n.modes a:hover:not([aria-current=page]){background:var(--paper)}\n.shelfTools{display:flex;align-items:center;gap:9px;flex-wrap:wrap;padding:14px;border:1px solid var(--line);border-radius:16px;background:var(--paper)}\n.shelfTools input{background:var(--bg);min-width:0;flex:1 1 240px}\n.shelfTools select{padding:9px 11px}\n#shelfCaption{display:flex;align-items:center;justify-content:space-between;margin:18px 0 12px;gap:10px;flex-wrap:wrap}\n#shelfCount{color:var(--sea);font-size:16px;font-weight:650}\n#shelfGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(177px,1fr));gap:27px 21px;align-items:start}\n.sleeve{min-width:0;color:var(--ink);text-decoration:none;display:block;border-radius:12px;scroll-margin:30px}\n.sleeve:hover{text-decoration:none;color:var(--sea)}\n.sleeve .tile{display:block;position:relative;background:var(--paper);border-radius:12px;box-shadow:0 2px 4px #142e2712,0 6px 14px #142e2714;overflow:hidden}\n.tile img{display:block;width:100%;aspect-ratio:1;object-fit:contain}\n.tile i{position:absolute;bottom:7px;right:7px;max-width:calc(100% - 14px);font:600 11px/1.5 \"Segoe UI\",\"Microsoft YaHei UI\",sans-serif;background:#152321e8;color:#fff;border-radius:6px;padding:3px 7px}\n.sleeve:hover .tile,.sleeve:focus-visible .tile{outline:2px solid var(--sea);outline-offset:3px}\n.sleeve strong,.sleeve .nick{display:block;overflow-wrap:anywhere;line-height:1.45}\n.sleeve strong{font-size:16px;margin:11px 0 4px;font-weight:650}\n.sleeve .nick{font-size:14px;color:var(--sea);font-weight:600}\n.sleeve small{font-size:12px;margin-top:4px}\n.backLink{display:inline-block;font-size:14px;margin-bottom:14px;font-weight:600;text-decoration:none}\n.backLink:hover{text-decoration:underline}\n#record{max-width:1120px;margin:auto;overflow-wrap:anywhere}\n.recordGrid{display:grid;grid-template-columns:minmax(235px,35%) minmax(0,1fr);align-items:start;gap:clamp(20px,4vw,46px);padding:clamp(18px,3.4vw,42px);border:1px solid var(--line);background:var(--paper);border-radius:20px}\n.recordCover{min-width:0;position:sticky;top:18px}\n.recordCover .art{border-radius:13px}\n.recordCover .links{gap:6px;justify-content:center;margin-top:12px}\n.recordCover .link,.recordCover .edition{font-size:13px;padding:5px 9px}\n.edition[aria-pressed=true]{color:var(--sea);background:var(--soft);border-color:var(--sea)}\n.recordText h2{font-size:clamp(22px,2.4vw,32px);margin:10px 0}\n.recordText .nick{color:var(--sea);font-weight:650;margin-bottom:4px}\n.trackHeading{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-top:21px;padding-bottom:8px;border-bottom:1px solid var(--line)}\n.trackHeading h3{margin:0}\n.recordRow{display:grid;grid-template-columns:2.7em minmax(0,1fr) 14px;gap:10px;align-items:center;padding:11px 7px;color:var(--ink);text-decoration:none;border-bottom:1px solid var(--line)}\na.recordRow:hover{background:var(--soft);color:var(--sea);text-decoration:none;border-radius:7px}\n.recordRow .number{color:var(--sea);font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}\n.recordRow strong{font-size:15px;font-weight:600;display:block}\n.recordRow small{line-height:1.5;margin-top:1px}\n.recordRow .arrow{font-size:20px;color:var(--sea)}\n.recordRow.extra,.recordRow.extra .number{font-size:14px;color:var(--dim)}\n.recordRow.extra .badge{margin-right:8px}\n.trackNote{margin-top:12px}\n.discSide{font-weight:650;font-size:12px;color:var(--sea);background:var(--soft);padding:4px 9px;margin-top:12px;border-radius:6px}\n.recordCover .art img{max-height:57vh}\n@media(max-width:900px){#shelfGrid{grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:23px 16px}header{gap:12px}.modes{order:3}}\n@media(max-width:700px){\n .shelfTools{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px;padding:10px}\n .shelfTools input{grid-column:1/-1;width:100%}.shelfTools select{width:100%;padding:7px 8px}\n .shelfTools .fine{justify-self:end}\n #shelfCaption{margin:15px 0 10px;gap:4px}#shelfCaption small{font-size:12px}\n .modes{width:100%}.modes a{justify-content:center;flex:1;padding:7px 2px}\n .recordGrid{display:block;padding:16px}.recordCover{position:static;margin:0 auto 18px;max-width:370px}.recordCover .art{margin:auto;width:min(58vw,244px)}\n .recordCover .links{margin-top:8px}.recordRow{grid-template-columns:2em minmax(0,1fr) 12px;gap:6px;padding:10px 3px}\n .recordRow strong,.sleeve strong{font-size:14px}.sleeve .nick,.recordRow small{font-size:12px}\n}\n@media(max-width:505px){#shelfGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 13px}.sleeve strong{margin-top:8px}.tile i{font-size:10px}.sleeve small{font-size:11px}.shelfTools{grid-template-columns:minmax(0,1fr) minmax(0,36%)}.shelfTools select{padding:7px 6px}.recordCover .art{width:min(48vw,220px)}\n .albums header>div:last-child .link{display:none}.albums header>div:first-child{flex:1;min-width:0}.albums .modes{gap:3px}.albums #stats{font-size:12px}.albums header{gap:9px}\n}\n@media(max-width:505px){\n .albums header{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:3px 7px}\n .albums header>.identity,.albums header>.identity>div{display:contents}\n .albums .hasuCrest{grid-column:1;grid-row:1/3}\n .albums .identity h1{grid-column:2;grid-row:1}\n .albums .identity #stats{grid-column:2/-1;grid-row:2}\n .albums .modes{grid-column:1/-1;margin-top:6px}\n .albums header>div:last-child{grid-column:3;grid-row:1;gap:6px;font-size:12px}\n .albums #theme{padding:6px 9px}\n .identity #stats{text-wrap:balance;word-break:keep-all}\n}\n@media(max-width:370px){\n .albums header>div:last-child{grid-row:1/3;flex-direction:column}\n .albums .identity #stats{grid-column:2}\n}\nheader{gap:14px}\n.modes{order:3;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));width:100%}\n.modes a{justify-content:center;padding:8px 1px}\n.pills a,.memoryPerson{text-decoration:none}\n.pills a:hover,.memoryPerson:hover{text-decoration:underline}\n#discover{overflow-wrap:anywhere}\n.pageHeading{margin:18px 0 16px}\n.pageHeading h2{font-size:clamp(22px,2.1vw,29px);margin:0 0 5px}\n.pageHeading h3{margin:0 0 3px}\n.memberGrid,.units,.works,.memoryGrid,.posterGrid{display:grid;gap:15px}\n.memberGrid{grid-template-columns:repeat(7,minmax(0,1fr));margin-bottom:30px}\n.memberCard,.unitCard,.miniWork,.posterCard,.memoryCard,.personHead,.showGrid,.comparePage{\n border:1px solid var(--line);background:var(--paper);border-radius:15px;color:var(--ink);padding:16px;text-decoration:none;min-width:0}\n.memberCard{text-align:center;padding:16px 6px 13px}\n.portrait{height:auto;aspect-ratio:1;border-radius:50%;object-fit:contain;background:var(--soft);display:block}\n.memberCard .portrait{width:min(85%,112px);margin:0 auto 10px}\n.memberCard strong,.unitCard strong,.posterCard strong{display:block;font-size:15px;line-height:1.45}\n.memberCard small,.unitCard small{font-size:12px;margin-top:4px}\n.memberCard:hover,.unitCard:hover,.posterCard:hover,.miniWork:hover,.face:hover,.showTrack a:hover{border-color:var(--sea);color:var(--sea);text-decoration:none;background:var(--soft)}\n.units,.works{grid-template-columns:repeat(auto-fill,minmax(min(100%,265px),1fr))}\n.stack{display:flex;flex-wrap:wrap;margin:0 0 10px 8px}\n.stack img{width:43px;margin-left:-10px;border:2px solid var(--paper)}\n.personHead{display:flex;align-items:center;gap:20px;padding:22px}\n.personHead>.portrait{width:min(22vw,126px)}\n.personHead h2{margin-top:0;font-size:26px}\n.personHead .links{margin-top:8px}\n.tabRow,.toolRow,.faces,.showTrack,.showTrack a:first-child,.miniWork,.face{display:flex;align-items:center;gap:8px}\n.tabRow,.toolRow,.faces{flex-wrap:wrap;margin:14px 0}\n.toolRow{justify-content:space-between}.toolRow .tabRow{margin:0}\n.toolRow input{max-width:100%;min-width:0}\n.tabRow button,.versionStop button,.memoryCard .link,.personHead .link,.showGrid .link{font-size:13px;padding:5px 10px}\n.tabRow button{border-radius:24px}\n#discover button[aria-pressed=true]{background:var(--sea);color:var(--paper);border-color:var(--sea)}\n.miniWork{padding:10px;gap:13px}\n.miniWork img{width:58px;aspect-ratio:1;object-fit:contain;border-radius:8px;background:var(--bg)}\n.miniWork strong{display:block;line-height:1.45}.miniWork small{margin-top:3px}\n.face{gap:5px;color:var(--ink);text-decoration:none;font-size:13px;border:1px solid var(--line);border-radius:24px;padding:2px 9px 2px 2px}\n.face img{width:31px}\n.posterGrid{grid-template-columns:repeat(auto-fill,minmax(min(100%,282px),1fr));gap:19px}\n.posterCard{padding:0;overflow:hidden}\n.posterCard>div{padding:10px 15px 15px}\n.posterCard strong{font-size:16px;margin:5px 0}\n.posterCard small{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n.poster{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}\n.showGrid{display:grid;grid-template-columns:minmax(0,41%) minmax(0,1fr);gap:32px;padding:clamp(16px,3vw,36px)}\n.showGrid .poster{border-radius:10px;margin-bottom:8px}\n.showGrid h3{margin:16px 0 4px}\n.showGrid .trackHeading{margin-top:0}\n.showTrack{border-bottom:1px solid var(--line)}\n.showTrack a:first-child{flex:1;text-decoration:none;gap:12px;color:var(--ink);padding:12px 0}\n.showTrack .badge{flex:none}\n.memoryGrid{grid-template-columns:repeat(auto-fill,minmax(min(100%,348px),1fr));align-items:start}\n.memoryCard{padding:19px}\n.memoryCard .miniWork{border:none;padding:0;margin-bottom:12px}\n.memoryCard p{margin:10px 0;line-height:1.85}\n.memoryCard>small{margin-top:10px;font-size:12px}\n.memoryCard .links{margin:9px 0 0}\n.memoryPerson{font-size:13px;font-weight:600}\n.emptyPage{color:var(--dim);padding:32px 0;grid-column:1/-1}\n.comparePage{padding:clamp(15px,3vw,32px)}\n.comparePage h2{margin:0 auto 0 0;font-size:clamp(21px,2vw,28px)}\n.compareControls{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:9px;margin:20px 0 12px;scroll-margin-top:15px}\n.compareControls select{width:100%;font-size:14px;text-overflow:ellipsis}\n#delta{display:grid;grid-template-columns:1.35fr 1fr 1fr;gap:12px;margin-bottom:12px}\n#delta>div{padding:16px;border-radius:12px;background:var(--soft)}\n#delta>div:nth-child(2){background:var(--warm)}#delta>div:last-child{background:var(--pink)}\n#delta .face{background:var(--paper)}\n#delta .faces{margin:8px 0 0}\n.versionStop{display:grid;grid-template-columns:102px minmax(0,1fr) auto;gap:12px;align-items:start;border-top:1px solid var(--line);padding:16px 0}\n.versionStop .vDate,.versionStop a{color:var(--sea);font-size:13px}.versionStop .faces{margin:9px 0 4px}\n@media(max-width:1080px){.memberGrid{grid-template-columns:repeat(5,minmax(0,1fr))}.modes a{font-size:13px}}\n@media(max-width:850px){.modes{grid-template-columns:repeat(3,minmax(0,1fr))}.modes a{font-size:14px}.memberGrid{grid-template-columns:repeat(4,minmax(0,1fr))}.versionStop{grid-template-columns:minmax(0,1fr) auto}.versionStop .vDate{grid-column:1/-1}.showGrid{grid-template-columns:minmax(0,1fr);gap:16px}.showGrid .poster{max-width:480px}#delta{grid-template-columns:repeat(2,minmax(0,1fr))}#delta>div:first-child{grid-column:1/-1}}\n@media(max-width:600px){.modes a{font-size:13px;padding:7px 0}.modes svg{display:none}.memberGrid{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.memberCard strong{font-size:13px}.memberCard small{font-size:11px}.personHead{padding:13px;gap:10px}.personHead h2{font-size:21px}.personHead .link,.showGrid .link{font-size:12px;padding:4px 7px}.posterGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.posterCard>div{padding:8px}.posterCard small{font-size:11px}.posterCard strong{font-size:13px}.showTrack a:first-child{gap:6px;font-size:14px}.showTrack .badge{padding:2px 5px;font-size:11px}.compareControls{grid-template-columns:minmax(0,1fr) auto}.compareControls #swap{grid-column:2;grid-row:1/3}.compareControls select{font-size:12px}.versionStop{display:flex;flex-direction:column;gap:6px}.faces{gap:5px}#delta>div{padding:9px}#delta{gap:6px;font-size:13px}.face img{width:25px}.face{font-size:12px}.toolRow input{width:100%}#discover .shelfTools{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}#discover .shelfTools input{grid-row:1}.tabRow{gap:5px}.tabRow button{padding:4px 8px}}\n\n.modes{grid-template-columns:repeat(9,minmax(0,1fr))}\n#discover .toolRow>.pageHeading{margin:0;flex:1 1 65%}\n#discover select,.graphBar label,.calendarBar label{max-width:100%;min-width:0}\n.graphBar,.calendarBar,.monthTabs,.proof,.photoFoot{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\n.calendarBar,.graphBar{background:var(--paper);border:1px solid var(--line);border-radius:15px;padding:14px 18px;gap:16px}\n.graphBar select{margin-left:8px;width:min(310px,60vw)}\n.graphBar a,.monthTabs a,.proof a,.photoFoot a{text-decoration:none}\n.graphBar a,.monthTabs a{padding:5px 10px;border-radius:10px;font-size:14px}\n.graphBar a:hover,.monthTabs a:hover{background:var(--soft)}\n.relationTree{display:grid;grid-template-columns:minmax(0,36%) minmax(0,64%);align-items:start;margin:22px 0 28px}\n.rootSong,.branch,.chapterBlock,.dateBody,.photoTile,.outfit{border:1px solid var(--line);border-radius:16px;background:var(--paper);min-width:0}\n.rootSong{overflow:hidden}\n.focusArt{position:relative;margin-bottom:27px}\n.focusArt>img:first-child{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}\n.focusCover{position:absolute;width:23%;right:6%;bottom:-24px;border:4px solid var(--paper);border-radius:12px;box-shadow:0 3px 12px #12281822}\n.rootCaption{padding:0 6% 6%}\n.rootCaption h2{font-size:clamp(23px,2.1vw,33px)}\n.rootCaption p,.branch p,.chapter p{line-height:1.85;margin:11px 0}\n.branches{padding-left:clamp(22px,4vw,65px);position:relative;display:grid;gap:14px;--gap:clamp(22px,4vw,65px)}\n.branch{padding:16px 21px;position:relative}\n.branch:before{content:'';position:absolute;left:calc(-.5 * var(--gap) - 1px);width:calc(.5 * var(--gap));height:calc(100% + 16px);top:42px;border-left:2px solid var(--line);border-top:2px solid var(--line)}\n.branch:first-child:after{content:'';position:absolute;top:42px;left:calc(-1 * var(--gap) - 1px);width:calc(.5 * var(--gap));border-top:2px solid var(--line)}\n.branch:last-child:before{height:0}\n.branchTitle{display:flex;gap:13px;align-items:center;text-decoration:none}\n.branchTitle img{width:55px;aspect-ratio:1;border-radius:8px}\n.branchTitle strong{font-size:18px;margin-top:3px;display:block}\n.proof{font-size:13px;gap:5px 14px}\n.proof .link,.wardrobeNote .link{padding:0;background:none;border:0}\n.proof a:hover,.photoFoot a:hover{text-decoration:underline}\n#edgeList{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 32px}\n.edgeRow{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-top:1px solid var(--line);padding:12px 0;gap:10px;font-size:14px}\n.edgeRow a:first-child{text-align:right}\n.calendarBar,.photoFoot{justify-content:space-between}\n.calendarBar .link{font-size:14px}\n.monthTabs{margin:16px 0;justify-content:space-evenly;gap:3px}\n.monthTabs a[aria-current=date],#photoTabs [aria-pressed=true]{color:var(--paper);background:var(--sea)}\n.calendarGrid{display:grid;grid-template-columns:minmax(0,40%) minmax(0,1fr);gap:clamp(18px,3.5vw,52px);align-items:start}\n.chapterBlock{padding:clamp(16px,2.3vw,32px);background:var(--soft);border:0}\n.chapterBlock h2{margin:2px 0 14px}\n.chapterBlock>small:last-child{margin-top:13px}\n.chapter{padding-top:14px;margin-top:12px;border-top:1px solid var(--line)}\n.cueList>div{padding:6px 12px;background:var(--paper);border-radius:9px;margin:6px 0}\n.dated{display:grid;grid-template-columns:78px minmax(0,1fr);gap:10px;position:relative;margin:14px 0}\n.dated:before{content:'';position:absolute;top:55px;bottom:-14px;left:38px;border-left:2px solid var(--line)}\n.dated:last-of-type:before{display:none}\n.when{text-align:center;color:var(--sea);font-variant-numeric:tabular-nums}\n.when strong{display:block}\n.dateBody{display:flex;align-items:flex-start;gap:16px;padding:16px}\n.dateBody img{width:clamp(62px,7vw,105px);border-radius:8px}\n.dateBody .showThumb{width:28%}\n.dateBody p,.outfit p,#wmSchedule p{margin:6px 0;font-size:14px}\n.limitNote,.wardrobeNote{padding:10px 0}\n.wardrobeNote{font-size:14px;color:var(--dim)}\n.photoGrid,.wardrobeGrid,.filmStrip{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,265px),1fr));margin-bottom:22px}\n.wardrobeGrid{grid-template-columns:repeat(auto-fill,minmax(min(100%,385px),1fr))}\n.picture{border:none;padding:0;display:block;text-align:left;width:100%;min-width:0;border-radius:13px;overflow:hidden}\n.picture img{width:100%;display:block;height:auto;aspect-ratio:840/544;object-fit:contain;background:var(--soft)}\n.picture img[src*=\"stage\"]{aspect-ratio:16/9}\n.picture small{padding:9px 12px 3px}\n.picture:hover small{color:var(--sea)}\n.photoTile{overflow:hidden}\n.photoFoot{padding:2px 12px 12px;gap:6px;font-size:14px}\n.photoFoot a:first-child{font-weight:650}\n.photoFoot a:last-child{font-size:12px;color:var(--dim)}\n.outfit{padding:16px}\n.costumePhotos{display:flex;gap:6px;align-items:start;margin:12px 0}\n.costumePhotos button{border:0;padding:0;text-align:left;flex:1;min-width:0;overflow-wrap:anywhere}\n.costumePhotos img{width:100%;border-radius:7px;aspect-ratio:16/9;display:block;margin-bottom:4px}\n.outfit details{font-size:14px}\n.wardrobeGrid{align-items:start}\n.outfit>.proof{justify-content:space-between;align-items:baseline}\n.outfit>.proof a:first-child{font-size:15px;font-weight:650}\n.outfit>.proof a:last-child:not(:first-child){margin-left:auto}\n.suitSet{border-top:1px solid var(--line);padding-top:10px}\n.suitSet summary>span:first-child{margin-left:6px;font-weight:400;color:var(--dim);font-size:13px}\n.suitSample{margin-top:8px;border-radius:10px;background:linear-gradient(115deg,var(--soft),var(--bg));display:flex;gap:2px;align-items:center;justify-content:space-evenly;padding:7px 4px}\n.suitSample img{height:auto;aspect-ratio:3/5;width:min(17%,65px);min-width:0}\n.suitSample b{font-size:12px;padding:0 3px}\n.suitSet[open] .suitSample{display:none}\n.suitRoster{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,90px),1fr));gap:8px;margin-top:10px}\n.suitRoster button{padding:8px 4px 6px;display:grid;gap:5px;justify-items:center;align-content:end;min-width:0;background:linear-gradient(var(--soft),var(--paper));font-size:13px;font-weight:600;max-width:185px}\n.suitRoster img{width:100%;height:auto;max-height:255px;object-fit:contain}\n.wardrobeGrid>.outfit:only-child{grid-column:1/-1;padding:clamp(12px,2vw,24px)}\n.outfit:only-child .suitRoster{grid-template-columns:repeat(auto-fit,minmax(min(100%,116px),1fr))}\n#suitViewer{width:min(760px,94vw);max-height:94dvh;padding:16px}\n#suitViewer .flex button{flex-shrink:0}\n#suitViews{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 0}\n#suitViews figure{background:linear-gradient(145deg,var(--soft),var(--bg));margin:0;border-radius:13px;text-align:center;padding:10px 4px 4px}\n#suitViews img{width:100%;height:min(57dvh,70vw,540px);margin:0;object-fit:contain}\n#suitViews figcaption{font-size:13px;margin:5px 0;color:var(--dim)}\n#suitActions{display:flex;flex-wrap:wrap;gap:9px;align-items:center;justify-content:center;font-size:14px}\n#suitActions:empty{display:none}\n#suitCredit{text-align:center;margin-top:12px;line-height:1.85}\n#suitCredit code{font-size:12px}\n#suitCredit .link{background:none;border:0;padding:0}\n@media(max-width:560px){\n .suitRoster,.outfit:only-child .suitRoster{grid-template-columns:repeat(auto-fit,minmax(min(100%,76px),1fr));gap:6px}\n #suitTitle{font-size:15px}#suitViewer{padding:12px}#suitViewer button{padding:6px 9px;font-size:13px}\n}\n.filmStrip{grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));align-items:start;gap:9px;margin-bottom:0}\n.filmStrip .picture{max-width:320px}\n.filmStrip small{padding:6px 0;font-size:12px}\n.songPhotos>.flex{justify-content:space-between;margin-bottom:8px}\n.songPhotos h3{margin:0}\n.songPhotos a{font-size:14px}\n#artViewer:has([data-photo]){width:min(960px,94vw)}\n@media(max-width:1000px){.modes{grid-template-columns:repeat(3,minmax(0,1fr))}.modes a{padding:5px 1px}.graphBar{gap:6px}.calendarGrid{gap:18px}.dateBody{display:block}.dateBody img{float:right;margin-left:10px}#edgeList{grid-template-columns:1fr}}\n@media(max-width:760px){\n .calendarGrid,.relationTree{grid-template-columns:100%}\n .branches{margin-top:16px;padding-left:18px;--gap:36px}\n .branch:first-child:after{left:-19px;top:-17px;height:61px;border-left:2px solid var(--line);border-top:0}\n .branch{padding:12px}.branchTitle strong{font-size:16px}\n .calendarBar,.graphBar{padding:10px}.calendarBar select,.calendarBar .link,.graphBar select{font-size:13px;padding:6px}\n .graphBar label{width:100%}.graphBar select{display:block;width:100%;margin:4px 0 0}\n .dated{grid-template-columns:58px minmax(0,1fr);gap:5px}.when{font-size:13px}.when .badge{font-size:10px;padding:2px 4px}.dated:before{left:29px}.dateBody{padding:12px}.dateBody h3{font-size:15px}\n .monthTabs{display:grid;grid-template-columns:repeat(6,1fr)}.monthTabs a{text-align:center;padding:5px 1px}\n .photoGrid,.filmStrip{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}\n .photoFoot,.picture small{font-size:12px;padding:6px 8px}.photoFoot{padding-top:0}.edgeRow{font-size:13px}\n .graphBar a{font-size:13px;padding:4px 6px}#discover .toolRow>.pageHeading{flex-basis:100%}\n}\n\n.modes{grid-template-columns:repeat(10,minmax(0,1fr))}\n.longRead,.namesRead,.bloomRead{display:block;width:fit-content;max-width:100%;font-size:14px;line-height:1.55;margin-top:6px;color:var(--rose);font-weight:600;text-decoration:none}\n@media(max-width:505px){.albums .identity .longRead{grid-column:2/-1;grid-row:3;font-size:12px;margin:0}.albums .identity .namesRead{grid-column:2/-1;grid-row:4;font-size:12px;margin:0}.albums .identity .bloomRead{grid-column:2/-1;grid-row:5;font-size:12px;margin:0}.albums .hasuCrest{grid-row:1/6}}\n.arcTabs,.arcTools,.arcNav,.arcSources,.arcFace,.arcListen{display:flex;align-items:center;flex-wrap:wrap;gap:8px}\n.arcTabs{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));padding:6px;background:var(--soft);border-radius:15px}\n.arcTabs a{font-weight:600;text-align:center;border-radius:10px;padding:8px 0;text-decoration:none;font-size:14px}\n.arcTabs a[aria-current=page],.arcTabs a:hover{background:var(--paper);box-shadow:0 1px 4px #112d2314}\n.arcTools{margin:6px 0 18px}\n.arcTools input{flex:1;min-width:120px}\n.arcTools select,.arcTools input{max-width:100%;min-width:0}\n.arcTools strong{font-size:13px;color:var(--dim)}\n.arcFocus{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:16px 0 10px;border-left:4px solid var(--sea);padding-left:12px;font-size:17px}\n.arcFocus+small{display:block;margin-bottom:16px}\n.arcTools[hidden]{display:none}\n.arcGrid.arcSingle{grid-template-columns:minmax(0,840px)}\nfooter .signature{margin-top:7px;letter-spacing:.03em}\nfooter .signature strong{font-weight:650;color:var(--sea)}\n.arcGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}\n.arcBlock,.arcLog section{min-width:0;border:1px solid var(--line);padding:20px;background:var(--paper);border-radius:18px}\n.arcBlock h3,.arcShort h3{font-size:18px;margin:10px 0 3px}\n.arcBlock small,.arcBlock summary,.arcShort p{display:block;color:var(--dim);font-size:14px}\n.arcBlock summary{display:list-item;color:var(--sea);cursor:pointer;font-weight:bold}\n.arcBlock p,.arcShort p,.arcLog p{margin:9px 0}\n.arcBlock .badge,.arcShort .badge{white-space:normal;overflow-wrap:anywhere}\n.arcImages{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.arcImages .picture small{padding:4px 0;font-size:12px}\n.arcListen{margin:12px 0;gap:5px}\n.arcListen button{font-size:13px;padding:5px 8px;border-radius:8px}\n#arcPlayer{width:100%;max-width:100%;height:40px;margin-bottom:8px}\n.arcSources{gap:4px 13px}\n.arcNav,.arcSources,.arcBlock>.arcLink{margin-top:10px}\n.arcSources .link,.arcWhen .link{padding:0;border:0;background:none;font-weight:500}\n.arcLink{display:inline-block;text-decoration:none;border:1px solid var(--line);background:var(--paper);border-radius:8px;padding:4px 9px;font-weight:600;font-size:13px}\n.arcLink:hover{border-color:var(--sea)}\n.arcSources a,.arcWhen .link{font-size:13px}\n.arcSources .arcLink{padding:0;border:0}\n.arcWhen,.arcNote{padding:10px 0;border-top:1px solid var(--line)}\n.arcWhen>div:first-child{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:14px}\n.arcHead{display:flex;align-items:center;gap:13px;margin-bottom:14px}\n.arcHead strong{font-size:18px}\n.arcHead img{width:62px;height:62px;border-radius:10px;background:var(--soft)}\n.arcFace{font-weight:600}\n.arcFace img.portrait{width:39px;height:39px;border-radius:50%;object-fit:cover}\n.arcFace span{color:var(--rose)}\n.arcShort{padding:14px 0;border-top:1px solid var(--line)}\n.arcShort h3{margin-top:0}\n.arcShort .arcNav{margin-top:6px}\n.arcLog{max-width:820px;margin:25px auto}\n.arcLog section{margin-bottom:15px}\n.arcLog h3{color:var(--sea);margin:0 0 8px}\n#arcMore{text-align:center;margin:20px auto}\n@media(max-width:1190px){.modes{grid-template-columns:repeat(5,minmax(0,1fr))}.arcTabs{grid-template-columns:repeat(4,minmax(0,1fr))}}\n@media(max-width:850px){.arcGrid{grid-template-columns:1fr}.arcTools input{flex:1 1 100%}.arcTools select{flex:1 1 115px}.arcBlock{padding:15px}}\n@media(max-width:600px){.modes{grid-template-columns:repeat(3,minmax(0,1fr))}.modes a:last-child{grid-column:span 3}.arcTabs{gap:3px}.arcTabs a{font-size:12px;line-height:1.25;display:grid;align-items:center;min-height:45px;padding:4px}.arcSources .link{font-size:12px}.arcBlock h3{font-size:16px}.arcBlock{font-size:14px}.arcHead strong{font-size:16px}.arcNav{gap:6px}.arcFace{gap:5px}.arcFace img.portrait{width:30px;height:30px}.arcTools{gap:5px}.arcTools select{font-size:13px;padding:8px 5px}.arcTools button{font-size:13px}}\n.arcPassage{margin:.8em 0;padding:.65em 0 .1em;border-top:1px solid var(--line);overflow-wrap:anywhere}\n.arcPassage p{margin:.35em 0}\n.arcPassage .evGroup{margin-left:.35em}\n.arcPassage button[data-voice]{font-size:14px;margin:.45em 0;padding:.35em .7em}\n.arcPassage button[aria-pressed=true]{background:var(--sea);color:var(--paper)}\n.arcPassage audio{display:block;width:100%;max-width:330px}\n\n\n</style><main>\n<header><div class=\"identity\"><span class=\"hasuCrest\" aria-hidden=\"true\"></span>\n<div><h1>莲之空档案馆</h1><small id=\"stats\"></small><a class=\"longRead\" href=\"oracle.html\">世界观长读 Ⅱ　花帆、LLS 与 Elysion →</a><a class=\"namesRead\" href=\"names.html\">人物长读　从日野下同学，到花帆 →</a><a class=\"bloomRead\" href=\"bloom.html\">花帆篇　所有人都要绽放吗？ →</a></div></div>\n<div class=\"modes\" role=\"navigation\" aria-label=\"浏览方式\">\n<a id=\"songMode\" href=\"#songs\"><svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M3 5h14M3 10h14M3 15h14\"/></svg>按歌曲浏览</a>\n<a id=\"albumMode\" href=\"#albums\"><svg viewBox=\"0 0 20 20\" fill=\"currentColor\" aria-hidden=\"true\"><rect x=\"2\" y=\"2\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"11\" y=\"2\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"2\" y=\"11\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"11\" y=\"11\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>按专辑浏览</a>\n<a href=\"#members\" data-page=\"members\">成员与小队</a>\n<a href=\"#fes\" data-page=\"fes\">Fes×LIVE 演出</a>\n<a href=\"#versions\" data-page=\"versions\">版本对照</a>\n<a href=\"#memories\" data-page=\"memories\">歌曲回忆</a>\n<a href=\"#links\" data-page=\"links\">歌曲关系</a>\n<a href=\"#timeline\" data-page=\"timeline\">剧情时间轴</a>\n<a href=\"#gallery\" data-page=\"gallery\">卡面与舞台</a>\n<a href=\"#archive/cards\" data-page=\"archive\">歌曲档案</a>\n</div>\n<div class=\"flex\"><a href=\"#archive/log\">更新日志</a><button id=\"theme\" aria-label=\"切换深浅色\">◐</button></div></header>\n<div id=\"discover\" hidden></div>\n<div id=\"shelf\" hidden>\n<div class=\"shelfTools\">\n <input type=\"search\" id=\"albumQuery\" aria-label=\"搜索专辑\" placeholder=\"搜专辑名、中文简称、歌名或组合\" autocomplete=\"off\">\n <select id=\"albumType\" aria-label=\"唱片类别\">\n  <option value=\"main\">莲之空与联动发行</option><option value=\"专辑\">正规、迷你与特别专辑</option>\n  <option value=\"小队单曲\">小队单曲</option><option value=\"合发\">小队与洗牌合发</option><option value=\"全团单曲\">全团单曲</option>\n  <option value=\"毕业专辑\">毕业专辑</option><option value=\"电影音乐\">电影音乐</option><option value=\"数字发行\">数字发行</option>\n  <option value=\"跨企划\">跨企划</option><option value=\"原曲参考\">翻唱原曲参考</option><option value=\"all\">全部封面</option>\n </select>\n <select id=\"albumYear\" aria-label=\"发行年份\"><option value=\"\">全部年份</option></select>\n <select id=\"albumOrder\" aria-label=\"专辑排列顺序\"><option value=\"first\">从早到晚</option><option value=\"last\">从晚到早</option><option value=\"name\">按名称</option></select>\n <button type=\"button\" class=\"fine\" id=\"shelfReset\">重置筛选</button>\n</div>\n<div id=\"shelfCaption\"><span id=\"shelfCount\" aria-live=\"polite\"></span><small id=\"shelfHint\"></small></div>\n<div id=\"shelfGrid\"></div>\n</div>\n<div id=\"record\" hidden></div>\n<div id=\"songPane\">\n<a class=\"backLink\" id=\"backRecord\" hidden></a>\n<nav id=\"filters\" aria-label=\"筛选曲目\"></nav>\n<div id=\"layout\"><aside id=\"library\"><div class=\"find\">\n<input type=\"search\" id=\"q\" autocomplete=\"off\" placeholder=\"搜歌名、成员、故事、专辑简称或场次\" aria-label=\"曲库搜索\">\n<div class=\"flex\"><select id=\"group\" aria-label=\"组合筛选\"></select><select id=\"sort\" aria-label=\"排列顺序\"><option value=\"first\">发行从早到晚</option><option value=\"new\">发行从晚到早</option><option value=\"kana\">按读音</option></select></div>\n<select id=\"discFilter\" required aria-label=\"按唱片筛选\"></select>\n<select id=\"eventFilter\" required aria-label=\"按场次筛选\"></select>\n<div class=\"flex\"><small id=\"count\" aria-live=\"polite\"></small><button class=\"fine\" id=\"reset\">清除筛选</button></div>\n</div><div id=\"list\"></div></aside><article id=\"entry\"></article></div>\n</div>\n<footer><p class=\"signature\">整理 · <strong>Morphesius</strong></p></footer>\n</main>\n<dialog id=\"artViewer\" aria-labelledby=\"artTitle\"><div class=\"flex\"><h3 id=\"artTitle\"></h3><button id=\"closeArt\" aria-label=\"关闭大图\">关闭 ×</button></div><img id=\"artLarge\" alt=\"\"><small id=\"artCaption\"></small><div class=\"links\" id=\"artChoices\"></div></dialog>\n<dialog id=\"suitViewer\" aria-labelledby=\"suitTitle\"><div class=\"flex\"><h3 id=\"suitTitle\"></h3><button id=\"closeSuit\" aria-label=\"关闭服装预览\">关闭 ×</button></div><div id=\"suitViews\"></div><div id=\"suitActions\"></div><small id=\"suitCredit\"></small></dialog>\n\n</template><template id=\"layout-decoration\"><style>/* The paper, type and link treatment shared by all the reference rooms. */\n:root,.desk:root{--bg:#fcf9f2;--paper:#fffdf8;--ink:#193f36;--sea:#19594b;--rose:#994a5e;--soft:#e7f0eb;--line:#ddd9c9;--gold:#ae7c3b;--dim:#576f65;--pink:#f9e8eb;--warm:#f8eed9;--serif:\"Times New Roman\",\"Noto Serif SC\",\"Songti SC\",\"STSong\",SimSun,serif;color-scheme:light;scrollbar-color:#c5c1af var(--bg);scrollbar-width:thin}\nbody.desk{min-height:100vh;background:radial-gradient(ellipse 38vw 40vh at 0 0,#fbe9e493,transparent),var(--bg);background-attachment:fixed}\nbody.desk main{box-sizing:border-box;padding:clamp(18px,1.9vw,32px) 0 38px;margin:auto;width:min(92%,1540px);max-width:none}\nbody.desk main>header{display:none}\nmain>footer{margin:28px 0 0;text-align:center;font-size:13px}\nmain h2,main h3,dialog h3{font-family:var(--serif)}\na,button,input,select,summary{transition:color .18s,background-color .2s,border-color .22s,box-shadow .25s}\na{ text-decoration-color:#a8bfb4;text-underline-offset:.28em}\na:hover,summary:hover{color:var(--rose);text-decoration-color:currentColor}\nbutton,input,select,.link{border-radius:7px}\ninput[type=search]:focus,select:focus{border-color:#408977;box-shadow:0 0 0 3px #19594b13;outline:none}\n:focus-visible{outline:2px solid #ae5967;outline-offset:3px}\ndialog{border-color:#d7c6a5;border-radius:10px;padding:clamp(13px,1.9vw,28px);box-shadow:0 25px 100px #06251d4a}\ndialog::backdrop{background:#061f1cc7;backdrop-filter:blur(8px)}\ndialog[open]{animation:spring-paper .25s ease-out}\n@keyframes spring-paper{from{opacity:.2;transform:translateY(8px)}}\n@media(max-width:700px){body.desk main{width:93%;padding-top:14px}dialog{max-width:96vw}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition-duration:0s!important;animation:none!important;scroll-behavior:auto!important}}\n\n/* Full records, listening notes and the programme index */\n#songPane #filters{padding-bottom:14px;margin-bottom:18px;border-bottom:1px solid var(--line);gap:7px}\n#filters button{font-size:13px;padding:5px 12px}\n@media(min-width:1200px) and (max-width:1510px){\n #songPane #filters{gap:5px}\n #songPane #filters button{padding-inline:clamp(5px,calc(3.35vw - 37px),12px)}\n}\n#library .find{padding:16px 16px 11px;gap:10px;background:var(--paper);border-bottom:1px solid var(--line)}\n#library .find input,#library .find select{min-height:39px;font-size:14px;width:100%}\n#library .find #q{background:var(--bg);padding:9px 11px}\n#library .find #q::placeholder{font-size:13px;color:var(--dim)}\n#library .find #sort{width:auto}\n#library .find .flex{min-width:0}\n#library .find .flex:first-of-type{grid-template-columns:minmax(0,1fr) minmax(106px,40%)}\n#library #count{font-variant-numeric:tabular-nums}\n#library #reset{padding:5px 3px;white-space:nowrap;text-decoration:underline;text-underline-offset:4px;text-decoration-color:transparent}\n#library #reset:hover{color:var(--rose);text-decoration-color:currentColor}\n#library .find>select{color:var(--sea);background:var(--soft);padding-inline:10px}\n#library #list{min-height:110px;overscroll-behavior:auto}\n@media(min-width:761px) and (max-height:496px){#library{position:relative;max-height:500px;top:0}}\n@media(max-width:760px){\n #library .find{gap:6px;padding:11px 12px 6px}\n #library .find input,#library .find select{min-height:34px;font-size:13px}\n #songPane #filters{flex-wrap:nowrap;overflow-x:auto;padding-bottom:9px;margin-bottom:12px;scrollbar-width:thin}\n #filters button{white-space:nowrap;font-size:13px}\n #library .find #q::placeholder{font-size:12px}\n #library #list{min-height:115px}\n}\n@media(max-width:760px) and (max-height:565px){#songPane #library{max-height:395px}}\nhtml.dark.desk{--paper:#1d302c;--ink:#ecf5ee;--dim:#b2cbc2;--line:#39534a;--soft:#28453b;--sea:#9ce3c3;--rose:#ffc2d3;--bg:#152321;--gold:#edcd91;--pink:#50323e;--warm:#59421b;--brown:#ffdd87;color-scheme:dark}\nhtml.dark body.desk{background:var(--bg)}\nhtml.dark #list .row{border-color:var(--line)}\nhtml.dark #entry #musicbox,html.dark .asBox .row[aria-current=true]{background:#3b2c30;color:#ffe5ea}\nhtml.dark #musicbox h3,html.dark #musicbox .moment button{color:#ffd1d4}\nhtml.dark .boxLead{color:#173b34}\nhtml.dark .boxLead small{color:#893e55}\nhtml.dark #entry .version,html.dark #entry .ref{color:var(--ink)}\nhtml.dark.desk #discover{--aa-rule:var(--line);--aa-text:var(--dim);--aa-pink:var(--pink);--ax-rule:var(--line);--ax-tint:var(--pink);--ax-paper:var(--paper)}\nhtml.dark.desk #discover .ep-hero:not(.ep-stage),\nhtml.dark.desk #discover .aa-header:has(.aa-print),\nhtml.dark.desk #discover .ax-banner{background:linear-gradient(115deg,#1c342e,#254137 58%,#1f3632)}\nhtml.dark.desk #discover.ep-view :is(.ep-memory .ep-jump,.ep-eyebrow,.ep-select label,.versionStop .vDate),\nhtml.dark.desk #discover.ep-view #delta>div:nth-child(2)>strong{color:var(--gold)}\nhtml.dark.desk #discover :is(.arcLog p,.ax-banner>small){color:var(--dim)}\nhtml.dark.desk #discover :is(.arcBlock details,.cueList>div,.calendarGrid details,.limitNote,.graphBar a,.branch:hover){background:var(--soft)}\nhtml.dark.desk #discover :is(.rootCaption a:first-child,.rootCaption a:hover,.monthTabs a[aria-current=date],.arcListen button[aria-pressed=true]),\nhtml.dark.desk #discover #arcClear:hover,html.dark.desk #discover #arcMore button{color:var(--bg)}\nhtml.dark.desk #discover #photoWall .suitRoster button{background:var(--paper)}\nhtml.dark.desk #discover #photoWall .suitRoster button:hover{background:var(--soft)}\nhtml.dark.desk #suitViews figure{color:#193f36}\n.fileIntro,.fileTools,.fileIntro>div:first-child{display:flex;align-items:center;gap:16px}\n.fileIntro{justify-content:space-between}\n.fileIntro{padding:0 0 clamp(16px,1.6vw,28px)}\n.fileIntro>div:first-child{flex-direction:row-reverse;align-items:baseline}\n.fileIntro h2{font:700 clamp(26px,2.4vw,40px)/1.35 var(--serif);letter-spacing:.065em;margin:0}\n.fileIntro small,.recordText:before{font:700 12px/1.5 \"Times New Roman\",serif;letter-spacing:.17em;color:var(--rose)}\n#library,#entry,.recordGrid{box-shadow:0 7px 25px #66451b08;border-radius:12px}\n#library{max-height:calc(100vh - 32px);top:14px}\n#layout{grid-template-columns:minmax(323px,30%) minmax(0,1fr);gap:clamp(16px,2vw,32px)}\n.asBox .row[aria-current=true]{background:#fbeeea;color:#823949;box-shadow:inset 4px 0 #aa6074}\n#list .illustrated{display:grid;grid-template-columns:48px minmax(0,1fr);align-items:center;column-gap:13px;padding:12px 15px;border-color:#eae2d5}\n#list .illustrated img{width:48px;height:48px;object-fit:cover;border-radius:4px;grid-row:1/3;box-shadow:0 2px 6px #182f2721}\n#list .illustrated strong{line-height:1.35;overflow-wrap:anywhere;align-self:end}\n#list .illustrated small{align-self:start}\n#entry .songHead h2,.recordText h2{font-size:clamp(25px,4.6cqi,40px);letter-spacing:.02em}\n#entry h3,.recordText h3{font-size:clamp(18px,1.4vw,24px);letter-spacing:.05em}\n#entry h3:before,.recordText h3:before{content:'✦';font-size:.68em;color:var(--gold);margin-right:.7em;vertical-align:middle}\n#entry .toSong{padding:6px 14px;font-size:14px;display:inline-flex;align-items:center;text-decoration:none;border-radius:40px;background:var(--sea);color:var(--paper)}\n#entry .toSong:hover{background:var(--rose)}\n.boxLead{isolation:isolate;position:relative;margin:calc(-1 * clamp(16px,2.5vw,32px));margin-bottom:0;background:#f8ede6;overflow:hidden}\n.boxLead img,.boxLead:after{position:absolute;right:0;top:0;height:100%;width:61%;z-index:-1}\n.boxLead img{object-fit:cover;object-position:54% 24%}\n.boxLead:after{content:\"\";background:linear-gradient(90deg,#f8ede6 0%,#f8ede6de 18%,#f8ede600 55%)}\n.boxLead>div{width:62%;padding:clamp(18px,4.4cqi,46px);padding-right:0}\n.boxLead small{font:700 13px \"Times New Roman\",serif;letter-spacing:.14em;color:#893e55}\n.boxLead h2{margin:8px 0 16px;font-size:clamp(23px,4.8cqi,44px);text-shadow:0 1px 6px #fffaf3}\n.creditFold{border-block:1px solid var(--line);padding:6px 0;margin-top:20px}\n.creditFold[open]{padding-bottom:17px}\n.creditFold .songHead{margin-top:17px}\n@container(max-width:510px){.boxLead>div{width:60%}.boxLead:after{background:linear-gradient(90deg,#f8ede6 0%,#f8ede680 28%,transparent 64%)}.boxLead img{object-position:48% 24%}}\n.songHead .links .link{border:none;background:none;padding:4px;font-weight:500;text-decoration:underline}\n.songHead .links .primary{color:var(--sea)}\n#entry section{padding-top:24px;margin-top:27px}\n#entry #story,#entry #musicbox{padding:clamp(16px,3.4cqi,34px);border-radius:9px}\n#story p,#musicbox .moment{font-size:16px;line-height:2.05}\n#entry #musicbox{background:linear-gradient(128deg,#fbefe8,#fcf3ef 70%,#fbe5e5);border:1px solid #eed6c9}\n#musicbox h3,#musicbox .moment button{color:#8b4052}\n#musicbox .moment{margin:19px 0}\n#musicbox .moment button{border:1px solid #e1bfbb;border-radius:6px;padding:3px 12px;margin:0 10px 3px 0}\n#musicbox .moment button:hover,#musicbox .moment button[aria-pressed=true]{background:#8b4052;color:white}\n#musicbox .check{border-top:1px solid #dcc4b9;padding-top:14px}\n#musicbox .links{margin-top:1em}\n#entry summary{padding-block:5px}\n#entry .release{padding:18px 0}\n#frames #screen{border-radius:8px}\n#record{max-width:1250px}\n#record .recordGrid{padding:clamp(20px,3.4vw,60px);gap:clamp(24px,5vw,84px);border-radius:10px}\n.recordText:before{content:\"ALBUM RECORDS\";display:block;margin-bottom:12px}\n.recordText h2{font-size:clamp(25px,3vw,44px);margin:18px 0}\n.recordCover .art{box-shadow:0 10px 35px #30251b29;border-radius:3px}\n.recordCover .links{margin-top:20px}\n.recordText .trackHeading{border-color:var(--gold);margin:28px 0 0;padding-bottom:14px}\n.recordRow .number{font:italic 20px var(--serif);color:var(--rose)}\n@media(max-width:760px){\n #layout{display:flex;flex-direction:column;gap:16px}\n #library,#entry{width:100%}\n #library{position:static;max-height:min(470px,68vh)}\n #list .illustrated{padding:7px 13px;grid-template-columns:42px minmax(0,1fr)}\n #list .illustrated img{width:42px;height:42px}\n .fileIntro>div:first-child{flex-direction:column;gap:3px}\n .fileIntro h2{font-size:clamp(18px,5.6vw,25px)}\n .fileIntro small{font-size:10px}\n .fileTools a{display:none}\n #entry section{margin-top:18px}\n #record .recordGrid{padding:16px}\n #musicbox .moment button{display:block}\n}\n\n#discover.ep-view{\n --ep-tone:#689981;--ep-soft:color-mix(in srgb,var(--ep-tone) 14%,var(--paper));\n --ep-gap:clamp(14px,1.42vw,24px);--ep-pad:clamp(18px,2.5vw,42px);\n --ep-lift:0 7px 22px #293d3510;--ep-heading:clamp(27px,2.75vw,45px);\n --ep-serif:var(--serif,\"Noto Serif SC\",\"Songti SC\",\"SimSun\",serif);\n padding-bottom:35px\n}\n#discover.ep-view h2,#discover.ep-view h3{font-family:var(--ep-serif);letter-spacing:.045em}\n#discover.ep-view h3{font-size:clamp(18px,1.58vw,26px);line-height:1.45}\n#discover.ep-view .ep-eyebrow{display:flex;align-items:center;gap:12px;font:700 clamp(11px,.91vw,15px)/1.3 \"Times New Roman\",serif;letter-spacing:.19em;text-transform:uppercase;color:#886435}\n#discover.ep-view .ep-eyebrow:after{content:\"\";height:1px;width:42px;flex:none;background:currentColor;opacity:.55}\n#discover.ep-view .ep-hero,#discover.ep-view .personHead{\n position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;\n min-height:clamp(162px,13.9vw,225px);margin:0 0 var(--ep-gap);padding:clamp(21px,1.8vw,30px) var(--ep-pad);\n background:linear-gradient(110deg,#f2f6ee,#e3efe5);border:0;border-radius:14px;box-shadow:var(--ep-lift)\n}\n#discover.ep-view .backLink{margin:0 0 14px}\n#discover.ep-view .ep-hero h2,#discover.ep-view .personHead h2{margin:7px 0 6px;line-height:1.28;font-size:var(--ep-heading);color:inherit}\n#discover.ep-view .ep-copy{width:60%;min-width:0}\n#discover.ep-view .ep-hero small{font-size:clamp(13px,1.02vw,16px);line-height:1.7}\n#discover.ep-view .ep-art{\n position:absolute;inset:0 0 0 auto;z-index:-1;width:46%;height:100%;object-fit:cover;\n mask-image:linear-gradient(90deg,transparent,#0003 14%,#000 48%);pointer-events:none\n}\n#discover.ep-view .ep-jump{\n padding:6px 0;margin:6px 0 -4px;background:transparent;color:var(--sea);font-size:14px;\n font-weight:650;display:inline-flex;text-decoration:none;border:0;line-height:1.55\n}\n#discover.ep-view .ep-jump:hover{text-decoration:underline;text-underline-offset:4px}\n#discover.ep-view .ep-stage{background:linear-gradient(108deg,#102941 10%,#253d62 58%,#242448);color:#fffdf3}\n#discover.ep-view .ep-stage .ep-eyebrow,#discover.ep-view .ep-stage .ep-jump{color:#ffe4a8}\n#discover.ep-view .ep-stage small{color:#e3e9f2}\n#discover.ep-view .ep-stage .ep-art{width:53%;mask-image:linear-gradient(90deg,transparent,#0003 20%,#000 55%)}\n#discover.ep-view .ep-stage .ep-copy{width:50%}\n#discover.ep-view .ep-memory{background:linear-gradient(107deg,#fff4e7,#ecdac6)}\n#discover.ep-view .ep-memory .ep-jump{color:#844053}\n#discover.ep-view .ep-jackets{position:absolute;inset:0 0 0 auto;display:flex;align-items:center;justify-content:center;width:40%;z-index:-1}\n#discover.ep-view .ep-jackets img{display:block;height:76%;max-width:39%;object-fit:contain;aspect-ratio:1;border-radius:3px;box-shadow:0 7px 14px #172c2942;transform:rotate(-7deg)}\n#discover.ep-view .ep-jackets img+img{margin-left:-9%;transform:rotate(1deg)}\n#discover.ep-view .ep-jackets img:nth-child(3){transform:rotate(9deg)}\n#discover.ep-view .ep-hero:has(.ep-jackets){background:radial-gradient(ellipse at 80% 35%,#bddad04a,transparent 45%),linear-gradient(110deg,#fcf5e9,#ddede5)}\n#discover.ep-view .ep-hero:has(.ep-jackets img:only-child) .ep-jackets{width:28%}\n#discover.ep-view .ep-hero:has(.ep-jackets img:only-child) .ep-copy{width:72%}\n#discover.ep-view .ep-hero:has(.ep-jackets img:only-child) img{max-width:82%;transform:rotate(4deg)}\n#discover.ep-view .ep-hero.ep-plain .ep-copy{width:100%}\n#discover.ep-view .ep-hero.ep-plain,#discover.ep-view .personHead{\n background:linear-gradient(106deg,var(--paper),color-mix(in srgb,var(--ep-tone) 18%,var(--paper)))\n}\n#discover.ep-view .memberGrid{gap:clamp(11px,1.2vw,22px);grid-template-columns:repeat(7,minmax(0,1fr));margin:clamp(18px,2vw,30px) 0 clamp(30px,3vw,52px)}\n#discover.ep-view .memberCard,#discover.ep-view .unitCard,#discover.ep-view .miniWork,#discover.ep-view .posterCard,#discover.ep-view .memoryCard{\n color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:11px;min-width:0;\n transition:transform .24s,background .22s,box-shadow .24s,border-color .24s;text-decoration:none\n}\n#discover.ep-view .memberCard{display:flex;flex-direction:column;align-items:center;overflow:hidden;padding:0 0 15px;text-align:center;box-shadow:0 2px 10px #16362a07}\n#discover.ep-view .ep-frame{\n position:relative;display:grid;place-items:end center;width:100%;aspect-ratio:1.17;overflow:hidden;\n background:radial-gradient(circle at 69% 12%,#fffc,transparent 44%),linear-gradient(125deg,color-mix(in srgb,var(--ep-tone) 36%,white),color-mix(in srgb,var(--ep-tone) 17%,white));\n border-bottom:3px solid color-mix(in srgb,var(--ep-tone) 81%,white)\n}\n#discover.ep-view .ep-frame:before{content:\"\";position:absolute;inset:8% 6% -42%;border:1px solid #ffffffd1;border-radius:52% 52% 0 0}\n#discover.ep-view .ep-frame:after{content:\"✦\";position:absolute;top:5%;right:7%;color:var(--ep-tone);font-size:clamp(15px,1.45vw,24px)}\n#discover.ep-view .memberCard .portrait{position:relative;align-self:end;background:none;border-radius:0;width:84%;object-position:center bottom;margin:0}\n#discover.ep-view .memberCard strong{font:670 clamp(15px,1.16vw,20px)/1.5 var(--ep-serif);letter-spacing:.015em;margin:11px 8px 0;text-wrap:balance}\n#discover.ep-view .memberCard small{margin:auto 6px 0;padding-top:4px;font-size:clamp(12px,.85vw,14px);line-height:1.5;text-wrap:balance}\n#discover.ep-view .memberGrid + .pageHeading{scroll-margin-top:14px;display:flex;align-items:baseline;flex-wrap:wrap;gap:5px 18px;border-bottom:1px solid var(--line);padding:0 0 12px}\n#discover.ep-view .units{grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--ep-gap)}\n#discover.ep-view .unitCard{display:flex;flex-direction:column;align-items:flex-start;gap:4px;background:linear-gradient(115deg,var(--paper),color-mix(in srgb,var(--ep-tone) 10%,var(--paper)));padding:18px 20px;box-shadow:0 2px 8px #29452d05}\n#discover.ep-view .unitCard strong{font-size:clamp(15px,1.16vw,19px);margin-top:auto}\n#discover.ep-view .unitCard small{margin:0;font-size:13px}\n#discover.ep-view .stack{margin-bottom:8px;row-gap:3px;max-width:100%}\n#discover.ep-view .stack .portrait{width:clamp(38px,3.4vw,53px);background:#eff1eb}\n#discover.ep-view .personHead{gap:clamp(16px,2.3vw,39px);min-height:clamp(193px,16vw,256px)}\n#discover.ep-view .personHead>.portrait{width:clamp(114px,11vw,172px);border:4px solid var(--paper);background:color-mix(in srgb,var(--ep-tone) 28%,white);box-shadow:0 0 0 1px color-mix(in srgb,var(--ep-tone) 90%,white),var(--ep-lift)}\n#discover.ep-view .personHead>div{width:46%;min-width:0}\n#discover.ep-view .personHead .ep-art{width:43%}\n#discover.ep-view .personHead .links{margin-top:14px}\n#discover.ep-view .personHead .link{padding:7px 12px}\n#discover.ep-view .personHead+.links{margin:var(--ep-gap) 0}\n#discover.ep-view .personHead+.links:not(:empty):before{content:\"小队与组合\";font-weight:650;letter-spacing:.05em;margin-right:8px}\n#discover.ep-view .personHead+.links .link{border-radius:5px;padding:6px 12px}\n#discover.ep-view .tabRow{display:flex;gap:6px;padding:8px 0 14px;border-bottom:1px solid var(--line);margin:12px 0 var(--ep-gap)}\n#discover.ep-view .tabRow button{font-size:14px;padding:8px 15px;border-radius:7px;background:transparent;border:1px solid transparent;color:var(--dim);font-weight:550;line-height:1.5;min-width:0;overflow-wrap:anywhere;max-width:100%}\n#discover.ep-view .tabRow button:is(:hover,:focus-visible){color:var(--sea);background:var(--soft)}\n#discover.ep-view .tabRow button[aria-pressed=true]{background:var(--sea);color:var(--paper);border-color:var(--sea)}\n#discover.ep-view #teamSongs>.faces{margin:0 0 22px}\n#discover.ep-view .works{grid-template-columns:repeat(auto-fill,minmax(min(100%,285px),1fr));gap:clamp(11px,1.12vw,19px)}\n#discover.ep-view .miniWork{padding:11px;gap:14px;align-items:center}\n#discover.ep-view .miniWork>span{min-width:0}\n#discover.ep-view .miniWork img{flex:none;width:clamp(62px,5.15vw,78px);border-radius:5px;box-shadow:0 3px 8px #1a302820}\n#discover.ep-view .miniWork strong{font-size:clamp(15px,1.12vw,18px);line-height:1.45}\n#discover.ep-view .miniWork small{line-height:1.5;margin-top:5px}\nhtml[data-view=versions] #discover.ep-view .works .miniWork small{text-wrap:balance}\n#discover.ep-view .face{min-width:0;gap:7px;background:var(--paper);padding:2px 11px 2px 3px;text-decoration:none}\n#discover.ep-view .face .portrait{width:32px}\n#discover.ep-view .toolRow{margin:18px 0;gap:12px;min-width:0}\n#discover.ep-view .toolRow .tabRow{margin:0;padding:0;border:0}\n#discover.ep-view .toolRow input{flex:0 1 330px;font-size:14px;padding:9px 14px}\n#discover.ep-view #versionQ{flex:1 1 300px;max-width:min(100%,600px)}\n#discover.ep-view .posterGrid{grid-template-columns:repeat(auto-fill,minmax(min(100%,282px),1fr));gap:clamp(17px,1.7vw,30px)}\n#discover.ep-view .posterCard{overflow:hidden;box-shadow:0 3px 12px #192a210d}\n#discover.ep-view .posterCard .poster{border-radius:0}\n#discover.ep-view .posterCard>div{padding:14px 17px 19px}\n#discover.ep-view .posterCard small{white-space:normal;overflow:visible;text-overflow:clip;line-height:1.55}\n#discover.ep-view .posterCard small:first-child{color:var(--rose);font-size:13px;letter-spacing:.07em;font-variant-numeric:tabular-nums}\n#discover.ep-view .posterCard strong{font:650 clamp(17px,1.33vw,21px)/1.55 var(--ep-serif);margin:4px 0 7px}\n#discover.ep-view .showGrid{background:none;padding:0;border:0;grid-template-columns:minmax(0,.88fr) minmax(0,1.12fr);gap:clamp(30px,4.5vw,76px);align-items:start}\n#discover.ep-view .showGrid>div{min-width:0}\n#discover.ep-view .showGrid>div:first-child{position:sticky;top:20px;padding:15px 0}\n#discover.ep-view .showGrid>div:first-child .poster{width:100%;max-width:none;box-shadow:0 9px 24px #1e352624}\n#discover.ep-view .showGrid .pageHeading{margin:14px 0 10px}\n#discover.ep-view .showGrid .pageHeading h2{font-size:var(--ep-heading);margin:8px 0}\n#discover.ep-view .showGrid .pageHeading small{font-size:15px}\n#discover.ep-view .showGrid .pageHeading+p{font-size:14px;color:var(--sea);margin-bottom:6px}\n#discover.ep-view .showGrid .trackHeading{margin-top:20px;border-bottom:1px solid #90a59a;display:flex;gap:8px;align-items:baseline;justify-content:space-between;flex-wrap:wrap;padding-bottom:10px}\n#discover.ep-view .showGrid .trackHeading h3{margin:0}\n#discover.ep-view .showGrid .links{margin:14px 0}\n#discover.ep-view .showGrid .links a:not(.link){font-weight:600}\n#discover.ep-view .showGrid .link{font-size:14px;padding:7px 12px}\n#discover.ep-view .showTrack{min-width:0;gap:10px}\n#discover.ep-view .showTrack>a:first-child{padding:15px 4px;min-width:0;gap:12px}\n#discover.ep-view .showTrack>a:first-child strong{font-size:clamp(15px,1.18vw,18px)}\n#discover.ep-view .showTrack>a:first-child .badge{border-radius:5px;font-variant-numeric:tabular-nums;text-align:center;min-width:64px;max-width:35%;padding:4px 8px}\n#discover.ep-view .showTrack>a:first-child small{margin-top:4px;line-height:1.5}\n#discover.ep-view .showTrack .link{flex:none;padding:5px 9px;font-size:13px}\n#discover.ep-view .comparePage{border:0;background:none;padding:0;min-width:0}\n#discover.ep-view .comparePage>.flex{gap:12px 20px;align-items:center}\n#discover.ep-view .comparePage>.flex>img{width:clamp(73px,7.5vw,126px);aspect-ratio:1;object-fit:contain;box-shadow:0 4px 10px #18271c28;border-radius:6px}\n#discover.ep-view .ep-title{flex:1 1 42%;min-width:0}\n#discover.ep-view .ep-title h2{font-size:clamp(22px,2.33vw,38px);margin:5px 0 0}\n#discover.ep-view .compareControls{display:grid;grid-template-columns:minmax(0,1fr) 48px minmax(0,1fr);padding:clamp(16px,1.6vw,26px);background:var(--paper);border:1px solid var(--line);gap:16px;align-items:start;margin:24px 0 var(--ep-gap);border-radius:12px;scroll-margin-top:16px}\n#discover.ep-view .ep-select{display:grid;grid-template-columns:minmax(0,1fr);gap:9px}\n#discover.ep-view .ep-select label{font-size:15px;font-weight:650;color:#865a2a}\n#discover.ep-view .ep-select:last-child label{color:var(--rose)}\n#discover.ep-view .ep-select select{height:46px;cursor:pointer;max-width:100%;padding-inline:12px;background:var(--bg);font-size:15px}\n#discover.ep-view .ep-select small{line-height:1.55}\n#discover.ep-view #swap{height:46px;width:46px;margin-top:34px;display:grid;place-items:center;padding:0;line-height:1;font-size:23px;background:var(--soft);border-radius:50%;color:var(--sea)}\n#discover.ep-view #swap:hover{background:var(--sea);color:var(--paper)}\n#discover.ep-view #delta{gap:var(--ep-gap)}\n#discover.ep-view #delta>div{padding:clamp(15px,1.45vw,24px);min-width:0;border-radius:11px}\n#discover.ep-view #delta>div>strong{display:block;font-size:16px;letter-spacing:.025em;margin-bottom:10px}\n#discover.ep-view #delta>div:nth-child(2)>strong{color:#81572c}\n#discover.ep-view #delta>div:nth-child(3)>strong{color:var(--rose)}\n#discover.ep-view #delta>div>small{font-size:14px}\n#discover.ep-view .comparePage>.pageHeading{margin-top:32px}\n#discover.ep-view .versionStop{grid-template-columns:114px minmax(0,1fr) 145px;gap:18px;padding:22px 6px;position:relative}\n#discover.ep-view .versionStop .vDate{padding-top:3px;letter-spacing:.03em;font:15px/1.4 Georgia,var(--ep-serif);color:#875a2f}\n#discover.ep-view .versionStop>div:nth-child(2)>strong{display:block;font-size:17px;line-height:1.55;margin-bottom:4px}\n#discover.ep-view .versionStop .flex{margin-top:0;justify-content:flex-end}\n#discover.ep-view .versionStop button{padding:7px 14px}\n#discover.ep-view .versionStop .faces{margin:10px 0}\n#discover.ep-view .versionStop a:not(.face){font-size:14px;font-weight:600}\n#discover.ep-view .versionStop button[data-left][aria-pressed=true]{background:#80552a;border-color:#80552a}\n#discover.ep-view .versionStop button[data-right][aria-pressed=true]{background:var(--rose);border-color:var(--rose)}\n#discover.ep-view .shelfTools{display:flex;flex-wrap:wrap;align-items:center;gap:10px;border-radius:10px;padding:13px}\n#discover.ep-view .shelfTools select{flex:1 1 135px;width:100%;max-width:235px;height:44px;font-size:14px;text-overflow:ellipsis}\n#discover.ep-view .shelfTools input{flex:2 1 212px;max-width:100%;width:100%;height:44px;font-size:14px}\n#discover.ep-view .shelfTools button{font-size:14px;min-height:40px}\n#discover.ep-view #memCount{font-size:16px;font-weight:650;letter-spacing:.03em}\n#discover.ep-view .memoryGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--ep-gap);align-items:stretch}\n#discover.ep-view .memoryGrid>.memoryCard:only-child{grid-column:1/-1;max-width:880px;width:100%;justify-self:center;padding:clamp(17px,2.6vw,45px)}\n#discover.ep-view .memoryGrid>.memoryCard:only-child p{font-size:clamp(16px,1.17vw,18px);line-height:2}\n@media(min-width:1100px){\n #discover.ep-view .memoryGrid:has(.memoryCard:nth-child(2):last-child){grid-template-columns:repeat(2,minmax(0,1fr))}\n}\n#discover.ep-view .memoryCard{display:flex;align-items:flex-start;flex-direction:column;box-shadow:0 3px 11px #18302208;padding:clamp(17px,1.6vw,26px);overflow-wrap:anywhere}\n#discover.ep-view .memoryCard .miniWork{border:0;padding:0 0 14px;border-bottom:1px solid var(--line);border-radius:0;width:100%;margin:0 0 14px;background:none}\n#discover.ep-view .memoryCard .miniWork strong{font:650 clamp(17px,1.28vw,21px)/1.4 var(--ep-serif)}\n#discover.ep-view .memoryCard .miniWork small{font-size:14px}\n#discover.ep-view .memoryCard .miniWork:hover{color:var(--sea);text-decoration:underline;text-underline-offset:3px}\n#discover.ep-view .memoryCard>p{margin:9px 0 18px;line-height:1.88;font-size:clamp(15px,1.045vw,17px)}\n#discover.ep-view .memoryCard>.flex{margin-top:auto;gap:6px}\n#discover.ep-view .memoryPerson{color:var(--sea);padding:3px 9px;border-radius:5px;font-weight:500;background:var(--soft)}\n#discover.ep-view .memoryPerson:hover{background:var(--sea);color:var(--paper);text-decoration:none}\n#discover.ep-view .memoryCard>small{margin-top:13px;font-size:13px;line-height:1.65}\n#discover.ep-view .memoryCard .links:not(:empty){width:100%;margin:13px 0 0}\n#discover.ep-view .memoryCard .link{font-size:13px;border-radius:6px;padding:6px 10px}\n#discover.ep-view .memoryCard :is(p,.badge,.links,small,.flex){min-width:0;max-width:100%;overflow-wrap:anywhere}\n@media(hover:hover){\n #discover.ep-view :is(.memberCard,.unitCard,.posterCard,.works .miniWork):hover{transform:translateY(-3px);box-shadow:0 8px 19px #153b2b15;border-color:color-mix(in srgb,var(--ep-tone) 58%,var(--line))}\n #discover.ep-view :is(.memberCard,.unitCard,.posterCard,.works .miniWork):hover strong{color:var(--sea)}\n #discover.ep-view .face:hover{color:var(--sea);border-color:var(--sea)}\n #discover.ep-view .showTrack:hover{background:var(--soft)}\n #discover.ep-view .showTrack:hover>a:first-child{background:transparent;color:var(--sea)}\n}\n@media(max-width:1190px){\n #discover.ep-view .memberGrid{grid-template-columns:repeat(5,minmax(0,1fr))}\n #discover.ep-view .units{grid-template-columns:repeat(3,minmax(0,1fr))}\n #discover.ep-view .memoryGrid{grid-template-columns:repeat(2,minmax(0,1fr))}\n #discover.ep-view .personHead .ep-art{width:41%}\n #discover.ep-view .toolRow input{flex-grow:1}\n #discover.ep-view .showGrid>div:first-child{position:static}\n}\n@media(max-width:935px){\n #discover.ep-view .memberGrid{grid-template-columns:repeat(4,minmax(0,1fr))}\n #discover.ep-view .units{grid-template-columns:repeat(2,minmax(0,1fr))}\n #discover.ep-view .posterGrid{grid-template-columns:repeat(2,minmax(0,1fr))}\n #discover.ep-view .ep-art{width:42%}\n #discover.ep-view .ep-stage .ep-art{width:50%}\n #discover.ep-view .personHead .ep-art{width:34%}\n #discover.ep-view .personHead>div{width:58%}\n #discover.ep-view .showGrid{grid-template-columns:minmax(0,1fr);gap:20px}\n #discover.ep-view .showGrid>div:first-child{padding:0}\n #discover.ep-view .showGrid .poster{max-width:620px!important}\n #discover.ep-view .versionStop{grid-template-columns:minmax(0,1fr) 145px;gap:9px;padding:16px 0}\n #discover.ep-view .versionStop .vDate{grid-column:1/-1}\n #discover.ep-view .compareControls{padding:13px;gap:9px}\n #discover.ep-view .ep-select select{font-size:14px;padding-inline:8px}\n #discover.ep-view .ep-copy{width:62%}\n #discover.ep-view .ep-hero .ep-jackets{width:35%}\n}\n@media(max-width:700px){\n #discover.ep-view{--ep-gap:12px;--ep-heading:25px}\n #discover.ep-view .memberGrid{grid-template-columns:repeat(3,minmax(0,1fr))}\n #discover.ep-view .memberCard strong{font-size:15px;margin:9px 6px 0}\n #discover.ep-view .memoryGrid{grid-template-columns:minmax(0,1fr)}\n #discover.ep-view .personHead .ep-art{display:none}\n #discover.ep-view .personHead>div{flex:1}\n #discover.ep-view .personHead .links{gap:6px}\n #discover.ep-view .personHead .link{font-size:13px;padding:6px 9px}\n #discover.ep-view .personHead>.portrait{width:100px}\n #discover.ep-view .tabRow{gap:5px}\n #discover.ep-view .tabRow button{font-size:13px;padding:7px 10px;border-color:var(--line)}\n #discover.ep-view .ep-hero:has(.ep-art){align-items:flex-start;flex-direction:column;padding:0}\n #discover.ep-view .ep-hero .ep-art{position:relative;inset:auto;width:100%;height:clamp(132px,36vw,185px);mask-image:none;order:-1}\n #discover.ep-view .ep-hero:has(.ep-art) .ep-copy{padding:17px 20px;width:100%}\n #discover.ep-view .ep-hero:has(.ep-jackets){flex-direction:column;align-items:stretch;padding:18px 20px}\n #discover.ep-view .ep-hero:has(.ep-jackets) .ep-copy{width:100%}\n #discover.ep-view .ep-hero:has(.ep-jackets img:only-child) .ep-copy{width:68%}\n #discover.ep-view .ep-hero:has(.ep-jackets img:only-child) img{height:auto}\n #discover.ep-view .ep-hero .ep-jackets:not(:has(img:only-child)){position:relative;inset:auto;height:128px;width:100%;order:-1;margin-top:-7px}\n #discover.ep-view .ep-hero .ep-jackets img+img{margin-left:-14px}\n #discover.ep-view .ep-hero .ep-jackets img{max-height:20vw;height:90px;max-width:none}\n #discover.ep-view .comparePage>.flex{gap:10px}\n #discover.ep-view .comparePage>.flex>img{width:60px}\n #discover.ep-view .ep-title{flex:1 1 calc(100% - 82px)}\n #discover.ep-view .compareControls{grid-template-columns:minmax(0,1fr) 45px;align-items:center}\n #discover.ep-view .compareControls #swap{grid-column:2;grid-row:1/3;margin-top:0}\n #discover.ep-view .ep-select{grid-column:1}\n #discover.ep-view #delta{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}\n #discover.ep-view #delta>div:first-child{grid-column:1/-1}\n #discover.ep-view #delta>div{padding:12px}\n #discover.ep-view #delta>div>strong{font-size:14px}\n #discover.ep-view .versionStop{display:flex;flex-direction:column;gap:7px}\n #discover.ep-view .versionStop>div{max-width:100%;min-width:0}\n #discover.ep-view .face .portrait{width:28px}\n #discover.ep-view .shelfTools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:10px}\n #discover.ep-view .shelfTools #memQ{grid-column:1/-1;grid-row:1;font-size:16px}\n #discover.ep-view .shelfTools select{max-width:100%}\n #discover.ep-view .toolRow input{font-size:16px}\n}\n@media(max-width:540px){\n #discover.ep-view .memberGrid{grid-template-columns:repeat(2,minmax(0,1fr))}\n #discover.ep-view .units,#discover.ep-view .posterGrid{grid-template-columns:minmax(0,1fr)}\n #discover.ep-view .personHead{display:grid;grid-template-columns:80px minmax(0,1fr);gap:12px;padding:16px;min-height:0}\n #discover.ep-view .personHead>.portrait{grid-row:1;width:80px}\n #discover.ep-view .personHead>div{width:auto}\n #discover.ep-view .personHead h2{font-size:21px;line-height:1.48}\n #discover.ep-view .ep-eyebrow{font-size:10px;letter-spacing:.1em;gap:8px}\n #discover.ep-view .ep-eyebrow:after{width:22px}\n #discover.ep-view .showTrack>a:first-child{gap:7px}\n #discover.ep-view .showTrack>a:first-child .badge{min-width:0;padding:3px 6px}\n #discover.ep-view .showTrack .link{font-size:12px;padding:4px 6px}\n #discover.ep-view .showTrack{gap:6px}\n #discover.ep-view .versionStop>div:nth-child(2)>strong{font-size:16px}\n #discover.ep-view .ep-hero .ep-jackets:not(:has(img:only-child)){height:26vw}\n}\n@media(prefers-reduced-motion:reduce){\n #discover.ep-view :is(.memberCard,.unitCard,.posterCard,.works .miniWork):hover{transform:none}\n}\n\n/* The headings reuse the Chinese titles from the catalog. */\nhtml:is([data-view=links],[data-view=timeline],[data-view=gallery]) #discover {\n  --aa-rule:#dcd6c5;--aa-text:#3f554c;--aa-pink:#f4e5e5;\n  --aa-wide:clamp(16px,1.45vw,26px);--aa-gap:clamp(16px,2.1vw,36px);\n  --aa-line:1px solid var(--aa-rule);padding-bottom:28px\n}\n#discover .toolRow.aa-header{position:relative;isolation:isolate;gap:10px 18px;margin:0 0 var(--aa-wide);padding:clamp(14px,1.8vw,28px) 0;border-bottom:3px double #bcad88}\n#discover .aa-header>.pageHeading{min-width:0;flex:1 1 55%;margin:0}\n#discover .aa-header .aa-label{color:var(--rose);font:700 clamp(12px,.89vw,15px)/1.4 \"Times New Roman\",serif;letter-spacing:.23em;display:flex;align-items:center;gap:14px}\n#discover .aa-header .aa-label:after{content:\"\";height:1px;width:40px;background:var(--gold)}\n#discover .aa-header .pageHeading h2{font:660 clamp(29px,2.65vw,48px)/1.36 var(--serif);letter-spacing:.055em;color:var(--ink);margin:6px 0 8px;text-wrap:pretty}\n#discover .aa-header .pageHeading small{color:var(--dim);line-height:1.75;font-size:clamp(13px,.98vw,17px)}\n#discover .aa-jump{font-size:14px;font-weight:500;padding:8px 14px;min-height:40px;border:1px solid var(--aa-rule);border-radius:6px;background:transparent;color:var(--sea);text-decoration:none;text-align:center}\n#discover .aa-jump:hover{background:var(--soft);border-color:var(--sea)}\nhtml:is([data-view=gallery],[data-view=timeline],[data-view=links]) #discover :is(.proof,.cueList,.rootCaption,.edgeRow,.photoFoot,.dateBody) a{text-underline-offset:4px;text-decoration-thickness:1px}\nhtml:is([data-view=gallery],[data-view=timeline],[data-view=links]) #discover .proof{gap:7px 15px;line-height:1.65}\nhtml:is([data-view=gallery],[data-view=timeline],[data-view=links]) #discover .proof a{color:var(--sea);font-size:13px}\nhtml:is([data-view=gallery],[data-view=timeline],[data-view=links]) #discover :is(input,select){min-height:42px;min-width:0;font-size:14px;padding:8px 12px;border:1px solid #c7d4ca;background:var(--paper);border-radius:6px}\nhtml:is([data-view=gallery],[data-view=timeline],[data-view=links]) #discover :is(input,select):focus-visible{outline:2px solid var(--gold);outline-offset:2px}\n\n/* Printed plates and an uncluttered wall. Re-filtering keeps all native event targets. */\n[data-view=gallery] #discover .aa-header:has(.aa-print){padding:clamp(20px,1.9vw,34px) clamp(20px,2.9vw,47px);background:linear-gradient(115deg,#f6e7dd,#f8f1e6 45%,#eee6d8);overflow:hidden;border:0;min-height:clamp(172px,14vw,232px);display:grid;grid-template-columns:minmax(0,60%) minmax(0,1fr);gap:12px;align-content:center;border-radius:9px}\n[data-view=gallery] #discover .aa-header:has(.aa-print)>.pageHeading{grid-area:1/1}\n[data-view=gallery] .aa-print{pointer-events:none;position:absolute;inset:0 0 0 62%;overflow:hidden}\n[data-view=gallery] .aa-print img{position:absolute;width:63%;height:auto;aspect-ratio:840/544;left:5%;top:16%;transform:rotate(-9deg);box-shadow:0 5px 18px #472d2226,0 1px 4px #30170238;border:clamp(4px,.48vw,8px) solid #fffef9}\n[data-view=gallery] .aa-print img:nth-child(2){left:35%;top:-11%;transform:rotate(9deg)}\n[data-view=gallery] .aa-print img:nth-child(3){left:50%;top:55%;transform:rotate(-4deg)}\n#discover .aa-galleryTools{gap:12px;margin:0 0 20px}\n#discover #photoTabs{gap:6px}\n#discover #photoTabs button{min-height:42px;padding:7px clamp(18px,2vw,32px);font-weight:550;letter-spacing:.12em;border-radius:6px;border:1px solid transparent;font-size:15px}\n#discover #photoTabs button[aria-pressed=false]{background:none;color:var(--dim);border-color:var(--aa-rule)}\n#discover #photoTabs button[aria-pressed=false]:hover{background:var(--soft);color:var(--sea)}\n#discover .aa-galleryTools #photoQ{width:clamp(280px,32%,440px)}\n#discover #photoWall>h3,[data-view=links] #discover>h3,#discover .aa-edgeTools h3,[data-view=timeline] .calendarGrid>div>h3{\n  display:flex;align-items:center;gap:14px;font:630 clamp(19px,1.4vw,25px)/1.45 var(--serif);letter-spacing:.07em;margin:16px 0}\n#discover #photoWall>h3:before,[data-view=links] #discover>h3:before,#discover .aa-edgeTools h3:before,[data-view=timeline] .calendarGrid>div>h3:before{content:\"\";width:8px;height:8px;transform:rotate(45deg);background:var(--rose);box-shadow:0 0 0 3px var(--paper),0 0 0 4px var(--gold);margin:0 5px;flex:none}\n#discover #photoWall>h3:after,[data-view=links] #discover>h3:after,[data-view=timeline] .calendarGrid>div>h3:after{content:\"\";flex:1;height:1px;background:var(--aa-rule)}\n#discover #photoWall .photoGrid{gap:var(--aa-gap) var(--aa-wide);grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:clamp(22px,2.8vw,48px);align-items:start}\n#discover #photoWall .photoGrid:has(.photoTile:only-child),#discover #photoWall .photoGrid:has(.photoTile:nth-child(2):last-child){grid-template-columns:repeat(2,minmax(0,1fr))}\n@media(min-width:950px){\n  #discover #photoWall.aa-facing{display:grid;grid-template-columns:minmax(0,43%) minmax(0,1fr);column-gap:var(--aa-gap);align-items:start}\n  #discover #photoWall.aa-facing>*{grid-column:1/-1;min-width:0}\n  #discover #photoWall.aa-facing>h3:nth-child(1){grid-area:1/1}\n  #discover #photoWall.aa-facing>h3:nth-child(3){grid-area:1/2}\n  #discover #photoWall.aa-facing>.photoGrid:nth-child(2){grid-area:2/1;grid-template-columns:minmax(0,1fr)}\n  #discover #photoWall.aa-facing>.photoGrid:nth-child(4){grid-area:2/2;grid-template-columns:repeat(2,minmax(0,1fr));row-gap:16px}\n  #discover #photoWall:not(.aa-facing) .photoGrid:has(.photoTile:only-child){grid-template-columns:minmax(0,1fr)}\n  #discover #photoWall:not(.aa-facing) .photoTile:only-child{display:grid;align-items:center;grid-template-columns:55% minmax(0,1fr);gap:var(--aa-gap)}\n  #discover #photoWall:not(.aa-facing) .photoTile:only-child .photoFoot{grid-column:2;align-items:start;flex-direction:column;gap:18px}\n  #discover #photoWall:not(.aa-facing) .photoTile:only-child .photoFoot a:first-child{font-size:clamp(23px,2.3vw,42px)}\n  #discover #photoWall:not(.aa-facing) .photoTile:only-child .photoFoot a:last-child{font-size:15px;border-bottom:var(--aa-line);padding-bottom:4px}\n}\n#discover #photoWall .photoTile{background:transparent;border:0;overflow:visible;border-radius:0;min-width:0}\n#discover #photoWall .picture{display:block;width:100%;padding:0;border:0;background:none;border-radius:0;cursor:zoom-in;overflow:visible}\n#discover #photoWall .picture img{border-radius:5px;box-shadow:0 2px 5px #39251418,0 10px 21px -14px #50250144}\n#discover #photoWall .picture:hover img{outline:2px solid var(--gold);outline-offset:3px}\n#discover #photoWall .picture small{padding:13px 0 0;font-size:clamp(12px,.93vw,15px);color:var(--dim);letter-spacing:.025em}\n#discover #photoWall .photoFoot{align-items:baseline;padding:4px 0 0;flex-wrap:nowrap;gap:8px}\n#discover #photoWall .photoFoot a:first-child{min-width:0;color:var(--ink);font:640 clamp(16px,1.18vw,22px)/1.44 var(--serif)}\n#discover #photoWall .photoFoot a:last-child{font-size:13px;color:var(--rose);flex:none}\n#discover #photoWall .photoFoot a:last-child:after{content:\"  →\"}\n#discover #photoWall .wardrobeNote{padding:0 0 20px;line-height:1.85}\n#discover #photoWall .wardrobeGrid{gap:var(--aa-wide)}\n#discover #photoWall .outfit{padding:var(--aa-wide);border:var(--aa-line);border-radius:8px}\n#discover #photoWall .outfit>.proof a:first-child{font:650 clamp(17px,1.16vw,21px)/1.4 var(--serif)}\n#discover #photoWall .costumePhotos{margin:18px 0;gap:10px}\n#discover #photoWall .costumePhotos button{padding:0;background:transparent;cursor:zoom-in}\n#discover #photoWall .suitSet{padding:13px 0 0;margin-top:15px}\n#discover #photoWall .suitSet summary{font-size:15px}\n#discover #photoWall .suitSample{background:linear-gradient(90deg,#f6f1e5,#eff2ec);border-radius:4px;margin-top:12px}\n#discover #photoWall .suitRoster button{border:1px solid var(--aa-rule);border-radius:6px;background:linear-gradient(#f2f5ef,var(--paper));cursor:zoom-in}\n#discover #photoWall .suitRoster button:hover{background:linear-gradient(#f4e5db,var(--paper));border-color:var(--gold)}\n[data-view=gallery] :is(#artViewer,#suitViewer){padding:clamp(12px,1.4vw,24px);border-radius:10px;border:1px solid #e4dccc}\n[data-view=gallery] :is(#artViewer,#suitViewer)::backdrop{background:#0c2523d1}\n[data-view=gallery] #artViewer:has([data-photo]){width:min(1180px,95vw);max-height:95dvh}\n[data-view=gallery] #artLarge{max-height:min(67vh,840px);border-radius:4px}\n[data-view=gallery] :is(#artTitle,#suitTitle){font:650 clamp(17px,1.42vw,25px)/1.4 var(--serif)}\n[data-view=gallery] #artChoices button{min-width:44px;padding:7px;font-size:17px}\n[data-view=gallery] #artChoices{gap:9px 14px}\n[data-view=gallery] #suitViews figure{border-radius:5px;background:linear-gradient(135deg,#f5efdf,#e5eee8)}\n\n/* Chronological view. The month artwork is a date from the selection itself. */\n[data-view=timeline] .calendarBar,[data-view=links] .graphBar{padding:0;background:transparent;border:0;border-radius:0;gap:12px 16px}\n[data-view=timeline] .calendarBar label,[data-view=links] .graphBar label{font-weight:600;font-size:14px;color:var(--ink)}\n[data-view=timeline] #discover #monthPick,[data-view=links] #discover #focusSong{font-weight:600;color:var(--sea);border-color:#98ac9a}\n[data-view=timeline] .calendarBar .link{border:none;padding:9px 12px;background:var(--soft);font-size:14px;border-radius:6px}\n[data-view=timeline] .calendarBar .link:hover{background:var(--sea);color:var(--paper)}\n[data-view=timeline] .limitNote{margin-top:12px;border-left:3px solid var(--gold);padding:8px 14px;color:var(--rose);background:#faf2e8}\n[data-view=timeline] .monthTabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(60px,1fr));gap:4px;margin:16px 0 var(--aa-gap);padding:9px 0;border-block:var(--aa-line)}\n[data-view=timeline] .monthTabs a{text-align:center;padding:8px 3px;border-radius:5px;font-size:14px;font-weight:520}\n[data-view=timeline] .monthTabs a[aria-current=date]{background:var(--sea);color:#fffdf5;font-weight:700}\n[data-view=timeline] .calendarGrid{grid-template-columns:minmax(0,39%) minmax(0,1fr);gap:clamp(22px,3vw,48px)}\n[data-view=timeline] .calendarGrid>div>h3{margin-top:0}\n[data-view=timeline] .chapterBlock{background:var(--paper);border:var(--aa-line);border-radius:7px;padding:0;overflow:hidden}\n[data-view=timeline] .aa-monthHead{background:linear-gradient(125deg,#123d36,#286455);display:flex;align-items:center;justify-content:space-between;position:relative;isolation:isolate;overflow:hidden;padding:clamp(20px,2vw,35px);gap:8px}\n[data-view=timeline] .aa-monthHead:after{content:\"\";position:absolute;inset:8px;border:1px solid #ebdcac55;pointer-events:none}\n[data-view=timeline] .aa-monthHead small{font:600 14px/1.55 var(--serif);letter-spacing:.2em;color:#f0d498}\n[data-view=timeline] .aa-monthHead h2{margin:2px 0;color:#fffcf5;font:600 clamp(26px,2.38vw,40px)/1.4 var(--serif)}\n[data-view=timeline] .aa-monthNo{position:absolute;right:6%;top:49%;transform:translateY(-50%);color:#fff4d324;z-index:-1;font:italic 156px/1 \"Times New Roman\",serif;letter-spacing:-.08em}\n[data-view=timeline] .chapterBlock>.chapter{margin:0 var(--aa-wide);padding:var(--aa-wide) 0;border-top:var(--aa-line)}\n[data-view=timeline] .chapterBlock>.chapter:nth-child(2){border:0}\n[data-view=timeline] .chapterBlock>:is(small,p){margin:0;padding:var(--aa-wide);border-top:var(--aa-line)}\n[data-view=timeline] .chapterBlock>.chapter>small{color:var(--rose);font-size:13px;letter-spacing:.08em}\n[data-view=timeline] .chapterBlock h3,[data-view=timeline] .dateBody h3{font:640 clamp(17px,1.27vw,22px)/1.6 var(--serif);margin:4px 0 6px}\n[data-view=timeline] .chapter p,[data-view=timeline] .dateBody p{font-size:clamp(14px,1.04vw,17px);color:var(--aa-text);line-height:1.85;margin:7px 0}\n[data-view=timeline] .cueList>div{background:#eff3ec;border-radius:3px;border-left:2px solid #9bb5a2;padding:10px 13px;margin:9px 0 0}\n[data-view=timeline] .cueList a{font-weight:600}\n[data-view=timeline] .cueList small{margin-top:4px;line-height:1.65}\n[data-view=timeline] .dated{grid-template-columns:92px minmax(0,1fr);gap:16px;margin:18px 0}\n[data-view=timeline] .dated:before{left:45px;top:65px;bottom:-13px;border-left:1px solid #c7af85}\n[data-view=timeline] .when strong{font:600 20px/1.6 \"Times New Roman\",serif;letter-spacing:.045em;color:var(--ink);margin-bottom:3px}\n[data-view=timeline] .when .badge{font-size:12px;color:var(--rose);background:var(--aa-pink)}\n[data-view=timeline] .dateBody{padding:clamp(14px,1.35vw,24px);border-radius:6px;border:var(--aa-line);gap:var(--aa-wide);background:var(--paper)}\n[data-view=timeline] .dateBody>div{min-width:0;flex:1}\n[data-view=timeline] .dateBody .aa-thumb{display:block;flex:none;width:clamp(80px,8.65vw,136px);position:relative}\n[data-view=timeline] .dateBody .aa-live{width:33%}\n[data-view=timeline] .dateBody .aa-thumb img{width:100%;height:auto;display:block;border-radius:4px;box-shadow:0 3px 10px #2319101c;float:none;margin:0}\n[data-view=timeline] .dateBody h3{margin-top:0}\n[data-view=timeline] .dateBody h3 a{color:var(--ink);text-decoration:none}\n[data-view=timeline] .dateBody h3 a:hover{color:var(--rose);text-decoration:underline}\n[data-view=timeline] .dateBody .proof{margin-top:9px}\n[data-view=timeline] .calendarGrid details{padding:14px var(--aa-wide);background:#f4f1e8;border-radius:6px}\n[data-view=timeline] .calendarGrid details summary{font-size:15px}\n[data-view=timeline] .calendarGrid details p{margin:9px 0;padding-top:7px;border-top:var(--aa-line)}\n\n/* The lines share one color for source-backed branches, another for editorial pairings. */\n[data-view=links] .graphBar{gap:8px 12px}\n[data-view=links] .graphBar select{width:clamp(200px,21vw,350px)}\n[data-view=links] .graphBar a{border-radius:5px;color:var(--sea);padding:8px 12px;background:#edf2eb;line-height:1.55}\n[data-view=links] .graphBar a:hover{background:#d9e9dc}\n[data-view=links] .relationTree{margin:var(--aa-gap) 0}\n[data-view=links] .rootSong{border-radius:8px;border:var(--aa-line);background:var(--paper);box-shadow:0 14px 30px -24px #5e372973}\n[data-view=links] .focusArt{margin-bottom:clamp(28px,2vw,38px)}\n[data-view=links] .focusArt .focusCover{border-radius:4px;width:25%;box-shadow:0 3px 12px #30211530}\n[data-view=links] .aa-songLink{position:absolute;inset:0}\n[data-view=links] .aa-songLink:focus-visible{outline:3px solid var(--gold);outline-offset:-4px}\n[data-view=links] .rootCaption{padding:0 6.5% 6.5%}\n[data-view=links] .rootCaption small{font-size:clamp(13px,.97vw,16px);color:var(--rose);letter-spacing:.045em}\n[data-view=links] .rootCaption h2{font:650 clamp(26px,2.2vw,40px)/1.32 var(--serif);margin:8px 0 14px}\n[data-view=links] .rootCaption p{font:450 clamp(15px,1.13vw,20px)/1.95 var(--serif);color:var(--aa-text);letter-spacing:.02em;text-align:justify;margin:0 0 var(--aa-wide)}\n[data-view=links] .rootCaption a{display:inline-block;padding:8px 18px;text-decoration:none;background:var(--soft);border-radius:5px;font-weight:600}\n[data-view=links] .rootCaption a:first-child{color:#fffdf2;background:var(--sea)}\n[data-view=links] .rootCaption a:hover{color:#fffdf2;background:var(--rose)}\n[data-view=links] .branches{--aa-wire:#b6c6b7;gap:16px}\n[data-view=links] .branch{padding:var(--aa-wide);border:var(--aa-line);border-radius:7px;border-left:3px solid #799f8c}\n[data-view=links] .branch.editor{border-left-color:#b07383}\n[data-view=links] .branch::before{left:calc(-.5 * var(--gap) - 3px);border-color:var(--aa-wire);width:calc(.5 * var(--gap) + 2px);height:calc(100% + 19px)}\n[data-view=links] .branch:last-child::before{height:0}\n[data-view=links] .branch:first-child::after{left:calc(-1 * var(--gap) - 3px);border-color:var(--aa-wire)}\n[data-view=links] .branchTitle{gap:16px}\n[data-view=links] .branchTitle img{width:clamp(59px,5vw,84px);border-radius:4px;box-shadow:0 2px 7px #4220171f}\n[data-view=links] .branchTitle strong{font:650 clamp(18px,1.42vw,25px)/1.45 var(--serif);color:var(--ink);margin-top:5px}\n[data-view=links] .branchTitle:hover strong{color:var(--rose)}\n[data-view=links] .branch p{font-size:clamp(14px,1.04vw,18px);line-height:1.9;color:var(--aa-text);margin:12px 0 14px}\n[data-view=links] .branch .proof{padding-top:11px;border-top:1px dashed var(--aa-rule)}\n[data-view=links] .branch .proof>a:first-child{color:var(--rose);font-weight:650}\n[data-view=links] .miniWork{border-radius:5px}\n[data-view=links] .aa-edgeTools{border-bottom:1px solid var(--gold);padding:0 0 10px;margin:24px 0 0;scroll-margin-top:18px}\n[data-view=links] .aa-edgeTools h3{margin:4px 0}\n[data-view=links] #edgeList{gap:0 var(--aa-gap)}\n[data-view=links] .edgeRow{padding:14px 4px;border-top:0;border-bottom:var(--aa-line);grid-template-columns:minmax(0,1fr) minmax(0,auto) minmax(0,1fr)}\n[data-view=links] .edgeRow a{font:600 clamp(14px,1.03vw,18px)/1.5 var(--serif);text-decoration:none}\n[data-view=links] .edgeRow a:hover{text-decoration:underline}\n[data-view=links] .edgeRow .badge{max-width:11em;text-align:center}\n\n@media(prefers-reduced-motion:no-preference){\n  [data-view=gallery] #discover :is(.photoTile,.outfit) button img{transition:box-shadow .25s}\n  [data-view=gallery] #discover .photoTile:hover img{box-shadow:0 7px 22px #53371829}\n  [data-view=gallery] #discover .aa-galleryTools:not(.aa-filtered)+#photoWall :is(.photoTile,.outfit):nth-child(-n+8){animation:aa-print-in .32s ease-out backwards}\n  [data-view=gallery] .aa-galleryTools:not(.aa-filtered)+#photoWall .photoTile:nth-child(even){animation-delay:45ms}\n  [data-view=links] .branch,[data-view=links] .edgeRow{transition:background-color .18s,border-color .18s}\n  [data-view=links] .edgeRow:hover{background:var(--soft)}\n  [data-view=links] .branch:hover{background:#fffefa}\n  [data-view=timeline] .monthTabs a{transition:background-color .2s,color .2s}\n  @keyframes aa-print-in{from{opacity:.4;transform:translateY(6px)}}\n}\n@media(max-width:1120px){\n  #discover #photoWall .photoGrid{grid-template-columns:repeat(3,minmax(0,1fr))}\n  [data-view=gallery] .aa-print{inset:0 0 0 60%}\n  [data-view=gallery] .aa-print img{width:75%}\n  [data-view=gallery] .aa-print img:nth-child(3){display:none}\n  [data-view=gallery] .aa-print img:first-child{top:24%}\n  [data-view=gallery] .aa-print img:nth-child(2){top:3%}\n  [data-view=timeline] .dated{grid-template-columns:80px minmax(0,1fr);gap:10px}\n  [data-view=timeline] .dated:before{left:39px}\n  [data-view=timeline] .dateBody{display:block}\n  [data-view=timeline] .dateBody .aa-thumb{float:right;width:26%;margin:0 0 7px 12px}\n  [data-view=timeline] .dateBody .aa-live{width:38%}\n  [data-view=links] .aa-header{gap:10px}\n  [data-view=links] .graphBar a{padding:7px 10px}\n}\n@media(max-width:940px){\n  #discover .aa-header>.pageHeading{flex-basis:100%}\n  #discover .toolRow.aa-header{justify-content:flex-start;gap:12px}\n  [data-view=timeline] .monthTabs{grid-template-columns:repeat(6,minmax(0,1fr))}\n  [data-view=timeline] .aa-monthHead h2{font-size:24px}\n  [data-view=timeline] .calendarGrid{gap:16px}\n  [data-view=links] .rootCaption a{padding:7px 11px;font-size:14px}\n}\n@media(max-width:760px){\n  #discover .toolRow.aa-header{padding:12px 0 16px}\n  #discover .aa-header .pageHeading h2{font-size:26px;letter-spacing:.03em}\n  #discover .aa-header .aa-label{font-size:11px;letter-spacing:.19em}\n  #discover .aa-jump{padding:6px 10px;min-height:36px;font-size:13px}\n  #discover #photoWall .photoGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px}\n  #discover #photoWall .picture small{font-size:12px;padding-top:9px;letter-spacing:0}\n  #discover #photoWall .photoFoot{font-size:12px;gap:5px;align-items:start;flex-direction:column}\n  #discover #photoWall .photoFoot a:first-child{font-size:15px}\n  #discover #photoWall .photoFoot a:last-child{font-size:12px}\n  [data-view=gallery] #discover .aa-header:has(.aa-print){padding:17px;grid-template-columns:1fr;gap:8px;min-height:0}\n  [data-view=gallery] .aa-print{display:none}\n  #discover .aa-galleryTools #photoQ{width:100%}\n  #discover #photoTabs{width:100%;gap:8px}\n  #discover #photoTabs button{flex:1;padding:7px 5px;font-size:14px}\n  #discover #photoWall .wardrobeGrid{grid-template-columns:minmax(0,1fr)}\n  #discover #photoWall .outfit{padding:14px}\n  #discover #photoWall .costumePhotos{gap:6px}\n  #discover #photoWall .costumePhotos small{font-size:11px}\n  [data-view=timeline] .calendarGrid,[data-view=links] .relationTree{grid-template-columns:minmax(0,1fr)}\n  [data-view=timeline] #discover .calendarBar,[data-view=links] #discover .graphBar{padding:0;gap:10px}\n  [data-view=timeline] .calendarBar>.flex{width:100%;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:7px}\n  [data-view=timeline] #discover .calendarBar .link{font-size:13px;padding:9px 6px;white-space:nowrap}\n  [data-view=timeline] #discover #monthPick{font-size:13px;padding:8px 5px;width:100%}\n  [data-view=timeline] .monthTabs{margin:12px 0 18px;padding:6px 0}\n  [data-view=timeline] .dated{grid-template-columns:60px minmax(0,1fr);gap:6px}\n  [data-view=timeline] .dated:before{left:29px;top:55px}\n  [data-view=timeline] .when strong{font-size:16px;letter-spacing:0}\n  [data-view=timeline] .when .badge{font-size:11px;padding:2px 3px}\n  [data-view=timeline] .dateBody{padding:13px}\n  [data-view=timeline] .dateBody .aa-thumb{margin:0 0 6px 8px}\n  [data-view=timeline] .dateBody h3{font-size:16px}\n  [data-view=links] #discover #focusSong{width:100%;margin:5px 0 2px}\n  [data-view=links] .branch:first-child::after{left:-21px;top:-17px;height:61px}\n  [data-view=links] .branch{padding:14px}\n  [data-view=links] .branchTitle{gap:11px}\n  [data-view=links] .branchTitle strong{font-size:17px}\n  [data-view=links] .aa-edgeTools>.flex{display:grid;grid-template-columns:minmax(0,1fr);width:100%}\n  [data-view=links] .edgeRow{gap:7px;padding:12px 0}\n  [data-view=links] .edgeRow .badge{max-width:7em;font-size:11px;padding:3px 6px}\n}\n@media(max-width:560px){\n  #discover #photoWall .photoGrid:has(.photoTile:only-child){grid-template-columns:minmax(0,1fr)}\n  [data-view=gallery] #discover .aa-header:has(.aa-print){border-radius:6px}\n  [data-view=gallery] #discover #photoWall .photoGrid:has(img[src*=\"stage\"]){grid-template-columns:minmax(0,1fr)}\n  #discover #photoWall .photoGrid:has(img[src*=\"stage\"]) .photoFoot{flex-direction:row;align-items:baseline}\n  [data-view=timeline] .dateBody .aa-live{float:none;width:100%;margin:0 0 10px}\n}\n\n/* Song dossiers. The original controls, audio player and artwork viewer stay native. */\nhtml[data-view=\"archive\"] #discover{\n  --ax-serif:var(--serif);\n  --ax-rule:#dbd4c2;\n  --ax-tint:#f3e6e2;\n  --ax-paper:#f8f3e9;\n  --ax-pad:clamp(17px,1.7vw,30px);\n}\n#discover .ax-banner{\n  position:relative;isolation:isolate;overflow:hidden;\n  padding:clamp(18px,1.65vw,30px) 39% clamp(18px,1.65vw,30px) clamp(22px,2.5vw,44px);\n  min-height:clamp(170px,13.9vw,239px);display:flex;flex-direction:column;align-items:flex-start;\n  justify-content:center;background:linear-gradient(105deg,#f3ece0,var(--ax-paper) 40%,#fff6e8);\n  border-block:1px solid var(--ax-rule);margin:0;\n}\n#discover .ax-banner::before{\n  content:\"\";position:absolute;inset:6px;border:1px solid #b384453f;pointer-events:none;\n  border-image:linear-gradient(90deg,#b3844561,#b3844530 48%,#fff9efb5 85%) 1;\n}\n#discover .ax-art{\n  display:block;position:absolute;inset:0 0 0 auto;width:41%;height:100%;\n  object-fit:cover;z-index:-1;mask-image:linear-gradient(90deg,transparent,#000 33%)\n}\n#discover .ax-label{display:flex;align-items:center;gap:16px;color:var(--rose)}\n#discover .ax-label em{font:italic clamp(18px,1.55vw,26px)/1.35 Georgia,\"Times New Roman\",serif;letter-spacing:.02em}\n#discover .ax-label a{\n  display:inline-flex;align-items:center;gap:14px;\n  border:0;padding:3px 0;color:var(--sea);background:transparent;font-size:13px;font-weight:500;text-decoration:none\n}\n#discover .ax-label a::before{content:\"\";width:34px;height:1px;background:var(--gold)}\n#discover .ax-label a:hover{text-decoration:underline;color:var(--rose)}\n#discover .ax-banner h2{\n  margin:6px 0 9px;font:700 clamp(28px,2.5vw,45px)/1.33 var(--ax-serif);letter-spacing:.07em;\n  max-width:100%;text-wrap:balance;color:var(--ink)\n}\n#discover .ax-banner h2 a{color:inherit;text-decoration:none}\n#discover .ax-banner h2 a:hover{color:var(--rose);text-decoration:underline}\n#discover .ax-banner>small{\n  display:block;margin:0;max-width:54em;line-height:1.8;font-size:clamp(14px,1.02vw,17px);\n  color:#48594f;letter-spacing:.025em;text-wrap:pretty\n}\n#discover .arcTabs{\n  display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:0;margin:0 0 clamp(16px,1.65vw,28px);\n  padding:0;border-bottom:1px solid var(--ax-rule);border-radius:0;background:none\n}\n#discover .arcTabs a{\n  position:relative;min-width:0;padding:clamp(13px,1.1vw,20px) 3px;\n  color:var(--ink);font-size:clamp(14px,1.04vw,18px);font-weight:500;letter-spacing:.03em;\n  line-height:1.4;display:grid;place-items:center;border-radius:0;text-decoration:none;box-shadow:none;background:none\n}\n#discover .arcTabs a::after{\n  content:\"\";position:absolute;inset:auto 12% -1px;height:2px;transform:scaleX(0);\n  background:var(--rose);transition:transform .26s ease\n}\n#discover .arcTabs a:hover,#discover .arcTabs a[aria-current=\"page\"]{color:var(--rose);background:none}\n#discover .arcTabs a[aria-current=\"page\"]{font-weight:650}\n#discover .arcTabs a:is(:hover,[aria-current=\"page\"])::after{transform:scaleX(1)}\n#discover .arcTools{\n  display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:0 0 clamp(19px,1.8vw,32px)\n}\n#discover .arcTools[hidden]{display:none}\n#discover .arcTools :is(input,select,button){\n  min-width:0;min-height:43px;border:1px solid #d1d4c7;border-radius:5px;\n  padding:8px 14px;font-size:14px;background-color:var(--paper)\n}\n#discover .arcTools input{\n  flex:1 1 230px;padding-left:43px;\n  background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23385b50' stroke-linecap='round' stroke-width='1.75'%3E%3Ccircle cx='10' cy='10' r='7.25'/%3E%3Cpath d='M15 15L21 21'/%3E%3C/svg%3E\");\n  background-repeat:no-repeat;background-position:14px center;background-size:19px\n}\n#discover .arcTools select{min-width:min(14%,160px)}\n#discover #arcClear{color:var(--sea);background:none;border-color:var(--sea);padding-inline:20px}\n#discover #arcClear:hover,#discover #arcMore button{color:#fffdf5;background:var(--sea)}\n#discover #arcCount{font-size:14px;font-weight:500;font-variant-numeric:tabular-nums;letter-spacing:.03em;padding-left:9px}\n#discover #arcMore button{min-height:43px;padding:9px 25px;border-radius:4px;border:none;letter-spacing:.05em}\n#discover #arcMore button:hover{background:var(--rose)}\n#discover .arcGrid{gap:clamp(17px,1.85vw,34px);align-items:start}\n#discover .arcGrid.arcSingle,#discover .arcGrid:has(article:only-child){grid-template-columns:minmax(0,925px);justify-content:center}\n#discover .arcGrid .emptyPage{grid-column:1/-1;padding:36px 0;text-align:center}\n#discover .arcBlock{\n  min-width:0;padding:var(--ax-pad);border:1px solid var(--ax-rule);background:var(--paper);\n  border-radius:5px;color:var(--ink);font-size:clamp(15px,1.08vw,18px);line-height:1.8;\n  box-shadow:0 5px 13px #422c1006;transition:border-color .22s,box-shadow .22s\n}\n#discover .arcBlock:focus-within{border-color:#a1ac95}\n#discover .arcBlock :is(h3,.arcHead strong){\n  font:700 clamp(21px,1.65vw,28px)/1.45 var(--ax-serif);letter-spacing:.025em;\n  text-wrap:pretty;color:var(--ink)\n}\n#discover .arcBlock h3{margin:12px 0 4px}\n#discover .arcBlock :is(h3,.arcHead strong) a{color:inherit;text-decoration:none;text-underline-offset:5px}\n#discover .arcBlock :is(h3,.arcHead strong) a:hover{color:var(--rose);text-decoration:underline}\n#discover .arcBlock p{font:450 clamp(16px,1.15vw,20px)/1.95 var(--ax-serif);letter-spacing:.035em;margin:10px 0;text-align:justify}\n#discover .arcBlock small{font-size:clamp(13px,.97vw,16px);line-height:1.75;color:var(--dim)}\n#discover .arcBlock .badge{\n  font:500 13px/1.6 \"Microsoft YaHei UI\",sans-serif;display:inline-block;vertical-align:1px;letter-spacing:.02em;\n  padding:2px 9px;border-radius:3px\n}\n#discover .arcSources{gap:6px 16px;font-size:14px;line-height:1.6}\n#discover .arcSources:empty,#discover .arcNav:empty{display:none}\n#discover .arcBlock>.arcSources:not(:empty){border-top:1px solid var(--ax-rule);padding-top:14px;margin-top:16px}\n#discover .arcBlock>.arcSources+.arcSources:not(:empty){border:none;margin-top:9px;padding-top:0}\n#discover .arcSources a,#discover .arcWhen a.link{\n  padding:0;border:none;background:none;font-size:13px;line-height:1.75;\n  font-weight:500;color:var(--sea);text-decoration:none\n}\n#discover .arcSources a:hover,#discover .arcWhen a.link:hover{color:var(--rose);text-decoration:underline}\n#discover .arcSources .arcLink{margin-left:auto;color:var(--rose)}\n#discover .arcNav{gap:6px;margin-top:14px}\n#discover>.arcNav{max-width:925px;justify-content:center;margin:16px auto 27px}\n#discover .arcNav .arcLink,#discover .arcBlock>.arcLink{\n  font-size:13px;line-height:1.75;background:var(--soft);border:1px solid transparent;\n  color:var(--sea);font-weight:500;border-radius:3px;padding:5px 10px\n}\n#discover .arcNav .arcLink:hover,#discover .arcBlock>.arcLink:hover{border-color:var(--sea)}\n#discover .arcHead{gap:18px;margin-bottom:17px}\n#discover .arcHead div{min-width:0}\n#discover .arcHead img{\n  width:clamp(64px,5.4vw,92px);height:auto;aspect-ratio:1;object-fit:cover;flex:none;\n  border-radius:2px;box-shadow:1px 3px 7px #22190424\n}\n#discover .arcHead small{margin-top:3px}\n#discover .arcImages{gap:10px}\n#discover .arcImages .picture{border-radius:2px;background:none}\n#discover .arcImages .picture img{border-radius:2px}\n#discover .arcImages .picture:only-child{grid-column:1/-1;margin:auto;max-width:400px}\n#discover .arcImages .picture small{padding:7px 0 1px;font-size:13px}\n#discover .arcImages .picture:hover small{color:var(--rose)}\n#discover .arcListen{gap:7px;margin:15px 0}\n#discover .arcListen button{\n  display:inline-flex;align-items:center;min-height:36px;padding:5px 10px;\n  font-size:13px;color:var(--sea);background:var(--soft);border:1px solid transparent;\n  border-radius:20px;font-variant-numeric:tabular-nums;letter-spacing:.02em\n}\n#discover .arcListen button[data-at]{color:var(--rose);background:var(--ax-tint)}\n#discover .arcListen button:hover{border-color:currentColor}\n#discover .arcListen button[aria-pressed=\"true\"]{background:var(--sea);color:#fffcf0}\n#discover #arcPlayer{display:block;margin:12px 0;width:100%;height:44px}\n#discover .arcFace{font-size:clamp(16px,1.12vw,18px);gap:11px;letter-spacing:.035em}\n#discover .arcFace span{font:26px Georgia,serif}\n#discover .arcFace .badge{margin-left:auto}\n#discover .arcFace img.portrait{\n  width:clamp(46px,4.7vw,76px);height:auto;box-shadow:0 0 0 2px var(--paper),0 0 0 3px var(--ax-rule)\n}\n#discover .arcNote,#discover .arcWhen{\n  margin:0;padding:14px 0;border-top:1px solid var(--ax-rule);font-size:15px;line-height:1.85\n}\n#discover .arcNote:first-of-type,#discover .arcBlock>small+.arcNote{margin-top:12px}\n#discover .arcNote .arcSources{margin-top:4px}\n#discover .arcNote small{margin-top:6px}\n#discover .arcWhen{display:grid;grid-template-columns:minmax(106px,27%) 1fr;gap:14px;align-items:start}\n#discover .arcWhen:last-child{padding-bottom:0}\n#discover .arcWhen>div:first-child{gap:3px 8px;display:flex;flex-direction:column;align-items:flex-start}\n#discover .arcWhen b{font-weight:600;font-size:15px;font-variant-numeric:tabular-nums}\n#discover .arcWhen a.link{margin-left:6px;color:var(--rose)}\n#discover [data-section=\"books\"] .arcBlock{position:relative;border-radius:2px;border-left:5px double #b19d7a}\n#discover [data-section=\"books\"] .arcBlock::before{\n  content:\"\";position:absolute;inset:-1px 5% auto auto;background:var(--rose);\n  width:22px;height:37px;clip-path:polygon(0 0,100% 0,100% 100%,50% 76%,0 100%)\n}\n#discover [data-section=\"books\"] .arcBlock:nth-child(even)::before{background:var(--sea)}\n#discover [data-section=\"books\"] .arcBlock>.flex{padding-right:38px}\n#discover .arcBlock details{margin:12px 0;background:#f8f4ed;padding:10px 14px;border-left:2px solid var(--ax-rule)}\n#discover .arcBlock details[open]{border-left-color:var(--rose)}\n#discover .arcBlock summary{font-weight:500;cursor:pointer}\n#discover .arcBlock details[open] summary{color:var(--rose)}\n#discover .arcBlock details .flex{margin-top:9px;font-size:14px}\n#discover .arcBlock details .link{font-size:12px;padding:4px 8px}\n#discover .arcLog{max-width:920px;margin:24px auto 36px}\n#discover .arcLog section{position:relative;padding:2px 0 12px 29px;margin:0;border:none;border-left:1px solid var(--ax-rule);border-radius:0;background:none}\n#discover .arcLog section:first-of-type{margin-top:28px}\n#discover .arcLog section::before{\n  content:\"\";position:absolute;left:-5px;top:13px;width:9px;height:9px;background:var(--rose);\n  box-shadow:0 0 0 3px var(--ax-paper),0 0 0 4px var(--gold);transform:rotate(45deg)\n}\n#discover .arcLog h3{font:700 clamp(20px,1.7vw,26px)/1.55 var(--ax-serif);letter-spacing:.035em;color:var(--ink)}\n#discover .arcLog p{font-size:clamp(15px,1.05vw,18px);line-height:1.95;color:#365046}\n#discover .arcLog>.link{display:inline-block;margin:16px 0}\n@media(max-width:1080px){\n  #discover .arcTabs{grid-template-columns:repeat(4,minmax(0,1fr))}\n  #discover .arcTabs a{padding:10px 1px}\n  #discover .arcTools input{flex:1 1 100%}\n  #discover .arcTools select{flex:1 1 100px;min-width:0}\n  #discover .arcWhen{grid-template-columns:1fr;gap:5px}\n  #discover .arcWhen>div:first-child{flex-direction:row;align-items:center}\n  #discover .arcFace{gap:8px}\n}\n@media(max-width:850px){\n  #discover .ax-banner{padding:18px 31% 18px 20px}\n  #discover .ax-art{width:36%;mask-image:linear-gradient(90deg,transparent,#000 42%)}\n  #discover .ax-label{gap:8px}\n  #discover .ax-label a{gap:8px}\n  #discover .ax-label a::before{width:18px}\n  #discover .arcGrid{grid-template-columns:minmax(0,1fr)}\n}\n@media(max-width:650px){\n  #discover .ax-banner{min-height:0;padding:0 0 12px;display:block}\n  #discover .ax-art{height:110px;width:46%;mask-image:linear-gradient(90deg,transparent,#000 46%)}\n  #discover .ax-banner::before{display:none}\n  #discover .ax-label{padding:15px 0 0 14px;display:block}\n  #discover .ax-label em{font-size:16px}\n  #discover .ax-label a{position:absolute;top:77px;left:14px;max-width:65%;font-size:12px}\n  #discover .ax-label a::before{display:none}\n  #discover .ax-banner h2{\n    margin:2px 38% 0 14px;padding-bottom:32px;font-size:clamp(18px,4.9vw,25px);min-height:68px;letter-spacing:.025em\n  }\n  #discover .ax-banner:has(h2 strong) h2{padding-bottom:6px;min-height:32px}\n  #discover .ax-banner:has(h2 strong) .ax-label{display:contents}\n  #discover .ax-banner:has(h2 strong){display:flex;align-items:flex-start;justify-content:flex-start;padding:13px 0}\n  #discover .ax-banner:has(h2 strong) em{margin-left:14px}\n  #discover .ax-banner:has(h2 strong) .ax-label a{position:static;order:2;margin:0 0 8px 14px;min-height:32px}\n  #discover .ax-banner:has(h2 strong)>small{order:3}\n  #discover .ax-banner>small{position:relative;padding:11px 14px 0;background:var(--ax-paper);font-size:13px;line-height:1.7}\n  #discover .arcTabs{margin-bottom:14px;gap:0}\n  #discover .arcTabs a{min-height:40px;letter-spacing:0;font-size:clamp(11px,3vw,14px);white-space:nowrap}\n  #discover .arcTools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:0 0 14px}\n  #discover .arcTools input{grid-column:1/-1;font-size:14px;min-height:41px;width:100%}\n  #discover .arcTools select{font-size:13px;padding:5px;min-height:39px}\n  #discover .arcTools:has(#arcTo) #arcKind{grid-column:1/-1}\n  #discover #arcCount{padding-left:0;text-align:right;font-size:13px}\n  #discover #arcClear{font-size:13px;min-height:35px;padding:5px 10px}\n  #discover .arcBlock{padding:14px;font-size:14px}\n  #discover .arcBlock h3,#discover .arcHead strong{font-size:20px}\n  #discover .arcBlock p{font-size:16px;line-height:1.8;letter-spacing:.015em}\n  #discover .arcBlock .badge{font-size:12px}\n  #discover .arcImages{gap:7px}\n  #discover .arcImages .picture small{font-size:12px}\n  #discover .arcListen{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}\n  #discover .arcListen button{justify-content:center;font-size:13px;padding:4px;min-height:38px}\n  #discover .arcListen button[data-at]{grid-column:1/-1}\n  #discover .arcFace{font-size:14px;gap:7px;letter-spacing:0}\n  #discover .arcFace img.portrait{width:34px}\n  #discover .arcFace .badge{margin-left:0}\n  #discover .arcSources{gap:7px 14px}\n  #discover .arcSources a{line-height:2}\n  #discover .arcHead{gap:13px}\n  #discover .arcLog section{padding-left:19px}\n  #discover .arcLog{margin-inline:6px}\n}\n@media(prefers-reduced-motion:no-preference){\n  #discover .arcBlock details[open]>p{animation:ax-in .28s ease-out both}\n  #discover .arcListen button,#discover .arcLink,#discover .arcNav a{transition:color .18s,background-color .18s,border-color .18s}\n  @keyframes ax-in{from{opacity:.6;translate:0 3px}to{opacity:1;translate:0 0}}\n}\n@media(prefers-reduced-motion:reduce){\n  #discover .arcTabs a::after,#discover .arcBlock{transition:none}\n}\n</style></template>".replaceAll("assets/crest.png",crest))
const springBooks={"oracle":true,"names":true,"bloom":true}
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

function loadReference(){

'use strict'
const $=id=>document.getElementById(id),html=(id,t)=>$(id).innerHTML=t
const {stats,songs,releases,shows,members,memories,annual,archive,musicBoxEpisode:episode,shareMode=false}=window.archiveCatalog,K='日野下花帆',params=new URLSearchParams(location.search)
const el=document.documentElement
if(window!==parent)el.classList.add('desk')
el.classList.toggle('dark',params.get('theme')==='dark'||(!params.has('theme')&&matchMedia('(prefers-color-scheme:dark)').matches))
$('theme').onclick=()=>el.classList.toggle('dark')
document.addEventListener('click',event=>{
 const a=event.target.closest('a[href^="oracle.html"],a[href^="names.html"],a[href^="bloom.html"]')
 if(!a)return
 const dest=new URL(a.href)
 dest.searchParams.set('theme',el.classList.contains('dark')?'dark':'light')
 a.setAttribute('href',dest.pathname.split('/').pop()+dest.search+dest.hash)
},true)
window.addEventListener('message',e=>{if(e.source===parent&&e.origin===location.origin&&e.data?.songTheme)el.classList.toggle('dark',e.data.songTheme==='dark')})
const E=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const N=x=>String(x??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'')
const link=(u,n,c='')=>u?'<a class="link '+c+'" href="'+E(u)+'" target="_blank" rel="noreferrer">'+E(n)+' ↗</a>':''
const b=(t,c='')=>'<span class="badge '+c+'">'+E(t)+'</span>'
const artist=s=>s.versions[0]?.artist||s.game[0]?.singers.join('、')||s.withmeets[0].members.join('、')
const branches=['スリーズブーケ','DOLLCHESTRA','みらくらぱーく！','Edel Note','蓮ノ空女学院スクールアイドルクラブ','PRINCEε>ε>','Ruri&To']
const labels=['Cerise Bouquet','DOLLCHESTRA','Mira-Cra Park!','Edel Note','俱乐部全员名义','PRINCEε>ε>','Ruri&To']
html('group','<option value="">全部组合</option>'+branches.map((v,i)=>'<option value="'+E(v)+'">'+E(labels[i])+'</option>').join(''))
const filters=[['全部',s=>true],['花帆参与',s=>s.kaho],['花帆独唱版',s=>s.kahoSolo],['花帆点唱',s=>s.wmKaho],['配信歌单',s=>s.withmeets],['有剧情线索',s=>s.story&&s.story.type!=='发行资料'],['有歌词画面',s=>s.lyrics.length],['翻唱',s=>!s.versions.length],['跨企划',s=>s.kind==='跨企划']]
if(shareMode)filters.splice(6,1)
const boxFilter=filters.length
filters.push(['花帆的音乐盒',s=>s.musicBox])
const albums=new Map(releases.map(r=>[r.id,r])),events=new Map(shows.map(f=>[f.id,f]))
const albumOf=s=>albums.get($('discFilter').value||s.discIds[0])
const eventIds=s=>s.fesIds.concat(s.recIds)
const isRef=r=>r.category==='原曲参考'
const track=(r,s)=>((fromRecord?.id===r.id&&r.extraTracks?.find(t=>t.no===fromRecord.no&&t.id===s.id))||r.tracks.find(t=>t.id===s.id))
const altName=r=>isRef(r)?'原曲参考'+(r.nickname==='原曲收录'?'':' · '+r.nickname):r.nickname
const labelOf=r=>altName(r)+'　'+r.title
const stageName=f=>f.date+'　'+f.label
const partName=t=>t.section+' '+t.no
function choices(list,group,label){
 const groups=new Map()
 for(const item of list){
  const k=group(item)
  if(!groups.has(k))groups.set(k,[])
  groups.get(k).push('<option value="'+E(item.id)+'">'+E(label(item))+'</option>')
 }
 return Array.from(groups,([k,opts])=>'<optgroup label="'+E(k)+'">'+opts.join('')+'</optgroup>').join('')
}
html('discFilter','<option value="">全部唱片 · 按专辑或单曲查找</option>'+choices(releases,r=>isRef(r)?'翻唱原曲参考':r.date.slice(0,4)+' 年',labelOf))
html('eventFilter','<option value="">全部场次 · Fes×LIVE 与 ReC</option>'+choices(shows,f=>f.term+'期 '+f.type,stageName))
const fesFilter=filters.length,mainFilter=fesFilter+1
filters.push(['Fes×LIVE',s=>s.fesIds.length],['Fes 正篇',s=>{
 const event=events.get($('eventFilter').value)
 return event?event.tracks.some(t=>t.id===s.id&&t.section==='正篇'):s.fesMain
}],['Fes×ReC',s=>s.recIds.length])
let active=0,selected='s504',matches=[],fromRecord=null,shelfY=0
const songStats=stats.songs+' 首作品　·　'+stats.kaho+' 首花帆参与（含点唱）　·　'+(shareMode?stats.releases+' 张唱片':stats.videos+' 支本地歌词 MV')
const cnNames={'沙耶香':'さやか','大泽':'大沢','瑠璃乃':'瑠璃乃','缀理':'綴理','夕雾':'夕霧','藤岛':'藤島','小铃':'小鈴','姬芽':'姫芽','塞拉斯':'セラス','莲之空':'蓮ノ空','樱花':'桜','三连华':'三連華'}
const searchable=s=>N([s.id,s.title,s.reading,s.english,s.moe?.title,s.kind,...s.aliases,s.story?.text,s.story?.addendum?.text,s.story?.type,s.originalArtist,...s.lyricists,...s.composers,...s.arrangers,...s.versions.flatMap(v=>[v.label,v.artist,v.formation,...v.singers,...v.releases.map(r=>r.name)]),...s.game.flatMap(v=>[v.gameId,v.label,v.group,v.term+'期',...v.singers]),...(s.withmeets||[]).flatMap(w=>[w.date,w.name,...w.members]),...s.lyrics.flatMap(l=>l.items.map(x=>x[1])),...s.localTexts.map(t=>t.text)].filter(Boolean).join(' '))
const index=new Map(songs.map(s=>[s.id,searchable(s)+(s.musicBox?N([s.musicBox.theme,s.musicBox.check,s.musicBox.basis,...s.musicBox.archives.flatMap(w=>[w.date,w.name]),...s.musicBox.parts.flatMap(c=>[c.kind,c.text])].join(' ')):'')]))
for(const s of songs){
 const discs=s.discIds.map(i=>albums.get(i)).flatMap(r=>[r.title,r.series,r.category,r.nickname,...r.aliases])
 const stages=eventIds(s).map(i=>events.get(i)).flatMap(f=>[f.type,f.term+'期',f.date,f.label,f.name,f.venue,...f.tracks.filter(t=>t.id===s.id).map(t=>t.section)])
 index.set(s.id,index.get(s.id)+' '+[...discs,...stages].map(N).join(' '))
}
function clearCriteria(){
 for(const id of ['group','q','eventFilter','discFilter'])$(id).value=''
 active=0
 fromRecord=null
 $('backRecord').hidden=true
}
function browse(kind,id,song){
 clearCriteria()
 $(kind).value=id
 selected=song
 apply()
 $('entry').scrollIntoView({block:'start'})
}
const clock=t=>[Math.floor(t/60),t%60].map(v=>String(v).padStart(2,'0')).join(':')
function boxCard(m){
 if(!m)return ''
 const earlier=m.related
 return '<section id="musicbox"><div class="flex"><h3>花帆的音乐盒　·　'+E(m.theme)+'</h3>'+b('第 '+m.order+' 首','rose')+'</div>'+
 '<small>'+episode.date+'　'+E(episode.series)+'　·　'+(shareMode?'花帆口述摘要，时间按整理时的片源标注。':'花帆口述摘要，点时间回看节目原片')+'</small>'+
 m.parts.map((c,i)=>{
   const label=clock(c.start)+'–'+clock(c.end)+'　'+E(c.kind)
   return '<p class="moment">'+(shareMode?'<b>'+label+'</b>　':'<button data-part="'+i+'" aria-pressed="false">▶ '+label+'</button>')+archiveEvidence.html('musicbox',c)+' '+E(c.text)+'</p>'
 }).join('')+
 '<div id="player"></div><p class="check"><strong>资料对照　</strong>'+E(m.check)+'</p>'+
 (earlier?'<div class="links">'+E(earlier.date+'　'+earlier.name)+link(earlier.clip,'官方短片')+link(earlier.notes,'旧配信整理')+'</div>':'')+
 '<details id="boxSource"><summary>原片与核对时段</summary><small>'+E(episode.title)+(episode.file?'　·　'+E(episode.file):'')+'</small>'+
 m.parts.map(c=>'<small>'+clock(c.start)+'　'+E(c.kind)+'　·　'+E(c.method)+'</small>').join('')+'</details>'+
 '<div class="links">'+link(episode.url,'官方节目')+
 (active===boxFilter?'':'<button id="showBox">按节目顺序看 '+stats.musicBoxSongs+' 首</button>')+'</div></section>'
}
function setupBox(m){
 if($('showBox'))$('showBox').onclick=()=>{clearCriteria();active=boxFilter;apply()}
 
}
function apply(){
 const group=$('group').value,sort=$('sort').value
 const disc=albums.get($('discFilter').value),event=events.get($('eventFilter').value)
 const words=$('q').value.trim().split(/\s+/).map(x=>[N(x),N(Object.entries(cnNames).reduce((v,[a,b])=>v.replaceAll(a,b),x))])
 const found=songs.filter(s=>(!disc||s.discIds.includes(disc.id))&&(!event||eventIds(s).includes(event.id))&&
  (!group||s.versions.some(v=>v.artist===group)||s.game.some(v=>v.group===group))&&
  words.every(ws=>/^(一专|1专)$/.test(ws[0])?s.discIds.includes('d321'):ws.some(w=>index.get(s.id).includes(w))))
 html('filters',filters.map(([name,p],i)=>'<button data-n="'+i+'" aria-pressed="'+(active===i)+'" class="'+(active===i?'on':'')+'">'+(i===1?'<i class="dot"></i>':'')+name+' '+found.filter(p).length+'</button>').join(''))
 matches=found.filter(filters[active][1]).sort((a,c)=>sort==='kana'?(a.reading||a.title).localeCompare(c.reading||c.title,'ja'):(!a.release)-(!c.release)||(a.release||'').localeCompare(c.release||'')*(sort==='new'?-1:1))
 const inBox=active===boxFilter
 const order=event||disc
 $('sort').hidden=inBox||!!order
 if(inBox)matches.sort((a,b)=>a.musicBox.order-b.musicBox.order)
 else if(order)matches.sort((a,b)=>order.tracks.findIndex(t=>t.id===a.id)-order.tracks.findIndex(t=>t.id===b.id))
 $('count').textContent='找到 '+matches.length+' 首'+(inBox?' · 节目顺序':event?' · 演出顺序':disc?' · 唱片曲序':'')
 function subtitle(s){
  if(inBox)return clock(s.musicBox.parts[0].start)+'　'+s.musicBox.theme
  if(event)return event.tracks.filter(t=>t.id===s.id).map(partName).join(' / ')+'　'+track(event,s).artist
  if(disc)return track(disc,s).no+'　'+(track(disc,s).title===s.title?disc.nickname:track(disc,s).title)
  if(active===fesFilter||active===mainFilter){
   const rows=s.fesIds.map(i=>events.get(i)).filter(f=>active!==mainFilter||f.tracks.some(t=>t.id===s.id&&t.section==='正篇'))
   return rows.length+' 场　'+stageName(rows[0])
  }
  return (s.release?.slice(0,4)||s.kind)+'　'+artist(s)
 }
 html('list',matches.map(s=>'<button class="row" data-id="'+s.id+'"><strong>'+(s.kaho?'<i class="dot" title="花帆参与"></i>':'')+E(s.title)+'</strong><small>'+E(subtitle(s))+'</small></button>').join(''))
 if(!matches.some(s=>s.id===selected))selected=matches[0]?.id
 display()
 if(!matchMedia('(max-width:760px)').matches){
   const row=document.querySelector('.row[aria-current=true]')
   if(row)$('list').scrollTop=matches.findIndex(s=>s.id===selected)<4?0:row.offsetTop-$('list').offsetTop-100
 }
}
function cards(s){
 const versions=s.versions.map(v=>'<div class="version"><b>'+E(v.artist)+' '+E(v.label)+'</b> '+(v.formation?b(v.formation):'')+' '+(v.singers.includes(K)?b(v.singers.length===1?'花帆独唱':'花帆参与','gold'):'')+'<div>'+E(v.singers.join('、'))+'</div>'+v.releases.map(r=>'<small>'+E(r.releasedAt)+'　'+E(r.name)+'</small>').join('')+'</div>').join('')
 const games=s.game.map(g=>'<div class="version"><b>'+E(g.label)+'</b> '+b(g.term+'期')+' '+(g.center===K?b('花帆居中','gold'):g.singers.includes(K)?b('花帆参与','gold'):'')+'<div>'+E(g.singers.join('、'))+'</div><small>游戏编号 '+g.gameId+'　中心 '+E(g.center)+(g.support.length?'　仅助演 '+E(g.support.join('、')):'')+'</small></div>').join('')
 return !games&&!versions?'':'<section><h3>谁唱了这首歌</h3>'+(versions?'<div class="muted">唱片与企划 · '+s.versions.length+' 个版本</div>'+versions:'')+(games?'<details '+(!versions?'open':'')+'><summary>游戏阵容 · '+s.game.length+' 条</summary>'+games+'</details>':'')+'</section>'
}
const editionFor=(r,s)=>fromRecord?.id===r.id?fromRecord.pic:track(r,s).preferredEdition||0
const altArt=(r,art)=>r.title+' · '+art.edition
const discDate=r=>r.date?(r.date>stats.asOf?'预定发行 ':'')+r.date+'　':''
function artButton(r,s,lazy=false){
 const n=editionFor(r,s),art=r.editions[n]
 return '<button class="art" data-art="'+r.id+'" data-pic="'+n+'" title="放大封面" aria-label="放大 '+E(altArt(r,art))+'"><img '+(lazy?'loading="lazy" ':'')+'src="'+E(art.file)+'" alt="'+E(altArt(r,art))+'"></button>'
}
const songMap=new Map(songs.map(s=>[s.id,s]))
const fullList=r=>r.tracks.concat(r.extraTracks||[]).sort((a,b)=>a.no.localeCompare(b.no,'en',{numeric:true}))
const albumWords=new Map(releases.map(r=>[r.id,[r.title,r.nickname,r.category,r.series,r.date,...r.aliases,
 ...r.editions.map(e=>e.edition),...fullList(r).flatMap(t=>{
  const song=songMap.get(t.id)
  return [t.title,t.artist,song?.title,song?.moe?.title,song?.english]
 })].filter(Boolean).map(N).join(' ')]))
const headingFor=r=>isRef(r)&&r.nickname==='原曲收录'?r.series:r.nickname
const albumHref=(r,i)=>'#album/'+r.id+'/'+i
const matchType=(r,kind)=>{
 if(kind==='all')return true
 if(kind==='main')return !isRef(r)
 if(kind==='合发')return r.category.includes('合发')
 if(kind==='专辑')return ['正规专辑','迷你专辑','特别专辑'].includes(r.category)
 if(kind==='全团单曲')return ['单曲','全团单曲'].includes(r.category)
 return r.category===kind
}
for(const year of new Set(releases.filter(r=>r.date).map(r=>r.date.slice(0,4))))$('albumYear').add(new Option(year+' 年',year))
function renderShelf(){
 const type=$('albumType').value,order=$('albumOrder').value
 $('albumYear').disabled=type==='原曲参考'
 const year=$('albumYear').disabled?'':$('albumYear').value
 const tokens=$('albumQuery').value.trim().split(/\s+/).map(N).filter(Boolean)
 const results=releases.filter(r=>matchType(r,type)&&(!year||r.date.startsWith(year))&&
   tokens.every(q=>/^(一专|1专)$/.test(q)?r.id==='d321':albumWords.get(r.id).includes(q)))
 results.sort((a,b)=>{
  if(order==='name'||(!a.date&&!b.date))return a.title.localeCompare(b.title,'ja')
  if(!a.date||!b.date)return +!a.date-(+!b.date)
  return a.date.localeCompare(b.date)*(order==='last'?-1:1)
 })
 const covers=results.flatMap(r=>r.editions.map((edition,i)=>({r,edition,i})))
 $('shelfCount').textContent=results.length+' 张唱片 · '+covers.length+' 款封面'
 $('shelfHint').textContent=type==='原曲参考'?'仅列本曲库关联的原曲，可能来自精选集或再版。':'同一张唱片的不同盘面分别展示，点封面查看曲目。'
 html('shelfGrid',covers.map(({r,edition:a,i},pos)=>{
  const tag=isRef(r)?'原曲参考':r.editions.length>1?a.edition:r.date>stats.asOf?'预定发行':''
  const bottom=isRef(r)?'本库收录 '+r.tracks.length+' 首':r.date+'　·　'+r.tracks.length+' 首作品'
  return '<a class="sleeve" href="'+albumHref(r,i)+'" title="'+E(labelOf(r)+' · '+a.edition)+'">'+
   '<span class="tile"><img src="'+E(a.file)+'" alt="" loading="'+(pos<12?'eager':'lazy')+'" decoding="async">'+(tag?'<i>'+E(tag)+'</i>':'')+'</span>'+
   '<strong lang="ja">'+E(r.title)+'</strong><span class="nick">'+E(headingFor(r))+'</span><small>'+E(bottom)+'</small></a>'
 }).join('')||'<p class="muted" style="grid-column:1/-1">没有匹配的专辑。可以换个简称，或重置筛选。</p>')
}
$('albumQuery').oninput=$('albumType').onchange=$('albumYear').onchange=$('albumOrder').onchange=renderShelf
$('shelfReset').onclick=()=>{
 $('albumType').value='main'
 $('albumYear').value=$('albumQuery').value=''
 $('albumOrder').value='first'
 renderShelf()
}
function renderRecord(r,i){
 const a=r.editions[i],tracks=fullList(r),ref=isRef(r)
 const art='<button class="art" data-art="'+r.id+'" data-pic="'+i+'" title="放大封面"><img src="'+E(a.file)+'" alt="'+E(altArt(r,a))+'"></button>'
 const editions=r.editions.length>1?'<div class="links">'+r.editions.map((e,j)=>'<button class="edition" data-edition="'+j+'" aria-pressed="'+(i===j)+'">'+E(e.edition)+'</button>').join('')+'</div>':''
 const head='<div class="meta">'+b(r.category)+(ref?'':E(discDate(r)))+'</div><h2 lang="ja">'+E(r.title)+'</h2>'+
  '<p class="nick">'+E(ref?altName(r):r.nickname)+'</p><small>'+E(r.series)+'</small>'
 const totals=ref?'本库 '+r.tracks.length+' 首':r.tracks.length===tracks.length?tracks.length+' 首':r.tracks.length+' 首作品 · '+tracks.length+' 轨'
 let side=''
 const rows=tracks.map(t=>{
  const [first,second]=t.no.split('-'),nextSide=second?first:''
  const sub=nextSide&&side!==nextSide?'<div class="discSide">DISC '+E(nextSide)+'</div>':''
  side=nextSide
  const num='<span class="number">'+E(second||first)+'</span>'
  if(!t.id)return sub+'<div class="recordRow extra">'+num+'<span>'+b(t.kind)+E(t.title)+'</span></div>'
  return sub+'<a class="recordRow" href="#track/'+r.id+'/'+i+'/'+t.id+(t.kind==='电影版'?'/'+t.no:'')+'">'+num+'<span><strong lang="ja">'+E(t.title)+'</strong><small>'+E(t.artist)+'</small></span><span class="arrow" aria-hidden="true">›</span></a>'
 }).join('')
 const note=ref?'这里只列本曲库翻唱过的原曲，点歌名查看莲之空的翻唱记录。':'点歌名查看演唱版本、剧情与舞台记录。伴奏和配乐仅列曲名。'
 html('record','<a class="backLink" href="#albums">← 返回专辑列表</a><div class="recordGrid"><div class="recordCover">'+art+editions+
  '<div class="links">'+link(a.source,'唱片出处')+link(a.image,'封面来源')+'</div></div><div class="recordText">'+head+
  '<div class="trackHeading"><h3>收录曲目</h3><small>'+totals+'</small></div>'+rows+'<small class="trackNote">'+note+'</small></div></div>')
 document.title=r.title+' · 莲之空档案馆'
 $('record').onclick=e=>{
  const edition=e.target.closest('[data-edition]')
  if(!edition)return
  const j=Number(edition.dataset.edition)
  setRecordHash(albumHref(r,j))
  renderRecord(r,j)
 }
}
function showArt(r,i){
 const a=r.editions[i]
 $('artTitle').textContent=r.title
 $('artLarge').alt=altArt(r,a)
 $('artLarge').src=a.file
 $('artCaption').textContent=altName(r)+'　'+discDate(r)+r.series
 html('artChoices',(r.editions.length>1?r.editions.map((e,j)=>'<button data-art="'+r.id+'" data-pic="'+j+'" aria-pressed="'+(j===i)+'">'+E(e.edition)+'</button>').join(''):'')+link(a.source,'唱片资料')+link(a.image,'封面来源'))
 if(!$('artViewer').open)$('artViewer').showModal()
}
$('closeArt').onclick=()=>$('artViewer').close()
document.addEventListener('click',e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 const {art,pic,jump,browseBy,key,song}=btn.dataset
 if(art)showArt(albums.get(art),+pic)
 if(jump)$(jump).scrollIntoView({block:'start'})
 if(browseBy)browse(browseBy,key,song||selected)
})
function headCard(s,info,links){
 const r=albumOf(s),t=track(r,s)
 const art='<div class="jacket">'+artButton(r,s)+'<button class="albumTitle" data-jump="discs" title="'+E(r.title)+'">'+E(r.title)+'</button>'+
  '<button class="fine" id="toList" data-jump="library">返回列表 ↑</button></div>'
 const stage=s.fesIds.length?'Fes×LIVE '+s.fesIds.length+' 场':'Fes×LIVE 未见记录'
 const pills='<div class="flex pills"><button data-jump="discs" class="badge">'+E(altName(r))+' · '+E(t.no)+'</button>'+
  (s.fesIds.length?'<button data-jump="stages" class="badge rose">'+stage+'</button>':'<small>'+stage+'</small>')+
  (s.recIds.length?'<button data-jump="stages" class="badge gold">ReC '+s.recIds.length+' 场</button>':'')+'</div>'
 return '<div class="songHead"><div>'+info+pills+'</div>'+art+links+'</div>'
}
function trackButtons(group,s,live){
 return '<div class="tracks">'+group.tracks.map(t=>'<button data-browse-by="'+(live?'eventFilter':'discFilter')+'" data-key="'+group.id+'" data-song="'+t.id+'" aria-current="'+(s.id===t.id)+'"><b>'+E(live?partName(t):t.no)+'</b>'+E(t.title)+(live?'<small>'+E(t.artist)+'</small>':'')+'</button>').join('')+'</div>'
}
function discCards(s){
 const chosen=albumOf(s),ref=isRef(chosen)
 const intro=ref?'此处展示原曲的一种收录版本，封面来自 Apple Music。莲之空的翻唱阵容另见本曲记录。':
  '中文简称用于检索。「一专」指正规专辑《夏めきペイン》，「迷你一专」是《Dream Believers》。「合发专」可搜到小队合发单曲和洗牌单曲，按阵容分别编号。'
 const list=[chosen,...s.discIds.filter(id=>id!==chosen.id).map(id=>albums.get(id))]
 return '<section id="discs"><h3>'+(ref?'翻唱 · 原曲参考':'唱片收录 · '+list.length+' 张')+'</h3><small>'+intro+'</small>'+
 list.map(r=>{
  const t=track(r,s),a=r.editions[editionFor(r,s)]
  const versions=r.editions.length>1?r.editions.map((e,i)=>'<button data-art="'+r.id+'" data-pic="'+i+'">'+E(e.edition)+'</button>').join(''):''
  const other=ref?'':('<details '+($('discFilter').value===r.id?'open':'')+'><summary>同碟曲目 · 本库 '+r.tracks.length+' 首</summary>'+trackButtons(r,s,false)+'</details>')
  return '<div class="release">'+artButton(r,s,true)+'<div>'+b(r.nickname)+' <strong>'+E(r.title)+'</strong><small>'+E(discDate(r)+r.series)+'</small>'+
   '<div>'+E(t.no)+'　'+E(t.title)+'</div><div class="links">'+versions+link(a.source,'唱片出处')+link(a.image,'封面来源')+
   '<a class="link" href="'+albumHref(r,editionFor(r,s))+'">查看专辑</a></div>'+other+'</div></div>'
 }).join('')+'</section>'
}
function stageCards(s){
 const ids=eventIds(s)
 if(!ids.length)return ''
 const event=$('eventFilter').value
 const entries=ids.map(i=>events.get(i)).sort((a,b)=>(b.id===event)-(a.id===event))
 return '<section id="stages"><h3>舞台记录</h3>'+entries.map(f=>{
  const own=f.tracks.filter(t=>t.id===s.id)
  const sections=own.map(t=>'<small>'+E(partName(t)+'　'+t.title+'　·　'+t.artist)+'</small>').join('')
  const extra=own.filter(t=>t.source&&t.source!==f.supplement).map(t=>link(t.source,'回看 '+t.no)).join('')
  return '<details class="set" '+(event===f.id?'open':'')+'><summary>'+b(f.term+'期 '+f.type)+' '+E(stageName(f))+sections+'</summary>'+
   '<small>'+E(f.name)+'　'+E(f.venue)+'</small>'+(f.notes?'<small>'+E(f.notes)+'</small>':'')+
   trackButtons(f,s,true)+'<div class="links"><button data-browse-by="eventFilter" data-key="'+f.id+'">按这场浏览</button>'+
   link(f.source,'歌单出处')+link(f.supplement,'日文记录')+extra+link(f.video,'官方回放')+'</div></details>'
 }).join('')+'<small>同日分部单列。幕间串烧另列曲序，ReC 只列 App 转播部分。点曲名可切换到当场歌单。</small></section>'
}
function display(){
 $('talkVideo')?.pause()
 document.querySelectorAll('.row').forEach(r=>r.setAttribute('aria-current',r.dataset.id===selected))
 const s=matches.find(x=>x.id===selected)
 if(!s){html('entry','<div id="empty">没有匹配的歌曲。可以清除筛选，或改用日文歌名。</div>');return}
 const variant=fromRecord&&track(albumOf(s),s).kind==='电影版'?'/'+fromRecord.no:''
 const hash=fromRecord?'#track/'+fromRecord.id+'/'+fromRecord.pic+'/'+s.id+variant:'#'+(active===boxFilter?'musicbox/':'')+s.id
 if(location.hash!==hash)setRecordHash(hash)
 document.title=s.title+' · 莲之空档案馆'
 const st=s.story,v=s.versions.length,sub=Array.from(new Set([s.moe?.title,s.english,s.reading].filter(t=>t&&N(t)!==N(s.title)))).map(E).join('　·　')
 const day=s.release?(s.upcoming?'预定发行 ':albumOf(s).date!==s.release?'曲目发行 ':'发行 ')+s.release:''
 let top='<div class="meta">'+b(s.kind)+(s.kaho?b(s.recordedKaho?'花帆参与':'花帆在配信中唱过','gold'):'')+(s.kahoSolo?b('有花帆独唱版','rose'):'')+E(day)+'</div><h2 lang="ja">'+E(s.title)+'</h2><small>'+sub+'</small>'
 const onDisc=$('discFilter').value&&!isRef(albumOf(s))?track(albumOf(s),s):null
 top+='<p style="margin-top:10px"><strong>'+E(onDisc?.artist||artist(s))+'</strong></p>'
 if(onDisc&&onDisc.title!==s.title)top+='<small>本碟版本　'+E(onDisc.title)+'</small>'
 if(s.originalArtist)top+='<small>原唱　'+E(s.originalArtist)+'</small>'
 top+='<div class="meta"><strong>现实署名</strong>'+[['作词',s.lyricists],['作曲',s.composers],['编曲',s.arrangers]].filter(([k,a])=>a.length).map(([k,a])=>'<span>'+k+'　'+E(a.join('、'))+'</span>').join('　')+'</div>'
 top=headCard(s,top,'<div class="links">'+link(s.moe?.url||s.searchMoe,s.moe?'萌娘百科':'在萌百搜索','primary')+link(s.lyricUrl,v?'日文歌词':'翻唱歌词对照')+link(s.officialVideo,'官方歌词视频')+link(s.officialAlbum,'花帆毕业专辑')+link(s.officialDisc,'官方唱片')+link(s.source,v?'版本出处':'原曲资料')+'</div>')
 if(!v)top+='<small>翻唱的外部歌词用于对照，演唱者或段落可能与游戏版不同。</small>'
 if(!s.lyricUrl&&!s.officialVideo)top+='<small>暂未确认独立歌词页。'+(s.upcoming?'预定曲目的资料可能变更。':'')+'</small>'
 if(s.withmeets){
  top+='<section><h3>With×MEETS · 配信记录</h3>'+s.withmeets.map(w=>'<div class="version">'+b(w.mode,w.mode==='哼唱企划'?'rose':'')+' <b>'+E(w.date)+'　'+E(w.name)+'</b>'+archiveEvidence.html('wm',w)+'<div>'+E(w.members.join('、'))+'</div>'+link(w.clip,'官方短片')+'</div>').join('')+'<small>场次已对照场次目录。分曲演唱名单见 <a href="'+E(s.withmeets[0].source)+'" target="_blank" rel="noreferrer">点唱记录</a>，哼唱不计入演唱数。</small></section>'
 }
 const refs=st?.refs||[]
 let notes='<section id="story"><h3>歌与故事　'+(st?b(st.type,'rose'):'')+'</h3>'+archiveEvidence.html('song',s)+'<p>'+E(st?.text||(!v?'此次为翻唱，原曲创作与莲之空的演出分开记录。':'目前没有核实到这首歌在故事里的创作经过。'))+'</p>'
 if(st)notes+='<small style="margin-top:8px">'+(s.id==='s806'?'已核听花帆 1031532 与吟子 1041517 的特训 1。第 105 期第 5 话第 6 节 532 行谈及首次独自写词，未报曲名，不能据此认定就是本曲。':st.type==='小说中译'?'剧情据异兽UglyBill 的 B 站中译整理。官方日文正文需会员，未逐句对照。':st.type==='舞台记录'?'演出见官方报道，作者推测另见日文整理。':refs.length?'下方标注剧情出处。曲名对应及主创分工如有补充，见资料索引。':st.type==='发行资料'?'这是发行背景，尚无剧情定论。':['花帆口述','翻唱回忆'].includes(st.type)?'依据本期花帆口述。':s.musicBox?'花帆本期的说法可回看原片。早期配信、卡片和演出另参照资料整理。':'来自二手资料整理，待对照原始配信、卡片或出版物。')+'</small>'
 if(st?.addendum)notes+='<h4>企划与舞台补记</h4>'+window.evidenceTags(st.addendum.evidence)+'<p>'+E(st.addendum.text)+'</p>'
 if(st?.citations)notes+='<div class="links">'+st.citations.map(c=>link(c.url,c.label)).join('')+'</div>'
 if(refs.length)notes+='<details><summary>'+(shareMode?'剧情出处':'本地剧情原文')+' · '+refs.length+' 处</summary>'+refs.map(r=>'<div class="ref"><b>'+E(r.label)+'　'+r.script+' · 第 '+r.line+' 行</b>'+(r.excerpt?'<span lang="ja">'+E(r.excerpt)+'</span>':'')+'</div>').join('')+'</details>'
 if(s.cues?.length)notes+='<details><summary>配乐指令 · '+s.cues.length+' 处</summary><small>只说明剧情调用了该配乐，不能据此推断创作或演唱。</small>'+s.cues.map(c=>'<small>'+c.script+' · 第 '+c.line+' 行　'+E(c.asset)+'</small>').join('')+'</details>'
 if(s.musicBox){
  const m=s.musicBox
  notes+='<div class="ref"><b>故事出处　·　'+(s.settingRef?'卡片与场次说明据日文资料整理，原片口述见上方':'节目原片与游戏阵容')+'</b>'+E(m.basis)+'</div>'
  if(m.archives.length)notes+='<details><summary>核对场次目录 · '+m.archives.length+' 场</summary><small>'+E(episode.liveIndex||'节目日期与标题')+'，目录仅核实场次信息。</small>'+m.archives.map(w=>'<div class="ref"><b>'+w.date+'　'+E(w.name)+'</b>'+'</div>').join('')+'</details>'
 }
 if(s.settingRef||s.musicBox?.extra)notes+='<div class="links">'+link(s.settingRef,'设定资料索引 · 日文')+link(s.musicBox?.extra?.url,s.musicBox?.extra?.title)+'</div>'
 const essay={s502:'rewrite',s504:'calendar',s505:'magi',s506:'magi',s507:'tree',s541:'legacy',s565:'rewrite',s592:'sky',s626:'flower',s649:'noise',s652:'noise',s662:'sky',s670:'rewrite',s734:'flower',s747:'rewrite',s787:'noise',s811:'eight',s867:'noise',s883:'calendar',s890:'trail',s917:'sky'}[s.id]
 if(essay)notes+='<a class="longRead" href="oracle.html#'+essay+'">世界观长读　·　让前辈再一次站上舞台 →</a>'
 const nameChapter={"s504": "guitar", "s541": "partner", "s542": "partner", "s565": "wish", "s502": "maple", "s632": "maple", "s648": "spring", "s662": "spring", "s665": "cloth", "s579": "night", "s739": "dawn", "s740": "dawn", "s880": "absence", "s889": "again", "s883": "equal", "g204301": "coffee", "s705": "coffee", "s720": "reverse"}[s.id]
 if(nameChapter)notes+='<a class="namesRead" href="names.html#'+nameChapter+'">人物长读　·　从日野下同学，到花帆 →</a>'
 const bloomChapter={"s504": "ticket", "s648": "thanks", "s672": "voices", "s720": "voices", "s883": "colour", "s867": "bouquet", "s889": "permission", "s891": "permission", "s548": "permission"}[s.id]
 if(bloomChapter)notes+='<a class="bloomRead" href="bloom.html#'+bloomChapter+'">花帆篇　·　所有人都要绽放吗？ →</a>'
 notes+='</section>'
 if(s.musicBox)notes=boxCard(s.musicBox)+notes
 const related=stageCards(s)+discCards(s)
 notes=$('eventFilter').value||$('discFilter').value?related+notes:notes+related
 const local=s.localTexts.map(t=>'<details><summary>本机提供的文本　'+E(t.file)+'</summary><pre>'+E(t.text)+'</pre></details>').join('')
 html('entry',top+notes+local+(s.lyrics.length?'<section><div class="flex"><h3>本地歌词画面</h3><select id="mv" aria-label="歌词版本">'+s.lyrics.map((l,i)=>'<option value="'+i+'">'+E(l.label)+'</option>').join('')+'</select></div><div id="frames"></div></section>':'')+cards(s))
 attachDiscovery(s)
 if(s.musicBox)setupBox(s.musicBox)
 if(s.lyrics.length){$('mv').onchange=()=>frames(s.lyrics[+$('mv').value]);frames(s.lyrics[0])}
}

$('list').onclick=e=>{const btn=e.target.closest('[data-id]');if(btn){selected=btn.dataset.id;display();$('entry').scrollIntoView({block:'start'})}}
$('filters').onclick=e=>{const btn=e.target.closest('button');if(btn){active=+btn.dataset.n;apply()}}
$('q').oninput=$('group').onchange=$('sort').onchange=apply
$('eventFilter').onchange=$('discFilter').onchange=()=>{fromRecord=null;$('backRecord').hidden=true;selected='';apply()}
$('reset').onclick=()=>{clearCriteria();apply()}
// Links between views always use the same work IDs as the songbook.
const pageMap=Object.freeze(Object.assign(Object.create(null),{
 members:'members',member:'members',unit:'members',fes:'fes',show:'fes',
 versions:'versions',memories:'memories',links:'links',timeline:'timeline',gallery:'gallery',archive:'archive'
}))
const personById=new Map(members.map(m=>[m.id,m]))
const personByName=new Map(members.map(m=>[m.name,m]))
const performance=s=>[...s.versions,...s.game]
const sungBy=(s,m)=>performance(s).some(v=>v.singers.includes(m.name))
const soloBy=(s,m)=>performance(s).some(v=>v.singers.length===1&&v.singers[0]===m.name)
const inStream=(s,m,mode)=>s.withmeets?.some(v=>v.mode===mode&&v.members.includes(m.name))
const sungOrRequested=(s,m)=>sungBy(s,m)||inStream(s,m,'点唱')
const allUnits=[
 ['cb','Cerise Bouquet',['スリーズブーケ']],['dc','DOLLCHESTRA',['DOLLCHESTRA']],
 ['mc','Mira-Cra Park!',['みらくらぱーく！']],['en','Edel Note',['Edel Note']],
 ['twilight','誰ソ彼ノ燐光',['誰ソ彼ノ燐光']],['club','全团名义',['蓮ノ空女学院スクールアイドルクラブ','全体曲']],
 ['gelato','かほめぐ♡じぇらーと',['かほめぐ♡じぇらーと']],['holiday','蓮ノ休日',['蓮ノ休日']],
 ['ruri','るりのとゆかいなつづりたち',['るりのとゆかいなつづりたち']],
 ['prince','PRINCEε>ε>',['PRINCEε>ε>']],['rurito','Ruri&To',['Ruri&To']],
 ['joint','三小队联合名义',['スリーズブーケ＆DOLLCHESTRA＆みらくらぱーく！']]
].map(([id,title,names])=>{
 const roster=new Set()
 const tracks=songs.filter(s=>{
  const versions=performance(s).filter(v=>names.includes(v.artist||v.group))
  for(const v of versions)for(const n of v.singers)roster.add(n)
  return versions.length
 })
 return {id,title,names,tracks,people:members.filter(m=>roster.has(m.name))}
})
const byWork=new Map(songs.map(s=>[s.id,memories.filter(m=>m.song===s.id)]))
function tilePhoto(m){
 return '<img class="portrait" src="'+E(m.file)+'" alt="" title="'+E(m.cn)+'">'
}
function faceList(names){
 return '<div class="faces">'+names.map(n=>{
  const m=personByName.get(n)
  return m?'<a class="face" href="#member/'+m.id+'">'+tilePhoto(m)+E(m.short)+'</a>':'<span class="face">'+E(n)+'</span>'
 }).join('')+'</div>'
}
const backTo=(url,label)=>'<a class="backLink" href="#'+E(url)+'">← '+E(label)+'</a>'
const workArt=s=>albums.get(s.discIds[0]).editions[editionFor(albums.get(s.discIds[0]),s)].file
const smallWork=(s,caption,href=s.id)=>'<a class="miniWork" href="#'+E(href)+'"><img loading="lazy" src="'+E(workArt(s))+'" alt=""><span><strong>'+E(s.title)+'</strong><small>'+E(caption)+'</small></span></a>'
const workList=(tracks,caption)=>'<div class="works">'+tracks.map(s=>smallWork(s,caption(s))).join('')+'</div>'
const emptyList='<p class="emptyPage">没有找到符合这些条件的记录。</p>'
const pageHeading=(title,desc)=>'<div class="pageHeading"><h2>'+E(title)+'</h2><small>'+E(desc)+'</small></div>'
const pool={member:{},team:{},fes:{term:'all',q:''},stories:{},variants:{q:''}}
const pageScroll=new Map()
let lastPage='',backPage=''
function rememberPage(){
 if(lastPage)pageScroll.set(lastPage,scrollY)
 backPage=lastPage
 lastPage=''
}
function openPage(mode,id,sub){
 lastPage=location.hash.slice(1)
 const area=pageMap[mode]
 document.title=({members:'成员与小队',fes:'Fes×LIVE 演出',versions:'版本对照',memories:'歌曲回忆',...annualTitles})[area]+' · 莲之空档案馆'
 $('stats').textContent=({members:members.length+' 位成员 · '+allUnits.length+' 个组合与演唱名义',
   fes:stats.fesShows+' 场 Fes×LIVE · '+stats.recShows+' 场 ReC 转播',
   versions:'唱片、游戏与个人版 · 按曲目核对演唱阵容',
   memories:memories.length+' 条记录 · 涉及 '+new Set(memories.map(m=>m.song)).size+' 首歌'})[area]
 if(area==='members')renderPeople(mode,id)
 if(area==='fes')renderFes(mode,id)
 if(area==='versions')renderVersions(id)
 if(area==='memories')renderMemories(id,sub)
 if(area==='links')drawGraph(id)
 if(area==='timeline')drawCalendar(id,sub)
 if(area==='gallery')drawGallery(id)
 if(area==='archive')drawArchive(id,sub)
 scrollTo(0,pageScroll.get(lastPage)||0)
}
function attachDiscovery(s){
 const total=byWork.get(s.id).length
 const count=performance(s).length
 const links=[]
 annualShortcuts(s,links)
 archiveShortcuts(s)
 if(count>1)links.push('<a class="badge" href="#versions/'+s.id+'">版本对照 · '+count+'</a>')
 if(total)links.push('<a class="badge gold" href="#memories/song/'+s.id+'">歌曲回忆 · '+total+'</a>')
 $('entry').querySelector('.pills').insertAdjacentHTML('beforeend',links.join(''))
 if(backPage&&!fromRecord){
  $('backRecord').hidden=false
  $('backRecord').href='#'+backPage
  $('backRecord').textContent='← 返回'+({members:'成员与小队',fes:'演出歌单',versions:'版本对照',memories:'歌曲回忆',...annualTitles})[pageMap[backPage.split('/')[0]]]
 }
}
function renderPeople(mode,id){
 const m=personById.get(id),unit=allUnits.find(u=>u.id===id)
 if(mode==='member'&&m)return personView(m)
 if(mode==='unit'&&unit)return teamView(unit)
 const people=members.map(m=>{
  const total=songs.filter(s=>sungOrRequested(s,m)).length
  const n=memories.filter(r=>r.people.includes(m.id)).length
  return '<a class="memberCard" href="#member/'+m.id+'">'+tilePhoto(m)+'<strong>'+E(m.cn)+'</strong><small>'+
    (total?total+' 首演唱'+(n?' · '+n+' 条回忆':''):'本库暂无演唱记录')+'</small></a>'
 }).join('')
 const tiles=allUnits.map(u=>'<a class="unitCard" href="#unit/'+u.id+'"><div class="stack">'+u.people.map(tilePhoto).join('')+'</div><strong>'+E(u.title)+'</strong><small>'+u.tracks.length+' 首 · 历届共 '+u.people.length+' 人</small></a>').join('')
 html('discover',pageHeading('成员与小队','成员演唱统计含点唱，同曲只计一次。哼唱、助演和谈到过的歌曲单列。')+
  '<div class="memberGrid">'+people+'</div><div class="pageHeading"><h3>小队与组合</h3><small>头像汇总本库不同年份的演唱成员。点进去可分阵容查看。</small></div><div class="units">'+tiles+'</div>')
}
function tabs(id,items,selected,run){
 const paint=key=>{
  html(id,items.map(([k,label])=>'<button data-tab="'+k+'" aria-pressed="'+(key===k)+'">'+E(label)+'</button>').join(''))
  run(key)
 }
 $(id).onclick=e=>{const btn=e.target.closest('[data-tab]');if(btn)paint(btn.dataset.tab)}
 paint(selected)
}
function personView(m){
 const cases=[
  ['sing','全部演唱',s=>sungOrRequested(s,m)],['album','唱片与游戏',s=>sungBy(s,m)],
  ['solo','独唱版',s=>soloBy(s,m)],['center','游戏中心',s=>s.game.some(g=>g.center===m.name)],
  ['wm','配信点唱',s=>inStream(s,m,'点唱')],['hum','哼唱企划',s=>inStream(s,m,'哼唱企划')],
  ['support','游戏助演',s=>s.game.some(g=>g.support.includes(m.name))]
 ].map(([key,label,test])=>[key,label,songs.filter(test)])
 const count=memories.filter(r=>r.people.includes(m.id)).length
 const units=allUnits.filter(u=>u.people.includes(m)&&!['club','joint'].includes(u.id))
 html('discover',backTo('members','全部成员与小队')+'<div class="personHead">'+tilePhoto(m)+'<div><h2>'+E(m.cn)+'</h2>'+(m.name!==m.cn?'<small>'+E(m.name)+'</small>':'')+'<div class="links">'+
  (count?'<a class="link primary" href="#memories/'+m.id+'">歌曲回忆 '+count+'</a>':'')+link(m.source,'官方成员页')+link(m.image,'头像来源')+'</div></div></div>'+
  '<div class="links">'+units.map(u=>'<a class="link" href="#unit/'+u.id+'">'+E(u.title)+'</a>').join('')+'</div>'+
  '<div class="tabRow" id="personTabs"></div><div id="personSongs"></div>')
 tabs('personTabs',cases.map(([k,n,list])=>[k,n+' '+list.length]),pool.member[m.id]||'sing',k=>{
  pool.member[m.id]=k
  const list=cases.find(c=>c[0]===k)[2]
  const caption=s=>{
   const tags=[]
   if(k==='support')return '仅助演的游戏版本 · '+s.game.filter(v=>v.support.includes(m.name)).map(g=>g.gameId).join(' / ')
   if(k==='hum'||k==='wm')return s.withmeets.filter(w=>w.members.includes(m.name)&&w.mode===(k==='wm'?'点唱':'哼唱企划')).map(w=>w.date+' '+w.mode).join(' / ')
   if(s.versions.some(v=>v.singers.includes(m.name)))tags.push('唱片')
   if(s.game.some(v=>v.singers.includes(m.name)))tags.push('游戏')
   if(soloBy(s,m))tags.push('独唱版')
   if(inStream(s,m,'点唱'))tags.push('配信点唱')
   return tags.join(' · ')
  }
  html('personSongs',list.length?workList(list,caption):'<p class="emptyPage">当前收录范围内没有这类记录。</p>')
 })
}
function teamView(u){
 const groups=new Map()
 for(const s of u.tracks)for(const v of performance(s)){
  if(!u.names.includes(v.artist||v.group))continue
  const key=v.singers.slice().sort().join('/')
  if(!groups.has(key))groups.set(key,{names:v.singers,works:new Set()})
  groups.get(key).works.add(s)
 }
 const sets=Array.from(groups.values())
 html('discover',backTo('members','全部成员与小队')+pageHeading(u.title,u.names[0]+' · 按实际歌唱名单合并，跨期同曲可出现在多个阵容。')+
  '<div class="tabRow" id="unitTabs"></div><div id="teamSongs"></div>')
 tabs('unitTabs',[['all','全部 '+u.tracks.length],...sets.map((g,i)=>[String(i),g.names.length>4?g.names.length+' 人阵容 '+(i+1):g.names.map(n=>personByName.get(n)?.short||n).join('、')])],pool.team[u.id]||'all',key=>{
  pool.team[u.id]=key
  const set=sets[+key],tracks=set?[...set.works]:u.tracks
  html('teamSongs',faceList(set?.names||u.people.map(m=>m.name))+workList(tracks,s=>s.release||s.kind))
 })
}
function renderFes(mode,id){
 const f=events.get(id)
 if(mode==='show'&&f){
  const roster=members.filter(m=>f.participants.includes(m.gameId)).map(m=>m.name)
  const duration=f.duration?' · '+Math.floor(f.duration/60)+' 分 '+f.duration%60+' 秒':''
  html('discover',backTo('fes','全部演出')+'<div class="showGrid"><div><img class="poster" src="'+E(f.poster)+'" alt="'+E(f.label)+'"><small title="'+E(f.imageCredit)+'">'+E(f.imageCredit.split(' · ')[0])+'</small>'+
   '<div class="links">'+link(f.source,'歌单出处')+link(f.supplement,'日文记录')+link(f.video,'官方回放')+'</div>'+
   ((wardrobe[f.id]||stage.some(p=>p.show===f.id))?'<div class="links"><a href="#gallery/'+f.id+'">查看本场舞台图与服装 →</a></div>':'')+
   (roster.length?'<h3>场次登记成员</h3>'+faceList(roster)+'<small>按游戏目录列出，分曲名义见歌单。</small>':'')+
   '</div><div>'+b(f.term+'期 '+f.type)+'　'+E(f.date)+pageHeading(f.label,f.name)+
   '<p>'+E(f.venue||'场地未载')+duration+'</p><small>'+E(f.notes)+'</small><div class="trackHeading"><h3>演出歌单</h3><small>'+f.tracks.length+' 条记录</small></div>'+
   f.tracks.map(t=>'<div class="showTrack"><a href="#'+t.id+'">'+b(partName(t),t.section==='正篇'?'':'gold')+'<span><strong>'+E(t.title)+'</strong><small>'+E(t.artist)+'</small></span></a>'+
    (t.source&&t.source!==f.supplement?link(t.source,'回看'):'')+'</div>').join('')+'</div></div>')
  return
 }
 html('discover',pageHeading('Fes×LIVE 演出','同日分部单列，ReC 仅收录 App 转播。可搜索曲名、地点和日期。')+
   '<div class="toolRow"><div class="tabRow" id="termTabs"></div><input type="search" id="fesQ" aria-label="查演出" placeholder="搜歌名、场次或日期"></div><div class="posterGrid" id="posterGrid"></div>')
 $('fesQ').value=pool.fes.q
 const render=()=>{
  pool.fes.q=$('fesQ').value
  const rows=shows.filter(f=>{
   const kind=pool.fes.term,rec=f.type!=='Fes×LIVE'
   if(kind==='rec'?!rec:rec||kind!=='all'&&kind!==f.term)return false
   const hay=[f.name,f.date,f.label,f.venue,...f.tracks.flatMap(t=>[t.artist,t.title,songMap.get(t.id)?.moe?.title])].map(N).join(' ')
   return pool.fes.q.trim().split(/\s+/).every(q=>hay.includes(N(q)))
  })
  html('posterGrid',rows.map(f=>'<a class="posterCard" href="#show/'+f.id+'"><img loading="lazy" class="poster" src="'+E(f.poster)+'" alt=""><div><small>'+E(f.date)+'　'+E(f.term)+'期 · '+f.tracks.length+' 条</small><strong>'+E(f.label)+'</strong><small>'+E(f.tracks.slice(0,3).map(t=>t.title).join(' / '))+'</small></div></a>').join('')||emptyList)
 }
 $('fesQ').oninput=render
 tabs('termTabs',[['all','Fes×LIVE '+stats.fesShows],['103','103期'],['104','104期'],['105','105期'],['rec','ReC '+stats.recShows]],pool.fes.term,k=>{pool.fes.term=k;render()})
}
function versionRows(s){
 const collected=albums.get('dcol104')
 const rows=s.versions.map((v,i)=>{
  const disk=v.releases[0]
  const col=!disk&&collected.tracks.find(t=>t.id===s.id&&N(t.title)===N(s.title+v.label))
  const disc=disk?albums.get('d'+disk.id):col?collected:null
  const date=disk?.releasedAt||disc?.date||''
  const name=v.artist==='蓮ノ空女学院スクールアイドルクラブ'?'全团':v.artist
  return {singers:v.singers,date,disc,label:[v.formation,name,v.label].filter(Boolean).join(' '),type:'唱片与企划',
    info:disk?.name||disc?.title||'未核到对应发行日',order:i}
 })
 rows.sort((a,b)=>+!a.date-(+!b.date)||a.date.localeCompare(b.date)||a.order-b.order)
 return rows.concat(s.game.slice().sort((a,b)=>a.term-b.term).map(g=>({
  singers:g.singers,type:'游戏',label:g.label,info:'编号 '+g.gameId+' · 中心 '+g.center+(g.support.length?' · 仅助演 '+g.support.join('、'):'')
 })))
}
const multi=songs.filter(s=>performance(s).length>1)
function renderVersions(id){
 const s=multi.find(s=>s.id===id)
 if(!s){
  html('discover',pageHeading('版本对照',multi.length+' 首歌有多个唱片、企划或游戏条目。任选一首比较两次演唱的阵容。')+
   '<div class="toolRow"><input id="versionQ" type="search" aria-label="搜索多版本歌曲" placeholder="搜歌名、成员或唱片简称"></div><div id="variantWorks"></div>')
  const show=()=>{
   pool.variants.q=$('versionQ').value
   const results=multi.filter(s=>pool.variants.q.trim().split(/\s+/).every(q=>index.get(s.id).includes(N(q))))
   html('variantWorks',results.length?'<div class="works">'+results.map(s=>smallWork(s,s.versions.length+' 个唱片与企划版本 · '+s.game.length+' 个游戏版本','versions/'+s.id)).join('')+'</div>':emptyList)
  }
  $('versionQ').value=pool.variants.q
  $('versionQ').oninput=show
  show()
  return
 }
 const rows=versionRows(s)
 const collective=rows.filter(r=>r.type!=='游戏'&&r.singers.length>1)
 const end=collective.length>1?rows.indexOf(collective.at(-1)):rows.length-1
 const options=rows.map((v,i)=>'<option value="'+i+'">'+E((v.date||v.type)+' · '+v.label)+'</option>').join('')
 html('discover',backTo('versions','多版本曲目')+'<div class="comparePage"><div class="flex"><h2>'+E(s.title)+'</h2><a class="link" href="#'+s.id+'">歌曲详情</a>'+link(s.source,'版本资料')+'</div>'+
  '<div class="compareControls"><select aria-label="基准版本" id="vLeft">'+options+'</select><button id="swap" aria-label="交换两个版本">⇄</button><select aria-label="对照版本" id="vRight">'+options+'</select></div>'+
  '<div id="delta"></div><small>差异只比较所选版本的署名。独唱、游戏版及企划阵容的变化不代表成员入部或毕业。</small>'+
  '<div class="pageHeading"><h3>版本与演唱阵容</h3><small>唱片按发行日排列，日期未核实的条目随后列出。游戏版独立排列，助演另标。</small></div>'+
  rows.map((v,i)=>'<div class="versionStop" data-stop="'+i+'"><div class="vDate">'+E(v.date||v.type)+'</div><div><strong>'+E(v.label)+'</strong><small>'+E(v.info)+'</small>'+faceList(v.singers)+
   (v.disc?'<a href="'+albumHref(v.disc,editionFor(v.disc,s))+'">'+E(v.disc.nickname)+' ↗</a>':'')+'</div><div class="flex"><button data-left="'+i+'">基准</button><button data-right="'+i+'">对照</button></div></div>').join('')+'</div>')
 const left=$('vLeft'),right=$('vRight')
 const compare=()=>{
  const a=rows[+left.value].singers,c=rows[+right.value].singers
  const groups=[['共同演唱',a.filter(x=>c.includes(x))],['仅基准版',a.filter(x=>!c.includes(x))],['仅对照版',c.filter(x=>!a.includes(x))]]
  html('delta',groups.map(([title,names])=>'<div><strong>'+title+' · '+names.length+'</strong>'+(names.length?faceList(names):'<small>无</small>')+'</div>').join(''))
  for(const button of document.querySelectorAll('.versionStop button'))button.setAttribute('aria-pressed',button.dataset.left===left.value||button.dataset.right===right.value)
 }
 left.value=collective.length>1?rows.indexOf(collective[0]):0
 right.value=end
 left.onchange=right.onchange=compare
 $('swap').onclick=()=>{const x=left.value;left.value=right.value;right.value=x;compare()}
 for(const button of document.querySelectorAll('.versionStop button'))button.onclick=()=>{
  if(button.dataset.left!=null)left.value=button.dataset.left
  else right.value=button.dataset.right
  compare()
  document.querySelector('.compareControls').scrollIntoView({block:'start'})
 }
 compare()
}
function renderMemories(id,sub){
 const song=id==='song'?songMap.get(sub):null
 const state=pool.stories[lastPage]??={person:personById.has(id)?id:'',kind:'',level:'',q:''}
 const initial=song?byWork.get(song.id):memories
 const options=(list,title)=>'<option value="">'+title+'</option>'+list.map(([k,v])=>'<option value="'+E(k)+'">'+E(v)+'</option>').join('')
 const groups=items=>Array.from(new Set(items)).sort((a,b)=>a.localeCompare(b,'zh')).map(x=>[x,x])
 const byLevel=m=>m.level.split(' · ')[0]
 html('discover',(song?backTo(song.id,song.title):id&&personById.has(id)?backTo('member/'+id,personById.get(id).cn):'')+
  pageHeading(song?song.title+' · 歌曲回忆':'歌曲回忆','按故事涉及的人物归类。角色出现在一段回忆里，不一定是说话者或演唱者。日期指谈话或资料日期，含剧情剧透。')+
  '<div class="shelfTools"><select id="memPerson" aria-label="相关成员">'+options(members.filter(m=>initial.some(r=>r.people.includes(m.id))).map(m=>[m.id,m.cn]),'全部成员')+
  '</select><select id="memKind" aria-label="回忆主题">'+options(groups(initial.map(x=>x.kind)),'全部主题')+'</select><select id="memLevel" aria-label="依据类型">'+options(groups(initial.map(byLevel)),'全部依据')+
  '</select><input type="search" id="memQ" aria-label="搜索回忆" placeholder="搜歌名、谈话、故事或日期"><button id="memClear" class="fine">重置筛选</button></div>'+
  '<div class="toolRow"><strong id="memCount"></strong></div><div class="memoryGrid" id="memGrid"></div>')
 const fields={person:'memPerson',kind:'memKind',level:'memLevel',q:'memQ'}
 function filter(){
  for(const [key,field] of Object.entries(fields))state[key]=$(field).value
  const rows=initial.filter(x=>{
   if(state.person&&!x.people.includes(state.person)||state.kind&&x.kind!==state.kind||state.level&&byLevel(x)!==state.level)return false
   const s=songMap.get(x.song)
   const text=[s.title,s.moe?.title,s.english,x.kind,x.level,x.basis,x.text,x.position,x.date,...x.people.map(id=>personById.get(id).cn)].map(N).join(' ')
   return state.q.trim().split(/\s+/).every(q=>text.includes(N(q)))
  })
  $('memCount').textContent=rows.length+' 条回忆 · '+new Set(rows.map(x=>x.song)).size+' 首歌'
  html('memGrid',rows.map(x=>{
   const s=songMap.get(x.song)
   const spoken=byLevel(x)==='花帆口述',wm=byLevel(x)==='配信原声'
   const stamp=x.start!==''?' · '+clock(x.start)+'–'+clock(x.end):''
   const source=[x.date,x.basis,x.position].filter(Boolean).join('　')
   return '<div class="memoryCard">'+smallWork(s,x.kind+stamp)+b(x.level,spoken?'gold':wm?'rose':'')+archiveEvidence.html('memory',x)+
    '<p>'+E(x.text)+'</p><div class="flex">'+x.people.map(k=>'<a class="memoryPerson" href="#member/'+k+'">'+E(personById.get(k).short)+'</a>').join('')+'</div>'+
    '<small>'+E(source)+'</small><div class="links">'+
    (spoken&&!shareMode?'<a class="link" href="#moment/'+s.id+'/'+x.start+'">原片定位 '+clock(x.start)+'</a>':'')+
    link(x.source,spoken?'官方节目':'资料出处')+link(x.extra,wm?'出版社书目':spoken?'设定资料':'官方节目')+
    (wm&&s.id==='s752'?'<a class="link" href="#show/202504301">核对开幕场歌单</a>':'')+'</div></div>'
  }).join('')||emptyList)
 }
 for(const [key,field] of Object.entries(fields)){
  $(field).value=state[key]
  $(field).oninput=filter
 }
 $('memClear').onclick=()=>{for(const field of Object.values(fields))$(field).value='';filter()}
 filter()
}

const annualTitles={links:'歌曲关系',timeline:'剧情时间轴',gallery:'卡面与舞台',archive:'歌曲档案'}
const {edges,months,stage,cards:gameCards,wardrobe}=annual
const allPhotos=[...stage,...gameCards]
const edgesOf=id=>edges.filter(e=>e.a===id||e.b===id)
const other=(e,id)=>e.a===id?e.b:e.a
const pickTitle=k=>songMap.get(k).title
const relatedIds=[...new Set(edges.flatMap(e=>[e.a,e.b]))]
const galleryByFile=new Map(allPhotos.map((p,i)=>[p.file,i]))
const goSong=(id,label=pickTitle(id))=>'<a href="#'+id+'">'+E(label)+'</a>'
const dayLink=f=>'<a href="#show/'+f.id+'">'+E(f.date+' · '+f.label)+'</a>'
const optionFor=(v,t,selected)=>'<option value="'+E(v)+'"'+(v===selected?' selected':'')+'>'+E(t)+'</option>'
const topLine=(name,info)=>'<div class="toolRow">'+pageHeading(name,info)+'</div>'
const inMonth=(m,s)=>m.chapters.some(c=>c.hits.some(h=>h.song===s.id))||m.readings.some(r=>r.songs.includes(s.id))||m.shows.some(f=>s.fesIds.includes(f)||s.recIds.includes(f))||
 m.discs.some(d=>s.discIds.includes(d))||m.wm.some(w=>w.tracks.some(t=>t.song===s.id))||m.mem.some(i=>memories[i].song===s.id)
function annualShortcuts(s,links){
 const hits=edgesOf(s.id),pics=allPhotos.filter(p=>p.song===s.id)
 const month=months.find(m=>m.chapters.some(c=>c.hits.some(h=>h.song===s.id)))||months.find(m=>inMonth(m,s))
 if(hits.length||s.versions.length)links.push('<a class="badge" href="#links/'+s.id+'">歌曲关系'+(hits.length?' · '+hits.length:'')+'</a>')
 if(month)links.push('<a class="badge" href="#timeline/'+month.key+'">时间轴 · '+month.key+'</a>')
 if(pics.length||s.fesIds.some(k=>wardrobe[k])){
  links.push('<a class="badge rose" href="#gallery/'+s.id+'">卡面与舞台'+(pics.length?' · '+pics.length:'')+'</a>')
  const sample=[...pics.filter(p=>p.show).slice(0,2),...pics.filter(p=>p.card).slice(0,3)].slice(0,4)
  if(sample.length)$('story').insertAdjacentHTML('afterend','<section class="songPhotos"><div class="flex"><h3>卡面与舞台</h3><a href="#gallery/'+s.id+'">查看全部 '+pics.length+' 张与服装记录 →</a></div><div class="filmStrip">'+sample.map(photoButton).join('')+'</div></section>')
 }
}
const graphState={query:'',kind:''}
function drawGraph(id){
 const s=songMap.get(id)||songMap.get('s648'), near=edgesOf(s.id)
 $('stats').textContent=edges.length+' 组歌曲关系 · '+relatedIds.length+' 首作品 · 点击相邻曲继续看'
 const more=new Map()
 for(const d of s.discIds){
  const r=albums.get(d)
  if(r.category==='原曲参考'||r.tracks.length>14)continue
  for(const t of r.tracks)if(t.id&&t.id!==s.id&&!more.has(t.id)&&!near.some(e=>other(e,s.id)===t.id))more.set(t.id,r.nickname)
 }
 const cards=near.map(e=>{
  const k=other(e,s.id),u=songMap.get(k),f=events.get(e.show)
  const sources=[s,u].map(x=>[x.title,x.settingRef||x.story?.citations?.[0]?.url]).filter(x=>x[1])
  const reference=e.url?.includes('bilibili.com')?'B 站中译':e.url===episode.url?'花帆的音乐盒':e.url?.includes('lovelive_hasu')?'官方报道':'场次歌单'
  return '<div class="branch '+(e.level==='编辑对读'?'editor':'')+'"><a class="branchTitle" href="#links/'+k+'"><img src="'+E(workArt(u))+'" alt=""><span>'+b(e.kind,e.level==='编辑对读'?'rose':'')+'<strong>'+E(u.title)+'　→</strong></span></a>'+
    archiveEvidence.html('relation',e)+'<p>'+E(e.text)+'</p><div class="proof">'+goSong(k,'看这首歌')+(f?dayLink(f):'')+link(e.url,reference)+
    sources.map(([title,z])=>link(z,'资料 · '+title)).join('')+'</div></div>'
 }).join('')
 const featured=stage.find(p=>p.song===s.id)||gameCards.find(p=>p.song===s.id)
 const step=goSong(s.id,'歌曲详情')+(featured?'　<a href="#gallery/'+s.id+'">看图集</a>':'')
 html('discover',topLine('歌曲关系','粉色标记是编辑对读。其余连线按剧本、演出、卡片或谈话记录整理，点击曲名可换到下一首。')+
  '<div class="graphBar"><label>从这里开始 <select id="focusSong" aria-label="选择中心曲">'+songs.filter(q=>q.versions.length||relatedIds.includes(q.id)||q===s).map(q=>optionFor(q.id,q.title,q.id===s.id?s.id:'')).join('')+'</select></label>'+
  [['s504','花帆的起点'],['s740','给梢打气'],['g204301','雪色光晕'],['s723','缀理的秘密'],['s592','沙知的回答']].map(([k,t])=>'<a href="#links/'+k+'">'+t+'</a>').join('')+'</div>'+
  '<div class="relationTree"><div class="rootSong"><div class="focusArt"><img src="'+E(featured?.file||workArt(s))+'" alt=""><img class="focusCover" src="'+E(workArt(s))+'" alt=""></div>'+
  '<div class="rootCaption"><small>'+E(artist(s))+'</small><h2>'+E(s.title)+'</h2><p>'+E(s.story?.text||'翻唱作品，暂无独立创作记录。')+'</p><div>'+step+'</div>'+archiveEvidence.html('song',s)+'</div></div>'+
  '<div class="branches">'+(cards||'<div class="branch">这首歌还没有可核实的故事关系。可以从同一张唱片继续找。</div>')+'</div></div>'+
  (more.size?'<h3>同盘曲目</h3><div class="works">'+[...more].map(([k,name])=>smallWork(songMap.get(k),name,'links/'+k)).join('')+'</div>':'')+
  '<div class="toolRow"><h3>全部连线</h3><div class="flex"><select aria-label="关系类型" id="edgeType">'+optionFor('','所有关系',graphState.kind)+[...new Set(edges.map(e=>e.kind))].map(x=>optionFor(x,x,graphState.kind)).join('')+'</select><input id="edgeQuery" type="search" placeholder="搜歌名、人物或故事" aria-label="搜索关系"></div></div><div id="edgeList"></div>')
 $('focusSong').onchange=e=>{followSection('links/'+e.target.value)}
 function rows(){
  const list=edges.filter(e=>(!graphState.kind||e.kind===graphState.kind)&&N(pickTitle(e.a)+pickTitle(e.b)+e.text).includes(N(graphState.query)))
  html('edgeList',list.map(e=>'<div class="edgeRow"><a href="#links/'+e.a+'">'+E(pickTitle(e.a))+'</a>'+b(e.kind,e.level==='编辑对读'?'rose':'')+'<a href="#links/'+e.b+'">'+E(pickTitle(e.b))+'</a></div>').join('')||emptyList)
 }
 $('edgeQuery').value=graphState.query
 $('edgeQuery').oninput=e=>{graphState.query=e.target.value;rows()}
 $('edgeType').onchange=e=>{graphState.kind=e.target.value;rows()}
 rows()
}

const monthName=m=>m.key.slice(0,4)+' 年 '+Number(m.key.slice(5))+' 月'
const monthTitle=m=>m.key==='2023-03'?'出道序章':m.term+'期'
const calendarStore={max:'',current:''}
function drawCalendar(id,sub){
 const exists=key=>months.some(m=>m.key===key)
 const max=exists(sub)?sub:calendarStore.max
 const available=months.filter(m=>!max||m.key<=max)
 const current=exists(id)?id:calendarStore.current||'2023-04'
 const index=available.findIndex(m=>m.key===current)
 const m=available[index<0?available.length-1:index],j=available.indexOf(m)
 calendarStore.current=m.key
 calendarStore.max=max
 const routeTo=(key)=>'#timeline/'+key+(max?'/'+max:'')
 const jump=(i,text)=>available[i]?'<a class="link" href="'+routeTo(available[i].key)+'">'+text+'</a>':'<span class="muted">'+text+'</span>'
 $('stats').textContent='103期起 · 43 话活动记录 · 发行、舞台与回忆'
 const chapters=m.chapters.map(c=>'<div class="chapter"><small>'+monthTitle(m)+' · 活动记录 '+c.code+'</small><h3>'+E(c.title)+'</h3><p>'+E(c.caption)+'</p>'+
  (c.hits.length?'<div class="cueList">'+c.hits.map(h=>'<div>'+goSong(h.song)+'<small>'+E(h.refs.join('　'))+'</small></div>').join('')+'</div>':'')+'</div>').join('')
 const dated=[]
 const put=(date,tag,title,body,img='')=>dated.push({date,markup:'<div class="dated"><div class="when"><strong>'+date.slice(5).replace('-',' / ')+'</strong>'+b(tag)+'</div><div class="dateBody">'+img+'<div><h3>'+title+'</h3>'+body+'</div></div></div>'})
 for(const key of m.discs){
  const r=albums.get(key)
  const first=r.tracks.filter(t=>t.id&&(r.category==='数字发行'||(songMap.get(t.id).release===r.date&&songMap.get(t.id).discIds[0]===key)))
  const desc=first.length?(r.category==='数字发行'?'数字发行　':r.date>stats.asOf?'预定新曲　':'当日发行　')+first.map(t=>goSong(t.id)).join('　'):'<a href="#album/'+key+'">查看版本与曲序</a>'
  put(r.date,r.date>stats.asOf?'预定发行':'唱片发行','<a href="#album/'+key+'">'+E(r.title)+'</a>',
   '<small>'+E(r.nickname)+'　·　'+r.tracks.length+' 轨</small><p>'+desc+'</p><div class="proof">'+link(r.editions[0].source,'发行出处')+'</div>','<img loading="lazy" src="'+E(r.editions[0].file)+'" alt="">')
 }
 for(const key of m.shows){
  const f=events.get(key),p=stage.find(x=>x.show===key)
  put(f.date,f.type==='Fes×LIVE'?'Fes×LIVE':'ReC','<a href="#show/'+key+'">'+E(f.label)+'</a>',
    '<small>'+E(f.venue)+'</small><p>'+f.tracks.map(t=>goSong(t.id,t.title)).join('　')+'</p><div class="proof">'+link(f.source,'歌单出处')+(p?'<a href="#gallery/'+key+'">舞台与服装</a>':'')+'</div>',
    '<img class="showThumb" loading="lazy" src="'+E(p?.file||f.poster)+'" alt="">')
 }
 for(const w of m.wm.filter(t=>t.tracks.length))put(w.date,'WM',E(w.name),'<p>'+w.tracks.map(t=>goSong(t.song,t.mode+' · '+pickTitle(t.song))).join('　')+'</p><div class="proof">'+link(w.tracks[0].source,'配信曲目记录')+'</div>')
 for(const r of m.readings)put(r.date,r.kind,r.songs.map(k=>goSong(k)).join('　'),'<p>'+E(r.text)+'</p><div class="proof">'+r.refs.map(c=>link(c.url,c.label)).join('')+'</div>')
 for(const i of m.mem){
  const v=memories[i]
  const label=v.people.map(id=>personById.get(id)?.short).filter(Boolean).join('、')
  put(v.date,'回忆',goSong(v.song)+'　'+b(label+' · '+v.kind,'rose'),'<p>'+E(v.text)+'</p><small>'+E(v.basis)+'</small><div class="proof"><a href="#memories/song/'+v.song+'">回忆详情</a>'+link(v.source,'出处')+'</div>')
 }
 const dates=dated.sort((a,b)=>a.date.localeCompare(b.date)).map(x=>x.markup).join('')
 const yearOptions=available.map(q=>optionFor(q.key,monthName(q)+' · '+monthTitle(q),m.key)).join('')
 html('discover',topLine('剧情音乐时间轴','剧情按故事月份排列。发行、演出和配信使用各自日期。配乐只标脚本调用，当月回忆按资料日期归档。')+
   '<div class="calendarBar"><div class="flex">'+jump(j-1,'← 上月')+'<select aria-label="浏览月份" id="monthPick">'+yearOptions+'</select>'+jump(j+1,'下月 →')+'</div>'+
   '<label>本页看到 <select id="monthMax" aria-label="本页剧透截止月">'+optionFor('','全部月份',max)+months.map(q=>optionFor(q.key,monthName(q),max)).join('')+'</select></label></div>'+
   (max?'<small class="limitNote">时间轴只显示到 '+monthName(available.at(-1))+'。曲目详情和其他页面仍包含后续资料。</small>':'')+
   '<div class="monthTabs">'+available.filter(q=>monthTitle(q)===monthTitle(m)).map(q=>'<a href="'+routeTo(q.key)+'" aria-current="'+(q===m?'date':'false')+'">'+Number(q.key.slice(5))+'月</a>').join('')+'</div>'+
   '<div class="calendarGrid"><div><div class="chapterBlock"><small>'+monthTitle(m)+'</small><h2>'+monthName(m)+'</h2>'+
   (chapters||'<p>'+(m.key==='2023-03'?'从出道唱片开始，下个月进入103期活动记录。':'活动记录目录未列出这个月的主线话数。')+'</p>')+
   '<small>出处　游戏活动记录目录与剧本编号。行号从 1 开始。</small></div>'+
   (max?'':'<details><summary>未定月的间章与外传</summary>'+annual.interludes.map(h=>'<p>'+goSong(h.song)+'</p><small>'+E(h.refs.join('　'))+'</small>').join('')+'</details>')+'</div>'+
   '<div><h3>这个月的音乐记录</h3>'+(dates||'<small>暂无可定位到本月的曲目记录。</small>')+
   (m.wm.length?'<details id="wmSchedule"><summary>当月 With×MEETS 目录 · '+m.wm.length+' 场</summary><small>游戏场次目录仅核实日期和标题。查到曲目的节目已单独列出。</small>'+m.wm.map(w=>'<p>'+w.date.slice(5)+'　'+E(w.name)+'</p>').join('')+'</details>':'')+'</div></div>')
 $('monthPick').onchange=e=>{followSection(routeTo(e.target.value))}
 $('monthMax').onchange=e=>{
  calendarStore.max=e.target.value
  followSection('timeline/'+(calendarStore.max||m.key)+(calendarStore.max?'/'+calendarStore.max:''))
 }
}

const stageNotes={
 '202306291':'撫子祭首次带来《DEEPNESS》，四人身穿新衣开场。',
 '202308301':'《Mirage Voyage》《眩耀夜行》《ココン東西》三首连演时，三个小队换上了新装。',
 '202310301':'《Trick ＆ Cute》的衣装会发光。对照亮灯和熄灯的两张照片可以看到变化。',
 '202311291':'衣装投票后，DOLLCHESTRA 穿《Take It Over》唱《KNOT》，公园穿《アイデンティティ》唱《ド！ド！ド！》，花束穿《眩耀夜行》唱《Holiday∞Holiday》。',
 '202312281':'三个小队用十二月的新衣演绎传承曲。全员曲收尾前又换了一次衣装。',
 '202407311':'吟子为这场演出制作衣装时，把社团创立之初的衣料也用在了新衣上。',
 '202503301':'幕间之后九人换上新衣，带来约定重逢的《いつでも、いつまでも》。'
}
const photoLabel=p=>p.show?events.get(p.show).date+' · '+events.get(p.show).label:p.member+' · '+(p.card.endsWith('0')?'初始图':'特训图')
function photoButton(p){
 const label=photoLabel(p)
 return '<button class="picture" data-photo="'+galleryByFile.get(p.file)+'"><img loading="lazy" alt="'+E(pickTitle(p.song))+'" src="'+E(p.file)+'"><small>'+E(label)+'</small></button>'
}
function photoTile(p){
 return '<div class="photoTile">'+photoButton(p)+'<div class="photoFoot">'+goSong(p.song)+(p.show?'<a href="#gallery/'+p.show+'">看本场</a>':'<a href="#gallery/'+p.song+'">看全组</a>')+'</div></div>'
}
const suitName=s=>s.label.replace('ライブ衣装','演出服 ').replace('_上着なし',' · 无外套').replace('_上着あり',' · 有外套').replace('Fes_','Fes · ').replace('制服(冬)_ローファー','冬季制服 · 乐福鞋')
const suitPeople=Object.values(wardrobe).flat().flatMap(s=>s.people)
const suitCount=new Set(suitPeople.map(p=>p.model)).size
const briefName=p=>members.find(m=>m.cn===p.member)?.short||p.member
function suitSet(f,s,i,expanded){
 const title=suitName(s),group=s.people
 const sketch=group.slice(0,5).map(p=>'<img loading="lazy" alt="" src="'+p.front+'">').join('')
 return '<details class="suitSet"'+(expanded?' open':'')+'><summary>'+E(title)+' <span>'+group.length+' 人</span>'+
  '<span class="suitSample" aria-hidden="true">'+sketch+(group.length>5?'<b>+'+(group.length-5)+'</b>':'')+'</span></summary>'+
  '<div class="suitRoster">'+group.map((p,j)=>'<button data-suit="'+f.id+'/'+i+'/'+j+'" title="'+E(p.member+' · '+p.model)+'" aria-label="'+E(p.member+' · '+title+'正反面')+'">'+
  '<img src="'+p.front+'" loading="lazy" width="504" height="840" alt="'+E(title+' · '+p.member)+'"><span>'+E(briefName(p))+'</span></button>').join('')+'</div></details>'
}
function showSuit(fid,setIndex,personIndex){
 const f=events.get(fid),groups=wardrobe[fid],set=groups[setIndex],group=set.people,p=group[personIndex]
 const focusIndex=[...$('suitActions').querySelectorAll('button')].indexOf(document.activeElement)
 $('suitTitle').textContent=p.member+' · '+suitName(set)
 html('suitViews',[['front','正面'],['back','背面']].map(([side,caption])=>'<figure><img src="'+p[side]+'" alt="'+E(p.member+caption)+'"><figcaption>'+caption+'</figcaption></figure>').join(''))
 const step=(dir,label)=>'<button data-suit="'+fid+'/'+setIndex+'/'+((personIndex+dir+group.length)%group.length)+'">'+label+'</button>'
 const swap=groups.map((s,i)=>{
  const j=s.people.findIndex(x=>x.member===p.member)
  return i===setIndex||j<0?'':'<button data-suit="'+fid+'/'+i+'/'+j+'">换看'+E(suitName(s))+'</button>'
 }).join('')
 html('suitActions',(group.length>1?step(-1,'← 上一位')+'<span>'+(personIndex+1)+' / '+group.length+'</span>'+step(1,'下一位 →'):'')+swap)
 html('suitCredit',E(f.date+' · '+f.label)+'　<code>'+E(p.model)+'</code><br>游戏模型静态预览 · 简化材质与光照　'+link(annual.suitSource,'衣装资料'))
 if(!$('suitViewer').open)$('suitViewer').showModal()
 else if(focusIndex>=0)($('suitActions').querySelectorAll('button')[focusIndex]||$('closeSuit')).focus({preventScroll:true})
}
$('closeSuit').onclick=()=>$('suitViewer').close()
document.addEventListener('click',e=>{
 const key=e.target.closest('[data-suit]')?.dataset.suit
 if(key){
  const [fid,i,j]=key.split('/')
  showSuit(fid,+i,+j)
 }
})
$('suitViewer').addEventListener('keydown',e=>{
 const buttons=$('suitActions').querySelectorAll('button')
 if(!$('suitActions').querySelector('span'))return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  buttons[e.key==='ArrowLeft'?0:1].click()
 }
})
function outfit(f,expanded){
 const article=stage.find(p=>p.show===f.id)?.source,sets=wardrobe[f.id]||[],note=stageNotes[f.id]
 if(!sets.length&&!note)return ''
 const shots=stage.filter(p=>p.show===f.id)
 const preview=f.id==='202311291'?shots.slice(1,4):f.id==='202310301'?shots.slice(1):shots.slice(0,2)
 return '<div class="outfit" data-event="'+f.id+'"><div class="proof">'+dayLink(f)+(article?link(article,'蓮ノート报道'):'')+
  (expanded?'':'<a href="#gallery/'+f.id+'">看本场 →</a>')+'</div>'+
  (!expanded&&preview.length?'<div class="costumePhotos">'+preview.map(p=>'<button data-photo="'+galleryByFile.get(p.file)+'"><img loading="lazy" src="'+E(p.file)+'" alt=""><small>'+E(pickTitle(p.song))+'</small></button>').join('')+'</div>':'')+
  (note?'<p>'+E(note)+'</p>':'')+sets.map((s,i)=>suitSet(f,s,i,expanded)).join('')+'</div>'
}
const galleryState={tab:'舞台',query:''}
function drawGallery(id){
 const s=songMap.get(id),f=events.get(id),isDetail=s||f
 const photos=allPhotos.filter(p=>s?p.song===s.id:f?p.show===f.id:true)
 const eventsHere=shows.filter(h=>s?s.fesIds.includes(h.id):f?h.id===f.id:true).filter(h=>wardrobe[h.id]||stageNotes[h.id])
 const key=s?.title||f?.label||'卡面与舞台'
 const note='卡面按游戏卡名与曲名匹配。舞台图来自蓮ノート的分曲报道。点击图片可放大并查看来源。'
 const wardrobeNote='<p class="wardrobeNote">展开服装，点成员看正反面。预览按游戏模型绘制，服装目录只标场次，分曲穿搭见官方报道。<br>场次依据 live_costumes.json　'+link(annual.suitSource,'衣装主数据')+'</p>'
 $('stats').textContent=gameCards.length+' 张卡面 · '+stage.length+' 张舞台图 · '+suitCount+' 款服装模型'
 html('discover',(isDetail?backTo('gallery','全部图集')+'　'+(s?goSong(s.id,'回到歌曲'):dayLink(f)):'')+
  topLine(key,note)+
  (isDetail?'':'<div class="toolRow"><div class="tabRow" id="photoTabs"></div><input id="photoQ" type="search" aria-label="搜索图集" placeholder="搜曲名、成员、卡号或日期"></div>')+'<div id="photoWall"></div>')
 function render(){
  if(!isDetail)html('photoTabs',['舞台','卡面','服装'].map(n=>'<button aria-pressed="'+(galleryState.tab===n)+'" data-wall="'+n+'">'+n+'</button>').join(''))
  const q=isDetail?'':N(galleryState.query)
  const tab=isDetail?'':galleryState.tab
  const images=photos.filter(p=>{
   const a=events.get(p.show),song=songMap.get(p.song)
   return N([song.title,song.moe?.title,song.english,artist(song),...song.aliases,p.card,p.member,a?.date,a?.label,a?.venue,
    ...(p.show?performance(song).flatMap(v=>v.singers):[])].join(' ')).includes(q)
  })
  const body=['舞台','卡面'].filter(t=>!tab||tab===t).map(t=>{
   const list=images.filter(p=>t==='舞台'?p.show:p.card)
   return list.length?'<h3>'+t+'　'+list.length+'</h3><div class="photoGrid">'+list.map(photoTile).join('')+'</div>':''
  }).join('')
  const matched=tab&&tab!=='服装'?[]:eventsHere.filter(h=>N([h.date,h.label,h.name,...h.tracks.map(t=>t.title),stageNotes[h.id],...(wardrobe[h.id]||[]).map(t=>t.label+suitName(t)+t.people.map(p=>p.member+p.model).join(' '))].join(' ')).includes(q))
  const costumes=matched.map(h=>outfit(h,!!f||matched.length===1)).join('')
  html('photoWall',body+(costumes?'<h3>场次服装</h3>'+wardrobeNote+'<div class="wardrobeGrid">'+costumes+'</div>':'')+(!body&&!costumes?emptyList:''))
 }
 render()
 if(isDetail)return
 $('photoQ').value=galleryState.query
 $('photoQ').oninput=e=>{galleryState.query=e.target.value;render()}
 $('photoTabs').onclick=e=>{if(e.target.dataset.wall){galleryState.tab=e.target.dataset.wall;render()}}
}
document.addEventListener('click',event=>{
 const btn=event.target.closest('[data-photo]')
 if(!btn)return
 const p=allPhotos[Number(btn.dataset.photo)]
 const group=p.show?stage.filter(x=>x.show===p.show):gameCards.filter(x=>x.song===p.song)
 const i=group.indexOf(p)
 $('artTitle').textContent=pickTitle(p.song)
 $('artLarge').src=p.file
 $('artLarge').alt=photoLabel(p)
 $('artCaption').textContent=photoLabel(p)+'　'+(p.show?'蓮ノート · 报道第 '+p.figure+' 张图':'游戏卡面 · '+p.card+' · image_card_half_'+p.card)
 const step=(pos,label)=>'<button data-photo="'+galleryByFile.get(group[(pos+group.length)%group.length].file)+'">'+label+'</button>'
 html('artChoices',(group.length>1?step(i-1,'←')+' '+(i+1)+' / '+group.length+' '+step(i+1,'→'):'')+
   (p.card?'<a class="link" href="#archive/cards/'+p.card.slice(0,7)+'">卡片语音与故事</a>':'')+link(p.source||annual.cardSource,p.show?'官方报道':'卡片资料')+link(p.image,'图片来源'))
 if(!$('artViewer').open)$('artViewer').showModal()
})

// Each tab can also be reached for just one work. No media is requested on page load.
const dossierTabs={cards:'卡片语音与故事',heritage:'传统曲传承',books:'莲 Note 小说',bonds:'人物关系',wm:'WM 歌曲考古',authors:'剧情词曲作者',first:'初披露',log:'更新日志'}
const dossierIntro={
 cards:'同一张卡的入手与特训图合在一起。语音时间从各段开头算。已核听的片段和据日语自动转写整理的段落分别标明，后者可能听错人名或分工。'+(shareMode?'网页与离线分享版保留卡面、文字和出处，不附音频。':'点下方语音可试听日语对白。'),
 heritage:'从旧名、选曲经过到后来改编。下方列的是可查到的游戏演唱阵容和演出，不能据此倒推最初作者。',
 books:'11 篇 · 33 个分节。已按官方刊载页核对日文题名、日期与分节。会员正文未核，情节据日文读后记或时间线转述。异兽UglyBill 的 B 站中译另列待核线索。分节旁为刊载页显示的字数。',
 bonds:'沿着写歌、赠歌、改词与回忆找两人之间的联系。箭头指向接受心意或帮助的一方，合作也可双向检索。',
 wm:'按节目日期回看。每条列出当期阵容，歌单另列实际参与者。引文整理只标日期，已回听的片段注明说话人或参加者和时间。另处对照只说明相互印证的内容。',
 authors:'只查故事里的分工。仅称「创作」的记录保留原有范围，主笔、改写、提案和推测另标。唱片署名列在下方供对照。',
 first:'剧中清唱、Fes 正篇、ReC、其他活动与发行分别查。Fes 依据本库歌单，其他活动取 LL-Fans 演出表的最早记录。游戏收录和官方试听均不能证明舞台首演。'
}
const arcLink=(tab,id='',name=dossierTabs[tab])=>'<a class="arcLink" href="#archive/'+tab+(id?'/'+E(id):'')+'">'+E(name)+'</a>'
const arcNames=ids=>[...new Set(ids||'')].map(i=>archive.labels[i]).join('、')
const arcRoles=k=>archive.credits[k]||[]
const arcTags=k=>arcRoles(k).map(r=>'<span>'+b(r.role+' · '+arcNames(r.people),r.role.endsWith('待考')?'gold':'')+
 archiveEvidence.html('credits',{...r,work:songMap.get(k)})+'</span>').join(' ')
const arcPics=new Map()
for(const photo of gameCards){
 const key=photo.card.slice(0,7)
 if(!arcPics.has(key))arcPics.set(key,[])
 arcPics.get(key).push(photo)
}
const photoOf=c=>arcPics.get(c.id).slice().sort((a,b)=>a.card.localeCompare(b.card))
const arcCites=k=>{
 const s=songMap.get(k),refs=s.story?.citations||[]
 return '<div class="arcSources">'+link(s.settingRef,'设定整理')+refs.filter(r=>!r.label.includes('唱片')).map(r=>link(r.url,r.label)).join('')+
  (s.story?.refs?.length?goSong(k,'剧情出处 · '+s.story.refs.length+' 处'):'')+'</div>'
}
const arcClock=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0')
const arcHead=(k,detail='')=>'<div class="arcHead"><img alt="" loading="lazy" src="'+E(workArt(songMap.get(k)))+'"><div><strong>'+goSong(k)+'</strong><small>'+E(detail)+'</small></div></div>'
const firstText=k=>archive.first[k].filter(e=>e.mode!=='发行'&&e.mode!=='预定发行')
const arcCardHits=(c,k)=>c.song===k||c.stories.some(a=>a.song===k)
const arcHas=(tab,k)=>tab==='authors'?songMap.get(k).kind==='莲之空':tab==='first'?true:tab==='cards'?archive.cards.some(c=>arcCardHits(c,k)):
 tab==='books'?archive.books.some(a=>a.songs.includes(k)):tab!=='log'&&archive[tab].some(a=>a.song===k)
function arcNav(k,skip=''){
 return '<div class="arcNav">'+Object.keys(dossierTabs).filter(t=>t!==skip&&arcHas(t,k)).map(t=>arcLink(t,k)).join('')+'</div>'
}
function archiveShortcuts(s){
 const k=s.id,first=firstText(k),credit=arcTags(k)
 const demo=first.find(e=>e.date.startsWith('20'))||first[0]
 const msg=demo?E(demo.date+' · '+demo.mode+'　'+demo.title):'最早披露时间待核'
 $('story').insertAdjacentHTML('afterend','<section class="arcShort"><h3>歌曲档案</h3>'+
   (credit?'<div class="flex"><b>剧情分工</b>'+credit+'</div>':'')+
   '<p>'+arcLink('first',k,'初披露记录')+' '+msg+archiveEvidence.html('first',demo)+'</p>'+arcNav(k,'first')+'</section>')
}
function stopSpoken(){
 
}
function voiceControls(c){
 
 return ''
}

function cardPassage(c,x){
 let listen=''
 
 const method=x.basis?'<small>'+E(x.basis)+' · '+arcClock(x.at)+' 起</small>':'<small>据日文台词或资料摘记整理</small>'
 return '<div class="arcPassage">'+b(x.stage)+archiveEvidence.html('cards',x)+
  (x.song!==c.song?' '+goSong(x.song,'提到《'+pickTitle(x.song)+'》'):'')+
  '<p>'+E(x.text)+'</p>'+method+listen+'</div>'
}
function arcCard(c){
 const k=c.song,images=photoOf(c)
 return '<div class="arcImages">'+images.map(photoButton).join('')+'</div>'+
  '<h3>'+goSong(k)+'　'+E(arcNames(c.people))+'</h3><small>'+E([c.rarity,c.id].filter(Boolean).join(' · '))+'</small>'+
  voiceControls(c)+(c.noVoice?'<p>'+b('无专属语音')+archiveEvidence.html('cards',c)+E(c.noVoice)+'</p>':c.stories.map(x=>cardPassage(c,x)).join(''))+
  '<div class="arcSources">'+[...new Set(c.stories.map(x=>x.song))].map(a=>link(songMap.get(a).settingRef,'相关资料 · '+pickTitle(a))).join('')+
  link(c.url,c.noVoice?'4L Wiki · 语音说明':'日文台词')+link(images[0].source||annual.cardSource,'卡片资料')+arcLink('cards',c.id,'单卡链接')+'</div>'
}
function arcHeritage(r){
 const k=r.song,s=songMap.get(k)
 return arcHead(k,r.level)+'<h3>'+E(r.origin)+'</h3>'+archiveEvidence.html('heritage',r)+'<p>'+E(r.text)+'</p><p>'+E(r.after)+'</p>'+
  s.game.map(g=>'<small>'+E(g.term+'期 · '+g.singers.map(x=>personByName.get(x)?.short||x).join('、'))+'</small>').join('')+
  '<div class="arcSources">'+s.fesIds.map(id=>dayLink(events.get(id))).join('')+'</div>'+
  arcCites(k)+arcNav(k,'heritage')
}
function arcBook(r,selected){
 const [summary,scene]=r.text.split('对照活动记录　')
 return '<div class="flex">'+b(r.date)+b(r.level,'gold')+'</div><h3>'+E(r.title)+'</h3><small lang="ja">'+E(r.jp)+'</small>'+
  '<div><small>题名、日期与分节 </small>'+archiveEvidence.html('bookMeta',r)+'</div>'+
  '<p>'+E(r.writer+(r.bylineVerified?' 著':'（署名待核）')+'　·　'+arcNames(r.people))+'</p>'+
  '<small>情节转述 </small>'+archiveEvidence.html('books',r)+'<details'+(selected?' open':'')+'><summary>日文读者笔记与待核线索 · 含剧透</summary><p>'+E(summary)+'</p>'+
  (scene?'<div class="arcPassage"><strong>对照活动记录</strong> '+window.evidenceTags(['direct','analysis'])+'<p>'+E(scene)+'</p><small>日文剧本仅供场景对读，会员小说正文仍待核。</small></div>':'')+
  '<div class="arcSources">'+link(r.review,r.reviewLabel)+(r.moreReviews||[]).map(x=>link(x.url,x.label)).join('')+'</div>'+
  '<p><strong>中译线索 · 原文待核</strong>　'+E(r.translationNote)+'</p><div class="arcSources">'+link(r.cn,'异兽UglyBill · B 站中译')+'</div>'+
  (r.songs.map(k=>'<div class="flex">'+goSong(k)+link(songMap.get(k).settingRef,'设定对照')+'</div>').join('')||'<small>暂未确认具体曲目。</small>')+'</details>'+
  '<div class="arcSources">'+r.parts.map((url,i)=>link(url,'原作 '+(i+1)+'/3 · '+r.sectionChars[i].toLocaleString('zh-CN')+' 字')).join('')+'</div>'
}
function arcBond(r){
 const [a,z]=[...r.people],k=r.song
 const face=i=>(personById.has(i)?tilePhoto(personById.get(i)):'')+E(archive.labels[i])
 const tab=({'卡':'cards','WM':'wm','小说':'books','音乐盒':'wm'})[r.proof.split(' · ')[0]]
 return '<div class="arcFace">'+face(a)+'<span>→</span>'+face(z)+b(r.kind,'rose')+'</div><h3>'+goSong(k)+'</h3>'+archiveEvidence.html('bonds',r)+'<p>'+E(r.text)+'</p><small>'+E(r.proof)+'</small>'+
   (tab?arcLink(tab,k,'查对应记录 →'):'')+arcCites(k)
}
function arcSession(r){
 const k=r.song
 return arcHead(k,r.date+' · '+r.title)+'<small>当期　'+E(arcNames(r.people))+'</small>'+
  r.notes.map(n=>{
   const stamp=n.start!=null?arcClock(n.start)+'–'+arcClock(n.end):''
   const jump=r.box?'<a href="#moment/'+k+'/'+n.start+'">'+stamp+'</a>':E(stamp)
   const photo=n.performance?'<a href="#show/'+n.performance.id+'">'+E(n.performance.label)+' · 演出歌单</a>':''
   const who=n.heard?' · '+arcNames(n.who):''
   return '<div class="arcNote">'+b(n.mode+who,r.box?'rose':'')+' '+jump+archiveEvidence.html('wm',n)+' '+E(n.text)+
    (n.basis?'<small>'+E(n.basis)+'</small>':'')+'<div class="arcSources">'+photo+link(n.url,n.heard?'原声定位 · B 站':r.box?'官方节目':n.basis?'配信引文':'歌单来源')+
    link(n.extra,r.box?'补充资料':n.basis?'延伸阅读':'官方短片')+'</div></div>'
  }).join('')+(r.checks||[]).map(c=>'<div class="arcPassage"><strong>另处对照</strong> '+window.evidenceTags(['support'])+'<p>'+E(c.text)+'</p><small>'+(c.url?link(c.url,c.label):E(c.label))+'</small></div>').join('')+(r.box?arcLink('wm',k,'同曲配信'):'<a href="#timeline/'+r.date.slice(0,7)+'">当月时间轴 →</a>')
}
function arcAuthor(r){
 const k=r.song,s=songMap.get(k),roles=arcTags(k)
 return arcHead(k,r.state)+'<div class="flex">'+(roles||b('剧中词曲待核','gold')+archiveEvidence.html('credits',r))+'</div>'+
  (roles?'<p>'+E(s.story?.text||'')+'</p>':'')+
  '<small>唱片作词　'+E(s.lyricists.join('、')||'待核')+'</small><small>唱片作曲　'+E(s.composers.join('、')||'待核')+'</small>'+
  arcCites(k)+arcNav(k,'authors')
}
function arcFirst(r){
 const k=r.song
 return arcHead(k,r.state)+r.rows.map(e=>'<div class="arcWhen"><div><b>'+E(e.date)+'</b>'+b(e.mode)+'</div><div>'+
   (e.show?'<a href="#show/'+e.show+'">'+E(e.title)+'</a>':E(e.title))+' '+link(e.url,'出处')+archiveEvidence.html('first',e)+'</div></div>').join('')+
   (firstText(k).length?'':'<p>暂未确认莲之空的初披露日期。'+window.evidenceTags(['pending'])+'</p>')+
   (songMap.get(k).kind!=='莲之空'?link(songMap.get(k).source,'翻唱目录'):'')+
   (archive.wm.some(x=>x.song===k)?arcLink('wm',k,'配信中的记录'):'')
}
const arcRender={cards:arcCard,heritage:arcHeritage,books:arcBook,bonds:arcBond,wm:arcSession,authors:arcAuthor,first:arcFirst}
const arcPeople=k=>performance(songMap.get(k)).flatMap(v=>v.singers.map(n=>personByName.get(n)?.id||'')).join('')
function arcRows(tab){
 if(tab==='authors')return songs.filter(s=>s.kind==='莲之空').map(s=>{
  const roles=arcRoles(s.id),state=roles.some(r=>['作词','主笔歌词','作曲'].includes(r.role))?'词曲有分工':
    roles.some(r=>!r.role.endsWith('待考'))?'其他创作记录':roles.length?'仅有推测':'待核'
  return {song:s.id,state,roles,people:roles.map(r=>r.people).join('')}
 })
 if(tab==='first')return songs.map(s=>{
  const rows=archive.first[s.id],state=rows.some(e=>e.show||e.mode.includes('活动')||e.mode.startsWith('WM '))?'有演出或配信记录':'舞台首演待核'
  return {song:s.id,rows,state,people:arcPeople(s.id)}
 })
 if(tab==='cards')return archive.cards.slice().sort((a,b)=>Number(!!b.stories.length)-Number(!!a.stories.length))
 if(tab==='heritage')return archive.heritage.map(a=>({...a,people:arcPeople(a.song)}))
 return archive[tab]
}
const arcKinds=(tab,r)=>({
 cards:()=>[r.stories.length?'有故事':'无专属语音',...new Set(r.stories.map(s=>s.basis&&s.evidence==='direct'?'原声核听':s.basis?'日语转写':'资料整理')),...(r.stories.some(s=>s.song!==r.song)?['跨卡线索']:[]),...(!shareMode&&r.clips.length?['可试听']:[])],
 heritage:()=>[r.level],books:()=>[r.level],bonds:()=>[r.kind],
 authors:()=>[r.state,...r.roles.map(x=>x.role)],first:()=>[r.state,...r.rows.map(x=>x.mode)],
 wm:()=>[r.box?'花帆的音乐盒':'With×MEETS',...r.notes.map(n=>n.mode)]
})[tab]()
const arcFilters=new Map()
function drawArchive(tab,id){
 if(!Object.hasOwn(dossierTabs,tab))tab='cards'
 const selected=songMap.get(id),single=tab==='cards'&&archive.cards.find(c=>c.id===id)
 const base=single?single.song:selected?.id
 const nav='<nav class="arcTabs">'+Object.entries(dossierTabs).map(([k,v])=>'<a aria-current="'+(tab===k?'page':'false')+'" href="#archive/'+k+'">'+E(k==='cards'?'卡片与语音':v)+'</a>').join('')+'</nav>'
 $('stats').textContent='歌曲档案　·　'+dossierTabs[tab]
 document.title=dossierTabs[tab]+' · 莲之空档案馆'
 if(tab==='log'){
  html('discover',nav+'<div class="arcLog"><a href="bloom.html">所有人都要绽放吗？ →</a>　<a href="names.html">从日野下同学，到花帆 →</a>　<a href="oracle.html">让前辈再一次站上舞台 · 第二版 →</a>'+archive.log.trim().split(/\r?\n\r?\n/).map((s,i)=>{
   const [title,...lines]=s.split(/\r?\n/)
   return '<section><h3>'+E(title)+'</h3>'+lines.map(t=>'<p>'+E(t)+'</p>').join('')+'</section>'
  }).join('')+
   '<section><h3>资料说明</h3><p>'+E(stats.asOf)+' 整理'+(stats.upcoming>0?'　·　含 '+E(stats.upcoming)+' 首预定发行曲':'')+'。游戏和唱片的同名版本分别列出。助演不计入歌手。网上歌词请进入原站阅读。</p>'+
   '<p>资料来自活动记录和游戏曲库、<a href="https://www.lovelive-anime.jp/hasunosora/music/cd/" target="_blank" rel="noreferrer">官方唱片目录</a>、'+
   '<a href="https://zh.moegirl.org.cn/zh-cn/莲之空女学院学园偶像俱乐部/音乐列表" target="_blank" rel="noreferrer">萌娘百科音乐列表</a>、LL-Fans 与 LLWiki。补充资料含剧透，点击各曲链接可复查。</p></section>'+
   '<a class="link" download href="更新日志.txt">下载更新日志 ↓</a></div>')
  return
 }
 const rows=arcRows(tab).filter(r=>!base||(single?r.id===id:tab==='cards'?arcCardHits(r,base):tab==='books'?r.songs.includes(base):r.song===base))
 const key=tab+'/'+(id||'')
 if(!arcFilters.has(key))arcFilters.set(key,{q:'',who:'',to:'',kind:'',limit:20})
 const st=arcFilters.get(key)
 const choices=(name,values,attr,all)=>'<select id="'+name+'" aria-label="'+all+'">'+optionFor('',all,st[attr])+values.map(([v,t])=>optionFor(v,t,st[attr])).join('')+'</select>'
 const names=Object.entries(archive.labels).filter(([i])=>rows.some(r=>r.people.includes(i)))
 const kinds=[...new Set(rows.flatMap(r=>arcKinds(tab,r)))]
 const intro=base?'<div class="arcFocus"><strong>'+goSong(base)+'</strong>　'+arcLink(tab,'','全部'+dossierTabs[tab])+'</div>':topLine(dossierTabs[tab],dossierIntro[tab])
 const focus=base?'<small>'+E(dossierIntro[tab])+'</small>':''
 html('discover',nav+intro+focus+'<div class="arcTools"><input id="arcQ" type="search" aria-label="搜索档案" placeholder="曲名、角色、日期或关键词">'+
    choices('arcWho',names,'who',tab==='authors'?'全部创作者':tab==='wm'?'全部出场成员':'全部人物')+
    (tab==='bonds'?choices('arcTo',names,'to','另一位人物'):'')+choices('arcKind',kinds.map(t=>[t,t]),'kind','全部类型')+
    '<button id="arcClear">重置</button><strong id="arcCount"></strong></div><div class="arcGrid" id="arcGrid"></div><div id="arcMore"></div>'+(base?arcNav(base,tab):''))
 if(base&&rows.length<=3)$('arcQ').parentElement.hidden=true
 if(rows.length===1)$('arcGrid').classList.add('arcSingle')
 const fields=rows.map(r=>{
   const ids=r.songs||[r.song,...(r.stories||[]).map(s=>s.song)]
   const words=ids.map(k=>[pickTitle(k),songMap.get(k).aliases].join(' ')).join(' ')
   return {r,kinds:arcKinds(tab,r),text:N(words+' '+arcNames(r.people)+' '+JSON.stringify(r,(k,v)=>['url','parts','clips','extra'].includes(k)?'':v))}
 })
 function render(){
  stopSpoken()
  const tokens=st.q.split(/\s+/).map(N).filter(Boolean)
  const matches=fields.filter(({r,kinds,text})=>tokens.every(t=>text.includes(t))&&(!st.kind||kinds.includes(st.kind))&&
    (!st.who||r.people.includes(st.who))&&(!st.to||r.people.includes(st.to)&&st.who!==st.to)&&
    !(tab==='authors'&&st.who&&st.kind&&r.roles.some(x=>x.role===st.kind)&&!r.roles.some(x=>x.role===st.kind&&x.people.includes(st.who))))
  $('arcCount').textContent=matches.length+' / '+rows.length+' 条'
  html('arcGrid',matches.slice(0,st.limit).map(({r})=>'<article class="arcBlock">'+arcRender[tab](r,!!base)+'</article>').join('')||emptyList)
  html('arcMore',matches.length>st.limit?'<button>再看 '+Math.min(20,matches.length-st.limit)+' 条 ↓</button>':'')
 }
 for(const [field,attr] of Object.entries({arcQ:'q',arcWho:'who',arcTo:'to',arcKind:'kind'})){
  if(!$(field))continue
  $(field).value=st[attr]
  $(field).oninput=e=>{st[attr]=e.target.value;st.limit=20;render()}
 }
 $('arcMore').onclick=()=>{st.limit+=20;render()}
 $('arcClear').onclick=()=>{arcFilters.delete(key);drawArchive(tab,id)}
 render()
}

function setRecordHash(hash){
 history.replaceState(null,'',hash)
 window.dispatchEvent(new Event('spring-replace'))
}
function followSection(hash){
 if(window.springVisit)window.springVisit(hash)
 else location.hash=hash
}
function route(){
 el.dataset.view=location.hash.slice(1).split('/')[0]||'s504'
 stopSpoken()
 $('talkVideo')?.pause()
 if($('artViewer').open)$('artViewer').close()
 if($('suitViewer').open)$('suitViewer').close()
 const [mode,id,num,sid,no]=(location.hash.slice(1)||(shareMode?'albums':'')).split('/')
 const r=albums.get(id),i=r?.editions[Number(num)]?Number(num):0
 const shelf=mode==='albums',detail=mode==='album'&&!!r,custom=pageMap[mode]
 rememberPage()
 el.classList.toggle('albums',!!(shelf||detail||custom))
 $('stats').textContent=shelf||detail?stats.releases+' 张唱片　·　'+stats.originalReferences+' 张原曲参考　·　'+stats.jackets+' 款封面':songStats
 if(!$('shelf').hidden)shelfY=scrollY
 $('songPane').hidden=!!(shelf||detail||custom)
 $('discover').hidden=!custom
 $('record').hidden=!detail
 $('shelf').hidden=!shelf
 $('songMode').setAttribute('aria-current',!shelf&&!detail&&!custom?'page':'false')
 $('albumMode').setAttribute('aria-current',shelf||detail?'page':'false')
 if(!detail)html('record','')
 for(const a of document.querySelectorAll('[data-page]'))a.setAttribute('aria-current',a.dataset.page===custom?'page':'false')
 if(custom){openPage(mode,id,num);return}
 html('discover','')
 if(shelf){
  document.title='专辑浏览 · 莲之空档案馆'
  renderShelf()
  scrollTo(0,shelfY)
  return
 }
 scrollTo(0,0)
 if(detail){renderRecord(r,i);return}
 if(mode==='track'&&r&&r.tracks.some(t=>t.id===sid)){
  clearCriteria()
  $('discFilter').value=r.id
  fromRecord={id:r.id,pic:i,no}
  $('backRecord').href=albumHref(r,i)
  $('backRecord').textContent='← 返回专辑《'+r.title+'》'
  $('backRecord').hidden=false
  selected=sid
 }else if(mode!=='songs'){
  clearCriteria()
  active=mode==='musicbox'||mode==='moment'?boxFilter:0
  selected=(active===boxFilter?id:mode)||'s504'
 }
 apply()
 if(mode==='moment'&&!shareMode){
  const n=songMap.get(id)?.musicBox?.parts.findIndex(c=>c.start===Number(num))
  const item=document.querySelector('[data-part="'+n+'"]')
  if(item){item.focus({preventScroll:true});item.scrollIntoView({block:'center'})}
 }
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
if(params.get('view')!=='details')window.addEventListener('hashchange',route)
route()


;if(layout==="details"){
// These decorations are added to the existing archive views. All original
// filters, song lists and event handlers continue to own their content.
;(()=>{
  'use strict'
  const palette={
    K:'#f5af38',S:'#7caad7',Z:'#96ad56',T:'#cf6265',R:'#f0949f',M:'#db89aa',
    G:'#70b9ad',U:'#f19e54',H:'#9d87cb',C:'#9cbfc5',I:'#7087bd',
    A:'#ed8682',B:'#8093d3',N:'#a38bb9'
  }
  const pictures={
    K:['10315010','25%'],S:['10325011','52%'],Z:['10215011','34%'],T:['10225010','22%'],
    R:['10335010','38%'],M:['10235010','26%'],G:['10415010','30%'],U:['10425010','33%'],
    H:['10435010','29%'],C:['10525010','25%'],I:['10515010','26%']
  }
  const element=(name,style,text)=>{
    const el=document.createElement(name)
    if(style)el.className=style
    if(text)el.textContent=text
    return el
  }
  const art=(file,position)=>{
    const photo=element('img','ep-art')
    photo.src=file
    photo.alt=''
    photo.setAttribute('aria-hidden','true')
    photo.style.objectPosition='center '+(position||'45%')
    return photo
  }
  const accent=(el,id)=>{
    if(palette[id])el.style.setProperty('--ep-tone',palette[id])
  }
  function header(heading,label){
    const copy=element('div','ep-copy')
    copy.append(element('div','ep-eyebrow',label),...heading.childNodes)
    heading.classList.add('ep-hero')
    heading.append(copy)
    return copy
  }
  function jump(copy,text,route){
    const el=element('a','ep-jump',text+'　→')
    el.setAttribute('href','#'+route)
    copy.append(el)
  }
  function jackets(heading,files){
    const stack=element('div','ep-jackets')
    for(const file of files){
      const pic=new Image()
      pic.src=file
      pic.alt=''
      stack.append(pic)
    }
    stack.setAttribute('aria-hidden','true')
    heading.append(stack)
  }
  const artworkByPerson=(el,id)=>{
    const pair=pictures[id]
    accent(el,id)
    if(pair)el.append(art('covers/card'+pair[0]+'.webp',pair[1]))
    else el.classList.add('ep-plain')
  }
  function membersView(panel,heading){
    const label=header(heading,'Members & Units')
    heading.append(art('covers/card10425041.webp','24%'))
    const teamHeading=panel.querySelector('.memberGrid + .pageHeading')
    const jumpToUnit=element('button','ep-jump','小队与组合　↓')
    jumpToUnit.type='button'
    jumpToUnit.onclick=()=>{
      teamHeading.scrollIntoView({block:'start',behavior:!window.archiveMotion()?'instant':'smooth'})
      teamHeading.tabIndex=-1
      teamHeading.focus({preventScroll:true})
    }
    label.append(jumpToUnit)
    jump(label,'阅读人物档案','profiles')
    for(const card of panel.querySelectorAll('.memberCard')){
      const wrap=element('span','ep-frame')
      const photo=card.querySelector('.portrait')
      photo.replaceWith(wrap)
      wrap.append(photo)
      accent(card,card.getAttribute('href').split('/')[1])
    }
    for(const card of panel.querySelectorAll('.unitCard')){
      const id=card.getAttribute('href').split('/')[1]
      const unit=allUnits.find(row=>row.id===id)
      if(unit?.people.length)accent(card,unit.people[0].id)
    }
  }
  function versionPage(panel,id){
    const heading=panel.querySelector('.comparePage > .flex')
    const work=songMap.get(id)
    if(!heading||!work)return
    const cover=new Image()
    cover.src=workArt(work)
    cover.alt=''
    const name=element('div','ep-title')
    name.append(element('div','ep-eyebrow','Version comparison'),heading.querySelector('h2'))
    heading.prepend(cover,name)
    const controls=panel.querySelector('.compareControls')
    for(const [field,title] of [['#vLeft','基准版本'],['#vRight','对照版本']]){
      const select=controls.querySelector(field)
      const group=element('div','ep-select')
      const label=element('label','',title)
      label.htmlFor=select.id
      const caption=element('small')
      select.replaceWith(group)
      group.append(label,select,caption)
      const sync=()=>{
        const track=panel.querySelector('.versionStop[data-stop="'+select.value+'"]')
        caption.textContent=track?.querySelector('small')?.textContent||''
        select.title=select.selectedOptions[0]?.textContent||''
      }
      sync()
      select.addEventListener('change',sync)
      panel.querySelector('#swap').addEventListener('click',sync)
      for(const b of panel.querySelectorAll('.versionStop button'))b.addEventListener('click',sync)
    }
  }
  function update(){
    const view=document.documentElement.dataset.view
    const panel=document.getElementById('discover')
    const active=['members','member','unit','fes','show','versions','memories'].includes(view)
    panel?.classList.toggle('ep-view',active)
    if(!active)return
    const marker=panel?.querySelector('.personHead,.pageHeading,.comparePage,.showGrid')
    if(!marker||marker.hasAttribute('data-ep-ready'))return
    marker.setAttribute('data-ep-ready','')
    const heading=panel.querySelector(':scope > .pageHeading')
    const [,id,sub]=location.hash.slice(1).split('/')
    if(panel.querySelector('.memberGrid'))membersView(panel,heading)
    else if(view==='member'){
      const person=panel.querySelector('.personHead')
      person.querySelector('h2').before(element('div','ep-eyebrow','Member profile'))
      artworkByPerson(person,id)
      if(window.archivePeople[id])jump(person.querySelector('h2').parentElement,'阅读人物志','profile/'+id)
    }else if(view==='unit'){
      const unit=allUnits.find(u=>u.id===id)
      header(heading,'Unit discography')
      const covers=[...new Set(unit.tracks.map(workArt))].slice(0,3)
      jackets(heading,covers)
    }else if(panel.querySelector('.posterGrid')){
      const label=header(heading,'Stage archive')
      heading.classList.add('ep-stage')
      heading.append(art('covers/stage20231228133.webp','80%'))
      jump(label,'北陆地区预选 · 2023.12.28','show/202312281')
    }else if(view==='show'){
      panel.querySelector('.showGrid .pageHeading').prepend(element('div','ep-eyebrow','Live programme'))
    }else if(view==='versions'){
      if(heading){
        const label=header(heading,'Version comparison')
        jump(label,'比较 Dream Believers','versions/s502')
        jackets(heading,['d306','d350','d407'].map(k=>albums.get(k).editions[0].file))
      }else versionPage(panel,id)
    }else if(view==='memories'){
      const label=header(heading,'Song memories')
      const song=id==='song'&&songMap.get(sub)
      if(song){
        jackets(heading,[workArt(song)])
      }else{
        const picker=panel.querySelector('#memPerson')
        function personArt(){
          heading.querySelector('.ep-art')?.remove()
          label.querySelector('.ep-jump')?.remove()
          heading.classList.remove('ep-plain','ep-memory')
          heading.style.removeProperty('--ep-tone')
          if(personById.has(picker.value)){
            artworkByPerson(heading,picker.value)
          }else{
            heading.classList.add('ep-memory')
            heading.append(art('covers/card10314190.webp','43%'))
            const filter=element('button','ep-jump','筛选花帆的歌曲回忆　↓')
            filter.type='button'
            filter.onclick=()=>{
              picker.value='K'
              picker.dispatchEvent(new Event('input',{bubbles:true}))
              picker.focus({preventScroll:true})
            }
            label.append(filter)
          }
        }
        picker.addEventListener('input',personArt)
        panel.querySelector('#memClear').addEventListener('click',personArt)
        personArt()
      }
    }
  }
  window.addEventListener('spring-render',update)
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',update,{once:true})
  else update()
})()

;
// Enhance the original controls in place. The catalog owns routing, filters and galleries.
;(() => {
  const titles = {gallery:'GALLERY & STAGE',timeline:'MUSIC CHRONICLE',links:'SONG CONNECTIONS'}
  const node = (tag, cls, text) => {
    const el=document.createElement(tag)
    el.className=cls
    if(text!=null)el.textContent=text
    return el
  }

  function gallery(page, header) {
    if(!page.querySelector('#photoTabs')){
      const wall=page.querySelector('#photoWall')
      const [first,second]=wall.querySelectorAll('.photoGrid')
      if(second&&first.childElementCount===1&&second.childElementCount<=6)wall.classList.add('aa-facing')
      return
    }
    const strip=node('div','aa-print')
    strip.setAttribute('aria-hidden','true')
    for(const id of ['10225010','10314011','10415071']) {
      const img=node('img','')
      img.alt=''
      img.src='covers/card'+id+'.webp'
      strip.append(img)
    }
    header.append(strip)
    const controls=page.querySelector('#photoTabs').parentElement
    controls.classList.add('aa-galleryTools')
    const input=controls.querySelector('#photoQ')
    input.addEventListener('input',()=>controls.classList.toggle('aa-filtered',!!input.value))
    controls.classList.toggle('aa-filtered',!!input.value)
    // Rebuilding the gallery tabs would otherwise lose focus for keyboard users.
    controls.addEventListener('click',event=>{
      const tab=event.target.closest('[data-wall]')
      if(tab&&event.detail===0)controls.querySelector('[data-wall][aria-pressed=true]')?.focus({preventScroll:true})
    })
  }

  function timeline(page) {
    const block=page.querySelector('.chapterBlock')
    const pick=page.querySelector('#monthPick')
    if(!block||!pick)return
    const head=node('div','aa-monthHead')
    const date=node('div','')
    const marker=block.querySelector(':scope > small')
    const title=block.querySelector(':scope > h2')
    date.append(marker,title)
    head.append(date)
    const month=pick.value.split('-')[1]
    const index=node('span','aa-monthNo',month)
    index.setAttribute('aria-hidden','true')
    head.append(index)
    block.prepend(head)
    // The upper date limit still comes exclusively from the original calendar.
    for(const monthLink of page.querySelectorAll('.monthTabs a')) {
      monthLink.setAttribute('aria-label',monthLink.href.split('#timeline/')[1]?.slice(0,7).replace('-',' 年 ')+' 月')
    }
    page.querySelectorAll('.dateBody > img').forEach(image=>{
      const link=image.nextElementSibling?.querySelector('h3 a[href^="#"]')
      if(!link)return
      const button=node('a','aa-thumb'+(image.classList.contains('showThumb')?' aa-live':''))
      button.setAttribute('href',link.getAttribute('href'))
      button.setAttribute('aria-label',link.textContent)
      image.replaceWith(button)
      button.append(image)
    })
  }

  function graph(page, header) {
    const list=page.querySelector('#edgeList')
    const filter=page.querySelector('#edgeQuery')
    if(!list||!filter)return
    const all=node('button','aa-jump','全部连线 ↓')
    all.type='button'
    all.onclick=()=>{
      filter.focus({preventScroll:true})
      list.previousElementSibling.scrollIntoView({block:'start',behavior:!window.archiveMotion()?'instant':'smooth'})
    }
    header.append(all)
    list.previousElementSibling.classList.add('aa-edgeTools')
    const title=page.querySelector('.rootCaption h2')
    const song=page.querySelector('.rootCaption a')
    if(title&&song) {
      const cover=page.querySelector('.focusArt')
      const action=node('a','aa-songLink')
      action.setAttribute('href',song.getAttribute('href'))
      action.setAttribute('aria-label','打开歌曲详情　'+title.textContent)
      cover.append(action)
    }
  }

  function refresh() {
    const view=document.documentElement.dataset.view
    if(!Object.hasOwn(titles,view))return
    const page=document.getElementById('discover')
    const heading=page?.querySelector('.toolRow > .pageHeading')
    if(!heading||heading.querySelector('.aa-label'))return
    const header=heading.parentElement
    header.classList.add('aa-header')
    heading.prepend(node('div','aa-label',titles[view]))
    if(view==='gallery')gallery(page,header)
    if(view==='timeline')timeline(page)
    if(view==='links')graph(page,header)
  }
  window.addEventListener('spring-render',refresh)
  refresh()
  document.getElementById('artViewer')?.addEventListener('keydown',e=>{
    if(document.documentElement.dataset.view!=='gallery'||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
    const index=e.key==='ArrowLeft'?0:1
    const step=document.querySelectorAll('#artChoices button[data-photo]')[index]
    if(!step)return
    e.preventDefault()
    step.click()
    document.querySelectorAll('#artChoices button[data-photo]')[index]?.focus({preventScroll:true})
  })
})()

;
(() => {
  'use strict'
  // The mastheads illustrate each section, independent of the current search.
  const sections = {
    cards:    ['Card Stories', 10314121, 38],
    heritage: ['Song Heritage', 10215181, 35],
    books:    ['Reading Room', 10315380, 48],
    bonds:    ['Connections', 10214120, 42],
    wm:       ['With×MEETS', 10315340, 50],
    authors:  ['Songwriting', 10314190, 47],
    first:    ['First Performances', 10314011, 39],
    log:      ['Archive Journal', 10215271, 52]
  }
  const area = document.getElementById('discover')
  if (!area) return
  const make = (tag, cls) => {
    const node = document.createElement(tag)
    node.className = cls
    return node
  }
  function enhance() {
    if (document.documentElement.dataset.view !== 'archive') return
    const nav = area.querySelector(':scope > .arcTabs')
    const current = nav?.querySelector('[aria-current=page]')
    const key = current?.getAttribute('href').split('/')[1]
    if (!Object.hasOwn(sections, key) || area.querySelector(':scope > .ax-banner')) return
    const [name, card, y] = sections[key]
    const header = make('div', 'ax-banner')
    const art = make('img', 'ax-art')
    art.alt = ''
    art.src = 'covers/card' + card + '.webp'
    art.style.objectPosition = '50% ' + y + '%'
    const label = make('div', 'ax-label')
    const en = make('em', '')
    en.lang = 'en'
    en.textContent = name
    label.append(en)
    const line = area.querySelector(':scope > .toolRow')
    const focus = area.querySelector(':scope > .arcFocus')
    const title = line?.querySelector('h2') || make('h2', '')
    const note = line?.querySelector('small') || area.querySelector(':scope > .arcFocus + small')
    if (focus) {
      const fullIndex = focus.querySelector('.arcLink')
      if (fullIndex) label.append(fullIndex)
      title.append(focus.querySelector('strong'))
      focus.remove()
    } else if (line) {
      line.remove()
    } else {
      title.textContent = current.textContent
    }
    header.append(art, label, title)
    if (note) header.append(note)
    nav.before(header)
    nav.setAttribute('aria-label', '歌曲档案栏目')
    const filter = area.querySelector('#arcQ')
    if (filter) filter.placeholder = {
      cards: '搜歌名、成员、卡号或故事关键词',
      heritage: '搜曲名、成员或传承记录',
      books: '搜篇名、人物、作者或关键词',
      bonds: '搜人物、歌曲或故事关键词',
      wm: '搜节目名、日期、成员或歌曲',
      authors: '搜歌名、创作者或分工',
      first: '搜歌名、日期或活动名'
    }[key]
    const count = area.querySelector('#arcCount')
    if (count) count.setAttribute('aria-live', 'polite')
    // Restrict the section-specific layout to this newly rendered results grid.
    const grid = area.querySelector('#arcGrid')
    if (grid) grid.dataset.section = key
  }
  window.addEventListener('spring-render', enhance)
  // Reset redraws the original archive without changing the URL.
  new MutationObserver(enhance).observe(area, {childList:true})
  enhance()
})()

;
// Leave the live search form in its original sidebar. The list scrolls independently.
;(()=>{
 'use strict'
 const byId=id=>document.getElementById(id)
 const article=byId('entry'),list=byId('list'),pane=byId('songPane')
 const intro=document.createElement('div')
 intro.className='fileIntro'
 intro.innerHTML='<div><small></small><h2></h2></div><div class="fileTools"><a href="#songs">全部歌曲　→</a></div>'
 pane.insertBefore(intro,byId('filters'))
 byId('q').placeholder='搜歌名、成员、故事、专辑简称或场次'
 byId('count').setAttribute('aria-live','polite')
 byId('library').setAttribute('aria-label','搜索与筛选歌曲')
 function lineArt(){
   if(pane.hidden)return
   for(const row of list.querySelectorAll('.row:not(.illustrated)')){
     const song=songMap.get(row.dataset.id)
     const picture=new Image()
     picture.alt=''
     picture.loading=active===boxFilter?'eager':'lazy'
     picture.src=workArt(song)
     row.prepend(picture)
     row.classList.add('illustrated')
   }
   const current=list.querySelector('[aria-current=true]')
   if(!current)return
   const top=current.offsetTop-list.offsetTop
   if(top+current.offsetHeight<=list.clientHeight)list.scrollTop=0
   else if(top<list.scrollTop||top+current.offsetHeight>list.scrollTop+list.clientHeight)
     list.scrollTop=top-(list.clientHeight-current.offsetHeight)/2
 }
 function refresh(){
   if(pane.hidden)return
   const special=active===boxFilter
   pane.classList.toggle('asBox',special)
   intro.querySelector('small').textContent=special?'KAHO’S MUSIC BOX':'SONG RECORDS'
   intro.querySelector('h2').textContent=special?'花帆的音乐盒':'完整歌曲档案'
   const song=songMap.get(selected),head=article.querySelector('.songHead')
   if(!song||!head||article.querySelector('.toSong'))return
   const jump=document.createElement('a')
   jump.className='toSong';jump.href='#'+song.id;jump.textContent='歌曲详情　→'
   head.querySelector('.links').prepend(jump)
   if(special&&song.musicBox){
     const box=byId('musicbox')
     const scene=document.createElement('div')
     scene.className='boxLead'
     scene.innerHTML='<img alt="" src="covers/card10315010.webp"><div><small></small><h2 lang="ja"></h2></div>'
     scene.querySelector('small').textContent='NO. '+String(song.musicBox.order).padStart(2,'0')+'　/　'+clock(song.musicBox.parts[0].start)
     scene.querySelector('h2').textContent=song.title
     scene.querySelector('div').append(jump)
     const credits=document.createElement('details')
     credits.className='creditFold'
     credits.innerHTML='<summary>演唱、词曲与收录信息</summary>'
     box.before(scene)
     box.after(credits)
     // Keep the original notes on sources and versions with the credits.
     for(const node of Array.from(article.childNodes)){
       if(node===scene)break
       credits.append(node)
     }
     box.querySelector('h3').textContent=song.musicBox.theme
     box.querySelector('.badge').textContent='花帆口述'
     if(!shareMode)box.querySelector('small').textContent=episode.date+'　·　'+episode.series+'　·　点时间回看节目原片'
     const focused=box.querySelector('[data-part]:focus')
     if(focused)focused.scrollIntoView({block:'center'})
   }
 }
 function redraw(){lineArt();refresh()}
 new MutationObserver(lineArt).observe(list,{childList:true})
 new MutationObserver(refresh).observe(article,{childList:true})
 window.addEventListener('spring-render',redraw)
 redraw()
})()

;
;(() => {
  'use strict'
  const page = document.getElementById('discover')
  const one = selector => page.querySelector(selector)
  const many = selector => Array.from(page.querySelectorAll(selector))
  function clearFilters(fields, button) {
    if (!many(fields).some(field => field.value)) return
    one(button)?.click()
    window.dispatchEvent(new Event('spring-render'))
  }
  function calendar({record, index, month, match}) {
    if (!one('#monthPick')) return null
    // A previous visit may have set an earlier spoiler cutoff. Bypass it only
    // for this selected result, then keep the cutoff for subsequent visits.
    if (one('#monthPick').value !== month || (record === 'interlude' && calendarStore.max)) {
      const previous = calendarStore.max
      calendarStore.max = ''
      try {
        drawCalendar(month)
        window.dispatchEvent(new Event('spring-render'))
      } finally { calendarStore.max = previous }
    }
    switch (record) {
      case 'month': return one('.aa-monthHead') || one('.chapterBlock')
      case 'chapter': return many('.chapterBlock .chapter')[index]
      case 'schedule': return many('#wmSchedule p')[index]
      case 'interlude': return many('.calendarGrid details:not(#wmSchedule) p')[index]
      case 'dated': return many('.dated').find(row =>
        row.querySelector('h3')?.textContent === match || row.querySelector('p')?.textContent === match)
    }
    return null
  }
  function find(focus) {
    switch (focus.record) {
      case 'memory':
        clearFilters('#memQ,#memKind,#memPerson,#memLevel', '#memClear')
        return many('#memGrid .memoryCard')[focus.index]
      case 'arc': {
        clearFilters('.arcTools input,.arcTools select', '#arcClear')
        let rows = many('#arcGrid .arcBlock')
        while (rows.length <= focus.index && one('#arcMore button')) {
          one('#arcMore button').click()
          const next = many('#arcGrid .arcBlock')
          if (next.length <= rows.length) break
          rows = next
        }
        const target = rows[focus.index]
        const summary = target?.querySelector('details')
        if (summary) summary.open = true
        return target
      }
      case 'log': return many('.arcLog section')[focus.index]
      case 'edge': return many('.branches .branch')[focus.index]
      default: return focus.month ? calendar(focus) : null
    }
  }
  window.locateRecord = function (focus) {
    if (!focus?.record || !page) return null
    const node = find(focus)
    if (!node) return null
    const details = node.closest('details')
    if (details) details.open = true
    for (const old of many('.locatedHit')) old.classList.remove('locatedHit')
    const block = node.offsetHeight > innerHeight * .82 ? 'start' : 'center'
    node.classList.add('locatedHit')
    node.scrollIntoView({behavior:'instant', block, inline:'nearest'})
    return node
  }
})()

;
;(() => {
  'use strict'
  const viewer = document.getElementById('artViewer')
  const large = document.getElementById('artLarge')
  if (!viewer?.animate || !large) return

  const style = document.createElement('style')
  style.textContent = [
    '#artViewer[data-zoom="ready"] {opacity:0}',
    '#artViewer[data-zoom="ready"]::backdrop {opacity:0}',
    '#artViewer[data-zoom="in"]::backdrop {animation:photo-dim .28s ease-out}',
    '#artViewer[data-zoom="out"]::backdrop {animation:photo-clear .21s ease-in forwards}',
    '#artViewer[data-zoom="in"] > :not(img) {animation:photo-dim .14s .19s ease-out backwards}',
    '#artViewer[data-zoom="out"] > :not(img) {animation:photo-clear .065s ease-out forwards}',
    '@keyframes photo-dim {from{opacity:0} to{opacity:1}}',
    '@keyframes photo-clear {from{opacity:1} to{opacity:0}}',
  ].join('\n')
  document.head.append(style)
  let source, current, frame, zoom, turn

  function stop() {
    cancelAnimationFrame(frame)
    turn?.cancel()
    zoom?.cancel()
    turn = zoom = null
  }
  function reset() {
    stop()
    source = current = null
    delete viewer.dataset.zoom
  }
  function complete() {
    if (viewer.open) viewer.close()
    reset()
  }

  // Both previews use object-fit:contain. Measure the painted rectangle
  // so the first frame matches the thumbnail, even on a wide monitor.
  function bounds(image) {
    const {left,top,width,height} = image.getBoundingClientRect()
    const ratio = image.naturalWidth / image.naturalHeight || width / height
    const w = Math.min(width, height * ratio)
    const h = Math.min(height, width / ratio)
    return {x:left+(width-w)/2, y:top+(height-h)/2, w, h}
  }
  function visible(image) {
    if (!image?.isConnected) return false
    const b = image.getBoundingClientRect()
    return b.width && b.height && b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth
  }
  function travel(thumb, closing) {
    const d = viewer.getBoundingClientRect()
    const img = bounds(large)
    const full = {transform:'translate(0px,0px) scale(1)', clipPath:'inset(0px round 10px)', opacity:1}
    let small = {transform:'translate(0px,8px) scale(.95)',clipPath:full.clipPath,opacity:0}
    if (visible(thumb) && img.w && img.h && d.width) {
      const t = bounds(thumb)
      const k = Math.min(t.w / img.w, t.h / img.h)
      const x = t.x + t.w/2 - d.x - k*(img.x + img.w/2 - d.x)
      const y = t.y + t.h/2 - d.y - k*(img.y + img.h/2 - d.y)
      const inset = [img.y-d.y,d.right-img.x-img.w,d.bottom-img.y-img.h,img.x-d.x]
        .map(value => Math.max(0,value)+'px').join(' ')
      small = {
        transform:'translate('+x+'px,'+y+'px) scale('+k+')',
        clipPath:'inset('+inset+' round '+(5/k)+'px)',
        opacity:1
      }
    }
    const steps = closing ? [full,small] : [small,full]
    zoom = viewer.animate(steps.map(s => ({...s,transformOrigin:'0 0'})), {
      duration:closing ? 215 : 365,
      easing:closing ? 'cubic-bezier(.38,.05,.35,1)' : 'cubic-bezier(.2,.72,.17,1)',
      fill:closing ? 'forwards' : 'none'
    })
  }

  // The original gallery updates the caption, image and controls first.
  // Its arrow buttons also receive clicks from the keyboard shortcuts.
  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-photo]')
    if (!button || !viewer.open || document.documentElement.dataset.view !== 'gallery' || !window.archiveMotion()) return
    const thumb = button.querySelector('img')
    if (!thumb && !source) return
    stop()
    if (thumb) source = thumb
    current = button.dataset.photo
    viewer.dataset.zoom = thumb ? 'ready' : 'in'
    frame = requestAnimationFrame(() => {
      if (!viewer.open || !window.archiveMotion()) return
      if (thumb) {
        viewer.dataset.zoom = 'in'
        travel(thumb, false)
      } else {
        const offset = button.textContent.trim() === '←' ? -15 : 15
        turn = large.animate([
          {opacity:.4,transform:'translateX('+offset+'px) scale(.994)'},
          {opacity:1,transform:'none'}
        ], {duration:220,easing:'cubic-bezier(.2,.65,.22,1)'})
      }
    })
  })

  function requestClose(event) {
    if (!source || !viewer.open || !window.archiveMotion() || event.defaultPrevented) return
    event.preventDefault()
    if (event.type === 'click') event.stopPropagation()
    if (viewer.dataset.zoom === 'out') return
    if (viewer.dataset.zoom === 'ready') return complete()
    viewer.dataset.zoom = 'out'
    if (zoom?.playState === 'running') {
      zoom.reverse()
    } else {
      stop()
      const match = document.querySelector('#photoWall [data-photo="'+current+'"] img')
      travel(visible(match) ? match : source, true)
    }
    zoom.onfinish = complete
  }
  viewer.addEventListener('cancel', requestClose)
  viewer.addEventListener('click', event => {
    if (event.target.closest('#closeArt')) requestClose(event)
  }, true)
  viewer.addEventListener('close', () => { if (!viewer.open) reset() })
  window.addEventListener('archive-motion-change', () => {
    if (viewer.dataset.zoom === 'out') complete()
    else reset()
  })
})()

;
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

}}
}