window.openArchivePage=function(){
'use strict'
const crest=window.localCrest||"assets/crest.png"
document.body.insertAdjacentHTML("beforeend","<template id=\"layout-home\"><style>*{box-sizing:border-box}\n:root{--serif:\"Noto Serif SC\",\"Songti SC\",\"STSong\",SimSun,serif;--crest:url(\"assets/crest.png\")}\nbody{margin:0;font:15px/1.6 \"Segoe UI\",\"Microsoft YaHei UI\",sans-serif;background:#fffbf6;color:#183f3c}\n[hidden]{display:none!important}\nbutton,input,select{font:inherit;color:inherit}\nbutton{cursor:pointer}\n:focus-visible{outline:3px solid #db9427;outline-offset:3px}\n#pages{width:100%;height:100vh;height:100dvh}\n#pages{min-width:0;min-height:0;position:relative;overflow:clip}\n#pages>div{width:100%;height:100%;overflow:auto;isolation:isolate}\n</style>\n<style>#profiles{--paper:#fffcf6;--text:#203e39;--mute:#56716c;--rule:#244a4026;--soft:#f3f2e9;--panel:#fffefa;--accent:#235f53;--title:\"Noto Serif SC\",\"Songti SC\",\"SimSun\",serif;background:var(--paper);color:var(--text);scrollbar-gutter:stable}\n.dark #profiles{--paper:#142522;--text:#f5f2e8;--mute:#afc5bd;--rule:#97c6ae38;--soft:#213431;--panel:#1b302b;--accent:#9ed9c8}\n#profiles a{color:inherit;text-underline-offset:4px}\n#profiles button{background:none;border:0;padding:0;font:inherit;color:inherit}\n#profiles .pfTop{position:sticky;inset:0 0 auto;z-index:4;display:flex;align-items:center;gap:25px;padding:15px max(4vw,calc((100vw - 1180px)/2));background:var(--paper);border-bottom:1px solid var(--rule);font-size:15px;font-weight:600}\n#profiles .pfTop a{text-decoration:none}\n#profiles .pfTop nav{margin-left:auto;display:flex;gap:25px}\n#profiles .pfTop :is(button,a):hover,#profiles .pfLinks a:hover{color:var(--accent);text-decoration:underline;text-underline-offset:5px}\n#profiles .pfBrand{display:flex;align-items:center;gap:10px;font:700 20px/1.3 var(--title);letter-spacing:.06em}\n#profiles .pfBrand i{width:40px;height:40px;background:#426d60 var(--crest) center/92% no-repeat;border-radius:50%}\n#profiles .pfInner{width:min(1180px,92%);margin:auto;padding:clamp(30px,4vw,65px) 0}\n#profiles .pfTitle{display:flex;gap:18px;flex-wrap:wrap;align-items:end;justify-content:space-between;margin-bottom:28px}\n#profiles h1,#profiles h2,#profiles h3{margin:0;font-family:var(--title);line-height:1.35;text-wrap:balance}\n#profiles h1{font-size:clamp(34px,4.1vw,54px);letter-spacing:.05em}\n#profiles small{font:600 14px/1.6 \"Segoe UI\",\"Microsoft YaHei UI\",sans-serif;color:var(--accent);letter-spacing:.1em}\n#profiles p{margin:0;text-wrap:pretty}\n#profiles .pfTitle p{line-height:1.9;color:var(--mute)}\n#profiles .pfGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px 22px}\n#profiles :is(.pfEntry,.pfHero,.pfEssay){--accent:var(--ink);--pastel:color-mix(in srgb,var(--tone) 30%,var(--panel))}\n.dark #profiles :is(.pfEntry,.pfHero,.pfEssay){--accent:var(--night)}\n#profiles .pfEntry{border:1px solid var(--rule);border-radius:20px;background:var(--panel);overflow:hidden;text-decoration:none;box-shadow:0 5px 20px #162d2505;transition:box-shadow .24s}\n#profiles .pfWindow,#profiles .pfArt{display:block;position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(153deg,var(--pastel),color-mix(in srgb,var(--tone) 64%,var(--panel)))}\n#profiles .pfWindow{container-type:inline-size;aspect-ratio:1.12}\n#profiles .pfWindow:before,#profiles .pfArt:before{content:\"\";position:absolute;inset:9% 8% -40%;border:1px solid #fffa;border-radius:50% 50% 15% 15%;background:#fff3}\n#profiles .pfWindow small{position:absolute;left:12px;top:12px;letter-spacing:.02em;color:var(--text);border-radius:20px;background:var(--paper);padding:3px 10px;font-size:12px}\n#profiles .pfWindow img,#profiles .pfArt img{position:absolute;width:110%;height:auto;max-width:none;left:-5%;top:calc(9% - 1.1cqw * var(--head));transition:translate .3s ease}\n#profiles .pfEntry:hover{box-shadow:0 9px 25px #1032281a}\n#profiles :is(.pfEntry,.pfArt):hover img{translate:0 -5px}\n#profiles .pfEntryText{display:grid;padding:15px 19px 19px;gap:3px}\n#profiles .pfEntryText b{font:700 clamp(20px,1.6vw,25px)/1.35 var(--title);overflow-wrap:anywhere}\n#profiles .pfEntryText span{color:var(--accent);font-size:14px;font-weight:600}\n#profiles .pfEntryText em{font-style:normal;color:var(--mute);margin-top:8px;font-size:14px}\n#profiles .pfPerson{max-width:1020px}\n#profiles .pfHero{display:grid;grid-template-columns:38% minmax(0,1fr);border-radius:28px;overflow:hidden;background:var(--panel);border:1px solid var(--rule)}\n#profiles .pfArt{width:100%;container-type:inline-size;min-height:370px;background:linear-gradient(145deg,var(--pastel),color-mix(in srgb,var(--tone) 64%,var(--panel)))}\n#profiles .pfArt img{width:139%;left:-19.5%;top:calc(24px - 1.39cqw * var(--head))}\n#profiles .pfArt span{position:absolute;bottom:17px;left:18px;background:#172c2bcc;color:white;padding:6px 13px;font-size:13px;border-radius:24px}\n#profiles .pfCard{align-self:center;padding:clamp(23px,4vw,53px);min-width:0}\n#profiles .pfCard h1{font-size:clamp(30px,3.3vw,46px);margin:7px 0}\n#profiles .pfKana{color:var(--mute);font-size:14px;overflow-wrap:anywhere}\n#profiles .pfIntro{font:600 18px/1.9 var(--title);margin:22px 0}\n#profiles dl{margin:0;display:flex;flex-wrap:wrap;gap:10px 20px;border-top:1px solid var(--rule);padding-top:16px}\n#profiles dl>div{display:flex;gap:11px}\n#profiles dt{color:var(--mute);flex:none}\n#profiles dd{margin:0}\n#profiles .pfLinks{display:flex;align-items:center;flex-wrap:wrap;gap:11px 19px;margin-top:24px}\n#profiles .pfLinks a{color:var(--accent);font-size:15px;font-weight:600}\n#profiles .pfEssay{max-width:738px;margin:clamp(38px,6vw,78px) auto 0}\n#profiles h2{font-size:clamp(30px,3.5vw,42px);margin:12px 0 16px}\n#profiles .pfLead{font:19px/1.98 var(--title)}\n#profiles .pfTools,#profiles summary{display:flex;align-items:center;gap:16px}\n#profiles .pfTools{margin:38px 0 14px;justify-content:space-between;color:var(--mute);font-size:14px}\n#profiles .pfTools button{border:1px solid var(--rule);border-radius:25px;padding:5px 12px;white-space:nowrap}\n#profiles .pfTools button[aria-checked=true]{background:var(--pastel);color:var(--text)}\n#profiles details{border-block-start:1px solid var(--rule);scroll-margin-top:88px}\n#profiles details:last-of-type{border-bottom:1px solid var(--rule)}\n#profiles summary{padding:21px 4px;cursor:pointer;list-style:none;letter-spacing:.05em}\n#profiles summary::-webkit-details-marker{display:none}\n#profiles summary b{font-size:21px;font-weight:600;color:var(--accent)}\n#profiles summary span{font-size:15px;color:var(--mute)}\n#profiles .pfFilm summary b{white-space:nowrap}\n#profiles .pfFilm summary span{font:italic 16px/1.35 Georgia,serif;letter-spacing:.01em}\n#profiles .pfFilm .pfSources span{font-variant-numeric:tabular-nums;white-space:nowrap}\n#profiles summary:after{content:'＋';margin-left:auto;color:var(--accent);font-size:23px}\n#profiles details[open] summary:after{content:'－'}\n#profiles .pfProse{padding:6px 4px 34px}\n#profiles .pfProse h3{font-size:clamp(23px,3vw,31px)}\n#profiles .pfProse>p{font:18px/2 var(--title);margin:1.25em 0}\n#profiles blockquote{margin:22px 0;padding:20px 24px;background:var(--panel);border-left:4px solid var(--tone);border-radius:0 16px 16px 0}\n#profiles blockquote [lang]{font:600 20px/1.9 \"Yu Mincho\",\"Noto Serif JP\",serif}\n#profiles blockquote p{font-size:17px;line-height:1.85;margin:6px 0 9px}\n#profiles cite,#profiles .pfProse .pfNote,#profiles footer{font:14px/1.9 \"Segoe UI\",\"Microsoft YaHei UI\",sans-serif;color:var(--mute)}\n#profiles .pfSources{display:flex;flex-wrap:wrap;gap:5px 16px;margin-top:15px;font-size:13px;line-height:1.85;color:var(--mute);overflow-wrap:anywhere}\n#profiles .pfSources b{flex-basis:100%}\n#profiles footer{padding:24px 0 6px;margin:32px 0 0;border-top:1px solid var(--rule)}\n#profiles .pfZoom{margin:auto;border:0;border-radius:24px;padding:0;background:var(--paper);width:min(94vw,520px);max-height:94dvh;overflow:hidden}\n#profiles .pfZoom::backdrop{background:#0d191ccc}\n#profiles .pfZoom img{display:block;width:100%;object-fit:contain;height:90dvh}\n#profiles .pfZoom button{position:absolute;right:10px;top:10px;background:var(--text);color:var(--paper);width:38px;height:38px;font-size:25px;border-radius:50%}\n@media(max-width:960px){#profiles .pfGrid{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}#profiles .pfArt img{width:170%;left:-35%;top:calc(32px - 1.7cqw * var(--head))}}\n@media(max-width:720px){\n #profiles .pfGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 12px}\n #profiles .pfHero{grid-template-columns:1fr;border-radius:20px}\n #profiles .pfArt{min-height:0;height:clamp(225px,78vw,358px)}\n #profiles .pfArt img{width:min(99cqw,450px);left:50%;transform:translateX(-50%);top:calc(16px - min(.99cqw,4.5px) * var(--head))}\n #profiles .pfTop{font-size:14px;gap:12px;padding:13px 4vw}\n #profiles .pfTop nav{gap:16px}\n #profiles .pfBrand{font-size:16px;gap:6px}\n #profiles .pfBrand i{width:28px;height:28px}\n #profiles .pfEntryText{padding:12px;gap:4px}\n #profiles .pfEntryText b{font-size:18px}\n #profiles .pfEntryText span,#profiles .pfEntryText em{font-size:12px}\n #profiles .pfWindow small{font-size:10px;top:auto;bottom:6px;left:6px;padding:2px 7px}\n #profiles .pfEssay{padding:0 5px}\n #profiles blockquote{padding:15px 16px}\n #profiles .pfProse>p{font-size:17px}\n}\n@media(max-width:440px){#profiles .pfBrand i{display:none}#profiles .pfTop nav{gap:12px}#profiles .pfCard{padding:19px}#profiles .pfTools{gap:4px;font-size:13px}}\n@media(max-width:350px){#profiles .pfBrand{display:none}#profiles .pfEntryText{padding:9px}}\n@media(prefers-reduced-motion:reduce){#profiles *{transition:none!important}}\n</style>\n<style>#chronicle{--yc-paper:#fcfaf5;--yc-card:#fffefa;--yc-ink:#1b403d;--yc-muted:#526c65;--yc-red:#96435a;--yc-tint:#f9eae8;--yc-wash:#e6f0e9;--yc-rule:#d4dfd6;--yc-gold:#916835;--yc-green:#256153;background:var(--yc-paper);color:var(--yc-ink);line-height:1.72;overflow-wrap:anywhere;scroll-padding-top:72px;scrollbar-gutter:stable}\n.dark #chronicle{--yc-paper:#12201f;--yc-card:#192b29;--yc-ink:#ecf4ef;--yc-muted:#aac2b9;--yc-red:#ffb2c0;--yc-tint:#422e34;--yc-wash:#203834;--yc-rule:#38514c;--yc-gold:#e3c38e;--yc-green:#9bdcbe;color-scheme:dark}\n#chronicle button,#chronicle a{color:inherit;background:none;border:0;text-decoration:none;line-height:inherit;padding:0}\n#chronicle :is(button,a):hover{color:var(--yc-red);text-decoration:underline;text-underline-offset:4px}\n#chronicle summary{cursor:pointer}\n#chronicle summary::marker{color:var(--yc-red);font-size:.86em}\n#chronicle .ycBar{position:sticky;top:0;background:var(--yc-card);z-index:4;border-bottom:1px solid var(--yc-rule)}\n#chronicle .ycBar>div,.ycWrap{width:min(1130px,91%);margin:auto}\n#chronicle .ycBar>div{min-height:58px;display:flex;align-items:center;gap:clamp(14px,2.2vw,38px);font-size:14px}\n#chronicle .ycBar>div>span{flex:1}\n#chronicle .ycBrand{font:700 17px var(--serif);letter-spacing:.11em}\n#chronicle [data-y=shield]{border-radius:24px;background:var(--yc-wash);color:var(--yc-green);padding:5px 15px}\n#chronicle [data-y=shield][aria-checked=true]{color:var(--yc-red);background:var(--yc-tint)}\n#chronicle #ycJump{border:0;border-radius:6px;background:var(--yc-wash);color:var(--yc-green);width:100px;height:32px;padding:2px 6px}\n.ycIntro{position:relative;isolation:isolate;padding:clamp(28px,4vw,56px) 0 14px}\n.ycIntro::after{content:\"\";position:absolute;right:4%;top:11%;width:clamp(154px,22vw,268px);height:87%;z-index:-1;background:var(--yc-green);opacity:.105;mask:var(--crest) center/contain no-repeat}\n.ycMark,.ycMeta{font:600 12px/1.6 \"Segoe UI\",\"Microsoft YaHei UI\",sans-serif;letter-spacing:.18em;color:var(--yc-red)}\n.ycIntro h1{font:700 clamp(35px,4.1vw,60px)/1.4 var(--serif);letter-spacing:.09em;margin:6px 0 9px}\n.ycIntro p{margin:0;max-width:78%;font-size:clamp(15px,1.2vw,18px);line-height:1.85}\n.ycIntro .ycMeta{font-size:12px;color:var(--yc-muted);letter-spacing:.06em;margin-top:14px;font-weight:400}\n.ycGuide{color:var(--yc-muted);font-size:14px;margin:0 0 20px}\n.ycGuide>summary{color:var(--yc-green);width:fit-content}\n.ycGuide>div{max-width:820px;background:var(--yc-card);padding:5px 20px;margin-top:8px;border-left:3px solid var(--yc-green)}\n#chronicle :is(.ycGuide,.ycRefs,.ycSource,.ycQuote) a:not(.evTag){text-decoration:underline;text-underline-offset:3px}\n.ycTools{border-top:1px solid var(--yc-rule);padding-top:12px}\n.ycTools nav,.ycFilters,.ycCount,.ycFoot,.ycYear,.ycHead,.ycCheck,.ycLinks{display:flex;align-items:center}\n.ycTools nav{gap:5px;justify-content:space-between;flex-wrap:wrap}\n#chronicle [data-term]{font-weight:600;flex:auto;border-radius:6px;padding:9px;color:var(--yc-muted)}\n#chronicle [data-term][aria-pressed=true]{background:var(--yc-ink);color:var(--yc-card)}\n.ycFilters{gap:12px;margin-top:13px}\n.ycFilters input,.ycFilters select{height:43px;padding:6px 14px;border-radius:7px;border:1px solid var(--yc-rule);background:var(--yc-card);min-width:0}\n.ycFilters input{flex:1}\n.ycFilters select{width:19%;text-overflow:ellipsis}\n.ycFilters input::placeholder{color:var(--yc-muted)}\n.ycFilters button{min-width:50px}\n.ycCount{justify-content:space-between;color:var(--yc-muted);font-size:14px;margin:12px 0 25px}\n#chronicle [data-y=kaho]{color:var(--yc-red)}\n.ycLayout{display:grid;grid-template-columns:185px minmax(0,1fr);align-items:start;gap:clamp(28px,4vw,64px)}\n.ycRail{position:sticky;top:80px;max-height:calc(100dvh - 108px);overflow-y:auto;scrollbar-width:thin}\n.ycRail>div{margin:0 0 16px}\n.ycRail b{display:block;color:var(--yc-green);font-size:15px;letter-spacing:.06em;margin-bottom:3px}\n.ycRail>div>div{display:grid;grid-template-columns:repeat(4,1fr);gap:2px;color:var(--yc-muted);font-size:13px}\n#chronicle .ycRail button{text-align:left;min-height:29px}\n.ycList{min-width:0}\n.ycYear{border-bottom:1px solid var(--yc-rule);gap:20px;align-items:baseline;padding-bottom:12px;margin:48px 0 0}\n.ycYear:first-child{margin-top:0}\n.ycYear strong{font:500 43px/1.15 Georgia,serif;letter-spacing:.02em;color:var(--yc-red)}\n.ycYear small{font:700 18px var(--serif)}\n.ycYear span{font:600 22px var(--serif);letter-spacing:.06em}\n.ycHead{justify-content:space-between;margin:24px 0 16px;color:var(--yc-muted);font-size:13px;gap:8px}\n.ycHead h2{color:var(--yc-green);font-size:18px;font-weight:600;letter-spacing:.04em;margin:0}\n.ycScene{border-left:1px solid var(--yc-rule);position:relative;margin-left:6px;padding:0 0 26px clamp(17px,2.15vw,36px)}\n.ycScene::before{content:\"\";position:absolute;border:2px solid var(--yc-paper);background:var(--yc-gold);border-radius:50%;width:11px;height:11px;left:-6px;top:7px}\n.ycScene:last-child{padding-bottom:8px}\n.ycKicker{display:flex;align-items:center;flex-wrap:wrap;gap:5px 12px;color:var(--yc-muted);font-size:13px}\n.ycKicker span:nth-child(2){background:var(--yc-tint);color:var(--yc-red);border-radius:5px;display:inline-block;padding:2px 9px}\n.ycScene h3{font:700 clamp(21px,1.78vw,28px)/1.48 var(--serif);letter-spacing:.02em;margin:9px 0 7px}\n.ycScene p{font:500 clamp(16px,1.2vw,18px)/2 var(--serif);letter-spacing:.025em;margin:0 0 10px;max-width:46em;text-align:justify}\n.ycScene .ycAside,.ycSide{font:14px/1.8 \"Microsoft YaHei UI\",sans-serif;color:var(--yc-muted)}\n.ycCheck,.ycLinks{gap:5px 12px;flex-wrap:wrap;margin:8px 0 0;color:var(--yc-muted);font-size:14px}\n.ycCheck{align-items:baseline;font-size:13px}\n#chronicle .ycPerson{color:var(--yc-green);font-weight:600}\n#chronicle .ycSong{color:var(--yc-red);border-bottom:1px dotted}\n#chronicle .evTag{padding:1px 6px;border:1px solid currentColor;border-radius:5px;font-size:12px}\n.ycRefs{flex:auto;min-width:min-content}\n.ycRefs>summary{width:fit-content}\n.ycRefs>div{background:var(--yc-card);border:1px solid var(--yc-rule);border-radius:6px;padding:8px 16px;margin-top:8px}\n.ycRefs ul{list-style:none;margin:0 0 8px;padding:0}\n.ycRefs li{margin:5px 0}\n.ycRefs small{font:12px/1.6 \"Segoe UI\",sans-serif;display:block}\n.ycDates{background:var(--yc-card);border:1px solid var(--yc-rule);border-radius:9px}\n.ycDates>summary{padding:13px 20px;color:var(--yc-green);font-size:14px}\n.ycDates>summary small{float:right;margin-top:2px;color:var(--yc-muted)}\n.ycDate{display:flex;align-items:flex-start;gap:16px;border-top:1px solid var(--yc-rule);padding:15px 20px;font-size:14px;color:var(--yc-muted)}\n.ycDate time{font:16px/1.55 Georgia;white-space:nowrap;color:var(--yc-red);font-variant-numeric:tabular-nums}\n.ycDate>div{flex:1;min-width:0}\n.ycDate img{width:78px;aspect-ratio:1;object-fit:contain;border-radius:4px}\n.ycDate h4{font-size:17px;margin:1px 0;font-weight:600;color:var(--yc-ink)}\n.ycSource,.ycQuote small{font-size:12px;line-height:2.2}\n.ycSource,.ycNotes{margin-top:6px}\n.ycQuote{border-left:2px solid var(--yc-rule);padding-left:10px;margin:9px 0}\n.ycQuote p{margin:4px 0}\n.ycQuote>a{color:var(--yc-green)}\n.ycHidden>summary{margin-bottom:10px}\n.ycFocus{outline:none!important}\n.ycFocus>.ycHead h2,.ycScene.ycFocus h3,.ycScene.ycFocus .ycHidden>summary{color:var(--yc-red);text-decoration:underline;text-underline-offset:.24em}\n.ycFoot{flex-wrap:wrap;gap:10px 22px;border-top:1px solid var(--yc-rule);padding:20px 0 50px;margin-top:36px;font-size:14px}\n.ycFoot button{margin-left:auto}\n.ycNone{grid-column:1/-1;padding:28px 0}\n@media(max-width:900px){\n .ycLayout{display:block}.ycRail{display:none}\n .ycIntro::after{right:0;width:21%}\n #chronicle .ycBrand{display:none}\n .ycIntro p{max-width:81%}\n .ycRefs{min-width:0}\n}\n@media(max-width:640px){\n #chronicle .ycBar>div,.ycWrap{width:92%}\n #chronicle .ycBar>div{font-size:13px;gap:12px;min-height:50px}\n #chronicle .ycOld{display:none}\n #chronicle #ycJump{width:84px;padding:2px}\n #chronicle [data-y=shield]{padding:5px 9px}\n #chronicle .ycBar>div{gap:8px}\n .ycIntro p{max-width:none}\n .ycIntro::after{width:74px;top:26px;height:78px;opacity:.14}\n .ycIntro .ycMeta{letter-spacing:0;font-size:11px}\n .ycMark{font-size:10px}\n .ycTools nav{display:grid;grid-template-columns:repeat(4,1fr)}\n #chronicle [data-term]{font-size:14px;padding:7px 2px}\n .ycFilters{display:grid;grid-template-columns:1fr 1fr auto;gap:8px}\n .ycFilters input{grid-column:1/-1;font-size:16px;width:100%}\n .ycFilters select{padding:6px;width:100%;font-size:14px}\n .ycCount{font-size:12px}\n .ycYear strong{font-size:36px}\n .ycYear span{font-size:19px}\n .ycKicker{gap:4px 8px}\n .ycScene p{text-align:left;letter-spacing:.01em;line-height:1.9}\n .ycDate{padding:12px;gap:10px}\n .ycDate time{font-size:13px}\n .ycDate img{width:48px}\n .ycDate h4{font-size:15px}\n .ycDates>summary{font-size:13px;padding:11px}\n .ycDates>summary small{display:none}\n .ycCheck{gap:4px 9px}\n .ycRefs[open]{flex-basis:100%}\n .ycFoot{font-size:13px;gap:10px 14px}\n}\n@media(max-width:355px){\n #chronicle .ycBar>div{gap:5px;font-size:12px}\n #chronicle .ycBar>div>span{display:none}\n #chronicle .ycBar>div{justify-content:space-between}\n #chronicle #ycJump{width:74px}\n}\n</style>\n<style>#chronicle [data-y=swap]{color:var(--yc-red);font-weight:600;white-space:nowrap}\n#chronicle .ycReadLink,#chronicle .ycFollow a{font-size:14px;color:var(--yc-green);display:inline-block;margin-top:7px}\n#chronicle.ycReading :is(.ycGuide,.ycTools,.ycLayout,.ycOld,.ycSummary){display:none}\n#chronicle.ycReading .ycWrap{max-width:1070px}\n#chronicle.ycReading .ycIntro{margin:0 auto 34px;padding-bottom:30px;border-bottom:1px solid var(--yc-rule)}\n#chronicle.ycReading .ycIntro::after{right:0}\n.ycBook{display:grid;grid-template-columns:clamp(158px,18vw,200px) minmax(0,1fr);gap:clamp(30px,5.5vw,88px);align-items:start}\n.ycToc{position:sticky;top:85px;max-height:calc(100dvh - 112px);overflow-y:auto;scrollbar-width:thin;display:flex;flex-direction:column;align-items:flex-start;gap:5px;color:var(--yc-muted)}\n.ycToc h2{font:600 14px/1.8 var(--serif);color:var(--yc-green);letter-spacing:.1em;margin:0 0 8px 12px}\n#chronicle .ycToc>button{text-align:left;padding:7px 10px 8px 12px;border-left:2px solid var(--yc-rule);font-size:14px;width:100%}\n#chronicle .ycToc>button[aria-current=location]{border-color:var(--yc-red);color:var(--yc-red);background:linear-gradient(90deg,var(--yc-tint),transparent)}\n.ycToc small{display:block;letter-spacing:.1em;font-size:11px;margin-bottom:1px}\n.ycToc p,#chronicle .ycToc a{margin:9px 0 0 12px;font-size:13px}\n#chronicle .ycToc a{color:var(--yc-green)}\n.ycProse{min-width:0;max-width:760px}\n.ycChapter{outline:none!important}\n.ycChapter+.ycChapter{margin-top:4em;padding-top:2.5em;border-top:1px solid var(--yc-rule)}\n.ycNarrative header>div{font-size:13px;letter-spacing:.14em;color:var(--yc-red)}\n.ycNarrative h2{font:700 clamp(27px,2.45vw,36px)/1.5 var(--serif);letter-spacing:.055em;margin:8px 0 24px}\n.ycSection{outline:none!important}\n.ycSection h3{font:700 clamp(20px,1.65vw,25px)/1.6 var(--serif);margin:2.1em 0 .95em;color:var(--yc-ink)}\n.ycSection h3 small{display:block;font:500 13px/1.8 \"Microsoft YaHei UI\",sans-serif;color:var(--yc-red);letter-spacing:.1em;margin:0 0 5px}\n.ycPassage{outline:none!important}\n.ycPassage>p{font:500 clamp(17px,1.32vw,20px)/2.04 var(--serif);letter-spacing:.035em;text-wrap:pretty;margin:0 0 1.12em}\n#chronicle .ycMarkRef{font:600 12px/1.15 Georgia,serif;color:var(--yc-red);padding:0 3px;min-width:1.55em;vertical-align:super;letter-spacing:0}\n#chronicle .ycMarkRef:before{content:\"[\"}\n#chronicle .ycMarkRef:after{content:\"]\"}\n#chronicle .ycMarkRef[aria-expanded=true]{color:var(--yc-card);background:var(--yc-red);border-radius:3px}\n.ycFootnote{margin:-3px 0 24px;background:var(--yc-card);border:1px solid var(--yc-rule);border-left:3px solid var(--yc-red);padding:16px 22px;line-height:1.9;border-radius:0 8px 8px 0}\n.ycWhen{display:block;color:var(--yc-muted);font-size:13px}\n.ycFootnote .ycRefs{flex:1 1 100%;min-width:0}\n.ycFootnote .ycRefs>div{background:transparent;padding:0;border:0}\n.ycFootnote .ycAside{margin:8px 0}\n.ycProse footer{text-align:center;margin-top:2em;padding:2em 0;color:var(--yc-muted);font-size:14px}\n.ycProse footer p{margin:1em auto;max-width:36em}\n#chronicle .ycProse footer a{color:var(--yc-green)}\n.ycChapter>summary{padding:14px 0;color:var(--yc-green);font-weight:600}\n.ycChapter>summary span{float:right;color:var(--yc-muted);font-size:13px;font-weight:400}\n.ycChapter[open]>summary span{display:none}\n.ycProse details.ycChapter+details.ycChapter{margin-top:12px;padding-top:8px}\n@media(max-width:960px){\n .ycBook{display:block}.ycToc{display:none}\n .ycProse{margin:auto}\n #chronicle.ycReading .ycIntro{max-width:760px}\n #chronicle .ycBar>div{gap:12px}\n #chronicle .ycBrand{display:none}\n}\n@media(max-width:680px){\n #chronicle .ycBar>div{gap:4px;justify-content:space-between;font-size:13px;width:94%}\n #chronicle .ycBar>div>span,#chronicle .ycOld,#chronicle [data-y=search] span{display:none}\n #chronicle [data-y=search]{white-space:nowrap}\n #chronicle #ycJump{width:83px}\n #chronicle [data-y=shield]{padding:5px 8px}\n #chronicle.ycReading .ycWrap{width:89%}\n #chronicle.ycReading .ycIntro{padding:24px 0 19px;margin-bottom:22px}\n #chronicle.ycReading .ycIntro::after{width:63px;height:64px;top:29px}\n #chronicle.ycReading .ycIntro h1{font-size:33px}\n #chronicle.ycReading .ycMeta{margin-top:6px}\n .ycNarrative h2{font-size:24px;margin:6px 0 16px}\n .ycPassage>p{line-height:1.94;letter-spacing:.02em;margin-bottom:1em}\n .ycFootnote{padding:12px 15px}\n .ycChapter+.ycChapter{margin-top:2.6em;padding-top:1.8em}\n .ycChapter>summary{font-size:14px}\n}\n@media(max-width:355px){\n #chronicle .ycBar>div{font-size:12px}\n #chronicle #ycJump{width:74px}\n .ycChapter>summary span{float:none;margin-left:10px}\n}\n</style>\n<style>#editorial{--edInk:#243f38;--edAccent:#216251;--edMute:#526d63;--edPaper:#fcfaf3;--edGold:#916836;--edRule:#345e462e;--edSoft:#edf2e9;--edSerif:\"Noto Serif SC\",\"Songti SC\",SimSun,serif;color:var(--edInk);background:var(--edPaper);scrollbar-gutter:stable}\n.dark #editorial{--edInk:#e8eee6;--edAccent:#9ce2c5;--edMute:#b5c9c2;--edPaper:#142522;--edGold:#e6c48d;--edRule:#9dc0a83d;--edSoft:#203831}\n#editorial a,#editorial button{color:var(--edAccent);text-underline-offset:5px;text-decoration-thickness:1px}\n#editorial button{border:none;background:none;padding:0;cursor:pointer;font:inherit}\n#editorial :is(a,button):hover{text-decoration:underline;color:var(--edGold)}\n#editorial header{display:flex;align-items:center;justify-content:space-between;gap:12px;position:sticky;top:0;z-index:3;padding:15px max(4vw,calc((100vw - 1180px)/2));border-bottom:1px solid var(--edRule);font-size:15px;background:var(--edPaper)}\n#editorial :is(header,nav,footer) a{text-decoration:none}\n#editorial .edHome{display:flex;align-items:center;gap:10px;font:700 20px var(--edSerif);letter-spacing:.06em}\n#editorial .edHome i{width:34px;height:34px;background:var(--edAccent);mask:var(--crest) center/contain no-repeat}\n#editorial .edWrap{width:min(744px,89%);margin:0 auto}\n#editorial nav,#editorial footer{display:flex;gap:10px;justify-content:space-between;align-items:center;font-size:15px;line-height:2;padding:18px 0;border-bottom:1px solid var(--edRule)}\n#editorial nav a{color:var(--edMute)}\n#editorial nav [aria-current]{color:var(--edAccent);font-weight:bold;box-shadow:0 2px var(--edGold)}\n#editorial article{padding:clamp(36px,6vw,72px) 0;font-size:clamp(17px,1.4vw,19px);line-height:2.05;letter-spacing:.025em;overflow-wrap:anywhere}\n#editorial article>small{font:600 13px Georgia,serif;color:var(--edGold);letter-spacing:.18em}\n#editorial h1{font:700 clamp(32px,4vw,46px)/1.4 var(--edSerif);letter-spacing:.06em;margin:6px 0 32px}\n#editorial h2{margin:2.1em 0 .65em;font:700 clamp(22px,2vw,26px)/1.55 var(--edSerif);color:var(--edAccent)}\n#editorial p{margin:0 0 1em}\n#editorial .edLead{font:500 1.12em/2 var(--edSerif);padding-left:1em;border-left:3px solid var(--edGold)}\n#editorial .edKey{border-block:1px solid var(--edRule)}\n#editorial .edKey section{display:grid;grid-template-columns:7em 1fr;align-items:baseline;gap:1em;padding:1em 0}\n#editorial .edKey section+section{border-top:1px solid var(--edRule)}\n#editorial .edKey h3{margin:0;font-size:.98em}\n#editorial .edKey h3:before{content:\"\";display:inline-block;width:.58em;height:.58em;background:var(--ev);border-radius:50%;margin-right:.6em}\n#editorial .edKey p{margin:0;font-size:.94em}\n#editorial .edMail{background:var(--edSoft);padding:1.2em 1.4em;border-radius:12px;margin-top:2em}\n#editorial .edMail small,#editorial .edMail span{color:var(--edMute);font-size:15px}\n#editorial .edMail div,#editorial .edTopics{display:flex;align-items:center;flex-wrap:wrap;gap:12px 24px}\n#editorial .edMail a{font:bold clamp(17px,2vw,24px)/1.7 Georgia,serif;letter-spacing:0}\n#editorial .edMail button,#editorial .edTopics a{display:inline-block;font-size:16px;border-radius:28px;padding:6px 16px;border:1px solid var(--edRule);text-decoration:none}\n#editorial .edMail button{background:var(--edAccent);color:var(--edPaper);font-weight:bold}\n#editorial .edTopics{margin:1em 0;gap:10px}\n#editorial .edTopics a:hover{color:var(--edPaper);background:var(--edAccent)}\n#editorial footer{border-top:1px solid var(--edRule);border-bottom:none;padding:26px 0 64px}\n#lobby .haTail .edFoot{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 20px}\n#lobby .haTail .edFoot button,#lobby .ltFinish .edWrite{font:500 15px/2 var(--serif);color:var(--pine);background:none;border:0;cursor:pointer}\n#lobby .ltFinish .edWrite{display:block;margin:0 auto 8px}\n#lobby .haTail .edFoot button:hover,#lobby .ltFinish .edWrite:hover{text-decoration:underline;text-underline-offset:4px}\n@media(max-width:650px){\n #editorial header{font-size:14px}\n #editorial .edHome{font-size:16px;gap:6px}\n #editorial .edHome i{width:26px;height:26px}\n #editorial nav{display:grid;grid-template-columns:1fr 1fr;justify-items:center;padding:14px 0;gap:8px}\n #editorial .edKey section{display:block}\n #editorial .edKey h3{margin-bottom:6px}\n #editorial .edMail{padding:1em}\n #lobby .haTail .edFoot{display:grid;grid-template-columns:1fr 1fr;column-gap:8px}\n #lobby .haTail .haBloom,#lobby .haTail:before,#lobby .haTail:after{display:none}\n}\n</style>\n<style>#lobby{\n  --pine:#154e48;--ink:#163f3e;--rose:#a75468;--brass:#b08955;--edge:#e3d6c6;\n  --serif:\"Noto Serif SC\",\"Songti SC\",\"STSong\",\"SimSun\",serif;\n  --roman:\"Times New Roman\",Georgia,serif;\n  --space:clamp(22px,3.6vh,47px);--row:clamp(13px,1.55vw,30px);\n  color:var(--ink);font:15px/1.5 \"Microsoft YaHei UI\",\"Microsoft YaHei\",sans-serif;\n  background:radial-gradient(ellipse at 2% 12%,#f9e3e0,transparent 37%),radial-gradient(ellipse at 97% 88%,#f7e4e473,transparent 46%),linear-gradient(134deg,#fffaf6,#fcfaf3 60%,#f9f3eb)\n}\n#lobby *{box-sizing:border-box}\n#lobby button{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;background:none;padding:0;cursor:pointer;transition:color .2s,background-color .2s,box-shadow .25s,transform .3s,border-color .25s}\n#lobby button:focus-visible{outline:3px solid #be813c;outline-offset:3px}\n#lobby :is(h1,h2){margin:0;font-family:var(--serif)}\n#lobby .haIcon{width:1.32em;height:1.32em;flex:none}\n#lobby .haBloom{width:1.14em;height:1.14em;color:#d88293;flex:none}\n#lobby .haLineArrow{width:34px;height:12px;flex:none;transition:transform .35s}\n#lobby .haDesk{min-height:100%;position:relative;isolation:isolate;overflow:clip}\n#lobby .haDesk:before,#lobby .haDesk:after{content:\"\";position:absolute;pointer-events:none;inset:120px auto auto -45px;width:120px;height:100px;border:1px solid #c6926e1c;transform:rotate(-27deg);border-radius:95% 8% 95% 8%;box-shadow:60px 310px 0 -39px #ec9b9d26,5px 271px 0 -43px #e89b982e,27px 421px 0 -39px #eaa7a029;z-index:-1}\n#lobby .haDesk:after{inset:auto -40px 60px auto;transform:rotate(165deg)}\n#lobby .haWrap{margin:auto;width:min(89%,1510px)}\n#lobby .haTop{background:#fffefad9;border-bottom:1px solid #e7d9cb}\n#lobby .haTop .haWrap,#lobby .haBrand,#lobby .haTop nav,#lobby .haTitle,#lobby .haTurn,#lobby .haMore header{display:flex;align-items:center}\n#lobby .haTop .haWrap{height:clamp(80px,10.5vh,108px);justify-content:space-between;gap:3.3vw}\n#lobby .haBrand{gap:clamp(9px,.84vw,18px);flex:none}\n#lobby .haBrand i{width:clamp(48px,4.1vw,70px);aspect-ratio:1;background:#216b61;mask:var(--crest) center/contain no-repeat}\n#lobby h1{font-size:clamp(23px,1.94vw,34px);line-height:1.25;letter-spacing:.11em;white-space:nowrap}\n#lobby .haBrand strong{display:block;color:var(--rose);font:700 clamp(10px,.8vw,14px)/1.3 var(--roman);letter-spacing:.24em;white-space:nowrap;margin-top:4px}\n#lobby .haSearch{width:min(41%,595px);height:clamp(43px,5vh,54px);padding:0 14px 0 19px;border:1px solid #d9d6c6;border-radius:50px;background:#fbfaf6;color:#667873;gap:13px;font-size:clamp(14px,1.01vw,17px);text-align:left}\n#lobby .haSearch .haIcon{color:var(--pine);width:20px;height:20px}\n#lobby .haSearch span{flex:1;text-overflow:ellipsis;overflow:hidden;white-space:nowrap}\n#lobby kbd{display:grid;place-items:center;border:1px solid #dcd9cd;line-height:1;color:#768681;background:#fffefa;font:16px var(--roman);width:24px;height:24px;border-radius:5px}\n#lobby .haSearch:hover{background:white;border-color:#71968d;box-shadow:0 2px 14px #30472d0b}\n#lobby .haTop nav{gap:clamp(14px,1.85vw,32px);font-size:clamp(14px,1.07vw,18px);white-space:nowrap}\n#lobby .haTop nav button{min-height:40px}\n#lobby .haTop nav .haIcon{color:#20645b}\n#lobby .haTop nav button:hover,#lobby .haTextLink:hover{color:var(--rose)}\n#lobby .haTop nav b{width:1px;height:20px;background:var(--edge)}\n#lobby .haContent{padding-top:clamp(20px,3.25vh,42px);padding-bottom:9px}\n#lobby .haGates{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--row)}\n#lobby .haGate{position:relative;isolation:isolate;overflow:hidden;min-height:clamp(186px,min(17.5vw,27vh),302px);text-align:left;justify-content:start;border-radius:22px 7px;background:#743f48;color:#fffcf5;box-shadow:0 8px 22px #70361e17}\n#lobby .haGate+button{background:#152c54}\n#lobby .haGate img,#lobby .haVeil,#lobby .haTrim{position:absolute;width:100%;height:100%;inset:0;pointer-events:none}\n#lobby .haGate img{width:84%;left:16%;object-fit:cover;object-position:50% 40%;z-index:-3;transition:transform 1s cubic-bezier(.21,.64,.35,1)}\n#lobby .haGate:first-child img{width:81%;left:25%;object-position:50% 43%;filter:saturate(1.13);mask-image:linear-gradient(90deg,transparent,#000 32%)}\n#lobby .haVeil{z-index:-2;background:linear-gradient(90deg,#67343f 2%,#864f52 22%,#91525155 44%,transparent 60%),linear-gradient(0deg,#65283f42,transparent 56%)}\n#lobby .haGate+button .haVeil{background:linear-gradient(90deg,#102441 0%,#172c55 17%,#1d335dbf 34%,#162e5a24 65%,transparent),linear-gradient(0deg,#10214266,transparent)}\n#lobby .haGate:before{content:\"\";position:absolute;z-index:-1;width:85%;aspect-ratio:1;left:-36%;border:1px solid #ffd59843;border-radius:50%;transform:translateY(3%);box-shadow:0 0 0 7px #ffefbe0c,0 0 0 8px #ffedca1f}\n#lobby .haTrim{z-index:1;inset:7px;width:auto;height:auto;border:1px solid #fff1c994;border-radius:16px 3px}\n#lobby .haGateCopy{display:flex;flex-direction:column;align-items:start;padding:18px 0 18px 7.8%;text-shadow:0 2px 6px #1722234a}\n#lobby .haGateCopy small{display:flex;align-items:center;gap:10px;color:#ffe3b0;font:600 clamp(12px,.91vw,17px) var(--roman);letter-spacing:.26em}\n#lobby .haGateCopy small:before{content:\"\";width:25px;height:1px;background:#f3d19f}\n#lobby .haGateCopy strong{font:650 clamp(34px,3.05vw,56px)/1.36 var(--serif);letter-spacing:.14em;margin:6px 0 3px}\n#lobby .haGateCopy span{font-size:clamp(13px,1.04vw,18px);letter-spacing:.065em;color:#fff8eb}\n#lobby .haGateCopy .haLineArrow{margin-top:clamp(14px,2.35vh,28px);color:#ffebc8;width:43px;height:auto}\n#lobby .haGlimmer{position:absolute;width:7.5%;left:39%;top:14%;color:#fff3c9;opacity:.83;animation:haGlow 4.8s ease-in-out infinite}\n#lobby .haGate+button .haGlimmer{top:51%;left:42%;width:6.4%;animation-delay:-2s}\n#lobby .haGate:hover img{transform:scale(1.048)}\n#lobby .haGate:hover .haLineArrow,#lobby .haTextLink:hover .haLineArrow{transform:translateX(5px)}\n#lobby .haIndex,#lobby .haBottom{margin-top:var(--space)}\n#lobby .haTitle{gap:11px;margin-bottom:clamp(13px,1.85vh,23px);height:32px}\n#lobby .haTitle .haBloom{width:23px;height:23px}\n#lobby h2{font-size:clamp(21px,1.62vw,31px);font-weight:650;line-height:1.25;letter-spacing:.08em}\n#lobby .haTitle small{font:600 clamp(11px,.8vw,14px) var(--roman);letter-spacing:.21em;color:#9d7350;margin-top:5px}\n#lobby .haTitle>i{position:relative;height:1px;background:linear-gradient(90deg,#d8c29e,#e2d7c4);flex:1;margin:0 5px}\n#lobby .haTitle>i:before{content:\"\";position:absolute;width:5px;height:5px;left:0;top:-2px;background:#cea877;transform:rotate(45deg)}\n#lobby .haTextLink{color:var(--pine);min-height:35px;gap:6px;font-size:clamp(14px,1vw,17px)}\n#lobby .haTextLink .haIcon{width:16px;height:16px}\n#lobby .haTextLink .haLineArrow{width:25px}\n#lobby .haTiles{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:clamp(10px,1vw,19px)}\n#lobby .haTiles>*{min-height:clamp(83px,10.8vh,118px);border-radius:14px 5px;text-align:left;gap:clamp(10px,.95vw,18px);background:linear-gradient(112deg,#fffefa,#fffdfaaf);border:1px solid var(--edge);box-shadow:0 3px 7px #5d422006;position:relative;--accent:#af5e70;--tint:#f9e9e6}\n#lobby .haTiles>:nth-child(2),#lobby .haTiles>:nth-child(5){--accent:#327466;--tint:#e3f2ea}\n#lobby .haTiles>:nth-child(3){--accent:#a47439;--tint:#faf0d9}\n#lobby .haTiles>:nth-child(4){--accent:#586f96;--tint:#ebeff7}\n#lobby .haTiles>:nth-child(6){--accent:#916199;--tint:#f4e9f4}\n#lobby .haTiles i{position:relative;display:grid;place-items:center;width:clamp(39px,3.35vw,62px);aspect-ratio:1;border-radius:50%;background:var(--tint);color:var(--accent)}\n#lobby .haTiles i:after{content:\"\";position:absolute;inset:3px;border:1px solid currentColor;opacity:.24;border-radius:50%}\n#lobby .haTiles .haIcon{width:52%;height:52%;stroke-width:1.4}\n#lobby .haTiles strong{font:650 clamp(16px,1.24vw,22px)/1.42 var(--serif);display:block;white-space:nowrap}\n#lobby .haTiles small{display:block;margin-top:3px;font-size:clamp(12px,.93vw,16px);color:#627672}\n#lobby .haTiles>*:hover,#lobby .haMore nav button:hover{border-color:var(--accent,#b9876a);box-shadow:0 5px 12px #78452e12;background:white;transform:translateY(-3px)}\n#lobby .haTiles>.haPeople{display:flex;align-items:center;justify-content:center;gap:clamp(5px,.5vw,9px);padding-inline:7px;transition:box-shadow .25s,transform .3s,border-color .25s}\n#lobby .haPeople em{font:400 12px \"Microsoft YaHei UI\",\"Microsoft YaHei\",sans-serif;color:#826258;margin-left:5px}\n#lobby .haPeople small{display:flex;align-items:center;margin:0 0 -4px;justify-content:space-between;gap:6px}\n#lobby .haPeople small:before{content:\"\";width:1px;height:1em;background:var(--edge);order:1}\n#lobby .haPeople button{min-height:30px;color:var(--pine);text-decoration:underline;text-decoration-color:#9abbb0;text-underline-offset:3px;white-space:nowrap}\n/* The icon and title open the profile directory. Keep the song shortcut above that hit area. */\n#lobby .haPeople button:first-child:before{content:\"\";position:absolute;inset:0}\n#lobby .haPeople button+button{order:2;position:relative}\n#lobby .haPeople button:is(:hover,:focus-visible){color:var(--rose);text-decoration-color:currentColor}\n@media(min-width:1021px) and (max-width:1085px),(max-width:345px){\n #lobby .haPeople em{display:none}\n}\n#lobby .haSleeves button{display:flex;min-width:0;flex-direction:column;text-align:left;align-items:start;gap:0}\n#lobby .haCase{display:block;position:relative;isolation:isolate;aspect-ratio:1;margin-bottom:10px}\n#lobby .haCase img{height:100%;width:100%;display:block;object-fit:cover;border-radius:3px;box-shadow:0 4px 9px #152b2940;transition:transform .3s}\n#lobby .haCase:before{content:\"\";z-index:-1;position:absolute;width:95%;height:95%;top:2.5%;right:-16%;border-radius:50%;background:repeating-radial-gradient(#373436 0 1px,#151b1b 1.5px 2.2px),#1c2422;box-shadow:2px 2px 5px #26101e3d;transition:transform .38s}\n#lobby .haCase:after{content:\"\";position:absolute;inset:0 auto 0 2px;width:3%;background:linear-gradient(90deg,#fff6,#18112017);border-right:1px solid #fff4;pointer-events:none}\n#lobby .haSleeves button:hover .haCase:before{transform:translateX(6%)}\n#lobby .haSleeves button:hover .haCase img{transform:translateY(-3px)}\n#lobby .haSleeves strong{font:650 clamp(14px,1.2vw,20px)/1.4 var(--serif);display:block;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#lobby .haSleeves time{color:#71827c;font-size:clamp(12px,.97vw,16px);margin-top:3px;letter-spacing:.05em}\n#lobby .haTail{display:flex;align-items:center;justify-content:center;gap:17px;margin:clamp(14px,2vh,36px) auto 0}\n#lobby .haTail:before,#lobby .haTail:after{content:\"\";width:82px;height:1px;background:linear-gradient(90deg,transparent,#cfad7c)}\n#lobby .haTail:after{transform:scaleX(-1)}\n#lobby .haTail .haBloom{color:#d8ad79;width:16px;height:16px}\n#lobby .haMore{width:min(580px,94%);border:1px solid #dec9b0;padding:22px;background:#fffbf5;color:var(--ink);border-radius:20px 6px}\n#lobby .haMore::backdrop{background:#11292482;backdrop-filter:blur(6px)}\n#lobby .haMore header{gap:10px;margin:0 3px 16px}\n#lobby .haMore header button{margin-left:auto;width:36px;height:36px}\n#lobby .haMore nav{display:grid;grid-template-columns:1fr 1fr;gap:9px}\n#lobby .haMore nav button{padding:12px;justify-content:space-between;background:white;border:1px solid var(--edge);border-radius:8px;text-align:left}\n#lobby .haMore nav svg{width:15px}\n@keyframes haGlow{0%,100%{opacity:.52;transform:scale(.9)}50%{opacity:1;transform:scale(1.08)}}\n@keyframes haReveal{from{opacity:.2}to{opacity:1}}\n@media(min-width:1680px){\n #lobby .haGate{min-height:clamp(292px,27vh,337px)}\n #lobby .haTitle{height:38px}\n}\n@media(min-width:1101px) and (max-height:740px){\n #lobby{--space:20px}\n #lobby .haTop .haWrap{height:72px}\n #lobby .haContent{padding-top:18px}\n #lobby .haGate{min-height:clamp(160px,26vh,191px)}\n #lobby .haGateCopy{padding-block:12px}\n #lobby .haGateCopy strong{font-size:36px}\n #lobby .haTitle{margin-bottom:10px}\n #lobby .haTiles>*{min-height:74px}\n #lobby .haTail{margin-top:16px}\n}\n@media(max-width:1190px){\n #lobby .haWrap{width:93%}\n #lobby .haBrand strong{letter-spacing:.2em}\n #lobby .haTop .haWrap{gap:20px}\n #lobby .haTop nav{gap:17px}\n #lobby .haSearch{width:36%;gap:8px}\n #lobby .haTiles>*{gap:7px}\n #lobby .haTiles strong{font-size:15px}\n #lobby .haSleeves strong{font-size:14px}\n #lobby .haTitle{gap:7px}\n #lobby .haGateCopy{padding-left:6.6%}\n #lobby .haGateCopy span{letter-spacing:0}\n}\n@media(max-width:1020px){\n #lobby{--space:22px}\n #lobby .haSearch{flex:1;min-width:0}\n #lobby .haTop nav{font-size:14px;gap:14px}\n #lobby .haBrand i{width:44px}\n #lobby .haTiles{grid-template-columns:repeat(3,minmax(0,1fr))}\n #lobby .haTiles>*{min-height:68px;gap:14px}\n #lobby .haTiles strong{font-size:17px}\n #lobby .haTiles button span{min-width:100px}\n #lobby .haGate{min-height:166px}\n #lobby .haGateCopy strong{font-size:30px}\n #lobby .haGateCopy span{font-size:12px}\n #lobby .haTitle small{display:none}\n #lobby .haTitle{margin-bottom:10px}\n #lobby .haSleeves strong{font-size:13px}\n}\n@media(max-width:815px){\n #lobby .haTop .haWrap{display:grid;grid-template-columns:1fr auto;gap:12px;height:auto;padding:14px 0}\n #lobby .haTop nav{grid-row:1;grid-column:2;gap:18px}\n #lobby .haSearch{grid-row:2;grid-column:1/-1;width:100%;height:41px}\n #lobby .haTitle small{display:block}\n #lobby .haGateCopy strong{font-size:26px}\n #lobby .haGateCopy small{font-size:11px}\n #lobby .haGateCopy span{max-width:9em}\n #lobby .haGateCopy .haLineArrow{margin-top:10px}\n #lobby .haGate{min-height:155px}\n #lobby .haTiles>*{gap:10px}\n #lobby .haTiles button span{min-width:0}\n #lobby .haSleeves strong{font-size:15px}\n}\n@media(max-width:610px){\n #lobby{--space:20px}\n #lobby .haWrap{width:92%}\n #lobby .haBrand{gap:7px}\n #lobby h1{font-size:20px}\n #lobby .haBrand strong{font-size:9px;letter-spacing:.16em;margin-top:2px}\n #lobby .haBrand i{width:38px}\n #lobby .haTop .haWrap{gap:11px 4px;padding:12px 0}\n #lobby .haTop nav{gap:12px;font-size:13px}\n #lobby .haTop nav button{gap:5px}\n #lobby .haTop nav button:nth-child(2),#lobby kbd{display:none}\n #lobby .haTop nav button[data-full]{width:24px}\n #lobby .haSearch{padding:0 16px;font-size:13px}\n #lobby .haContent{padding-top:15px}\n #lobby .haGates{gap:10px}\n #lobby .haGate{border-radius:14px 5px;min-height:clamp(126px,34vw,168px);align-items:end}\n #lobby .haGate img,#lobby .haGate:first-child img{inset:0;width:100%;object-position:50% 24%;mask-image:none}\n #lobby .haVeil,#lobby .haGate+button .haVeil{background:linear-gradient(20deg,#2f0816ec,transparent 72%),linear-gradient(0deg,#1f102b66,transparent 54%)}\n #lobby .haGate+button .haVeil{background:linear-gradient(20deg,#031630f5,transparent 74%)}\n #lobby .haTrim{inset:4px;border-radius:11px 2px}\n #lobby .haGateCopy{padding:13px 15px;gap:4px;flex-direction:column-reverse;position:relative;width:100%}\n #lobby .haGateCopy small{font-size:10px}\n #lobby .haGateCopy small:before,#lobby .haGateCopy span,#lobby .haGlimmer,#lobby .haGate:before{display:none}\n #lobby .haGateCopy strong{font-size:23px;letter-spacing:.06em;margin:0}\n #lobby .haGateCopy .haLineArrow{position:absolute;right:14px;bottom:23px;width:24px}\n #lobby .haTitle{gap:6px}\n #lobby h2{font-size:19px;letter-spacing:.05em}\n #lobby .haTitle small{font-size:10px;letter-spacing:.14em}\n #lobby .haTitle .haBloom{width:19px;height:19px}\n #lobby .haTextLink{font-size:13px}\n #lobby .haTiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}\n #lobby .haTiles strong{font-size:15px}\n #lobby .haTiles>*{gap:9px;min-height:66px}\n #lobby .haTiles button span{min-width:80px}\n #lobby .haTiles i{width:36px}\n #lobby .haMore{padding:14px}\n #lobby .haMore nav{gap:6px}\n #lobby .haMore nav button{font-size:13px;padding:12px 8px}\n}\n@media(max-width:365px){\n #lobby .haTitle small,#lobby .haTop nav b,#lobby .haGateCopy .haLineArrow{display:none}\n #lobby .haTop nav{gap:7px}\n #lobby .haTiles>*{gap:5px}\n #lobby .haTiles strong{font-size:14px}\n #lobby .haMore nav{grid-template-columns:1fr}\n}\n/* Card spotlight · the poster and the two hall doors share both margins. */\n#lobby .haSpot{\n  --edge-gap:clamp(9px,1vw,17px);--foot:clamp(26px,4.55vh,56px);\n  --wash:#4c2431;\n  position:relative;isolation:isolate;overflow:hidden;background:#48313d;color:#fffef8;\n  height:clamp(282px,min(26vw,39vh),435px);margin-bottom:var(--row);\n  border-radius:24px 7px;box-shadow:0 8px 22px #5b2b2517\n}\n#lobby .haSpot[data-position=\"1\"]{--wash:#121e4c}\n#lobby .haSpot[data-position=\"2\"]{--wash:#55252a}\n#lobby .haSpot[data-position=\"3\"]{--wash:#251844}\n#lobby .haSpot:after{content:\"\";position:absolute;inset:var(--edge-gap);border:1px solid #fff2d48f;border-radius:15px 2px;pointer-events:none}\n#lobby .haFeature,#lobby .haPicture,#lobby .haStill,#lobby .haStill img,#lobby .haPicture:after{position:absolute;inset:0;width:100%;height:100%}\n#lobby .haPicture{overflow:hidden}\n#lobby .haStill{display:block;opacity:0;transition:opacity .65s ease}\n#lobby .haCurrent{opacity:1}\n#lobby .haStill img{object-fit:cover}\n#lobby .haStill .haWash{filter:blur(19px) saturate(.95);transform:scale(1.1);object-position:0 34%}\n#lobby .haStill .haMain{width:min(72%,99vh,1080px);left:auto;object-position:50% 32%;mask-image:linear-gradient(90deg,transparent,#000 22%)}\n#lobby .haStill[data-card=\"1\"] .haMain{width:min(56%,76vh,825px);right:11%;object-position:50% 52%;mask-image:linear-gradient(90deg,transparent,#000 14% 91%,transparent)}\n#lobby .haStill[data-card=\"2\"] .haMain{width:min(68%,92vh,1040px);object-position:50% 30%}\n#lobby .haStill[data-card=\"3\"] .haMain{object-position:50% 50%}\n#lobby .haPicture:after{content:\"\";background:linear-gradient(90deg,color-mix(in srgb,var(--wash) 76%,transparent),transparent 57%),linear-gradient(20deg,color-mix(in srgb,var(--wash) 86%,transparent),transparent 54%),linear-gradient(0deg,#281323ae,transparent 32%);transition:background .55s}\n#lobby .haInfo{position:absolute;left:4.7%;bottom:var(--foot);pointer-events:none;text-shadow:0 2px 8px #25071c70}\n#lobby .haInfo button{pointer-events:auto}\n#lobby .haInfo time{font:italic 500 clamp(16px,1.3vw,23px)/1.5 Georgia,var(--roman);letter-spacing:.12em;display:flex;align-items:center;gap:16px}\n#lobby .haInfo time:before{content:\"\";width:clamp(31px,3.2vw,55px);height:1px;background:#ffda92}\n#lobby .haInfo h2{margin:clamp(8px,1.4vh,17px) 0 6px;line-height:1.22;font-size:clamp(40px,3.9vw,71px);letter-spacing:.07em}\n#lobby .haWork{display:block;text-align:left;letter-spacing:inherit;font:inherit;text-shadow:inherit;line-break:strict}\n#lobby .haLong h2{max-width:16em;font-size:clamp(24px,2.15vw,36px);line-height:1.45;letter-spacing:.015em}\n#lobby .haArtist{font:500 clamp(15px,1.18vw,21px)/1.55 var(--serif);letter-spacing:.14em}\n#lobby .haActions{display:flex;align-items:center;gap:clamp(19px,1.8vw,35px);margin-top:clamp(18px,2.8vh,33px);font-size:clamp(14px,1.07vw,18px)}\n#lobby .haSong{background:#fff9eb;border-radius:40px;color:#3b2524;min-height:clamp(40px,5vh,52px);padding:0 1.42em;gap:13px;font-weight:600}\n#lobby .haSong .haLineArrow{width:23px}\n#lobby .haSong:hover{background:white;transform:translateY(-2px)}\n#lobby .haSong:hover svg{transform:translateX(4px)}\n#lobby .haPhoto{min-height:40px;text-shadow:inherit}\n#lobby .haPhoto:hover,#lobby .haWork:hover{color:#ffe5b9}\n#lobby .haTurn{position:absolute;right:4.4%;bottom:var(--foot);height:clamp(40px,5vh,52px);gap:12px}\n#lobby .haTurn span{font:500 clamp(15px,1.12vw,20px) var(--roman);letter-spacing:.13em;font-variant-numeric:tabular-nums;white-space:pre;text-shadow:0 1px 6px #210916}\n#lobby .haTurn button{width:clamp(36px,2.65vw,46px);aspect-ratio:1;border-radius:50%;border:1px solid #fff9;background:#1c11293b;backdrop-filter:blur(7px)}\n#lobby .haTurn button:hover{background:#fff8e9;border-color:#fff8e9;color:#42273b}\n#lobby .haTurn svg{width:44%;height:44%}\n#lobby .haTurn .haRun{margin-right:7px}\n#lobby .haTimer{position:absolute;pointer-events:none;left:calc(var(--edge-gap) + 10px);right:calc(var(--edge-gap) + 4px);bottom:var(--edge-gap);height:3px;border-radius:2px;overflow:hidden;background:#fff1}\n#lobby .haTimer i{display:block;width:100%;height:100%;transform-origin:left center;background:linear-gradient(to right,#edc080,#fff1c7);border-radius:inherit;box-shadow:0 0 5px #ffcb67}\n#lobby .haSpot button:focus-visible{outline:2px solid white;outline-offset:4px}\n#lobby .haBottom{display:block}\n#lobby .haSleeves{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:clamp(16px,1.7vw,32px)}\n#lobby .haCase{width:85%}\n@media(max-width:1020px){\n #lobby .haSpot{height:clamp(270px,32vw,316px)}\n #lobby .haLong h2{max-width:10em}\n #lobby .haArtist{letter-spacing:.07em;font-size:14px}\n #lobby .haTurn{gap:9px}\n #lobby .haSleeves{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:22px}\n}\n@media(max-width:815px){\n #lobby .haSpot{--foot:26px}\n #lobby .haTurn{right:4%;gap:7px}\n #lobby .haTurn .haRun{margin-right:0}\n #lobby .haTurn button{width:34px}\n #lobby .haArtist{font-size:13px}\n #lobby .haInfo h2{font-size:33px}\n #lobby .haLong h2{font-size:21px}\n #lobby .haActions{margin-top:14px;font-size:13px;gap:16px}\n #lobby .haSong{min-height:36px;gap:7px}\n}\n@media(max-width:610px){\n #lobby .haSpot{height:clamp(300px,78vw,358px);border-radius:16px 6px;--edge-gap:7px}\n #lobby .haSpot:after{border-radius:10px 2px}\n #lobby .haStill .haMain{width:100%;mask-image:none;object-position:center 25%}\n #lobby .haStill[data-card] .haMain{width:100%;right:0;object-position:50% 27%;mask-image:none}\n #lobby .haStill[data-card=\"1\"] .haMain{height:75%;object-position:50% 40%;mask-image:linear-gradient(0deg,transparent,#000 29%)}\n #lobby .haStill[data-card=\"3\"] .haMain{height:82%;object-position:50% 67%;mask-image:linear-gradient(0deg,transparent,#000 25%)}\n #lobby .haPicture:after{background:linear-gradient(0deg,#251020ee,transparent 71%),linear-gradient(18deg,#371029ab,transparent 57%),linear-gradient(180deg,#29163038,transparent 18%)}\n #lobby .haInfo{left:6%;right:5%;bottom:18px}\n #lobby .haInfo h2{font-size:clamp(26px,7.5vw,35px);margin:6px 0 4px}\n #lobby .haLong h2{font-size:clamp(17px,4.9vw,25px);max-width:none;letter-spacing:0}\n #lobby .haInfo time{font-size:13px;gap:9px}\n #lobby .haInfo time:before{width:22px}\n #lobby .haArtist{letter-spacing:.04em;font-size:clamp(12px,3.2vw,14px)}\n #lobby .haActions{margin-top:11px;gap:18px}\n #lobby .haSong{padding:0 1.15em}\n #lobby .haTurn{bottom:auto;top:14px;right:4%;height:34px;gap:6px;border-radius:30px;background:#21183052;backdrop-filter:blur(6px)}\n #lobby .haTurn span{font-size:13px;letter-spacing:.06em}\n #lobby .haTurn button{width:32px;background:transparent;border:0}\n #lobby .haSleeves{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}\n}\n\n/* Read-only letter from the archive owner, shared by all three editions. */\n#lobby .ltAddress[hidden],#lobby .haInfo[hidden]{display:none!important}\n#lobby .ltCover,#lobby .ltCover img,#lobby .ltCover>span{position:absolute;inset:0;height:100%;width:100%;display:block;pointer-events:none}\n#lobby .ltCover{background:linear-gradient(108deg,#ffe9e4,#fff9ef 42%,#fffbf3 57%,#f6e1d1);opacity:0;transition:opacity .6s}\n#lobby .ltCover.haCurrent{opacity:1}\n#lobby .ltCover img{width:46%;object-fit:cover;object-position:61% 42%;mask-image:linear-gradient(90deg,#000 28%,#000d 43%,transparent 91%)}\n#lobby .ltCover img+img{left:auto;object-position:26% 46%;mask-image:linear-gradient(-90deg,#000 27%,#000d 45%,transparent 91%)}\n#lobby .ltCover>span{background:radial-gradient(ellipse 35% 100% at 50% 48%,#fffaf2 18%,#fffaf2dd 43%,transparent 91%),linear-gradient(0deg,#f4ad9b33,transparent 22%)}\n#lobby .haSpot[data-position=letter] .haPicture:after{background:linear-gradient(-15deg,#3e182c8a,transparent 23%)}\n#lobby .haSpot[data-position=letter]:after{border:1px solid #ffedc5ec;box-shadow:0 0 0 1px #98673138}\n#lobby .haSpot[data-position=letter] .haTimer{background:#805b4721}\n#lobby .haSpot[data-position=letter] .haTimer i{background:linear-gradient(90deg,#e5ba78,#ce875a,#efcb95);box-shadow:none}\n@media(min-width:611px){\n #lobby .haSpot[data-position=letter] .haTurn{border-radius:40px;padding:4px 7px;background:#36243870;backdrop-filter:blur(9px);height:auto}\n #lobby .haSpot[data-position=letter] .haTurn button{border-color:#fffc}\n}\n#lobby .ltAddress{position:absolute;inset:0;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;color:var(--ink);text-shadow:0 1px 11px #fffdf6}\n#lobby .ltAddress button{pointer-events:auto}\n#lobby .ltAddress h2{font-size:clamp(28px,3.04vw,54px);font-weight:700;letter-spacing:.095em;line-height:1.35;margin:clamp(9px,1.4vh,18px) 0 6px;max-width:64%}\n#lobby .ltAddress h2 button{font:inherit;letter-spacing:inherit;color:inherit;text-shadow:inherit;text-wrap:balance}\n#lobby .ltAddress h2 button:hover{color:#27695c}\n#lobby .ltKicker{display:flex;align-items:center;justify-content:center;gap:16px;color:#a15461;font:600 clamp(14px,1.16vw,20px)/1.5 var(--serif);letter-spacing:.22em}\n#lobby .ltKicker:before,#lobby .ltKicker:after{content:'';width:clamp(48px,5.6vw,90px);height:5px;background:linear-gradient(90deg,transparent,#bd8f58) left center/95% 1px no-repeat,linear-gradient(#bd8f58,#bd8f58) right center/5px 5px no-repeat;clip-path:polygon(0 0,calc(100% - 5px) 0,calc(100% - 5px) 50%,calc(100% - 2.5px) 0,100% 50%,calc(100% - 2.5px) 100%,calc(100% - 5px) 50%,calc(100% - 5px) 100%,0 100%)}\n#lobby .ltKicker:after{transform:scaleX(-1)}\n#lobby .ltOpen{gap:12px;padding:0 24px;min-height:clamp(41px,5.6vh,54px);margin-top:clamp(17px,2.9vh,36px);color:#fffaf0;background:#195f52;border-radius:60px;font-size:clamp(14px,1.06vw,18px);font-weight:600;letter-spacing:.065em;box-shadow:0 6px 17px #13483f26,inset 0 0 0 3px #195f52,inset 0 0 0 4px #edcf9961}\n#lobby .ltOpen:hover{background:#124c42;transform:translateY(-2px)}\n#lobby .ltOpen svg:first-child,#lobby .ltSender svg{width:21px}\n#lobby .ltOpen svg:last-child{width:25px}\n#lobby .ltAddress button:focus-visible{outline-color:var(--rose)}\n#lobby .ltPaper{width:min(750px,94vw);max-width:none;max-height:none;height:min(90dvh,960px);margin:auto;position:fixed;padding:0;overflow:hidden;color:var(--ink);border:1px solid #cfb590;border-radius:20px 6px;background:#fffdf7;box-shadow:0 20px 85px #13080655;text-align:left;isolation:isolate}\n#lobby .ltPaper::backdrop{background:#172a29a1;backdrop-filter:blur(7px)}\n#lobby .ltStationery{height:100%;display:flex;flex-direction:column;background:radial-gradient(ellipse 60% 30% at 0 0,#f9dccb63,transparent),radial-gradient(ellipse 40% 40% at 100% 99%,#f9ccce50,transparent)}\n#lobby .ltStationery header{padding:11px 22px 11px 30px;border-bottom:1px solid #e3ceab96;display:flex;align-items:center;gap:16px;flex-shrink:0}\n#lobby .ltSender{display:flex;align-items:center;gap:10px;letter-spacing:.13em;font:600 16px var(--serif);color:var(--rose);margin-right:auto}\n#lobby .ltClose{border-radius:50%;height:34px;width:34px;color:#45645b}\n#lobby .ltClose:hover,#lobby button.ltBack:hover{color:var(--rose)}\n#lobby .ltScroll{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#ccb68d transparent;min-height:0}\n#lobby .ltScroll:focus-visible{outline:2px solid #bb985877;outline-offset:-3px}\n#lobby .ltPaper article{margin:0 auto;padding:clamp(26px,4.3vh,56px) 9% 40px;width:100%;max-width:100%;background:none}\n#lobby .ltHead{text-align:center;margin-bottom:22px}\n#lobby .ltSalute{font:600 12px var(--roman);letter-spacing:.32em;color:var(--rose)}\n#lobby #ltTitle{font-size:clamp(25px,2.2vw,35px);margin:11px auto 16px;letter-spacing:.075em;text-wrap:balance;line-height:1.4;overflow-wrap:anywhere}\n#lobby .ltOrnament{display:flex;gap:12px;align-items:center;justify-content:center;height:20px}\n#lobby .ltOrnament i{height:1px;width:min(24%,112px);background:linear-gradient(90deg,transparent,#ca9d66)}\n#lobby .ltOrnament i:last-child{transform:scaleX(-1)}\n#lobby .ltOrnament svg{height:19px;width:19px}\n#lobby .ltBody{font:17px/2.03 \"Microsoft YaHei UI\",\"Microsoft YaHei\",sans-serif;color:#2d4741;letter-spacing:.025em;overflow-wrap:anywhere}\n#lobby .ltBody p{margin:0 0 1.15em;white-space:pre-wrap}\n#lobby .ltBody h3{color:var(--pine);font:600 21px/1.5 var(--serif);display:flex;align-items:center;gap:16px;margin:1.6em auto .75em}\n#lobby .ltBody h3:after{content:\"\";height:1px;flex:1;background:linear-gradient(90deg,#d4b989,transparent)}\n#lobby .ltSign{display:flex;justify-content:flex-end;gap:16px;align-items:center;margin:25px 0 30px;padding-right:6px;color:var(--pine);font:italic 23px Georgia,var(--serif);overflow-wrap:anywhere}\n#lobby .ltSign span{white-space:nowrap;flex:none;text-align:right;line-height:1.55}\n#lobby .ltSign small{display:block;font:15px/1.7 var(--roman);color:#7d6650;letter-spacing:.06em}\n#lobby .ltSign i{background:#a75b68;width:50px;flex:none;height:50px;mask:var(--crest) center/contain no-repeat;transform:rotate(-9deg)}\n#lobby .ltFinish{text-align:center}\n#lobby .ltBack{font-size:15px;color:var(--pine);margin-top:18px}\n@media(max-width:1020px){\n #lobby .ltAddress h2{font-size:clamp(24px,3.13vw,33px)}\n #lobby .ltOpen{padding:0 18px;gap:9px}\n #lobby .ltCover img{object-position:53% 41%}\n #lobby .ltCover img+img{object-position:39% 46%}\n}\n@media(max-width:815px){\n #lobby .haSpot[data-position=letter] .haTurn{bottom:16px;right:3%}\n #lobby .ltAddress{padding-bottom:22px}\n #lobby .ltOpen{margin-top:14px;min-height:38px}\n}\n@media(max-width:610px){\n #lobby .ltCover img,#lobby .ltCover img+img{width:77%;height:88%;object-position:60% 40%}\n #lobby .haSpot[data-position=letter] .haPicture:after{background:none}\n #lobby .ltCover img+img{object-position:34% 16%}\n #lobby .ltCover>span{background:linear-gradient(0deg,#fff6e8 13%,#fff7edeb 36%,#fff8ef9e 57%,transparent 87%)}\n #lobby .haSpot[data-position=letter] .haTurn{top:13px;bottom:auto;right:5%}\n #lobby .ltAddress{justify-content:flex-end;padding:0 12px 26px}\n #lobby .ltKicker{font-size:13px}\n #lobby .ltAddress h2{max-width:100%;font-size:clamp(23px,6.8vw,32px);margin:7px auto 4px;letter-spacing:.04em}\n #lobby .ltOpen{font-size:13px}\n #lobby .ltPaper{height:94dvh}\n #lobby .ltPaper article{padding:22px 6%}\n #lobby .ltStationery header{padding:10px 12px 10px 18px;gap:10px}\n #lobby .ltSender{font-size:14px}\n #lobby .ltBody{font-size:16px;line-height:1.95}\n}\n@media(max-height:500px){#lobby .ltPaper{height:96dvh}}\n@media(prefers-reduced-motion:no-preference){\n html[data-motion=on] #lobby .ltPaper[open]{animation:openLetter .36s cubic-bezier(.18,.72,.3,1)}\n}\n@keyframes openLetter{from{opacity:.2;transform:translateY(16px)}}\n</style>\n<style>#journal {\n  --jr-ink:#153e35;--jr-paper:#fcf9f2;--jr-rose:#90394a;--jr-gold:#bc9359;--jr-rule:#dcd4c1;\n  --jr-serif:\"Times New Roman\",\"Noto Serif SC\",\"Songti SC\",\"STSong\",\"SimSun\",serif;\n  background:var(--jr-paper);color:var(--jr-ink);overflow:auto;overscroll-behavior:contain;\n  scrollbar-width:thin;scrollbar-color:#b6b5a4 transparent;font:15px/1.6 \"Microsoft YaHei UI\",sans-serif;\n}\n#journal .jr-wrap {width:min(90%,1640px);margin:auto;padding-bottom:32px}\n#journal button{padding:0;border:0;background:none;cursor:pointer;color:inherit;font:inherit;letter-spacing:inherit;transition:color .2s,background-color .2s,border-color .2s}\n#journal button:hover{color:var(--jr-rose)}\n#journal button:focus-visible{outline:3px solid #b77b48;outline-offset:2px}\n#journal h1,#journal h2,#journal p{margin:0}\n#journal img,#journal svg{display:block}\n#journal .jr-head,#journal .jr-brand,#journal nav,#journal .jr-search,#journal .jr-flip,#journal .jr-pages,#journal .jr-arrows,#journal .jr-kicker,#journal .jr-cta,#journal .jr-subhead,#journal .jr-tabs,#journal .jr-note,#journal .jr-story strong,#journal .jr-bottom{display:flex;align-items:center}\n#journal .jr-head{padding:clamp(15px,1.3vw,23px) 0;justify-content:space-between;gap:14px;border-bottom:1px solid var(--jr-ink);box-shadow:0 4px 0 -3px var(--jr-paper),0 5px 0 -3px var(--jr-gold)}\n#journal .jr-mast,#journal .jr-tools,#journal .jr-tools button:not([hidden]){display:flex;align-items:center;white-space:nowrap}\n#journal .jr-tools button[hidden]{display:none}\n#journal .jr-brand{gap:12px;white-space:nowrap;text-align:left}\n#journal .jr-name{padding-left:clamp(12px,1vw,22px);margin-left:clamp(12px,1vw,22px);border-left:1px solid var(--jr-gold);color:var(--jr-rose);font:650 clamp(18px,1.43vw,25px)/1.45 var(--jr-serif);letter-spacing:.1em}\n#journal .jr-brand img{aspect-ratio:1;width:clamp(48px,4.1vw,72px);filter:brightness(0) saturate(100%) invert(22%) sepia(31%) saturate(831%) hue-rotate(113deg) brightness(94%)}\n#journal .jr-brand strong{display:block;font:700 clamp(23px,1.95vw,34px)/1.3 var(--jr-serif);letter-spacing:.08em}\n#journal .jr-brand small{display:block;margin-top:4px;color:var(--jr-rose);font:700 clamp(10px,.78vw,14px)/1.2 \"Times New Roman\",serif;letter-spacing:.205em}\n#journal nav{gap:clamp(14px,1.05vw,27px);font-weight:500;font-size:clamp(14px,1.08vw,19px);white-space:nowrap}\n#journal nav button,#journal .jr-bottom button{position:relative;padding-block:9px}\n#journal nav button::after,#journal .jr-bottom button::after{position:absolute;inset:auto 0 3px;content:\"\";background:currentColor;height:1px;transform:scaleX(0);transform-origin:left;transition:transform .28s ease}\n#journal nav button:hover::after,#journal .jr-bottom button:hover::after{transform:scaleX(1)}\n#journal .jr-tools{gap:clamp(12px,1.2vw,25px);font-size:clamp(14px,1.03vw,18px)}\n#journal .jr-tools button{gap:6px;min-height:42px}\n#journal .jr-tools [data-cross]{color:var(--jr-rose)}\n#journal .jr-tools [data-cross]:hover{color:var(--jr-ink)}\n#journal .jr-search{border-left:1px solid var(--jr-rule);padding-left:clamp(14px,1.3vw,24px)}\n#journal .jr-feature{display:grid;grid-template-columns:58% 1fr;gap:clamp(38px,4.4vw,84px);padding:clamp(22px,2vw,38px) 0;border-bottom:1px solid var(--jr-rule)}\n#journal .jr-photo{position:relative;display:block;min-height:320px;aspect-ratio:1.88;width:100%;height:100%;overflow:hidden;background:#dfd3ba;isolation:isolate}\n#journal .jr-photo img,#journal .jr-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 41%}\n#journal .jr-photo span{position:absolute;inset:auto 0 0;display:flex;align-items:center;gap:12px;background:linear-gradient(transparent,#120f0999);color:#fffdf4;padding:56px 5% 3%;text-align:left;letter-spacing:.105em;font:500 clamp(13px,1.09vw,20px)/1.5 var(--jr-serif);text-shadow:0 1px 8px #241b0f}\n#journal .jr-photo span i{display:block;width:6px;height:6px;background:#f6dcaa;transform:rotate(45deg)}\n#journal .jr-copy{display:flex;flex-direction:column;justify-content:space-between;align-items:stretch;padding:clamp(4px,1.1vw,22px) 3% 0 0;gap:18px}\n#journal .jr-body{margin-block:auto}\n#journal .jr-kicker{gap:16px;color:var(--jr-rose);font-size:clamp(13px,1vw,18px);letter-spacing:.14em}\n#journal .jr-kicker i,#journal .jr-note i{width:34px;height:1px;background:var(--jr-gold)}\n#journal .jr-kicker em{font:italic clamp(19px,1.65vw,30px)/1.2 \"Times New Roman\",serif;letter-spacing:.04em}\n#journal h1{font:670 clamp(30px,3.4vw,62px)/1.35 var(--jr-serif);letter-spacing:.055em;margin:clamp(14px,1.5vw,30px) 0 clamp(11px,1.1vw,22px);text-wrap:balance}\n#journal .jr-copy p{color:#49584e;font:450 clamp(15px,1.19vw,22px)/1.95 var(--jr-serif);text-align:justify;letter-spacing:.038em}\n#journal .jr-cta{margin-top:clamp(19px,1.9vw,42px);padding:10px 23px;gap:24px;min-height:45px;letter-spacing:.08em;color:#fff8e5;background:var(--jr-ink);font:600 clamp(14px,1.02vw,19px)/1.6 var(--jr-serif)}\n#journal .jr-cta:hover{background:var(--jr-rose);color:white}\n#journal .jr-flip{justify-content:space-between}\n#journal .jr-pages{gap:13px}\n#journal .jr-pages button{position:relative;height:44px;min-width:24px;color:#716c5d;font:normal 18px \"Times New Roman\",serif;letter-spacing:.04em}\n#journal .jr-pages button[aria-pressed=true]{color:var(--jr-rose);font-weight:700}\n#journal .jr-pages button[aria-pressed=true]::after{content:\"\";position:absolute;inset:auto 1px 6px;background:currentColor;height:1.5px}\n#journal .jr-arrows{gap:10px}\n#journal .jr-arrows button{width:44px;height:44px;display:grid;place-items:center;border:1px solid #bdc1ae;border-radius:50%}\n#journal .jr-arrows button:hover{background:#f3e8de;border-color:#b78875}\n#journal .jr-arrows button:first-child svg{transform:rotate(180deg)}\n#journal .jr-arrows svg{width:22px}\n#journal .jr-subhead{padding:clamp(15px,1.65vw,34px) 0 clamp(13px,1.15vw,26px);justify-content:space-between;gap:10px;flex-wrap:wrap}\n#journal h2{display:flex;align-items:center;gap:15px;font:680 clamp(22px,1.9vw,34px)/1.4 var(--jr-serif);letter-spacing:.09em}\n#journal h2::before{content:\"\";width:9px;height:9px;background:var(--jr-rose);box-shadow:0 0 0 3px var(--jr-paper),0 0 0 4px var(--jr-gold);transform:rotate(45deg);margin:0 6px}\n#journal .jr-tabs{gap:clamp(18px,2vw,36px)}\n#journal .jr-tabs button{font-size:clamp(14px,1.03vw,17px);padding:8px 0;letter-spacing:.06em;border-bottom:2px solid transparent}\n#journal .jr-tabs button[aria-pressed=true]{color:var(--jr-rose);border-color:currentColor;font-weight:600}\n#journal .jr-stories{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(18px,2vw,38px)}\n#journal .jr-stories.jr-four{grid-template-columns:repeat(4,minmax(0,1fr))}\n#journal .jr-story{display:block;text-align:left}\n#journal .jr-art{position:relative;display:block;aspect-ratio:1.94;background:#e1d8c6;overflow:hidden}\n#journal .jr-note{color:#875341;font-size:clamp(12px,1vw,17px);gap:12px;margin:16px 0 6px}\n#journal .jr-note i{width:18px}\n#journal .jr-story strong{justify-content:space-between;font:650 clamp(18px,1.5vw,28px)/1.55 var(--jr-serif);letter-spacing:.05em;padding-right:6px}\n#journal .jr-bottom{border-block:1px solid var(--jr-rule);padding:15px 0;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:38px;font-size:clamp(13px,1vw,17px)}\n#journal .jr-bottom span{color:var(--jr-rose);font:650 17px var(--jr-serif)}\n@media (prefers-reduced-motion:no-preference){\n  #journal .jr-cta svg,#journal .jr-story strong svg{transition:transform .22s}\n  #journal .jr-cta:hover svg,#journal .jr-story:hover strong svg{transform:translateX(5px)}\n  #journal .jr-photo span,#journal .jr-head{animation:jr-print .32s ease-out backwards}\n  #journal .jr-kicker i{transform-origin:left;animation:jr-rule .48s ease-out backwards}\n  #journal .jr-body>*,#journal .jr-story{animation:jr-print .38s ease-out backwards}\n  #journal .jr-body>p,#journal .jr-story:nth-child(2){animation-delay:.05s}\n  #journal .jr-body>.jr-cta,#journal .jr-story:nth-child(3){animation-delay:.1s}\n  @keyframes jr-print{from{opacity:0;transform:translateY(6px)}}\n  @keyframes jr-rule{from{transform:scaleX(0)}}\n}\n@media(prefers-reduced-motion:reduce){\n  #journal button,#journal button::after{transition:none}\n}\n@media(max-width:1330px){\n  #journal .jr-wrap{width:93%}\n  #journal .jr-tools .jr-search span{display:none}\n  #journal nav{gap:16px}\n}\n@media(max-width:1130px){\n  #journal .jr-wrap{width:93%}\n  #journal .jr-feature{grid-template-columns:54% 1fr;gap:3.3vw}\n  #journal .jr-head{gap:12px}\n  #journal nav{gap:15px}\n  #journal .jr-copy{padding:0}\n}\n@media(max-width:1220px){\n  #journal .jr-head{flex-wrap:wrap;gap:8px;padding-bottom:5px}\n  #journal nav{order:3;flex:0 0 100%;justify-content:space-between;border-top:1px solid var(--jr-rule);gap:4px 15px;flex-wrap:wrap;padding-top:4px}\n  #journal .jr-tools .jr-search span{display:inline}\n}\n@media(max-width:1160px){\n  #journal .jr-stories.jr-four{grid-template-columns:repeat(2,minmax(0,1fr))}\n}\n@media(max-width:960px){\n  #journal .jr-feature{grid-template-columns:50% 1fr}\n  #journal .jr-photo{aspect-ratio:auto}\n  #journal .jr-note{gap:6px;flex-wrap:wrap}\n}\n@media(max-width:720px){\n  #journal .jr-wrap{width:90%}\n  #journal .jr-tools{width:100%;justify-content:space-between;gap:6px}\n  #journal .jr-tools button{gap:4px;min-height:40px}\n  #journal .jr-mast{width:100%}\n  #journal .jr-name{margin-left:16px}\n  #journal .jr-feature,#journal .jr-stories,#journal .jr-stories.jr-four{grid-template-columns:1fr;gap:20px}\n  #journal .jr-photo{aspect-ratio:1.72;min-height:0;height:auto}\n  #journal .jr-copy{gap:8px}\n  #journal .jr-copy p{line-height:1.8}\n  #journal .jr-kicker{font-size:13px}\n  #journal .jr-pages{gap:8px}\n  #journal .jr-pages button{min-width:38px}\n  #journal .jr-note{margin:10px 0 3px}\n  #journal .jr-bottom{justify-content:flex-start;gap:0 21px}\n  #journal .jr-bottom span{width:100%;margin-bottom:6px}\n  #journal nav{justify-content:flex-start;gap:0 16px}\n  #journal nav button{padding-block:8px}\n  #journal .jr-search{border:none;padding-left:0}\n  #journal .jr-subhead{padding-top:22px}\n  #journal .jr-tabs{gap:17px}\n}\n@media(max-width:470px){\n  #journal nav{display:grid;grid-template-columns:repeat(3,1fr);gap:0 4px;justify-items:start}\n}\n@media(max-width:380px){\n  #journal .jr-pages{gap:4px}\n  #journal .jr-pages button{min-width:33px}\n  #journal .jr-brand{gap:7px}\n  #journal .jr-brand strong{font-size:20px}\n  #journal .jr-brand img{width:42px}\n  #journal .jr-brand small{letter-spacing:.1em}\n  #journal .jr-name{margin-left:10px;padding-left:10px}\n  #journal .jr-tools{font-size:13px}\n}\n</style>\n<style>#shelf{--rs-ink:#213e37;--rs-green:#126652;--rs-type:\"Noto Serif SC\",\"Songti SC\",\"STSong\",\"SimSun\",serif;--rs-sep:#dfe2d8;color:var(--rs-ink);background:#faf9f4;color-scheme:light}\n#shelf .rs-desk{height:100%;display:grid;grid-template-columns:clamp(210px,16.5vw,272px) minmax(0,1fr);position:relative;overflow:hidden}\n#shelf button{display:flex;gap:10px;align-items:center;padding:0;border:0;background:none;text-align:left;line-height:1.5}\n#shelf button:focus-visible,#shelf select:focus-visible{outline:3px solid #e99a40;outline-offset:2px}\n#shelf svg{flex:none}\n#shelf .rs-rail{display:flex;flex-direction:column;min-height:0;overflow:auto;padding:clamp(20px,3.9vh,45px) clamp(14px,1.4vw,25px) 18px;background:linear-gradient(164deg,#194f46,#103b35 85%);color:#e7f1e9;scrollbar-width:thin;scrollbar-color:#568579 transparent}\n#shelf .rs-logo{display:flex;gap:10px;align-items:center;justify-content:center;margin-bottom:12px;color:#fff5d9;font:650 clamp(17px,1.36vw,22px)/1.3 var(--rs-type);letter-spacing:.045em;white-space:nowrap}\n#shelf .rs-logo img{display:block;width:clamp(38px,3.35vw,58px);aspect-ratio:1;flex:none;filter:brightness(0) invert(1) sepia(.27)}\n#shelf .rs-logo small{display:block;font:700 10px/1.4 \"Times New Roman\",serif;letter-spacing:.085em;margin-top:4px}\n#shelf .rs-group{padding-top:clamp(13px,2.8vh,32px)}\n#shelf .rs-group>div{display:flex;align-items:center;gap:10px;font-size:12px;letter-spacing:.15em;color:#d5c7a1;margin:0 12px 6px}\n#shelf .rs-group>div:after{content:\"\";height:1px;flex:1;background:#efd6ac34}\n#shelf .rs-rail button{font-size:clamp(14px,1.03vw,17px);color:inherit;padding:0 clamp(12px,1vw,20px);gap:13px;width:100%;border-radius:7px;min-height:clamp(35px,4.85vh,51px);transition:background .2s}\n#shelf .rs-rail button:hover{background:#ffffff14}\n#shelf .rs-rail .rs-brand{font:inherit;letter-spacing:inherit;justify-content:center;padding:0;gap:10px}\n#shelf .rs-junction{display:flex;border:1px solid #f4e4b833;border-radius:8px;background:#fff1ce0f;align-items:center;flex:none;color:#fff6df}\n#shelf .rs-junction button{min-height:41px;padding:0;justify-content:center;gap:6px;font-size:14px}\n#shelf .rs-junction:before{content:'';flex:none;width:1px;height:16px;background:#f4e4b844;order:1}\n#shelf .rs-junction button:last-child{order:2}\n#shelf .rs-junction svg{width:17px}\n#shelf .rs-head .rs-full{padding:8px;gap:6px;white-space:nowrap;font-size:14px;color:#375e52}\n#shelf .rs-head .rs-full:hover{background:#e3eee5;border-radius:7px}\n#shelf .rs-tools select:disabled{opacity:.55;cursor:default}\n#shelf .rs-rail button[aria-current]{background:#fff2d6;color:#18493e;font-weight:650}\n#shelf .rs-rail nav{margin-bottom:16px}\n#shelf .rs-rail .rs-all{background:#ffffff0c;margin-top:auto;border:1px solid #ffffff30;min-height:42px}\n#shelf .rs-rail .rs-all:hover{background:#ffffff18}\n#shelf .rs-body{overflow:auto;scrollbar-color:#c9cec5 transparent;scrollbar-width:thin}\n#shelf .rs-inner{max-width:1730px;margin:auto;padding:0 clamp(26px,3.1vw,62px) 42px}\n#shelf .rs-head{display:flex;align-items:center;gap:16px;min-height:clamp(78px,10.6vh,116px)}\n#shelf h1{margin:0;font:700 clamp(26px,2.1vw,40px)/1.3 var(--rs-type);letter-spacing:.07em;white-space:nowrap}\n#shelf .rs-head>span{font:12px Georgia,serif;letter-spacing:.22em;color:#946e40;border-left:1px solid #cabea6;padding-left:18px}\n#shelf .rs-find{margin-left:auto;display:flex;align-items:center;gap:10px;border-radius:8px;background:#fffefa;border:1px solid #d4dbd1;width:clamp(270px,25vw,440px);padding:0 14px;color:#728580}\n#shelf .rs-find:focus-within{box-shadow:0 0 0 3px #2b7d6117;border-color:#458574}\n#shelf .rs-find input{background:none;border:0;outline:none;padding:0;min-width:0;width:100%;height:42px;font-size:14px;color:var(--rs-ink)}\n#shelf .rs-feature{--disc:clamp(133px,10.9vw,193px);position:relative;color:#fff;border-radius:14px;isolation:isolate;overflow:hidden;background:var(--rs-tone)}\n#shelf .rs-spot button{position:relative;width:100%;padding:clamp(20px,1.9vw,32px) 4%;gap:calc(var(--disc) * .74);color:inherit}\n#shelf .rs-art{position:absolute;inset:0 0 0 auto;width:56%;height:100%;object-fit:cover;mask-image:linear-gradient(90deg,transparent,#0003 12%,#000 54%);z-index:-1}\n#shelf .rs-record{position:relative;display:block;width:var(--disc);height:var(--disc);flex:none;filter:drop-shadow(3px 7px 12px #070b224f)}\n#shelf .rs-record img{width:100%;height:100%;display:block;object-fit:cover;border-radius:3px;transform:rotate(-4deg);box-shadow:4px 0 10px #0005}\n#shelf .rs-record i{position:absolute;display:block;inset:1%;border-radius:50%;box-shadow:0 0 0 1px #aaa6;background:radial-gradient(circle,#111 0 2%,#fbdb95 2.4% 2.9%,#edd7b3 3% 15%,#282938 16% 17%,transparent 17.6% 65%,#11141a 66%),repeating-radial-gradient(#16182680 0 1px,transparent 1.6px 3px),repeating-conic-gradient(from 18deg,#07070a,#4d5160 27deg,#0b0a10 68deg,#14141e 115deg,#08070a 180deg);transform:translateX(48%);transition:transform .42s ease}\n#shelf .rs-spot button:hover .rs-record i{transform:translateX(55%) rotate(38deg)}\n#shelf .rs-meta{display:flex;flex-direction:column;align-items:flex-start;text-shadow:0 1px 3px #18223366}\n#shelf .rs-lead,#shelf .rs-jump{display:flex;align-items:center;gap:6px}\n#shelf .rs-lead{color:#ffe7b6;font-size:12px;letter-spacing:.23em}\n#shelf .rs-lead svg{width:14px;fill:currentColor}\n#shelf .rs-meta strong{font:600 clamp(25px,2.7vw,46px)/1.3 Georgia,\"Noto Serif JP\",var(--rs-type);letter-spacing:.04em;margin:4px 0}\n#shelf .rs-sub{font-size:clamp(12px,1vw,16px);color:#fffe}\n#shelf .rs-jump{font-weight:600;font-size:14px;margin-top:clamp(10px,1.25vw,26px);gap:10px}\n#shelf .rs-jump svg{transition:transform .2s}\n#shelf .rs-spot button:hover .rs-jump svg{transform:translateX(6px)}\n#shelf .rs-control{position:absolute;bottom:15px;right:19px;display:flex;align-items:center;gap:4px;border-radius:30px;background:#0b1122a8;backdrop-filter:blur(9px);font:13px/1.4 Georgia;letter-spacing:.08em}\n#shelf .rs-control button{color:white;justify-content:center;width:36px;height:36px;border-radius:50%}\n#shelf .rs-control button:hover{background:#ffffff38}\n#shelf .rs-control svg{width:16px}\n#shelf .rs-filters,#shelf .rs-cats,#shelf .rs-tools,#shelf .rs-sort{display:flex;align-items:center}\n#shelf .rs-filters{justify-content:space-between;flex-wrap:wrap;gap:8px 14px;margin:14px 0 24px;border-bottom:1px solid var(--rs-sep)}\n#shelf .rs-cats{gap:clamp(17px,1.9vw,38px)}\n#shelf .rs-cats button{position:relative;height:54px;color:#526660;font-size:clamp(14px,1.06vw,17px);white-space:nowrap}\n#shelf .rs-cats button[aria-pressed=true]{color:var(--rs-green);font-weight:700}\n#shelf .rs-cats button:after{position:absolute;content:\"\";inset:auto 0 -1px;height:3px;border-radius:5px;background:var(--rs-green);transform:scaleX(0);transition:transform .2s}\n#shelf .rs-cats button[aria-pressed=true]:after,#shelf .rs-cats button:hover:after{transform:scaleX(1)}\n#shelf .rs-tools{font-size:13px;color:#4c625a;gap:6px}\n#shelf .rs-tools select{padding:6px 2px;border:0;background:none;color:inherit;cursor:pointer}\n#shelf .rs-sort{gap:1px;margin:0 5px}\n#shelf .rs-sort svg{width:16px}\n#shelf .rs-count{color:#647971;margin-right:6px;padding-right:12px;border-right:1px solid var(--rs-sep)}\n#shelf .rs-tools button{color:inherit;padding:7px;border-radius:6px}\n#shelf .rs-tools button:is(:hover,[aria-pressed=true]){color:#12614f;background:#e1ece4}\n#shelf .rs-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(24px,2.2vw,40px) clamp(16px,1.65vw,34px)}\n#shelf .rs-album{min-width:0;display:flex;flex-direction:column;align-items:stretch;gap:3px;text-align:left;color:inherit;overflow-wrap:anywhere}\n#shelf .rs-cover{display:block;position:relative;aspect-ratio:1;background:#e1e7e2;border-radius:7px;box-shadow:0 4px 13px #1f363220;transition:transform .23s,box-shadow .23s;margin-bottom:9px;overflow:hidden}\n#shelf .rs-cover img{display:block;width:100%;height:100%;object-fit:cover}\n#shelf .rs-cover span{position:absolute;bottom:6px;right:6px;border-radius:4px;background:#112a24db;color:#fff;padding:2px 7px;font-size:12px}\n#shelf .rs-album:hover .rs-cover{transform:translateY(-4px);box-shadow:0 10px 22px #14332a29}\n#shelf .rs-album:hover .rs-name{color:var(--rs-green);text-decoration:underline;text-underline-offset:4px}\n#shelf .rs-name{font-size:clamp(15px,1.12vw,19px);line-height:1.35;font-weight:650}\n#shelf .rs-label{color:#446a60;font-size:clamp(13px,.95vw,15px)}\n#shelf .rs-date{font:13px/1.4 Georgia,serif;color:#637870;letter-spacing:.05em}\n#shelf .rs-refs h2{display:flex;align-items:center;gap:14px;color:var(--rs-ink);font:650 19px/1.5 var(--rs-type);letter-spacing:.05em;margin:0 0 16px}\n#shelf .rs-refs h2:after{content:'';flex:1;height:1px;background:var(--rs-sep)}\n#shelf .rs-grid:not([hidden])+.rs-refs{margin-top:32px}\n#shelf .rs-match{display:flex;flex-direction:column;gap:12px;min-width:0}\n@supports (grid-template-rows:subgrid){\n #shelf .rs-grid:not(.rs-list) .rs-match{display:grid;grid-template-rows:subgrid;grid-row:span 2}\n #shelf .rs-grid:not(.rs-list):has(.rs-match)>.rs-album{grid-row:span 2;align-self:start}\n}\n#shelf .rs-tracks{border-top:1px solid #c8d9cd;padding-top:7px}\n#shelf .rs-track{width:100%;padding:8px;gap:8px;border-radius:6px;background:#edf3eb;color:#16554a;overflow-wrap:anywhere;font-size:14px}\n#shelf .rs-track+.rs-track{margin-top:5px}\n#shelf .rs-track:is(:hover,:focus-visible){background:#dceadf;color:#093f35}\n#shelf .rs-track strong,#shelf .rs-track small{display:block}\n#shelf .rs-track small{font-size:13px;color:#45665f;margin-top:2px}\n#shelf .rs-track svg{width:14px;margin-left:auto}\n#shelf .rs-num{flex:none;align-self:flex-start;color:#945835;font:600 13px/1.6 Georgia,serif;font-variant-numeric:tabular-nums}\n#shelf .rs-none{grid-column:1/-1;display:flex;justify-content:center;align-items:center;padding:70px 8px;flex-wrap:wrap;color:#536860}\n#shelf .rs-none button{color:var(--rs-green);text-decoration:underline}\n#shelf .rs-grid.rs-list{display:block}\n#shelf .rs-list .rs-album{width:100%;display:grid;grid-template-columns:64px 2fr 1fr 100px;gap:16px;align-items:center;border-bottom:1px solid var(--rs-sep);padding:12px 0}\n#shelf .rs-list .rs-cover{margin:0}\n#shelf .rs-list .rs-date{text-align:right}\n#shelf .rs-list .rs-match{gap:0;border-bottom:1px solid var(--rs-sep)}\n#shelf .rs-list .rs-match .rs-album{border:0}\n#shelf .rs-list .rs-tracks{border:0;padding:0 0 12px 80px}\n#shelf .rs-list .rs-track :is(strong,small){display:inline}\n#shelf .rs-list .rs-track small{margin-left:14px}\n#shelf .rs-rail .rs-shut,#shelf .rs-menu,#shelf .rs-shade{display:none}\n@media(min-width:1700px){#shelf .rs-grid{grid-template-columns:repeat(6,minmax(0,1fr))}}\n@media(min-width:941px) and (max-height:815px){\n #shelf .rs-rail{padding-block:19px 12px}\n #shelf .rs-group{padding-top:clamp(10px,calc(9vh - 53px),20px)}\n #shelf .rs-logo{margin-bottom:6px}\n #shelf .rs-rail nav{margin-bottom:9px}\n #shelf .rs-rail button{min-height:clamp(32px,4.8vh,39px)}\n}\n@media(max-width:1170px){#shelf .rs-grid{grid-template-columns:repeat(4,minmax(0,1fr))}#shelf .rs-inner{padding-inline:22px}#shelf .rs-tools{gap:0}#shelf .rs-head>span{display:none}}\n@media(max-width:940px){\n #shelf .rs-desk{grid-template-columns:minmax(0,1fr)}\n #shelf .rs-rail{display:none;position:absolute;inset:0 auto 0 0;width:250px;z-index:6}\n #shelf .rs-open .rs-rail{display:flex}\n #shelf .rs-rail .rs-shut,#shelf .rs-menu{display:flex;width:auto;min-width:32px;min-height:42px;justify-content:center;padding:0}\n #shelf .rs-menu{color:inherit}\n #shelf .rs-open .rs-shade{display:block;position:absolute;inset:0;background:#092b247e;z-index:5}\n #shelf .rs-head{gap:8px;min-height:70px}\n #shelf .rs-spot button{gap:72px}\n #shelf .rs-feature{--disc:106px}\n #shelf .rs-filters{gap:8px;margin:8px 0 16px;padding-bottom:7px}\n}\n@media(max-width:725px){\n #shelf .rs-grid{grid-template-columns:repeat(3,minmax(0,1fr))}\n #shelf .rs-inner{padding-inline:16px}\n #shelf .rs-list .rs-album{grid-template-columns:60px 1fr;gap:1px 14px}\n #shelf .rs-list .rs-cover{grid-row:span 3}\n #shelf .rs-list .rs-date{text-align:left}\n #shelf .rs-list .rs-tracks{padding-left:0}\n #shelf .rs-list .rs-track :is(strong,small){display:block;margin-left:0}\n #shelf .rs-track{gap:5px;padding:7px}\n #shelf .rs-record{display:none}\n #shelf .rs-cats{justify-content:space-between;width:100%;gap:6px}\n #shelf .rs-cats button{height:42px}\n #shelf .rs-tools{width:100%;justify-content:flex-end}\n #shelf .rs-count{margin-right:auto;border:0;padding:0}\n #shelf .rs-control button{width:42px;height:42px}\n #shelf .rs-control{right:9px;bottom:9px}\n}\n@media(max-width:530px){\n #shelf .rs-find{order:3}\n #shelf .rs-head .rs-full{margin-left:auto}\n #shelf .rs-full span{display:none}\n #shelf .rs-head{flex-wrap:wrap;padding:10px 0 13px}\n #shelf .rs-find{width:100%}\n #shelf .rs-find input{font-size:16px}\n #shelf h1{font-size:22px}\n #shelf .rs-head>span{display:inline;font-size:10px;padding-left:10px}\n #shelf .rs-art{width:72%;mask-image:linear-gradient(90deg,transparent,#000 80%)}\n #shelf .rs-grid{grid-template-columns:repeat(2,minmax(0,1fr))}\n #shelf .rs-meta strong{font-size:22px}\n #shelf .rs-meta{max-width:62%}\n #shelf .rs-sub{font-size:11px}\n #shelf .rs-control{gap:0}\n #shelf .rs-control span{display:none}\n #shelf .rs-sort svg{display:none}\n #shelf .rs-cats button{font-size:13px}\n #shelf .rs-track{flex-wrap:wrap;font-size:13px}\n #shelf .rs-track span+span{flex-basis:100%}\n #shelf .rs-track svg{order:-1}\n #shelf .rs-track .rs-num{order:-2}\n #shelf .rs-track small{font-size:12px}\n #shelf .rs-tools select{font-size:12px}\n #shelf .rs-sort{margin-inline:0}\n #shelf .rs-inner{padding-inline:12px}\n}\n@media(max-width:370px){#shelf .rs-head>span{display:none}}\n@media(prefers-reduced-motion:reduce){#shelf *{transition:none!important}#shelf .rs-album:hover .rs-cover,#shelf .rs-spot button:hover .rs-jump svg{transform:none}#shelf .rs-spot button:hover .rs-record i{transform:translateX(48%)}}\n</style>\n<style>#song{\n  --sg-type:\"Times New Roman\",\"Noto Serif SC\",\"Songti SC\",\"STSong\",SimSun,serif;\n  --sg-ink:#143e35;--sg-rose:#913f51;--sg-gold:#b18e5e;--sg-line:#dbd4c2;\n  color:var(--sg-ink);background:#fcf9f2;overflow:auto;overscroll-behavior:contain;\n  scrollbar-width:thin;scrollbar-color:#b8b6a7 transparent\n}\n#song .sg-sheet{width:min(90%,1500px);margin:auto;overflow-wrap:anywhere}\n#song h1,#song h2,#song dl,#song dd,#song p{margin:0}\n#song button{border:0;background:transparent;padding:0;color:inherit;display:inline-flex;align-items:center;justify-content:center;gap:10px;text-align:left;transition:background-color .2s,color .2s}\n#song button:hover,#song a:hover,#song summary:hover{color:var(--sg-rose)}\n#song svg{flex:none}\n#song .sg-bar,#song nav,#song .sg-caption,#song .sg-caption>div,#song .sg-kicker,#song .sg-actions,#song h2,#song .sg-end{display:flex;align-items:center}\n#song .sg-bar{gap:clamp(20px,2vw,36px);padding:clamp(13px,1.25vw,23px) 0;border-bottom:1px solid;box-shadow:0 4px 0 -3px #fcf9f2,0 5px 0 -3px var(--sg-gold)}\n#song .sg-bar button,#song .sg-end button{min-height:40px;white-space:nowrap}\n#song .sg-back{border-right:1px solid var(--sg-line);padding-right:clamp(16px,2vw,36px)}\n#song .sg-logo img{width:clamp(44px,3.8vw,66px);aspect-ratio:1;filter:brightness(0) saturate(100%) invert(22%) sepia(31%) saturate(831%) hue-rotate(113deg) brightness(94%)}\n#song .sg-logo b{font:700 clamp(21px,1.8vw,32px)/1.3 var(--sg-type);letter-spacing:.08em}\n#song .sg-logo small{display:block;font:700 clamp(9px,.75vw,13px)/1.4 Georgia,serif;letter-spacing:.19em;color:var(--sg-rose);margin-top:3px}\n#song nav{margin-left:auto;gap:2.4vw}\n#song .sg-find{border-left:1px solid var(--sg-line);padding-left:2vw}\n#song .sg-top,#song .sg-lower{display:grid;grid-template-columns:54% minmax(0,1fr);column-gap:5%;padding:clamp(24px,2.3vw,42px) 0;border-bottom:1px solid var(--sg-line)}\n#song .sg-top{align-items:center;padding-bottom:clamp(14px,1.3vw,27px)}\n#song .sg-image{position:relative;display:grid;place-items:center;isolation:isolate;width:100%;aspect-ratio:840/544;background:#eadcc8;overflow:hidden}\n#song .sg-image>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n#song .sg-caption{justify-content:space-between;gap:8px;min-height:45px;margin-top:5px;color:#616856;font-size:13px;letter-spacing:.03em}\n#song .sg-caption>div{gap:12px}\n#song .sg-caption em{font:italic 16px Georgia,serif;color:var(--sg-rose);white-space:nowrap}\n#song .sg-round{width:34px;height:34px;border-radius:50%;border:1px solid #c8cbbd}\n#song .sg-round:hover{background:#f5ece3;border-color:var(--sg-gold)}\n#song .sg-round span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n#song .sg-still{background:radial-gradient(ellipse at 12% 20%,#497362,#113e36 74%);border:5px double #ddcfaf}\n#song .sg-still:before{content:\"\";position:absolute;inset:-75%;background:repeating-radial-gradient(circle at 28% 50%,transparent 0 14px,#d9cb9919 15px,transparent 16px);z-index:-1}\n#song .sg-disc{position:relative;display:block;width:53%;aspect-ratio:1;transform:translateX(-19%);filter:drop-shadow(2px 6px 15px #0c1a1940)}\n#song .sg-disc i{position:absolute;inset:1%;border-radius:50%;box-shadow:0 0 0 1px #c6bfa84d;background:radial-gradient(circle,#24212b 0 2%,#f6d99e 2.3% 3%,#ba7372 3.3% 19%,#f5dcad 19.3% 20%,transparent 20.3% 67%,#12101a 68%),repeating-radial-gradient(#0b111970 0 1px,transparent 1.6px 3px),repeating-conic-gradient(from 16deg,#0c0a12,#4a5157 33deg,#14151e 66deg,#191b26 120deg,#0c0a12 180deg);transform:translateX(47%);transition:transform .4s ease}\n#song .sg-disc img{display:block;position:relative;width:100%;height:100%;object-fit:cover;box-shadow:3px 0 9px #0004}\n#song button:hover .sg-disc i{transform:translateX(53%) rotate(25deg)}\n#song .sg-meta{padding-bottom:5%;min-width:0}\n#song .sg-kicker{gap:15px;font-size:clamp(12px,1vw,16px);letter-spacing:.08em;color:var(--sg-rose)}\n#song .sg-kicker i{width:35px;height:1px;background:var(--sg-gold)}\n#song .sg-kicker em{font:italic clamp(18px,1.55vw,26px)/1.4 var(--sg-type);letter-spacing:.02em;white-space:nowrap}\n#song h1{font:700 clamp(32px,3.7vw,64px)/1.23 var(--sg-type);text-wrap:balance;letter-spacing:.025em;margin:clamp(12px,1.25vw,22px) 0}\n#song h1.sg-long{font-size:clamp(28px,3vw,52px)}\n#song .sg-artist{font:600 clamp(17px,1.4vw,24px)/1.6 var(--sg-type)}\n#song .sg-artist small{font:400 14px/1.65 \"Microsoft YaHei UI\",sans-serif;color:#586d62;display:block;margin-top:5px}\n#song dl{display:grid;grid-template-columns:auto 1fr;align-items:baseline;gap:6px 24px;border-top:1px solid var(--sg-line);padding-top:clamp(16px,1.6vw,30px);margin-top:clamp(16px,1.6vw,30px);font-size:clamp(14px,1.06vw,17px)}\n#song dt{color:#706954;font-size:.9em;letter-spacing:.21em}\n#song .sg-actions{flex-wrap:wrap;gap:16px 26px;margin-top:clamp(18px,1.9vw,34px);font-size:14px}\n#song .sg-primary{color:#fff9e9;background:var(--sg-ink);padding:10px 20px;gap:22px;min-height:45px;font:600 clamp(15px,1.1vw,18px)/1.6 var(--sg-type);letter-spacing:.07em}\n#song .sg-primary:hover{background:var(--sg-rose);color:white}\n#song h2{font:700 clamp(22px,1.85vw,32px)/1.4 var(--sg-type);gap:14px;letter-spacing:.09em;margin-bottom:clamp(14px,1.4vw,23px)}\n#song h2:before{content:\"\";width:8px;height:8px;transform:rotate(45deg);margin:0 5px;background:var(--sg-rose);box-shadow:0 0 0 3px #fcf9f2,0 0 0 4px var(--sg-gold)}\n#song h2 em{font:italic 17px/1.4 var(--sg-type);color:var(--sg-rose);letter-spacing:.03em}\n#song .sg-prose h2 em{font-style:normal;font-size:14px;border-left:1px solid var(--sg-line);padding-left:14px}\n#song p{color:#364e43;font:450 clamp(16px,1.28vw,22px)/2 var(--sg-type);letter-spacing:.045em;text-align:justify}\n#song .sg-study{display:flex;align-items:center;flex-wrap:wrap;column-gap:24px;row-gap:6px;margin-top:14px}\n#song .sg-study:empty{display:none}\n#song .sg-study .sg-more{gap:8px;min-height:38px}\n#song .sg-more{margin-top:0;gap:15px;font-weight:600;flex-wrap:wrap}\n#song .sg-more span{font:400 13px/1.65 \"Microsoft YaHei UI\",sans-serif;color:#6c6657}\n#song details{margin-top:20px;border-top:1px solid var(--sg-line);font-size:14px}\n#song summary{padding:14px 0;cursor:pointer}\n#song summary span,#song li span{color:var(--sg-rose);margin-left:8px}\n#song ul{list-style:none;padding:0;margin:0 0 12px;color:#505b51;font-size:13px;line-height:1.9}\n#song details div{display:flex;gap:10px 20px;flex-wrap:wrap}\n#song a{color:inherit;text-underline-offset:4px;text-decoration-color:#a8b5a4}\n#song .sg-release{width:100%;display:grid;grid-template-columns:76px minmax(0,1fr) auto;gap:18px;align-items:center;min-height:70px;padding:12px 0;border-bottom:1px solid var(--sg-line)}\n#song .sg-release:first-of-type{padding-top:0}\n#song .sg-release:last-child{border:none}\n#song .sg-release .sg-disc{width:67%;transform:none;filter:drop-shadow(1px 2px 2px #2c25191a)}\n#song .sg-release strong{font:650 clamp(17px,1.32vw,23px)/1.45 var(--sg-type)}\n#song .sg-release small{display:block;margin-top:5px;font-size:12px;color:#706954}\n#song .sg-end{justify-content:space-between;gap:15px;padding:16px 0 28px}\n@media(max-width:1020px){\n  #song .sg-sheet{width:94%}\n  #song .sg-top,#song .sg-lower{column-gap:3%;grid-template-columns:51% minmax(0,1fr)}\n  #song .sg-kicker{gap:8px}\n  #song .sg-caption{font-size:12px}\n  #song .sg-caption>div{gap:6px}\n  #song .sg-meta{padding:0}\n}\n@media(max-width:780px){\n  #song .sg-sheet{width:91%;max-width:620px}\n  #song .sg-top,#song .sg-lower{display:flex;flex-direction:column;align-items:stretch;gap:22px;padding:20px 0 24px}\n  #song .sg-top{gap:12px}\n  #song .sg-bar{gap:12px;justify-content:space-between}\n  #song .sg-back{border:none;padding:0;gap:6px;font-size:14px}\n  #song .sg-find{padding:0;border:none;width:42px}\n  #song .sg-find span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n  #song .sg-logo b{font-size:19px}\n  #song .sg-logo img{width:38px}\n  #song nav{display:none}\n  #song h1{font-size:clamp(29px,7.2vw,42px);margin:10px 0}\n  #song .sg-caption{letter-spacing:0;min-height:39px}\n  #song .sg-caption em{font-size:13px}\n  #song .sg-more{gap:10px}\n  #song .sg-actions{gap:14px}\n  #song .sg-primary{gap:12px;padding:10px 14px}\n  #song .sg-release{gap:12px}\n  #song .sg-lower{gap:14px}\n}\n@media(max-width:380px){\n  #song .sg-logo img{display:none}\n  #song .sg-caption{font-size:11px}\n  #song .sg-more{font-size:13px}\n  #song .sg-more span{font-size:12px}\n}\n@media(prefers-reduced-motion:reduce){\n  #song button,#song .sg-disc i{transition:none}\n  #song button:hover .sg-disc i{transform:translateX(47%)}\n}\n</style>\n<style>#album{\n --album-green:#176550;--album-ink:#173d36;--album-muted:#5b7169;--album-line:#d8dfd5;\n --album-serif:\"Noto Serif SC\",\"Songti SC\",\"STSong\",\"SimSun\",serif;\n --album-bar:clamp(60px,8.8vh,84px);\n background:radial-gradient(ellipse at 9% 42%,#edf1e8,transparent 48%),#faf9f4;\n color:var(--album-ink);color-scheme:light;scrollbar-width:thin;scrollbar-color:#aabcb1 transparent;\n}\n#album button{display:inline-flex;align-items:center;justify-content:center;border:0;padding:0;gap:8px;background:none;line-height:1.5;color:inherit;text-align:left}\n#album button:focus-visible,#album input:focus-visible{outline:3px solid #e69c4c;outline-offset:3px}\n#album svg{flex:none}\n#album .album-top{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:13px;padding:0 clamp(24px,4.2vw,90px);min-height:var(--album-bar);background:linear-gradient(110deg,#123a34,#1a5146);color:#fff7e5}\n#album .album-top button{font-size:15px;min-height:44px;padding:0 9px;border-radius:7px}\n#album .album-top button:hover{background:#ffffff1c}\n#album .album-top [data-album-action=back]{padding-inline:14px;margin-right:10px;border:1px solid #f5e7c451}\n#album .album-top [data-album-action=music]{font:600 18px var(--album-serif);letter-spacing:.06em;padding:0 3px}\n#album .album-top [data-album-action=music] img{display:block;width:35px;aspect-ratio:1;filter:brightness(0) invert(1) sepia(.26)}\n#album .album-top>span{font-size:14px;letter-spacing:.045em;color:#d7e5d8}\n#album .album-top [data-album-action=original]{margin-left:auto;letter-spacing:.04em;font-size:14px;color:#f6ead0}\n#album .album-layout{\n display:grid;grid-template-columns:minmax(0,.86fr) minmax(0,1.14fr);\n grid-template-rows:auto 1fr;align-items:start;column-gap:clamp(36px,5vw,86px);\n max-width:1650px;margin:auto;padding:clamp(38px,6.8vh,86px) clamp(32px,6vw,108px) 72px;\n}\n#album .album-art{position:sticky;top:calc(var(--album-bar) + 38px);grid-column:1;grid-row:1/3;display:flex;flex-direction:column;align-items:center;gap:clamp(26px,4.2vh,42px);padding-top:15px}\n#album .album-sleeve{width:min(77%,58vh);margin-right:21%;position:relative;display:block;isolation:isolate;cursor:zoom-in;aspect-ratio:1;box-shadow:0 35px 49px -20px #263d3957,0 4px 11px #3347361c}\n#album .album-sleeve>img{width:100%;height:100%;aspect-ratio:1;object-fit:contain;display:block;border-radius:5px;box-shadow:6px 0 12px #0004;background:#fffffc}\n#album .album-vinyl{\n position:absolute;z-index:-1;inset:1%;border-radius:50%;transform:translateX(29%);transition:transform .45s ease;\n background:radial-gradient(circle,#111 0 1.7%,#f2dcad 2% 3%,#bd635f 3.3% 20%,#151411 20.4% 24%,transparent 25% 67%,#0c0f12 67.2%),\n repeating-radial-gradient(#292f325c 0 1.2px,transparent 1.8px 3px),\n repeating-conic-gradient(from 20deg,#090a0b,#4e545a 30deg,#191d22 70deg,#080c12 120deg,#20212a 150deg,#090a0b 180deg);\n box-shadow:0 0 0 1px #30261682,0 6px 14px #12231b36;\n}\n#album .album-lens{position:absolute;bottom:12px;right:12px;display:grid;place-items:center;color:white;background:#0f302bb8;border-radius:50%;width:42px;height:42px;backdrop-filter:blur(5px)}\n#album .album-editions{width:100%;display:flex;gap:12px;flex-wrap:wrap;justify-content:center}\n#album .album-editions button{color:var(--album-muted);font-size:14px;line-height:1.4;max-width:100%;min-height:58px;padding:6px 16px 6px 7px;background:#fdfdf9;border:1px solid var(--album-line);border-radius:7px;transition:border-color .16s,background .16s}\n#album .album-editions img{height:44px;aspect-ratio:1;object-fit:contain;border-radius:3px}\n#album .album-editions button[aria-pressed=true]{color:var(--album-green);border-color:var(--album-green);background:#edf6ef;font-weight:650;box-shadow:inset 0 0 0 .5px var(--album-green)}\n#album .album-editions button:hover{border-color:#5b8e7e}\n#album .album-info{grid-column:2;grid-row:1;overflow-wrap:anywhere}\n#album .album-meta{display:flex;align-items:center;gap:13px;font:15px/1.4 Georgia,var(--album-serif);color:#587068;letter-spacing:.05em}\n#album .album-meta b{display:inline-flex;align-items:center;gap:9px;color:#8b602c;font:600 14px/1.5 var(--album-serif);letter-spacing:.1em}\n#album .album-meta b:before{content:\"\";width:7px;height:7px;transform:rotate(45deg);background:#b98b51}\n#album .album-meta span{border-left:1px solid #cebca2;padding-left:13px}\n#album h1{margin:12px 0 10px;font:650 clamp(28px,3vw,50px)/1.28 Georgia,\"Noto Serif JP\",var(--album-serif);letter-spacing:.01em;text-wrap:balance}\n#album .album-nickname{font-weight:600;color:var(--album-green);font-size:clamp(15px,1.15vw,19px)}\n#album .album-sources{margin-top:8px;font-size:14px;line-height:1.9}\n#album .album-sources>a{white-space:nowrap;color:var(--album-green);text-underline-offset:4px}\n#album .album-series{font-size:clamp(13px,1vw,16px);line-height:1.65;color:var(--album-muted);margin-top:5px}\n#album .album-tracks{grid-column:2;grid-row:2;margin-top:clamp(25px,4.5vh,48px)}\n#album .album-heading,#album .album-divider{display:flex;align-items:center;gap:14px}\n#album .album-heading{flex-wrap:wrap;min-height:44px;padding-bottom:11px;border-bottom:1px solid #8fa59a;font-size:13px;color:var(--album-muted)}\n#album h2{margin:0;color:var(--album-ink);font:700 clamp(19px,1.45vw,24px)/1.5 var(--album-serif);letter-spacing:.04em}\n#album .album-heading label{display:flex;align-items:center;gap:7px;cursor:pointer;padding:6px 0;margin-left:auto}\n#album .album-heading input{accent-color:var(--album-green);margin:0;width:16px;height:16px;cursor:pointer}\n#album .album-divider{color:#89663f;padding:21px 6px 9px;font:bold 13px Georgia,serif;letter-spacing:.13em;gap:8px}\n#album .album-divider svg{width:18px}\n#album .album-note{font-size:14px;color:var(--album-muted);margin:14px 0 0}\n#album .album-row{display:flex;width:100%;align-items:center;gap:12px;padding:13px 7px;border-bottom:1px solid var(--album-line);transition:background .2s,color .2s}\n#album .album-num{color:#7c725e;text-align:center;width:32px;flex:none;font:normal 16px \"Times New Roman\",serif;letter-spacing:.05em}\n#album .album-text{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1;overflow-wrap:anywhere}\n#album .album-name{font-size:clamp(15px,1.15vw,19px);font-weight:600;line-height:1.45}\n#album .album-artist{font-size:clamp(13px,.92vw,16px);color:var(--album-muted);line-height:1.55}\n#album .album-row svg{width:17px;color:#61877a;transition:transform .2s}\n#album .album-kind{background:#f1ebdc;color:#7f6134;border-radius:4px;padding:2px 7px;font-size:12px;white-space:nowrap}\n#album .album-extra .album-name{font-size:clamp(14px,1.02vw,17px);color:#64726b;font-weight:400}\n#album .album-songs-only .album-extra{display:none}\n#album .album-viewer{padding:12px 16px 16px;max-width:96vw;max-height:97dvh;background:#f9f8ef;color:var(--album-ink);border:0;border-radius:10px;box-shadow:0 14px 65px #0006}\n#album .album-viewer::backdrop{background:#081e1bbf;backdrop-filter:blur(5px)}\n#album .album-viewer>div{display:flex;gap:14px;align-items:center;justify-content:space-between;margin-bottom:9px}\n#album .album-viewer strong{font-size:15px;overflow-wrap:anywhere}\n#album .album-viewer button{width:44px;min-height:44px;background:#e3ebe3;border-radius:50%;flex:none}\n#album .album-viewer>img{display:block;width:min(80dvh,86vw);max-width:100%;height:auto;margin:auto;object-fit:contain}\n@media(hover:hover){\n #album .album-sleeve:hover .album-vinyl{transform:translateX(35%) rotate(30deg)}\n #album button.album-row:hover{color:var(--album-green);background:#e6efe8}\n #album button.album-row:hover svg{transform:translateX(3px)}\n}\n@media(max-width:990px){\n #album .album-layout{grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr)}\n #album .album-editions button{font-size:13px;padding-right:9px}\n #album .album-editions img{height:34px}\n}\n@media(max-width:760px){\n #album .album-layout{display:flex;flex-direction:column;align-items:stretch;padding:24px clamp(16px,4vw,32px) 46px}\n #album .album-info{order:1;text-align:center}\n #album .album-art{order:2;position:static;padding-top:25px;gap:21px}\n #album .album-tracks{order:3;margin-top:24px}\n #album .album-sleeve{width:min(65%,300px);margin-right:min(19%,90px)}\n #album .album-meta{justify-content:center;font-size:13px;gap:10px}\n #album h1{font-size:clamp(23px,5.6vw,30px)}\n #album .album-top{gap:8px;padding:0 10px}\n #album .album-top button{min-height:42px;font-size:14px}\n #album .album-top [data-album-action=back]{padding:0 8px;gap:4px;margin-right:1px}\n #album .album-top [data-album-action=music]{font-size:16px}\n #album .album-top [data-album-action=music] img{width:28px}\n #album .album-top>span{display:none}\n #album .album-top [data-album-action=original]{padding:0 3px;font-size:13px}\n #album .album-heading{gap:9px}\n #album .album-row{padding:13px 0;gap:8px}\n #album .album-num{width:25px;font-size:15px}\n #album .album-editions button{min-height:46px;flex:1;max-width:190px;overflow-wrap:anywhere}\n}\n@media(prefers-reduced-motion:reduce){#album *{transition:none!important}#album .album-sleeve:hover .album-vinyl{transform:translateX(29%)}}\n</style>\n<style>#pages>div:focus{outline:none}\n#catalog{background:linear-gradient(145deg,#f4e7df66,transparent 460px),#fffcf7}\n.cl-wrap{max-width:1660px;margin:auto;width:90%;padding:16px 0 48px}\n#catalog button{background:transparent;border:none;cursor:pointer;padding:0}\n.cl-nav,.cl-heading,.cl-bar,.cl-bar>div{display:flex;align-items:center;gap:14px}\n.cl-nav{border-bottom:3px double #bda984;gap:24px;padding-bottom:12px}\n.cl-nav button:first-child{margin-right:auto}\n#catalog .cl-nav button{min-height:38px;font-weight:600}\n#catalog button:hover{color:#a0405a}\n.cl-heading{padding:32px 0 22px;justify-content:space-between;align-items:end}\n.cl-heading>div>div{font:700 13px \"Times New Roman\",serif;color:#a34e64;letter-spacing:.24em}\n.cl-heading h1{font:650 clamp(28px,3vw,56px)/1.25 var(--serif);margin:6px 0 0;letter-spacing:.06em}\n.cl-heading input,.cl-bar select{font-size:15px;padding:9px 12px;border:1px solid #d2ded5;background:#ffffff9e;min-width:0;border-radius:8px}\n.cl-heading input{width:clamp(220px,32%,430px)}\n.cl-bar{justify-content:space-between;flex-wrap:wrap;padding-bottom:15px}\n.cl-bar>div{flex-wrap:wrap;gap:6px}\n#catalog .cl-bar button,.cl-bar span{padding:7px 13px;font-size:14px;border-radius:6px}\n#catalog .cl-bar button[aria-pressed=true]{background:#195747;color:white}\n.cl-results{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 clamp(22px,4vw,72px)}\n#catalog .cl-results button{display:flex;align-items:center;gap:16px;text-align:left;border-top:1px solid #deddd1;padding:13px 8px;min-width:0}\n#catalog .cl-results button:hover{background:#f3eee4}\n.cl-results img{width:clamp(56px,4.5vw,75px);height:auto;aspect-ratio:1;object-fit:cover;border-radius:4px;box-shadow:0 2px 6px #422e211f}\n.cl-results span{flex:1;min-width:0;overflow-wrap:anywhere}\n.cl-results strong{display:block;font:630 clamp(16px,1.2vw,23px)/1.45 var(--serif)}\n.cl-results small{display:block;font-size:13px;color:#61716c;padding-top:4px}\n.cl-results time{color:#8a5c43;font:italic 14px Georgia,serif}\n.cl-results i{color:#90692e}\n@media(max-width:840px){.cl-results{grid-template-columns:minmax(0,1fr)}.cl-heading{align-items:start;flex-direction:column}.cl-heading input{width:100%}.cl-nav{gap:12px;font-size:14px}#catalog .cl-bar button,.cl-bar span{padding:8px}.cl-results i{display:none}}\n</style>\n<style>#pages>#reader{\n --line:#dcd4c0;--rose:#98465b;--sea:#19594b;\n display:grid;grid-template-rows:auto minmax(0,1fr);overflow:hidden;\n background:#fcf9f2;color:#193f36;--display:\"Times New Roman\",var(--serif)\n}\n#docPane{height:100%;min-height:0;position:relative}\n#docPane iframe{display:block;width:100%;height:100%;border:0}\n#pages>#reader.night{background:#12201f;color:#edf2e8;--line:#354e47;--rose:#ffc6d4;--sea:#a6e5c8}\n#reader.night .roomBar{box-shadow:0 3px #12201f,0 4px #a28e6e}\n.roomBar,.roomBar button,.roomBar nav,#directory .dirHead{display:flex;align-items:center}\n.roomBar{width:min(92%,1540px);margin:auto;gap:clamp(16px,1.8vw,38px);padding:clamp(10px,1.05vw,20px) 0;border-bottom:1px solid var(--sea);position:relative;z-index:1;box-shadow:0 3px #fcf9f2,0 4px #b6925b}\n.roomBar button,#directory button{border:none;background:none;min-height:40px;padding:0;gap:9px;white-space:nowrap;color:inherit;font-size:15px;transition:color .2s,background .2s}\n.roomBar button:hover{color:var(--rose)}\n.roomBar nav{margin-left:auto;gap:clamp(14px,2vw,34px)}\n.roomBar svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round;flex:none}\n.roomBar #roomBack{border-right:1px solid var(--line);padding-right:clamp(14px,2vw,38px)}\n.roomBar .roomLogo{gap:12px;text-align:left}\n.roomLogo i{width:clamp(42px,3.65vw,60px);aspect-ratio:1;mask:var(--crest) center/contain no-repeat;background:var(--sea)}\n.roomLogo span{font:700 clamp(20px,1.7vw,30px)/1.3 var(--display);letter-spacing:.09em}\n.roomLogo small{display:block;color:var(--rose);font:700 clamp(9px,.74vw,13px)/1.4 \"Times New Roman\",serif;letter-spacing:.18em;margin-top:3px}\n.roomBar #roomSearch{padding-left:clamp(16px,2vw,34px);border-left:1px solid var(--line)}\n.roomBar #roomMenu{color:var(--sea)}\n#directory{background:#fffdf8;color:#193f36;box-shadow:0 20px 100px #102d2945;border:1px solid #cca76b;border-radius:14px;width:min(94%,800px);padding:clamp(18px,2.3vw,38px);max-height:88dvh}\n#directory::backdrop{background:#09292580;backdrop-filter:blur(7px)}\n#directory .dirHead{justify-content:space-between;border-bottom:1px solid #d8c5a1;padding-bottom:12px}\n#directory h2,#directory h3{font:700 27px var(--serif);letter-spacing:.1em;margin:0}\n#directory h3{font-size:17px;color:#924354;margin:24px 0 12px;padding-left:9px}\n#dirLinks{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}\n#directory .dirHead button{font-size:26px;width:40px}\n#dirLinks button{display:block;width:100%;text-align:left;padding:0 10px;border-radius:6px;line-height:1.4}\n#dirLinks button[aria-current=page]{background:#e7f0eb;color:#105348;font-weight:600}\n#dirLinks button:hover{color:#944558;background:#f9ece8}\n@media(max-width:860px){\n .roomBar{width:94%;gap:14px}.roomBar .roomLogo span{display:none}\n .roomBar nav{gap:14px}.roomBar button{font-size:14px}\n}\n@media(max-width:610px){\n .roomBar{width:95%;gap:9px;padding:6px 0}.roomBar svg{width:18px;height:18px}\n .roomBar .roomLogo,.roomBar [data-full]{display:none}\n .roomBar nav{flex:1;justify-content:space-evenly;gap:7px}\n .roomBar #roomSearch{padding:0 6px 0 11px}\n .roomBar #roomBack{gap:3px;padding-right:10px}\n .roomBar #roomMenu svg{display:none}\n #dirLinks{grid-template-columns:1fr;gap:0}\n #dirLinks section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}\n #dirLinks h3{grid-column:1/-1;margin:16px 0 6px;font-size:16px}\n #dirLinks button{font-size:14px;white-space:normal}\n}\n@media(max-width:360px){.roomBar #roomMenu svg{display:block}.roomBar #roomMenu span{display:none}}\n</style>\n<style>#searchDesk{--fd-green:#166458;--fd-ink:#163f3a;--fd-rose:#a84c60;--fd-gold:#ad824c;--fd-rule:#dcd9ca;--fd-muted:#576f68;--fd-paper:#fdfaf4;--fd-base:#fffefb;--fd-wash:#edf4ee;--fd-bar:76px;background:var(--fd-paper);color:var(--fd-ink);scroll-padding-top:calc(var(--fd-bar) + 95px);scroll-padding-bottom:24px}\n#searchDesk button{background:none;color:inherit;outline-offset:2px;border:none;padding:0;font:inherit;transition:background .2s,color .2s,box-shadow .2s}\n#searchDesk svg,.fd-shortcut svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round;flex:none}\n#searchDesk h1,#searchDesk h2,#searchDesk h3{font-family:var(--serif);margin:0}\n#searchDesk .fd-wrap{width:min(89%,1510px);margin-inline:auto}\n#searchDesk .fd-bar{position:sticky;top:0;z-index:5;background:var(--fd-base);border-bottom:1px solid var(--fd-rule)}\n#searchDesk .fd-bar .fd-wrap{display:flex;align-items:center;gap:24px;height:calc(var(--fd-bar) - 1px)}\n#searchDesk #fdBack{border:1px solid var(--fd-rule);border-radius:50%;width:38px;height:38px;display:grid;place-items:center}\n#searchDesk #fdBack:hover{color:white;background:var(--fd-green)}\n#searchDesk .fd-logo{display:flex;align-items:center;gap:12px;font:700 20px/1.25 var(--serif);letter-spacing:.12em}\n#searchDesk .fd-logo small{display:block;font:700 10px/1.6 \"Times New Roman\",serif;letter-spacing:.15em;color:var(--fd-rose)}\n#searchDesk .fd-logo i,#searchDesk .fd-glyph i,#searchDesk .fd-empty i{width:44px;height:44px;display:block;mask:var(--crest) center/contain no-repeat;background:var(--fd-green)}\n#searchDesk .fd-bar nav{display:flex;align-items:center;margin-left:auto;gap:clamp(10px,2.2vw,36px);padding-right:clamp(10px,2.4vw,36px);border-right:1px solid var(--fd-rule);font-weight:500}\n#searchDesk .fd-bar nav button:hover,#searchDesk .fd-try button:hover{color:var(--fd-rose)}\n#searchDesk #fdShield{display:flex;align-items:center;gap:12px;font-size:14px;font-weight:500;padding:8px 0}\n#searchDesk #fdShield i{width:38px;height:22px;background:#c8cfc9;border-radius:20px;position:relative;transition:background .2s}\n#searchDesk #fdShield i:after{content:\"\";position:absolute;top:3px;left:3px;width:16px;height:16px;background:white;border-radius:50%;box-shadow:0 1px 3px #1223;transition:transform .22s}\n#searchDesk #fdShield[aria-checked=true] i{background:var(--fd-green)}\n#searchDesk #fdShield[aria-checked=true] i:after{transform:translateX(16px)}\n#searchDesk .fd-hero{background:#fcf6ef;position:relative;isolation:isolate;border-bottom:1px solid var(--fd-rule);overflow:hidden}\n#searchDesk .fd-landscape{position:absolute;inset:0 0 0 38%;z-index:-2;background-size:cover;background-repeat:no-repeat;background-position:50% 32%;mask-image:linear-gradient(90deg,transparent,#000 40%)}\n#searchDesk .fd-hero:before{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(105deg,#fffdf9 7%,#fff7f3ed 31%,#ffefe700 64%),linear-gradient(0deg,#fff2e5a8,transparent 30%)}\n#searchDesk .fd-hero .fd-wrap{min-height:clamp(345px,45dvh,512px);display:flex;flex-direction:column;align-items:start;justify-content:center;padding:36px 0 38px;gap:20px}\n#searchDesk .fd-en{display:flex;align-items:center;gap:12px;color:var(--fd-rose);letter-spacing:.24em;font:700 13px/1.6 \"Times New Roman\",var(--serif)}\n#searchDesk .fd-en:before{content:\"\";height:11px;width:48px;background:linear-gradient(#c3945c,#c3945c) left center/36px 1px no-repeat,linear-gradient(#c3945c,#c3945c) right center/11px 11px no-repeat;clip-path:polygon(0 0,77% 0,77% 50%,89% 0,100% 50%,89% 100%,77% 50%,77% 100%,0 100%)}\n#searchDesk h1{font-size:clamp(46px,4.5vw,78px);letter-spacing:.13em;line-height:1.3;margin-top:7px}\n#searchDesk #fdForm{width:min(53%,750px);display:flex;align-items:center;gap:14px;padding:6px 6px 6px 22px;border:1px solid #b0c2b6;border-radius:12px;color:var(--fd-green);background:var(--fd-base);box-shadow:0 6px 24px #5c3a3410;transition:box-shadow .25s,border-color .25s}\n#searchDesk #fdForm:focus-within{border-color:var(--fd-green);box-shadow:0 6px 24px #154f3d12,0 0 0 3px #43887516}\n#searchDesk #term{border:0;outline:0;color:var(--fd-ink);font-size:17px;font-family:inherit;background:none;min-width:0;flex:1;padding:8px 0}\n#searchDesk #term::-webkit-search-cancel-button{display:none}\n#searchDesk #term::placeholder{color:#6e7d78}\n#searchDesk #fdClear{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;color:var(--fd-muted)}\n#searchDesk #fdClear:hover{background:var(--fd-wash)}\n#searchDesk .fd-submit,#searchDesk .fd-open{color:white;background:var(--fd-green);border-radius:8px;font-weight:500;letter-spacing:.12em;min-height:48px;padding:0 29px}\n#searchDesk .fd-submit:hover,#searchDesk .fd-open:hover{background:#0e4d42;box-shadow:0 3px 14px #14463722}\n#searchDesk .fd-try{display:flex;align-items:center;gap:20px;color:#70645a;font-size:14px}\n#searchDesk .fd-try button{color:#8b4054;border-bottom:1px solid #ae6e7a5c}\n#searchDesk #fdIdle{padding:clamp(24px,3.5dvh,43px) 0 26px}\n#searchDesk .fd-title{display:flex;gap:16px;align-items:center;margin-bottom:18px}\n#searchDesk .fd-title h2{font-size:23px;letter-spacing:.07em}\n#searchDesk .fd-title span{color:#98733f;letter-spacing:.19em;font:700 12px \"Times New Roman\",serif}\n#searchDesk .fd-title:after{content:\"\";height:1px;flex:1;background:linear-gradient(90deg,#c4aa7f,transparent)}\n#searchDesk .fd-bookmarks{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(16px,1.7vw,32px)}\n#searchDesk .fd-bookmarks button{text-align:left;position:relative}\n#searchDesk .fd-bookmarks button>span{overflow:hidden;display:block;position:relative;aspect-ratio:2.26;background:#e6e0d3;border-radius:9px;box-shadow:0 4px 13px #38392210}\n#searchDesk .fd-bookmarks img{object-fit:cover;width:100%;height:100%;object-position:center 39%;transition:transform .6s cubic-bezier(.2,.7,.16,1)}\n#searchDesk .fd-bookmarks button:hover img{transform:scale(1.06)}\n#searchDesk .fd-bookmarks small{display:block;color:var(--fd-rose);font-size:13px;margin:10px 0 2px;letter-spacing:.08em}\n#searchDesk .fd-bookmarks strong{display:flex;align-items:center;justify-content:space-between;font:700 clamp(17px,1.37vw,24px)/1.45 var(--serif);letter-spacing:.025em}\n#searchDesk .fd-bookmarks strong:after{content:\"↗\";font:18px \"Segoe UI\",sans-serif;color:var(--fd-gold);margin-right:5px;transition:transform .25s}\n#searchDesk .fd-bookmarks button:hover strong:after{transform:translate(3px,-3px)}\n#searchDesk .fd-hint{margin-top:24px;border-top:1px solid var(--fd-rule);padding-top:15px;color:var(--fd-muted);font-size:13px;display:flex;justify-content:space-between;gap:15px;align-items:center}\n#searchDesk kbd{border-radius:4px;border:1px solid var(--fd-rule);padding:1px 6px;font-size:13px;background:var(--fd-base)}\n#searchDesk.fd-busy .fd-landscape,#searchDesk.fd-busy .fd-try,#searchDesk.fd-busy .fd-heading .fd-en{display:none}\n#searchDesk.fd-busy .fd-hero{position:sticky;top:var(--fd-bar);z-index:4;background:var(--fd-paper)}\n#searchDesk.fd-busy .fd-hero:before{background:linear-gradient(90deg,#fbe5e226,transparent 50%)}\n#searchDesk.fd-busy .fd-hero .fd-wrap{flex-direction:row;align-items:center;justify-content:start;min-height:0;padding:14px 0;gap:2.45%}\n#searchDesk.fd-busy .fd-heading{width:16%}\n#searchDesk.fd-busy h1{font-size:clamp(24px,2.1vw,36px);letter-spacing:.06em;margin:0}\n#searchDesk.fd-busy #fdForm{padding:4px 4px 4px 16px;width:55%;max-width:880px;box-shadow:0 2px 6px #5c3a3408}\n#searchDesk.fd-busy .fd-submit{min-height:40px}\n#searchDesk.fd-busy #term{font-size:16px;padding:5px 0}\n#searchDesk #fdResults{display:grid;grid-template-columns:16% minmax(0,1fr) 26%;gap:2.45%;align-items:start;padding:23px 0 42px}\n#searchDesk #fdFilters,#searchDesk #fdPreview{position:sticky;top:calc(var(--fd-bar) + 101px);max-height:calc(100dvh - var(--fd-bar) - 122px);overflow:auto;scrollbar-width:thin;scrollbar-color:#b5c2b6 transparent}\n#searchDesk #fdFilters button{display:flex;gap:8px;align-items:center;justify-content:space-between;width:100%;font-size:15px;margin-bottom:3px;padding:9px 14px;border-radius:7px}\n#searchDesk #fdFilters button span{font:14px Georgia,serif;opacity:.78}\n#searchDesk #fdFilters button:hover,#searchDesk #fdMore:hover{background:var(--fd-wash)}\n#searchDesk #fdFilters [aria-pressed=true],#searchDesk #fdFilters [aria-pressed=true]:hover{color:white;background:var(--fd-green)}\n#searchDesk .fd-summary{display:flex;align-items:center;justify-content:space-between;color:var(--fd-muted);font-size:13px;min-height:36px;padding-bottom:10px;border-bottom:1px solid var(--fd-rule)}\n#searchDesk .fd-summary b{color:var(--fd-ink);font-weight:600;font-size:15px}\n#searchDesk .fd-result{display:flex;align-items:center;text-align:left;width:100%;padding:18px 14px;gap:17px;border-bottom:1px solid var(--fd-rule)}\n#searchDesk .fd-result[aria-current]{background:var(--fd-wash);box-shadow:inset 3px 0 var(--fd-green)}\n#searchDesk .fd-person{display:block;padding:17px 20px 19px;background:linear-gradient(115deg,#fff7ec,#f6eeea);overflow-wrap:anywhere}\n#searchDesk .fd-person[aria-current]{background:linear-gradient(115deg,#fff7ec,#f4ece7);box-shadow:inset 3px 0 var(--fd-green)}\n#searchDesk .fd-identity{display:flex;align-items:center;gap:15px;margin-bottom:12px}\n#searchDesk .fd-identity .fd-thumb{border:2px solid #fff;border-radius:50%;box-shadow:0 2px 9px #613f2521}\n#searchDesk .fd-identity strong{font:700 24px/1.45 var(--serif);letter-spacing:.05em}\n#searchDesk .fd-identity div span{display:block;font-size:14px;color:var(--fd-muted)}\n#searchDesk .fd-actions{display:grid;gap:7px}\n#searchDesk .fd-actions button{display:flex;gap:15px;align-items:center;padding:10px 15px;border:1px solid #e5d5be;border-radius:6px 16px;background:#fffefa;color:#194d47;text-align:left;min-height:45px}\n#searchDesk .fd-actions button:hover,#searchDesk .fd-actions button:focus-visible{border-color:var(--fd-green);background:#f7fcf8}\n#searchDesk .fd-actions b{font:700 17px/1.5 var(--serif);flex:none}\n#searchDesk .fd-actions small{font-size:14px;color:var(--fd-muted)}\n#searchDesk .fd-actions button[data-person-action=film] small{color:var(--fd-rose)}\n#searchDesk .fd-actions span{margin-left:auto;color:var(--fd-green)}\n#searchDesk .fd-content{flex:1;min-width:0;display:flex;flex-direction:column;align-items:start;gap:5px;overflow-wrap:anywhere}\n#searchDesk .fd-caption{font:13px/1.65 \"Microsoft YaHei UI\",sans-serif;color:var(--fd-muted)}\n#searchDesk .fd-caption em{color:var(--fd-rose);font-style:normal;font-weight:600;padding-right:10px;border-right:1px solid #c5b99c;margin-right:10px}\n#searchDesk .fd-content strong{font:700 20px/1.42 var(--serif);letter-spacing:.02em}\n#searchDesk .fd-snippet{display:block;color:#38554f;font:14px/1.85 \"Microsoft YaHei UI\",sans-serif;overflow-wrap:anywhere}\n#searchDesk mark{background:#fae4b6;color:#753c1e;border-radius:2px;padding:0 1px;box-decoration-break:clone}\n#searchDesk .fd-arrow{flex:none;color:var(--fd-green);font:18px Georgia,serif}\n#searchDesk .fd-thumb{width:76px;height:76px;border-radius:8px;overflow:hidden;background:#e9ede5;flex:none}\n#searchDesk .fd-thumb img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 37%}\n#searchDesk .fd-glyph{display:grid;place-items:center}\n#searchDesk .fd-glyph i{width:38px;height:38px;opacity:.55}\n#searchDesk #fdPreview{border-radius:13px;border:1px solid var(--fd-rule);background:var(--fd-base);box-shadow:0 5px 15px #45412807;overflow-wrap:anywhere}\n#searchDesk .fd-plate{display:block;background:linear-gradient(130deg,#e8eee7,#fbeddf);height:clamp(130px,22vh,290px)}\n#searchDesk .fd-plate img{display:block;width:100%;height:100%;object-fit:contain;margin:0 auto}\n#searchDesk .fd-plate.fd-glyph{display:grid}\n#searchDesk .fd-plate.fd-glyph i{height:62px;width:62px}\n#searchDesk .fd-note{padding:clamp(14px,1.4vw,26px)}\n#searchDesk .fd-note h3{font-size:clamp(21px,1.65vw,28px);line-height:1.4;margin:8px 0}\n#searchDesk .fd-note small{font-size:13px;color:var(--fd-muted)}\n#searchDesk .fd-note .fd-snippet{border-top:1px solid var(--fd-rule);margin-top:14px;padding-top:13px}\n#searchDesk .fd-intro{font-size:15px;line-height:1.82;color:#264b44;margin:14px 0 0;padding:13px 0 0;border-top:1px solid var(--fd-rule);text-wrap:pretty}\n#searchDesk .fd-facts{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:7px 16px;margin:14px 0 0;padding:13px 0 0;border-top:1px solid var(--fd-rule);font-size:14px;line-height:1.7}\n#searchDesk .fd-facts dt,#searchDesk .fd-tracks b{font-weight:600;color:var(--fd-green)}\n#searchDesk .fd-facts dd{margin:0;color:#344f48}\n#searchDesk .fd-tracks{border-top:1px solid var(--fd-rule);margin-top:14px;padding-top:13px;font-size:14px}\n#searchDesk .fd-tracks small{float:right}\n#searchDesk .fd-tracks ol{padding:0;margin:8px 0 0;list-style:none}\n#searchDesk .fd-tracks li{display:flex;gap:12px;align-items:baseline;padding:3px 0;line-height:1.65}\n#searchDesk .fd-tracks li span{font:14px Georgia,serif;color:#94632f;flex:none}\n#searchDesk .fd-source{display:block;margin-top:7px}\n@media(min-width:1111px) and (max-height:820px){\n #searchDesk .fd-plate{height:clamp(105px,18vh,146px)}\n #searchDesk .fd-note{padding:12px 17px}\n #searchDesk .fd-intro,#searchDesk .fd-facts{margin-top:10px;padding-top:10px}\n}\n#searchDesk .fd-open{display:block;width:100%;min-height:43px;margin-top:17px;letter-spacing:.06em}\n#searchDesk #fdMore{width:100%;padding:14px 0;margin-top:12px;color:var(--fd-green);border:1px solid var(--fd-rule);border-radius:6px}\n#searchDesk .fd-empty{padding:64px 4px;display:grid;justify-items:center;gap:16px;text-align:center;color:var(--fd-muted)}\n#searchDesk .fd-empty b{font:700 23px var(--serif);color:var(--fd-ink)}\n#searchDesk .fd-empty i{opacity:.5}\n#searchDesk .fd-empty button{color:var(--fd-rose);border-bottom:1px solid}\n#album .album-top .fd-shortcut,#catalog .cl-nav .fd-shortcut{display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}\n#album .fd-shortcut svg,#catalog .fd-shortcut svg{width:19px;height:19px}\n@media(min-width:1600px){\n #searchDesk .fd-result{padding:23px 16px}\n #searchDesk .fd-snippet{font-size:16px}\n #searchDesk .fd-content strong{font-size:23px}\n #searchDesk .fd-thumb{width:95px;height:95px}\n}\n@media(max-width:1110px){\n #searchDesk .fd-wrap{width:92%}\n #searchDesk #fdResults{grid-template-columns:20% minmax(0,1fr);gap:4%}\n #searchDesk #fdPreview{display:none}\n #searchDesk.fd-busy .fd-heading{width:20%}\n #searchDesk.fd-busy .fd-hero .fd-wrap{gap:4%}\n #searchDesk.fd-busy #fdForm{width:76%}\n #searchDesk #fdForm{width:62%}\n #searchDesk .fd-landscape{left:42%}\n #searchDesk .fd-bookmarks strong{font-size:16px}\n #searchDesk .fd-bar .fd-wrap{gap:16px}\n}\n@media(max-width:800px){\n #searchDesk{--fd-bar:66px;scroll-padding-top:calc(var(--fd-bar) + 132px)}\n #searchDesk .fd-bar nav{display:none}\n #searchDesk #fdShield{margin-left:auto}\n #searchDesk .fd-heading h1{font-size:42px}\n #searchDesk .fd-landscape{inset:0 0 0 28%}\n #searchDesk .fd-hero .fd-wrap{min-height:325px;justify-content:end;gap:16px;padding-bottom:25px}\n #searchDesk #fdForm,#searchDesk.fd-busy #fdForm{width:100%}\n #searchDesk .fd-try{background:#fffaf3df;padding:4px 10px;border-radius:4px;gap:14px}\n #searchDesk .fd-bookmarks{grid-template-columns:repeat(2,minmax(0,1fr))}\n #searchDesk .fd-hint span,#searchDesk.fd-busy .fd-heading{display:none}\n #searchDesk #fdResults{display:block;padding-top:0}\n #searchDesk #fdFilters{display:flex;gap:7px;flex-wrap:nowrap;background:var(--fd-paper);padding:8px 0 7px;top:calc(var(--fd-bar) + 67px);z-index:3;margin:0 0 10px;scrollbar-width:none}\n #searchDesk #fdFilters button{width:auto;background:var(--fd-wash);padding:7px 13px;flex:none;font-size:14px;margin:0}\n #searchDesk.fd-busy .fd-hero .fd-wrap{padding:8px 0}\n #searchDesk .fd-result{gap:13px;padding:15px 10px}\n #searchDesk .fd-thumb{width:64px;height:64px}\n #album .fd-shortcut span,#catalog .fd-shortcut span{display:none}\n}\n@media(max-width:550px){\n #searchDesk .fd-person{padding:14px 10px}\n #searchDesk .fd-identity{gap:10px}\n #searchDesk .fd-identity strong{font-size:20px}\n #searchDesk .fd-actions button{gap:8px;padding:8px 10px}\n #searchDesk .fd-actions b{font-size:15px}\n #searchDesk .fd-actions small{font-size:12px}\n #searchDesk .fd-bar .fd-wrap{gap:10px}\n #searchDesk .fd-logo{font-size:16px;gap:6px}\n #searchDesk .fd-logo small{font-size:8px}\n #searchDesk .fd-logo i{width:30px;height:30px}\n #searchDesk #fdBack{height:32px;width:32px}\n #searchDesk #fdShield{font-size:13px;gap:6px}\n #searchDesk #fdShield i{transform:scale(.88)}\n #searchDesk .fd-hero .fd-wrap{min-height:312px;padding:0 0 14px;gap:10px}\n #searchDesk .fd-landscape{inset:0 -23% 0 17%;background-position:0% 22%}\n #searchDesk .fd-hero:before{background:linear-gradient(0deg,#fffbf8 4%,transparent 75%),linear-gradient(95deg,#fff8f3 6%,transparent 62%)}\n #searchDesk .fd-heading h1{font-size:34px;margin-top:3px}\n #searchDesk .fd-en{font-size:11px}\n #searchDesk #fdForm,#searchDesk.fd-busy #fdForm{padding:4px 4px 4px 11px;gap:6px}\n #searchDesk #fdForm>svg{width:18px}\n #searchDesk #term{font-size:14px}\n #searchDesk .fd-submit{font-size:14px;padding:0 12px;min-height:40px;letter-spacing:0}\n #searchDesk .fd-try{font-size:13px;gap:12px;padding-left:0}\n #searchDesk .fd-bookmarks{gap:16px 11px}\n #searchDesk .fd-bookmarks button>span{aspect-ratio:1.6}\n #searchDesk .fd-bookmarks strong{font-size:15px}\n #searchDesk .fd-bookmarks strong:after,#searchDesk .fd-arrow{display:none}\n #searchDesk .fd-bookmarks small{font-size:12px;margin-top:6px}\n #searchDesk .fd-caption{font-size:12px}\n #searchDesk .fd-content strong{font-size:17px}\n #searchDesk .fd-result{align-items:start}\n #searchDesk .fd-thumb{width:51px;height:51px;margin-top:4px}\n #searchDesk .fd-snippet{font-size:13px}\n #album .album-top{gap:4px}\n #album .album-top button.fd-shortcut,#catalog .cl-nav button.fd-shortcut{padding:0 3px}\n}\n@media(prefers-reduced-motion:no-preference){\n #searchDesk .fd-result:nth-child(-n+6),#searchDesk .fd-bookmarks button{animation:fd-in .36s cubic-bezier(.2,.6,.15,1) both}\n #searchDesk .fd-bookmarks button:nth-child(2){animation-delay:50ms}\n #searchDesk .fd-bookmarks button:nth-child(3){animation-delay:100ms}\n #searchDesk .fd-bookmarks button:nth-child(4){animation-delay:150ms}\n @keyframes fd-in{from{opacity:.38;transform:translateY(7px)}to{opacity:1;transform:none}}\n}\n@media(prefers-reduced-motion:reduce){#searchDesk *{transition:none!important}#searchDesk .fd-bookmarks button:hover img{transform:none}}\n</style>\n<style>/* Keep the disc inside the original square. No layout change on hover. */\n@media (prefers-reduced-motion: no-preference) {\n  #shelf .rs-grid:not(.rs-list) .rs-album {\n    position:relative;\n    isolation:isolate;\n    --rs-easing:cubic-bezier(.22,.72,.23,1);\n  }\n  #shelf .rs-grid:not(.rs-list) .rs-cover {\n    transition:transform .38s var(--rs-easing),box-shadow .3s;\n  }\n  #shelf .rs-grid:not(.rs-list) .rs-pressed:is(:hover,:focus-visible) .rs-cover {\n    transform:translate(-14%,-2%) rotate(-3deg) scale(.72);\n    box-shadow:7px 3px 12px #0b1c2466,0 13px 19px #132e2a24;\n  }\n  #shelf .rs-grid:not(.rs-list) .rs-pressed::before,\n  #shelf .rs-grid:not(.rs-list) .rs-pressed::after {\n    content:\"\";\n    position:absolute;\n    top:0;\n    left:0;\n    width:100%;\n    aspect-ratio:1;\n    z-index:-1;\n    border-radius:50%;\n    pointer-events:none;\n    transform:translate(0,-2%) rotate(-30deg) scale(.68);\n    transition:transform .46s var(--rs-easing),opacity .22s;\n    opacity:0;\n  }\n  #shelf .rs-grid:not(.rs-list) .rs-pressed::before {\n    box-shadow:inset 0 0 0 2px #0c0f13,inset 0 0 0 3px #67685c,\n      0 9px 16px #102d3052;\n    background:\n      radial-gradient(circle closest-side,#e2be78 0 35%,#161719 35.5% 39%,transparent 40% 95%,#121619 95.7%),\n      repeating-radial-gradient(circle closest-side,#15141433 0 1px,#f4efec26 1.5px,transparent 2px 3px),\n      repeating-conic-gradient(from 14deg,#0f1116 0deg,#282e31 18deg,#878b8a 31deg,#444449 39deg,#14171b 57deg,#0c0f13 120deg,#353638 142deg,#101215 180deg);\n  }\n  #shelf .rs-grid:not(.rs-list) .rs-pressed::after {\n    clip-path:circle(17%);\n    background:\n      radial-gradient(circle closest-side,#f7f0de 0 2%,#111820 2.4% 3.8%,transparent 4%),\n      var(--rs-label) center / 35% 35% no-repeat;\n  }\n  #shelf .rs-grid:not(.rs-list) .rs-pressed:is(:hover,:focus-visible)::before,\n  #shelf .rs-grid:not(.rs-list) .rs-pressed:is(:hover,:focus-visible)::after {\n    transform:translate(18%,-2%) rotate(38deg) scale(.7);\n    opacity:1;\n    @starting-style {\n      transform:translate(0,-2%) rotate(-30deg) scale(.68);\n      opacity:0;\n    }\n  }\n  #album .album-viewer[open] {\n    animation:album-raise .3s cubic-bezier(.22,.74,.17,1);\n  }\n  @keyframes album-raise {\n    from {opacity:0;transform:translateY(8px) scale(.955)}\n    to {opacity:1;transform:none}\n  }\n}\n#album .album-turning {\n  display:block;\n  position:absolute;\n  inset:0;\n  border-radius:5px;\n  overflow:hidden;\n  box-shadow:5px 0 12px #13171440;\n  background:#fffffc;\n  pointer-events:none;\n}\n#album .album-turning > img {display:block;width:100%;height:100%;object-fit:contain}\n#album .album-turning::after {\n  content:\"\";\n  position:absolute;\n  inset:0;\n  background:linear-gradient(100deg,#25232212,transparent 35%,#fff4 74%,#f8e9c922);\n}\n</style>\n<style>#lobby #archiveMotionButton{white-space:nowrap}\n#lobby #archiveMotionDialog{width:min(408px,92vw);max-width:94vw;max-height:90dvh;overflow:auto;padding:0;margin:auto;background:#fffcf7;border:1px solid #decbb2;border-radius:21px 7px;box-shadow:0 15px 65px #122f2c24;color:var(--ink);font:inherit}\n#lobby #archiveMotionDialog::backdrop{background:#11292478;backdrop-filter:blur(5px)}\n#archiveMotionDialog form{margin:0;padding:23px 25px}\n#archiveMotionDialog header,#archiveMotionDialog footer{display:flex;align-items:center;gap:10px}\n#lobby #archiveMotionDialog header .haIcon{color:var(--rose);width:23px;height:23px}\n#lobby #archiveMotionDialog h2{font-size:22px;letter-spacing:.05em}\n#lobby #archiveMotionDialog header button{margin-left:auto;border-radius:50%;font:25px/1 \"Segoe UI\",sans-serif;width:34px;height:34px;color:#536d65}\n#lobby #archiveMotionDialog header button:hover{background:#f4ebdf}\n#archiveMotionDialog fieldset{min-inline-size:0;margin:17px 0 19px;padding:0;border:none;display:grid;gap:9px}\n#archiveMotionDialog label{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:10px;border:1px solid var(--edge);background:#fffefa;font-weight:600;cursor:pointer}\n#archiveMotionDialog label:hover{border-color:#b89b79}\n#archiveMotionDialog label:has(input:checked){border-color:#418076;background:#edf6ef;color:#154e48}\n#archiveMotionDialog input{flex:none;width:17px;height:17px;accent-color:#176358;margin:3px 0 0;cursor:pointer}\n#archiveMotionDialog small{display:block;font-size:13px;font-weight:400;line-height:1.65;color:#546c67;margin-top:3px}\n#archiveMotionDialog footer{justify-content:space-between;font-size:13px;color:#546c67}\n#lobby #archiveMotionDone{background:#1a6358;color:#fffdfa;border-radius:7px;padding:9px 20px;flex:none;font-size:14px;letter-spacing:.1em}\n#lobby #archiveMotionDone:hover{background:#104c41}\n@media(max-width:610px){\n  #lobby .haTop .haWrap{position:relative}\n  #lobby .haTop .haSearch{width:calc(100% - 82px)}\n  #lobby .haTop #archiveMotionButton{position:absolute;right:0;bottom:12px;width:74px;height:41px;border-radius:22px;border:1px solid #d9d6c6;background:#fbfaf6}\n  #archiveMotionDialog form{padding:18px}\n  #archiveMotionDialog label{padding:11px 12px;gap:9px}\n}\n</style>\n<main id=\"pages\" hidden>\n  <div id=\"searchDesk\" hidden><header class=\"fd-bar\">\n <div class=\"fd-wrap\">\n  <button type=\"button\" id=\"fdBack\" aria-label=\"返回上一页\" title=\"返回（Esc）\"><svg viewBox=\"0 0 24 24\"><path d=\"m10 5-7 7 7 7M3 12h18\"/></svg></button>\n  <button type=\"button\" class=\"fd-logo\" data-go=\"lobby\"><i></i><span>莲之空档案馆<small>HASUNOSORA ARCHIVE</small></span></button>\n  <nav aria-label=\"馆内导航\">\n   <button data-go=\"lobby\">大厅</button><button data-go=\"story\">故事馆</button><button data-go=\"music\">音乐馆</button>\n  </nav>\n  <button type=\"button\" id=\"fdShield\" role=\"switch\" aria-checked=\"false\" title=\"隐藏结果中的原文片段和插图\">隐藏剧透<i></i></button>\n </div>\n</header>\n<section class=\"fd-hero\">\n <div class=\"fd-landscape\"></div>\n <div class=\"fd-wrap\">\n  <div class=\"fd-heading\">\n   <div class=\"fd-en\">ARCHIVE SEARCH</div>\n   <h1>全馆搜索</h1>\n  </div>\n  <form id=\"fdForm\" role=\"search\">\n   <svg viewBox=\"0 0 24 24\"><circle cx=\"10.25\" cy=\"10.25\" r=\"7.5\"/><path d=\"m16 16 5 5\"/></svg>\n   <input id=\"term\" type=\"search\" maxlength=\"120\" placeholder=\"搜歌名、成员、卡号，或一句你记得的话\" aria-label=\"全馆搜索\" aria-controls=\"fdHits\" autocomplete=\"off\" spellcheck=\"false\" />\n   <button type=\"button\" id=\"fdClear\" aria-label=\"清空搜索\" title=\"清空搜索\" hidden><svg viewBox=\"0 0 24 24\"><path d=\"m6 6 12 12M18 6 6 18\"/></svg></button>\n   <button class=\"fd-submit\" type=\"submit\">搜索</button>\n  </form>\n  <div class=\"fd-try\"><span>试试</span><button data-query=\"梢前辈最喜欢的歌\">梢前辈最喜欢的歌</button><button data-query=\"一专\">一专</button><button data-query=\"卯辰山\">卯辰山</button></div>\n </div>\n</section>\n<section id=\"fdIdle\" class=\"fd-wrap\">\n <div class=\"fd-title\"><h2>从这里翻起</h2><span>COLLECTIONS</span></div>\n <div class=\"fd-bookmarks\">\n  <button data-query=\"水彩世界\"><span><img data-cover=\"10314011\" alt=\"\"></span><small>歌曲与回忆</small><strong>水彩世界</strong></button>\n  <button data-query=\"花帆 梢\"><span><img data-cover=\"10314190\" alt=\"\"></span><small>两位成员</small><strong>花帆 × 梢</strong></button>\n  <button data-query=\"1041514\"><span><img data-cover=\"10415141\" alt=\"\"></span><small>卡号 1041514</small><strong>Celebration!</strong></button>\n  <button data-query=\"2023-06-29\"><span><img data-picture=\"covers/fes202306291.jpg\" alt=\"\"></span><small>演出日期</small><strong>2023 年 6 月 29 日</strong></button>\n </div>\n <div class=\"fd-hint\">用空格隔开多个关键词，可以同时查找。<span>按 <kbd>/</kbd> 搜索　 <kbd>Esc</kbd> 返回</span></div>\n</section>\n<section class=\"fd-wrap\" id=\"fdResults\" hidden>\n <aside id=\"fdFilters\" aria-label=\"按馆藏类型筛选\"></aside>\n <section class=\"fd-list\">\n  <div class=\"fd-summary\"><b id=\"fdCount\" role=\"status\"></b><span>按相关度排列</span></div>\n  <div id=\"fdHits\" aria-label=\"搜索结果\"></div>\n  <button id=\"fdMore\" type=\"button\">查看更多 ↓</button>\n </section>\n <aside id=\"fdPreview\" aria-label=\"命中预览\"></aside>\n</section>\n</div>\n  <div id=\"lobby\" hidden></div>\n  <div id=\"profiles\" hidden></div>\n  <div id=\"chronicle\" hidden></div>\n  <div id=\"editorial\" hidden></div>\n  <div id=\"journal\" hidden></div>\n  <div id=\"shelf\" hidden></div>\n  <div id=\"song\" hidden></div>\n  <div id=\"album\" hidden></div>\n  <div id=\"catalog\" hidden></div>\n  <div id=\"reader\" hidden>\n   <header class=\"roomBar\">\n    <button id=\"roomBack\"><svg viewBox=\"0 0 24 24\"><path d=\"M10 5L3 12l7 7M4 12h17\"/></svg>返回</button>\n    <button data-room=\"lobby\" class=\"roomLogo\" aria-label=\"返回档案馆大厅\"><i></i><span>莲之空档案馆<small>HASUNOSORA ARCHIVE</small></span></button>\n    <nav aria-label=\"档案馆\">\n     <button data-room=\"lobby\">大厅</button>\n     <button data-room=\"story\">故事馆</button>\n     <button data-room=\"music\">音乐馆</button>\n     <button id=\"roomMenu\" aria-haspopup=\"dialog\" aria-label=\"馆藏目录\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z\"/></svg><span>馆藏目录</span></button>\n    </nav>\n    <button id=\"roomSearch\" title=\"全馆搜索（/）\" aria-label=\"全馆搜索\"><svg viewBox=\"0 0 24 24\"><circle cx=\"10\" cy=\"10\" r=\"7\"/><path d=\"M15 15l6 6\"/></svg></button>\n    <button data-full aria-label=\"全屏\" title=\"全屏\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15\"/></svg></button>\n   </header>\n   <div id=\"docPane\"></div>\n  </div>\n</main>\n<dialog id=\"directory\" aria-labelledby=\"dirTitle\">\n <div class=\"dirHead\"><h2 id=\"dirTitle\">馆藏目录</h2><button data-close aria-label=\"关闭目录\">×</button></div>\n <div id=\"dirLinks\"></div>\n</dialog>\n\n\n\n\n\n\n\n\n\n\n\n\n</template><template id=\"layout-oracle\">\n\n<header><div>\n<a><i></i>莲之空档案馆</a>\n<div><button>目录</button><button>A−</button><button>A＋</button><button>◐</button></div>\n</div><div><div></div></div></header>\n<main>\n<section>\n\n<div><div>档案馆长读　／　01　　第二版</div>\n<h1>让前辈<br>再一次站上舞台</h1>\n<p>明明青春有限，为什么还可以<br>约好下一次同台？</p>\n<div><span>整理</span> <span>ChatGPT、Morphesius</span>\n<time>2026.12.30</time></div></div>\n<button>花帆　／　DREAMER　⤢</button>\n</section>\n<div><span>六部 · 二十一章　<span>含毕业剧情与间章内容</span></span><a>人物长读　↗</a></div>\n<div>\n<aside><a></a><h2>阅读目录</h2><nav><div>第一部 · 时间不会停下来</div><a><span>01</span>相册还剩一页</a><a><span>02</span>我们等过的三月</a><a><span>03</span>三位前辈的明天</a><div>第二部 · 人离开以后，什么能够留下？</div><a><span>04</span>大仓库里的题注</a><a><span>05</span>沙知想留给谁</a><a><span>06</span>三个人的两次改稿</a><a><span>07</span>轮到谁来回答</a><div>第三部 · 那个世界能够被改变吗？</div><a><span>08</span>观众的两次选择</a><a><span>09</span>旅人、伙伴、来访者</a><a><span>10</span>七个缺字</a><a><span>11</span>瑠璃乃的那一拍</a><a><span>12</span>八句话里的花帆</a><div>第四部 · 名为幸福的乐园</div><a><span>13</span>单程票与回程</a><a><span>14</span>谁护送谁</a><a><span>15</span>靠岸前的十一人</a><div>第五部 · 循星而来的三个人</div><a><span>16</span>三贤士与三份礼物</a><a><span>17</span>一张牌与五张牌</a><a><span>18</span>另一条回家的路</a><div>第六部 · 花帆究竟改变了什么？</div><a><span>19</span>六种解释，六个问题</a><a><span>20</span>一批借来的灯</a><a><span>21</span>相册的最后一页</a><div>附录 · 重读与查证</div><a><span>22</span>重读与出处</a><a><span>23</span>卡面图鉴</a><a><span>※</span>参考资料与图源</a></nav><a>↑　返回开头</a></aside>\n<article>\n<div></div>\n<div><p>这次从一本只剩一页的相册读起。沿着花帆的三年，顺次看她送出的邀请、玩家的回信、十一位向导的航程和毕业那天的合照。</p>\n<div><a>从头读</a><a>LLS 的变化</a><a>十一位向导</a><a>三贤士</a><a>六种解释</a><a>看卡面</a><a>花帆篇 ↗</a></div>\n<details><summary>查证与阅读　·　222 处剧本定位　／　62 条书目</summary><p>日文短引附中文意译，叙事段落按原文重述。绿色标签指向日文演出脚本。带编号的注释可以跳去书目，再从「回正文」回到刚才读到的地方。日文卡片链接另列在相关段落。</p><p>异兽UglyBill 及日文社区的说法随文具名。推论写明依据与疑点，叙述中的「我」是本文整理者。<a>按作者追查出处</a>。</p></details>\n<button>简化行号</button></div>\n<section id=\"invitation\" class=\"chapter\"><div class=\"partLabel\">第一部　时间不会停下来</div><h2><span>01</span>花帆在想办法把照片往前挪</h2><p>三月，日野下花帆想把相册里的照片往前挪一挪。</p><p>这是要送给前辈的毕业纪念册。沙耶香和瑠璃乃找过来时，花帆刚哭过。沙耶香翻了翻，编得很好呀。三年的事情都能顺着读下来，连昨天的回忆也收进去了。<span class=\"lineRef\">104 期 · 第 13 话 · Part 6 · L305-463</span></p><p>瑠璃乃很快发现了问题。花帆想约前辈们再出去玩，一直玩到莲华祭前。可她那本相册只剩最后一页了。</p><p>要不……再做一本呢？花帆试探着问。沙耶香只叫了声她的名字，她就说，嗯，我知道。我知道已经没有时间了。<span class=\"lineRef\">104 期 · 第 13 话 · Part 6 · L506-680</span></p><blockquote><span>本の終わりと、同じ。読んでないページがどんどん減って、終わりに近づく。</span><p>和一本书快读完时一样。没读过的那部分越来越薄，就快到结尾了。</p><cite>日野下花帆　<span class=\"lineRef\">104 期 · 第 13 话 · Part 6 · L716-849</span></cite></blockquote><p>收礼物的人还没翻开第一页，做书的人倒先读到了结尾。</p><p>花帆从头往回翻，想找几条缝，把照片挤一挤，多空出几页来。越翻越难受。有一句话，她在这段独白里说了两次。「たくさん、思い出あったよ。」有好多好多回忆呀。头一遍，她在数那些以为过不去、后来大家一起闯过来的难关。第二遍，她承认了，先前总说回忆不够多，其实已经很多了。只是舍不得分开。<span class=\"lineRef\">104 期 · 第 13 话 · Part 6 · L716-727</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 6 · L790-849</span></p><p>先把那本相册合上，回到同一话的开头。那时花帆的困难恰恰是照片太多。瑠璃乃翻出一张藤岛慈手忙脚乱的照片，问是谁拍的。花帆马上接话，我拍的呀，连当时吃的牛肉有多好吃都想起来了。瑠璃乃想替慈挑一张更可爱的，花帆却觉得这一张就很可爱。轮到乙宗梢，花帆一张都舍不得删。沙耶香提醒她，这样下去，光同一个月的 Fes×LIVE 就能把整本塞满。<span class=\"lineRef\">104 期 · 第 13 话 · Part 1 · L540-710</span></p><p>三个人对一张好照片各有标准。沙耶香以前参加花滑比赛，经常有人替她录像。奇怪的是，看见一张静止的照片，有时她反倒更清楚地想起了那一刻的懊恼或快乐。如今她想选出一些，等毕业以后，前辈们翻到那里，会忽然记起一段只有自己知道的事情。<span class=\"lineRef\">104 期 · 第 13 话 · Part 1 · L736-965</span></p><p>花帆很认真地接受了这个难题。认真到连梢举着优胜旗、笑得像个孩子的照片，都要再问一句，梢看了真的会高兴吗？瑠璃乃和沙耶香简直要被她急死。小铃劝她，离交出去还有时间。花帆忽然反应过来，既然还有时间，为什么要分头坐在部室里做纪念品？干脆去找三年级生，从现在开始创造值得拍下来的回忆。<span class=\"lineRef\">104 期 · 第 13 话 · Part 1 · L1087-1192</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 1 · L1566-1871</span></p><p>于是三支小队都出门了。起初想让前辈们在将来翻相册的时候高兴，结果后辈们先痛痛快快地玩了一场。沙耶香和瑠璃乃回来以后特意道谢，这一趟连下一年想做什么都渐渐有了眉目。等花帆再坐下来编辑，她发现自己舍不得的日子又多了一天。<span class=\"lineRef\">104 期 · 第 13 话 · Part 5 · L73-318</span></p><p><strong>莲之空为什么一面认真地让人毕业，一面又花那么长的时间，去想她们怎样才能回来？</strong></p><p>如果只想留住三个人最好的样子，她们的后辈手里已经有一整本照片。可只要明天还发生一件想和她们一起做的事，再添一本恐怕也没用。</p></section>\n<section id=\"calendar\" class=\"chapter\"><h2><span>02</span>这一天，日历上的我们也在场</h2><p>站在今天往回读，前面那一页的烦恼很容易解决。点一下「下一节」，就能知道花帆怎么办了。当时看这段故事的人却要和她一起等。</p><p>2025 年 3 月 15 日，104 期第 13 话《いずれ会う約束の桜》前篇公开。后篇在一周后的 22 日。那天晚上还有藤岛慈的 With×MEETS。24 日是夕雾缀理，27 日是乙宗梢。三场配信，标题里各有一个「最後」。直到 30 日晚上八点，才是三位 102 期生的毕业演出。这里的 102 期指梢、缀理、慈入学的届别，104 期是她们升到三年级那一学年。<sup><a>〔1〕</a></sup><sup><a>〔2〕</a></sup><sup><a>〔3〕</a></sup></p><div><div><b>读活动记录</b>有一段时间，观众已经听过花帆的新愿望，还不知道接下来这场莲华祭会怎样收场。</div><div><b>等下一条通知</b>3 月 30 日演出当晚，记录接着更新。31 日又有后续。等到 4 月 1 日，还会出现标着 WILL 的一节。<sup><a>〔1〕</a></sup></div></div><p>日本读者「若」在 4 月 13 日的回顾里，记下了初读后篇时的想法。或许这样就可以结束了。九个人已经约好未来再见，那场演出往后也许永远不会画出来。作者还想过，即将举行的 4th Live Dream 可以算是赴约。今天再读这篇文章，很能体会当时的心情。光是把约定说出口，已经足够给故事一个明亮的结局。谁会知道，还要为它腾出多少篇幅呢？<sup><a>〔1〕</a></sup></p><p>运营方介绍莲之空时用过「スクールカレンダー」这个说法。入学到毕业之间的日子有限，观众跟着日历过这一段青春。我们可以拿出两张当时的日程来体会。3 月 30 日给梢她们送行，一个月后的 4 月 30 日，105 期的开场演出就到了。两次都可以在现实里约朋友一起看。第二次约成的时候，站在台上的阵容却已经换过。<sup><a>〔4〕</a></sup><sup><a>〔2〕</a></sup><sup><a>〔5〕</a></sup><sup><a>〔6〕</a></sup></p><p>因而，同一段活动记录至少有两种读法。重看的人记得下一届会来谁，可以放心地把目光偏向还站在角落里的学妹。第一次追配信的人要和喜欢的前辈说再见，甚至得决定今天是否早一点回家，赶上她最后一次这样和大家说话。日历拿走的东西中，有一种特别难用录像保存。它是那天你还在等她开播、也还不知道她会说什么的半小时。</p><h3>花帆曾经嫌日子过得太慢</h3><p>刚入学的花帆跟沙耶香诉过苦。她看见朋友们做着喜欢的事，觉得她们和路边让人忍不住多看一眼的花一样漂亮。自己好不容易考上远方的学校，等来的却是一条条规矩。要是从今以后还得每天只管念书，那样的日子她已经过够了。<span class=\"lineRef\">103 期 · 第 1 话 · Part 1 · L1510-1640</span></p><p>后来在<a>《水彩世界》</a>那段练习里，梢请还挂着经纪人头衔的花帆试几步舞。先挺直背，再把力气送到指尖。等花帆学会，梢说，好，那就从头跟着我的吉他来一遍。等到这一天过去，花帆还有一件非办不可的事。转学手续快到截止日期了。<span class=\"lineRef\">103 期 · 第 1 话 · Part 4 · L819-966</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 4 · L1169-1183</span></p><div><figure><button></button><figcaption>日野下花帆 · 水彩世界</figcaption></figure><figure><button></button><figcaption>日野下花帆 · 水彩世界</figcaption></figure></div><p>同样一个「来不及」，那年春天催她决定要不要走，隔了一年多的三月，却让她不知该怎样才能留下另一个人。她在第一话就对梢说过，想让校内那些和自己一样觉得无聊的人也能开心。那时候能想到的听众，已经有一个过去的自己在里面。<span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1132-1254</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1691-1722</span></p><p>到了她自己的三年级，花帆给个人演出临时加写了<a>《今、過去、未来の三原色》</a>。在解释「花咲く」的时候，她用了「夢中になること」，尽情投入一件事。对吟子，她把这句话讲得更私密了一点。住院的时候也有护士陪她玩，有书可以读到入迷。难熬的是自己已经有想做的事，却一点办法也没有。现在遇见想做什么却只能放弃的人，她会想起当年的自己。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L468-497</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L736-782</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L1109-1206</span></p><p>这段话比相册里的故事晚了一学年。把它放回那个三月，能帮助我们留意花帆接下来会先问前辈们什么。她当然舍不得梢。可如果梢已经有了更想做的事，花帆要怎么知道，想多唱一次的愿望也属于梢呢？</p></section>\n<section id=\"three\" class=\"chapter\"><h2><span>03</span>假如我们是同班同学</h2><p>梢在三年级的教室里，给了花帆一个很短的机会。</p><p>来拍纪念照的吟子让花帆挨着梢坐。花帆说，这样简直像同班同学。梢立刻入了戏，数落她怎么又忘带教科书，还答应让她看自己的。花帆顺口叫了声「梢ちゃん」，把吟子也拉来一起演。吟子费了好大劲才叫出两个人的名字，一着急就问，花帆老让梢照顾，等梢毕业了要怎么办？<span class=\"lineRef\">104 期 · 第 13 话 · Part 2 · L1096-1423</span></p><blockquote><span>あたしと梢ちゃんと吟子ちゃんは、同学年だもーん。</span><p>我跟小梢、吟子明明就是同一年级的嘛。</p><cite>日野下花帆 · 三年级教室　<span class=\"lineRef\">104 期 · 第 13 话 · Part 2 · L1444-1523</span></cite></blockquote><p>那样就可以一起毕业了。花帆还可以一直向两个人撒娇。刚说完她又单独念了一遍「いつまでも」，一直。接下来是梢出声收场。她说，要是能这样跟你们一起上课，一定很开心。后来她又主动问，明天开始要不要去逛金泽的名胜？花帆本来想拍一套《乙宗梢三十六景》，这次梢开了个条件，得拍成《スリーズブーケ三十六景》。<span class=\"lineRef\">104 期 · 第 13 话 · Part 2 · L1510-1648</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 2 · L1940-2034</span></p><p>两种办法之间只隔了一段闲聊。第一种能让大家在同一天毕业，代价是得一直假装三个人同级。第二种简单得多，明天约个时间，让合照里有三个人。梢告诉吟子，自己很喜欢花帆笑起来的样子。吟子说，她也一样。<span class=\"lineRef\">104 期 · 第 13 话 · Part 2 · L2107-2163</span></p><h3>再晚一点，才轮到未来的 DOLLCHESTRA</h3><p>缀理把这天的安排交给了沙耶香和小铃。想看看两个人喜欢做什么，凭这个想象以后的小队会是什么样。到了近江町市场，沙耶香有件想做的事，却先声明这件事也许跟未来的 DOLLCHESTRA 没什么关系。缀理听懂了。那就来做今天的 DOLLCHESTRA，和市场里的大家一起跳舞吧。<span class=\"lineRef\">104 期 · 第 13 话 · Part 3 · L141-197</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 3 · L886-957</span></p><p>事后沙耶香才说，自己觉得现在就变成未来的 DOLLCHESTRA，未免太早了。缀理明明还在。缀理问，是我看上去太寂寞了吗？小铃猜到答案，眼看就要替沙耶香说了，沙耶香赶紧拦住她。是我自己寂寞。<span class=\"lineRef\">104 期 · 第 13 话 · Part 3 · L1278-1424</span></p><p>到了最后三个人靠在一起拍照。想到沙耶香自己说过，一张照片能比录像更清楚地唤起当事人的心绪，我们大概也能理解，这张照片上有什么是外人看不见的。过些日子，哪怕只看见三个人靠得有多近，她也许就会记起，是谁先承认了舍不得。<span class=\"lineRef\">104 期 · 第 13 话 · Part 3 · L1460-1537</span><sup><a>〔3〕</a></sup></p><h3>明年换你们推我一把</h3><p>姬芽为了拍好瑠璃乃和慈，还去摄影部练习过。坐到摩天轮上，她终于没忍住。原先的队伍解散时，她也努力劝过自己，大家都要去追下一个梦想，该开开心心地送人启程。现在想到以后看不见瑠璃乃和慈一起当学园偶像，她还是觉得很难过。两位前辈先后抱住她。<span class=\"lineRef\">104 期 · 第 13 话 · Part 4 · L123</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 4 · L1220-1468</span><sup><a>〔3〕</a></sup></p><p>慈趁机讨了个约定。舞台上的藤岛慈当然无敌，可一个人去国外生活，确实有点发怵。以后自己快要停下来的时候，看看她们俩还在莲之空努力，应该就有力气再往前跑了。姬芽一口答应。瑠璃乃也保证，再远的地方都要让慈看得入迷。<span class=\"lineRef\">104 期 · 第 13 话 · Part 4 · L1479-1724</span></p><p>试想那一天真到了。慈在远方打开配信，看见两个人唱歌。姬芽最怕的事已经成真，瑠璃乃身边没有慈。与此同时，姬芽答应慈的事，也恰好要在这个画面里兑现。</p><div><div>翻看《いつでも、いつまでも》的三组卡面</div><div><button>乙宗梢</button><button>夕雾缀理</button><button>藤岛慈</button></div><div><figure><button></button><figcaption>乙宗梢 · 初始画面</figcaption></figure><figure><button></button><figcaption>乙宗梢 · 特训画面</figcaption></figure></div><div><figure><button></button><figcaption>夕雾缀理 · 初始画面</figcaption></figure><figure><button></button><figcaption>夕雾缀理 · 特训画面</figcaption></figure></div><div><figure><button></button><figcaption>藤岛慈 · 初始画面</figcaption></figure><figure><button></button><figcaption>藤岛慈 · 特训画面</figcaption></figure></div><p>同一张卡的两幅画，一边留下小队的合影，一边翻开毕业纪念册。卡面可以与相册情节对读，不能据此认定画中相片就是剧本所指的某一张。</p></div><p>三支小队的照片如今都摆在花帆面前。梢想从头学声乐，缀理想做老师，慈跟梢斗着嘴，说自己的英语口语学得还行。花帆去休息室找她们时，正好听见这些打算。听到梢说起重新学习的兴奋，像极了当年憧憬学园偶像的时候，她哭出了声。前辈们的梦想这么好，听过以后，她甚至觉得自己已经什么都不该说了。<span class=\"lineRef\">104 期 · 第 13 话 · Part 6 · L1815-1979</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 6 · L2212-2427</span></p><p>梢最后告诉她两件事。自己也一直想和花帆唱下去。自己之所以找到了新的梦想，恰恰因为有过和花帆一起的这些日子。<span class=\"lineRef\">104 期 · 第 13 话 · Part 6 · L2657-2774</span></p><p>这里最难的地方在于，花帆珍惜的那个梢，正是会因为找到了新目标而眼睛发亮的人。怎样才能让她毫无挂念地去学声乐，又让她以后想登台的时候，还能回来和自己一起唱？</p><p>一年多前，花帆和沙耶香在一座堆满旧东西的大仓库里，翻到过另一本相册。那时她们要弄清的，恰巧也是两位前辈为什么没有站在同一座舞台上。</p></section>\n<section id=\"legacy\" class=\"chapter\"><div class=\"partLabel\">第二部　人离开以后，什么能够留下？</div><h2><span>04</span>在她们还是一年级的时候</h2><p>那次先提起自己也想做一本的人，是沙耶香。</p><blockquote><span>アルバム作り……わたしたちもやってみたいな……。</span><p>做相册啊……我们也好想试试看。</p><cite>村野沙耶香 · 103 期第 7 话　<span class=\"lineRef\">103 期 · 第 7 话 · Part 4 · L988-1049</span></cite></blockquote><p>在一群把生活拍给人看的学园偶像中间，这句小小的感叹尤其亲切。她们平时很少把照片洗出来。花帆刚刚认出手里这本是去年的，沙耶香就在一张照片旁发现一行题注。<a>《Dream Believers》</a>，一年级生初次亮相。她连这个曲名也有点陌生。花帆望向照片，梢和缀理明明站在同一个舞台上。再仔细看，学生会长也在。<span class=\"lineRef\">103 期 · 第 7 话 · Part 4 · L1032-1120</span></p><p>两个人来这里，是因为花帆想让梢和缀理再一起当学园偶像。她不愿意再看见自己喜欢的两位前辈露出「那样的表情」。沙耶香觉得直接问有些难开口，想先看看半年前的记录。读到后面，花帆看见「地区大会突破」，惊讶于前辈们打进了全国大赛。沙耶香要她再往下看。底下还有一行，放弃全国大赛出场资格。<span class=\"lineRef\">103 期 · 第 7 话 · Part 4 · L730-912</span><span class=\"lineRef\">103 期 · 第 7 话 · Part 4 · L1189-1331</span></p><p>试着把刚才两段读成同一本校史的两种写法。照片能证明那年抚子祭，她们曾一起登台。另一条记录能证明，挣到全国大赛入场券以后，社团又放弃了这个资格。只留下前一张，后来的人很容易替那届前辈安排一个圆满的春天。只留下后一条，也很难想象那群人第一次一起上台是什么模样。至于她们为什么做出这个决定，得去听当事人讲。</p><p>于是到了沙耶香二年级的三月，听她说起看照片时想起的那些心情，我也想到了她读过的那几行题注。她终于有机会亲手编一本相册了。那张梢举着优胜旗、笑得像个孩子的照片，她这次无论如何都想放进去。<span class=\"lineRef\">104 期 · 第 13 话 · Part 1 · L838-896</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 1 · L1154-1192</span></p><h3>一首祖母认得的歌</h3><p>花帆第一次闯进大仓库，刚走过的地方转眼又出现在面前。她喊救命，回应她的是学生会长大贺美沙知。花帆还以为遇见了迷宫里的妖精。两学年后，小铃夸沙知熟悉这里，沙知已经能自己拿「大仓库的妖精」当头衔了。跨了几个年级，小小一个称呼，还能把一场迷路讲给不在场的人听。<span class=\"lineRef\">103 期 · 第 3 话 · Part 4 · L839-1041</span><span class=\"lineRef\">105 期 · 第 7 话 · Part 5 · L61-68</span></p><p>要把一首歌讲给不在场的人听，就麻烦多了。百生吟子心里有一首祖母喜爱的《逆さまの歌》。为了把它找回来，社团里的人把历届笔记翻了个遍。梢先说，看看这个像不像？瑠璃乃想到，假如标题是在这里换掉的，那自己前几天看到的东西恐怕也有关。缀理又认出约二十年前龙胆祭唱过的一首歌，名字再变了一点。慈立即判断，接下来该去找这个年份以后的笔记。<span class=\"lineRef\">104 期 · 第 1 话 · Part 17 · L1617-1670</span></p><p>小铃要跑回大仓库，姬芽很乐意一箱箱往返搬。沙耶香急忙喊住她们。一年级生自己进去，怕是回不来了，大家一起去吧。直到这时候，花帆才看见那条一路改名、词曲也跟着变化的线，一直延伸到她手里。<span class=\"lineRef\">104 期 · 第 1 话 · Part 17 · L1692-1867</span></p><p>她唱了几句<a>《Reflection in the mirror》</a>。她跟吟子说，我成为スリーズブーケ的一员以后，最早唱的就是这首。吟子听完很生气。词不一样，旋律也不一样，这哪里还是祖母爱的歌？<span class=\"lineRef\">104 期 · 第 1 话 · Part 18 · L201-340</span></p><blockquote><span>あたしは同じ曲だと思うけど……吟子ちゃんにとっては、違うかもしれない。</span><p>我觉得是同一首歌……可对吟子来说，也许已经不同了。</p><cite>日野下花帆　<span class=\"lineRef\">104 期 · 第 1 话 · Part 18 · L365-431</span></cite></blockquote><p>两个人各有一条回去的路。花帆循着一本本笔记，一直能找到上一次改动它的人。吟子循着耳朵里留存的声音，却回不到祖母身边。花帆承认，最早那首歌留到今天的部分，说不定反而只占少数。她接着请吟子想一想，第一个动手改歌的女孩子，大概为了让它再好听一点，绞尽过脑汁。又有一个人听过她改的版本，也想对这首歌做点什么。<span class=\"lineRef\">104 期 · 第 1 话 · Part 18 · L396-542</span></p><p>那一天，唱完老歌的花帆终于向吟子发出邀请。要是你想当学园偶像，就来和我一起吧。吟子回答时，用了「私の、先輩」。祖母的曲子还没恢复到记忆里的样子，吟子却在这里认下了自己的前辈。<span class=\"lineRef\">104 期 · 第 1 话 · Part 18 · L639-849</span></p><p>这一年要结束的时候，三个人一同回顾往事。梢说起翻遍大仓库的那一天，紧接着感叹，吟子能来，真好。等到后来的我们也想从大仓库找出点什么，倒要感谢当时的她们记住了这么多旁枝末节。小铃想替大家跑一趟，姬芽擅长来回搬箱子，沙耶香还记得新生会迷路。这些人一起找到了一首歌，有些人也就是这样凑到了一起。<span class=\"lineRef\">104 期 · 第 13 话 · Part 8 · L983-1058</span></p></section>\n<section id=\"sky\" class=\"chapter\"><h2><span>05</span>第四次看到樱花的人</h2><p>沙知毕业前，对着樱花树问过一个问题。自己有没有把一路从前辈手里接过来的东西糟蹋掉？已经是第四次看见这树樱花了，她还是不敢肯定。<span class=\"lineRef\">103 期 · 第 18 话 · Part 1 · L72-127</span></p><p>在后辈面前，沙知说，当年你们几个新生救了我。慈一听，啊，就那几个问题儿童？缀理问，哪有人自己这么说的？等她们笑过，沙知才讲起当时有多怕。三年级的前辈们毕业以后，只剩她一个人。万一没有新生愿意进来，社团就快办不下去了。原来梢、缀理和慈入学那年，光是推门走进来，就已经帮了沙知一个大忙。<span class=\"lineRef\">103 期 · 第 18 话 · Part 9 · L1042-1181</span></p><h3>同一片天空，两个人在想怎样的明天</h3><aside><strong>小说旁读 · 以下据读者感想与中译转述</strong><p>藍藤唯的《叶えた夢のそのムコウに》刊于官方莲 Note。这里核过后篇第 1、3 节的公开刊载信息，未核到会员日文正文。下文分别注明日文读者怎样读这段故事，以及哪些细节只见于这次查阅的中译。<sup><a>〔7〕</a></sup><sup><a>〔8〕</a></sup></p></aside><p>沙知一年级时，有位和她同属 DOLLCHESTRA 的前辈叫小薗琉亚娜。日文名中的「リュアナ」，不同译本写法可能有别。说起<a>《明日の空の僕たちへ》</a>是谁做的，日文读者ぱの字记下两个答案。按沙知的说法，这首歌出自琉亚娜之手。读下去，ぱの字却觉得，歌里也有那么多沙知的心意，近乎两个人合写。这个「近乎」值得留下。我们可以听听同一个「明天」，在两人心里有什么不同，至于谁写词、谁谱曲，读后感还不足以替她们署名。<sup><a>〔9〕</a></sup><sup><a>〔10〕</a></sup></p><p>读完中篇，toqsan 记下过自己的一次误读。初听到想写出未来无法预知的感觉，还以为琉亚娜在兴奋地猜测前方有什么好事。读到后面才发现，那个行将到来的日子，正是她拼命练习的理由，也是她舍不得今天过去的理由。比赛越近，她们能以这支小队继续唱歌的日子也越少。<sup><a>〔11〕</a></sup></p><p>北陆大会，她们拿了第四。读到后篇，toqsan 把沙知想说的话理解成，心意和音乐只要还能传到未来，琉亚娜在这里度过的日子就一直有个证明。这位读者还想起了后来唱歌的沙知。她和前辈唱过《明日の空の僕たちへ》，又和后辈唱了<a>《繋いだ今日の僕たちより》</a>。站在两首歌中间的人，恰好两边都叫得出名字。<sup><a>〔12〕</a></sup></p><p>还有两处细节，目前只据异兽UglyBill 的后篇中译转述。琉亚娜原想靠夺冠把歌留给未来。没能走到全国决赛，沙知却在卯辰山唱了自己写的答歌。她能看见一个值得期待的明天，这里面已经有琉亚娜的功劳。后来琉亚娜提议，把她和沙知的那首歌交给整个莲之空来唱。说到可以唱这首歌的人，沙知先想到当时的同伴，琉亚娜还想到了以后才会来的孩子。<sup><a>〔10〕</a></sup></p><p>回到日文活动记录。沙知要离开的那一晚，她向一年级生道谢。谢谢你们遇见了这几个人。瑠璃乃却说，该由我来谢谢你遇见了小慈。沙知笑起来，对哦，只有你认识她的顺序是反过来的。瑠璃乃接着说，我家小慈承蒙您关照了。沙知答，是个好孩子呢。慈在旁边嚷嚷，别擅自开起家长会啊！<span class=\"lineRef\">103 期 · 第 18 话 · Part 11 · L153-338</span></p><p>花帆也想谢谢沙知。要是没遇见梢，自己能不能留在学校都难说。幸好沙知把这个社团留了下来。<span class=\"lineRef\">103 期 · 第 18 话 · Part 11 · L356-444</span></p><h3>谁听得懂一百五十分的歌</h3><p>沙知要走那年，为她准备礼物的人正是梢、缀理和慈，人们常叫她们「莲之大三角」。缀理看着另外两人，想起去年部室里寻常的一天。梢在老位置，慈躺着，沙知从门口进来。沙知讲过，歌可以交给梢，舞蹈交给缀理，语言交给慈。缀理想让沙知看看，现在的我们已经比你记得的更厉害了。<span class=\"lineRef\">103 期 · 第 18 话 · Part 1 · L449-740</span></p><p>她们带着各自后辈帮忙做出来的部分一合，效果好得吓了一跳。可歌写得太像一封情书，又让人犯难。专门唱给沙知的一百五十分，拿到全校面前，还有多少人听得懂？<span class=\"lineRef\">103 期 · 第 18 话 · Part 8 · L107-267</span><span class=\"lineRef\">103 期 · 第 18 话 · Part 9 · L1381</span><span class=\"lineRef\">103 期 · 第 18 话 · Part 10 · L374-436</span></p><p>花帆和瑠璃乃早就在部室听过音源。瑠璃乃觉得，凡是有一位珍惜的前辈的人，都能明白。沙耶香也赞成。三人这才决定，就这样唱吧。官方的回顾把这首先给沙知、后来又在莲华祭唱给大家的歌记作<a>《抱きしめる花びら》</a>。<span class=\"lineRef\">103 期 · 第 18 话 · Part 10 · L452-693</span><sup><a>〔13〕</a></sup></p><div><figure><button></button><figcaption>日野下花帆 · 抱きしめる花びら</figcaption></figure><figure><button></button><figcaption>夕雾缀理 · 抱きしめる花びら</figcaption></figure></div><p>沙知的回礼是一整座第二音乐堂。她说筹备花了一年，声学等设施都用心考虑过，有了这里，以后就不会再因舞台太窄而发生危险。名字留给后辈来取。到临别那刻，她念出了「八重咲」，说自己能当一片花瓣，实在很骄傲。然后她告诉已经在想明年会发生什么的花帆，春天里有两件事，顺序要记清。<span class=\"lineRef\">103 期 · 第 18 话 · Part 10 · L75-247</span><span class=\"lineRef\">103 期 · 第 18 话 · Part 11 · L688-894</span></p><blockquote><span>別れがあって、出会いがある。</span><p>先有分别，然后才有相遇。</p><cite>大贺美沙知　<span class=\"lineRef\">103 期 · 第 18 话 · Part 11 · L846-894</span></cite></blockquote><p>等到梢、缀理和慈自己看见第四次樱花，她们还记得沙知曾怀疑这三年里究竟做成了什么。慈说，想找后悔的事情，当然能找出很多。可要数做成的事，那也数不过来。于是轮到她们商量，能不能在毕业前再为后辈做一件事。<span class=\"lineRef\">104 期 · 第 13 话 · Part 1 · L108-270</span></p></section>\n<section id=\"rewrite\" class=\"chapter\"><h2><span>06</span>谁有资格改动莲之空最有名的歌</h2><p>还记得那张抚子祭照片上的题注吗？第一次读到 Dream Believers 两个词，花帆还得猜猜这是不是个歌名。到了社团里有四个人一起活动的时候，她已经在盼新部员了。听说这首歌本该由三个小队来唱，她迫切地想知道，等这几支队伍凑齐了，完美的<a>《Dream Believers》</a>会是什么样子。<span class=\"lineRef\">103 期 · 第 7 话 · Part 4 · L1061-1105</span><span class=\"lineRef\">103 期 · 第 9 话 · Part 1 · L648-746</span></p><p>又过了一年多，寮母把前辈留下的领巾拿给她们看。前人当年取得 LoveLive 大会冠军时，唱的就是这首歌。花帆当时有个担心。能把那些日子唱得那么好，也许因为写下它们的人已经实现了梦想。假如梢没能夺冠呢？难道一起笑过、哭过的每一天就全都白费了？她最担心的是连梢自己也会这样想。<span class=\"lineRef\">104 期 · 第 10 话 · Part 5 · L542-581</span><span class=\"lineRef\">104 期 · 第 10 话 · Part 5 · L752-906</span></p><p>这时瑠璃乃让她往领巾上看。吟子念出了上面的字，瑠璃乃听出来那是歌里的一句。下一节，花帆已经在跟大家商量，干脆也把字写在领巾上，戴着它去比赛。梢提醒她们上台时可不穿制服。吟子翻出衣装改良的构想，提议给全国大赛的演出服加上参考校服设计的缎带。<span class=\"lineRef\">104 期 · 第 10 话 · Part 5 · L921-1006</span><span class=\"lineRef\">104 期 · 第 10 话 · Part 6 · L154-290</span></p><p>很喜欢这一段里梢的打岔。若是少了这一句，多年以后的我们可能还在猜，两代人是不是戴着同一条领巾登台。把文字放到身上去，照唱那首歌的前辈做过的事做一遍，连这样看起来最容易的继承，也要有人另外想办法。</p><h3>第一次听见它的人</h3><p>回到三月的休息室。花帆哭得厉害，梢她们把本打算留到莲华祭的礼物提前拿了出来。三个人说，听听看吧，新的 Dream Believers。慈坦承在莲之空最有名的歌上动了手。往后要是觉得寂寞，就想起我们吧。梢许下的，是不论何时都会守望着她们。缀理听到一层又一层的回忆，把它叫作「八重咲」。再早一年，这个词刚刚被沙知念作了一座音乐堂的名字。<span class=\"lineRef\">104 期 · 第 13 话 · Part 6 · L3110-3149</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 7 · L152-505</span><span class=\"lineRef\">103 期 · 第 18 话 · Part 11 · L688-717</span></p><p>花帆道了谢，说自己会试着期待明年。等她回去，瑠璃乃就和沙耶香商量，该做点什么才好。被前辈惦念的温暖，和想继续留在她们身边的心情，两样都是真的。于是她们找了一年级生，去动另外一份礼物。<span class=\"lineRef\">104 期 · 第 13 话 · Part 7 · L673-1008</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L432-513</span></p><p>原来一年级生准备了一段回顾三位毕业生足迹的影片。放完以后，花帆觉得奇怪，自己怎么出镜这么多？小铃说起听来的<a>《DEEPNESS》</a>的故事，吟子想起开放校园那天的一场雨和伞，姬芽则告诉她，去年前辈们的努力，甚至关系到自己能不能靠打游戏这项特长考进来。花帆以前总想让人打起精神。今天终于轮到后辈们剪一段片子，给这个觉得自己什么都做不到的人看。<span class=\"lineRef\">104 期 · 第 13 话 · Part 1 · L736-767</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L143-394</span></p><p>影片有了意料之外的观众，接着轮到相册有了意料之外的用途。</p><p>花帆问三位前辈，以后还想再开一次演唱会吗？梢只答了个开头，就卡在「可是」。花帆松了口气，说看见你们这个表情就够了。她喊沙耶香和瑠璃乃把相册拿来。瑠璃乃急得提醒她，还没做完呀。<span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L587-778</span></p><blockquote><span>うん！だからいいの！</span><p>嗯！所以才正好呀！</p><cite>日野下花帆　<span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L747-791</span></cite></blockquote><p>她在相册上写下「いつかまた、みんなで」。将来的某一天，大家再一起。她想把最后一页留给一张未来的照片，等前辈们回来，一起演出以后，再一起拍。那一页空白原先让花帆哭得停不下来。现在要是有人捧来全世界拍得最好的一张梢的照片，她也得先请对方等等。那上面还缺了一个日期。<span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L915-1043</span><sup><a>〔3〕</a></sup></p><h3>第二次动笔的人</h3><p>梢答应会回来。花帆趁热提议，把这个约定写成一首歌送给前辈。沙耶香一问才知道，前辈自己也得参加创作。瑠璃乃马上吐槽了一句，哪有这样送礼物的？姬芽倒是很高兴，原来还可以跟前辈们一起做一件事。<span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L1184-1262</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L1857-2007</span></p><p>九人合写新歌的事刚定，梢又去找了缀理和慈。还没等她把话说完，慈就猜出来了。是 Dream Believers 吧？缀理也明白。给后辈听的时候，确实觉得已经是自己能做到的最好了。可现在的心情变了。<span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L2085-2251</span></p><p>慈笑梢，换作一年级的你，头一个就要说时间不够，做不到啦。缀理说，受花帆影响了呢。梢稍稍迟疑，认了。接下来，缀理把要多写进去的意思讲得很清楚。除了今后会守望你们，还要道谢，还要约好某天再见。说到最后，梢照旧号召大家为最后一场演出加油。慈马上纠正她。<span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L2286-2393</span></p><blockquote><span>最後じゃないんでしょ？</span><p>说好了，这不算最后一场吧？</p><cite>藤岛慈　<span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L2409-2456</span></cite></blockquote><p>梢当场把那句话也重说了一遍。第一次，她说「最後のライブ」，最后一场演出。再开口，多了一句通向未来的约定，末尾换成「最高のライブ」，最好的一场演出。把「さいご」念成「さいこう」，比重写一首歌快得多。偏偏这几个音也得有人在旁边提醒，她才想起要改。<span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L2393-2456</span></p><div><a><span>Dream Believers<small>查看传统曲与樱花版</small></span></a><a><span>いつでも、いつまでも<small>九人约好再见的歌</small></span></a></div><aside><strong>核对曲目 · 那天有几首「最后的歌」</strong><p>官方莲 Note 的现场报告把三件事记得很清楚。先有《Dream Believers (SAKURA Ver.)》，幕间之后九人换装唱了新曲<a>《いつでも、いつまでも》</a>，再到本篇演出结束后的 Fes×LIVE AFTER，才由<a>《365 Days》</a>为 104 期收尾。活动记录能确认三人决定重写赠歌，也能确认九人约好另写一首新歌。没有两份完整底稿可供对校，我们不能据此列出樱花版究竟改了哪几句。<sup><a>〔3〕</a></sup></p></aside></section>\n<section id=\"answer\" class=\"chapter\"><h2><span>07</span>花帆也漏问过一次</h2><p>花帆的提议里藏着一个很短的时间单位。「その時だけは」，哪怕只在那个时候。先毕业，照常去学声乐、准备当老师、去海外生活。等哪天自己想唱了，再回来做一次学园偶像。她还在试探这样行不行，说到半途，就决定要亲口告诉大家，可以回来。<span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L986-1043</span></p><p>她后来自己解释，刚才三位前辈脸上写的分明是「想是想，可是……」。这一下又让人记起一年级那个跑去大仓库的花帆。那时她跟沙耶香说，不想再看到梢和缀理露出「那样的表情」。这次她终于认得这种表情，甚至想给每一个露出同样神情的人找个地方，让她们也能上台。<span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L1369-1416</span><span class=\"lineRef\">103 期 · 第 7 话 · Part 4 · L744-764</span></p><p>后来，缀理悄悄问沙耶香，要是我回来了，你会高兴吗？沙耶香觉得答案明摆着。缀理说，想听你回答。沙耶香先说支持你的每一个人都会高兴，才肯加上，也许自己会是当中最高兴的那一个。缀理谢过她送的相册，答应每天都看。<span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L1729-1832</span></p><p>这一小段很容易被九个人共同的约定盖过去。其实，花帆问前辈们还想不想唱，缀理反过来问后辈还愿不愿见自己，问足这两面，才算约成了一场重逢。</p><p>花帆自己很快就漏问了一次。她想让那些有心却无法当学园偶像的人，也能有个绽放的地方。为此，她决定下一年不参加 LoveLive 大会，甚至考虑退出社团。要是继续待在一起，大家肯定会帮她。她知道奔着冠军去的那条路多么辛苦，不能再占用大家的时间。<span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L1369-1503</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 13 · L412-665</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 13 · L759-880</span></p><p>第一个拿相册来拦她的人是吟子。不是说好要一起站上舞台吗？花帆保证，就算只靠自己，也一定把新舞台办起来，到时吟子她们、梢她们，一个都不会落下。她心里已经给每个人留好了位置。偏偏吟子还想自己选。<span class=\"lineRef\">104 期 · 第 13 话 · Part 13 · L911-938</span></p><blockquote><span>でも、一緒にやってくれるかどうかくらいは聞くべきなんじゃないの。</span><p>可是，你至少也该问问我们，愿不愿意一起做吧。</p><cite>百生吟子　<span class=\"lineRef\">104 期 · 第 13 话 · Part 13 · L1105-1209</span></cite></blockquote><p>还在找《逆さまの歌》的春天，花帆曾经问过吟子，要是你愿意，来跟我一起做学园偶像好不好？过了一年，吟子把这句邀请又向她要了一次。她想让更多人喜欢上金泽，其中也有靠参加大会遇不到的人。她有自己的理由参与。谈话再往后，原本考虑离开社团的花帆，和沙耶香一起接下了部长的工作。<span class=\"lineRef\">104 期 · 第 1 话 · Part 18 · L722-849</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 13 · L1171-1209</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 13 · L2081-2259</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 13 · L2508-2664</span></p><aside><strong>日文社区考据 · 改过的歌，会不会碰到了系统？</strong><p>2025 年 4 月 11 日，粕寺在《ユメシリーズについて》里注意到，把游戏卡片按时间排序，Dream Believers 系列在不同届成员那里都排得异常靠前，甚至会早于本人的入学日期。他由此猜想，这首歌也许游离于一般的故事时间之外。他还提出一个更大胆的比方，假如它是 Link-Like System 的一段代码，三人重写它，会不会引起异常？<sup><a>〔14〕</a></sup></p><p>卡片在列表中的位置能提示我们回头查发布日期和排序规则。要查明程序里有没有这样一条因果关系，还需要别的证据。活动记录倒是让我们看清了另一种修改的过程。后辈的回答改变了前辈手上的歌，前辈回来唱歌的约定，又改变了后辈准备怎样度过下一年。</p></aside><p>现在把问题再往外推一个座位。花帆站在镜头前，说想跟大家一起实现梦想。屏幕这边的人听得见，也可以留言。要是我们认真回答一句「我也想一起做」，那句话会到达哪里？有谁真的因此改过主意，或者做成了一件本来做不到的事吗？</p></section>\n<section id=\"window\" class=\"chapter\"><div class=\"partLabel\">第三部　那个世界能够被改变吗？</div><h2><span>08</span>如果和你连在一起，时间就会倒转吗？</h2><p>有一个人，当面问过花帆这个问题。</p><p>105 期第 9 话，一位来帮忙的学园偶像报出了自己的学校。新潟县立晴里高校。连续两年，她们都倒在 LoveLive 北陆预选。她告诉花帆，夺走她们梦想的，就是莲之空。花帆着急地叫住她，想把自己的心情告诉她，也想听听她的心情。对方打断了她。<span class=\"lineRef\">105 期 · 第 9 话 · Part 7 · L719-799</span></p><blockquote><span>あなたと“繋がった”ら、時間が巻き戻るの？</span><p>要是跟你「连在一起」，时间就会倒转吗？</p><cite>前来帮忙的学园偶像　<span class=\"lineRef\">105 期 · 第 9 话 · Part 7 · L807</span></cite></blockquote><p>她想要的很具体。那场已经输掉的比赛，还能再给她们一次夺冠的机会吗？花帆脱口而出，那个我做不到，可是……。对方没等她把话说完。<span class=\"lineRef\">105 期 · 第 9 话 · Part 7 · L807-872</span></p><p>如果那两年你也在屏幕前，接下来她说的事，可能有一件你亲手做过。</p><h3>第一次，借给她们三十分钟</h3><p>103 期冬天，学校限制网络使用。沙耶香分给花帆一点自己的流量，花帆总算能把配信用的「スクコネ」连上网。既然她可以从沙耶香那里分到一点，那么全校同学每人都拿出一点，够不够俱乐部连线参加北陆预选？她们只需要撑过演出的三十分钟。<span class=\"lineRef\">103 期 · 第 14 话 · Part 8 · L83-202</span><sup><a>〔15〕</a></sup></p><p>慈算了一下，假如一个人能分十秒钟，那得十八个人？缀理替她补了个零。一百八十人。瑠璃乃一听，半个学校呀！花帆一听，嗯，够了！<span class=\"lineRef\">103 期 · 第 14 话 · Part 8 · L103-159</span></p><p>后来缀理再算一遍，直播可能比想象中还费流量。要不，请全世界的人来帮忙？瑠璃乃立刻听懂了，要让大家把流量捐过来吗？<span class=\"lineRef\">103 期 · 第 14 话 · Part 8 · L544-622</span></p><p>这句话在当年的玩家手里，有一个可以按下去的答案。游戏开放了「Link to Us! Link with Yours!!」。玩家打过关卡，就能取得一种名叫「通信量」的物品，送给俱乐部。大家共同的目标是 100 亿字节。活动说明还特意澄清，捐出的是游戏里的数值，手机套餐里的流量一分也不会少。<sup><a>〔16〕</a></sup></p><p>最早是沙耶香分给花帆一点流量，让她能重新连上线。等到玩家拿起手机，游戏请大家做的，正是沙耶香做过的那件小事。慈算这笔账，用的是一个人十秒。到了我们手里，大家就一个字节、一个字节地凑。</p><h3>第二次，签下自己的名字</h3><p>隔了一年，花帆想请大家再帮一次忙。莲之空和瑞河女子要打加赛，塞拉斯还是初中生。慈从规则说起，觉得她几乎不可能参赛。梢想了一会儿，提出一个微乎其微的可能性。倘若让塞拉斯上台，能被视作学园偶像们的「総意」，主办方也许会回应。花帆随即想起梢夸过自己擅长配信。<span class=\"lineRef\">104 期 · 第 11 话 · Part 5 · L1618</span><span class=\"lineRef\">104 期 · 第 11 话 · Part 6 · L1882-2116</span></p><p>游戏里出现了联署入口。日本玩家シガナ留下的操作记录还区分了签名和签完名后通过游玩收集的支援票。到了第 11 话 Part 8，花帆当着大家的面打开邮件。她念得很慢。只要另一所参赛校莲之空同意，大会就会破例允许塞拉斯参加。泉向终于等到这一天的塞拉斯道喜。<sup><a>〔17〕</a></sup><span class=\"lineRef\">104 期 · 第 11 话 · Part 8 · L133-339</span></p><aside><strong>回头看那封邮件</strong><p>提议时，梢说的是学园偶像们的共同意愿。回信中写明的条件是另一所参赛校认可。前来帮忙的女孩后来质疑，反对的声音在征集签名时就被压了下去。我们既不能把她的指控当成一份调查结果，也不能凭回信里的许可，就认定每个人都赞成。<span class=\"lineRef\">104 期 · 第 11 话 · Part 6 · L1952-1964</span><span class=\"lineRef\">104 期 · 第 11 话 · Part 8 · L169-191</span><span class=\"lineRef\">105 期 · 第 9 话 · Part 7 · L850-881</span></p></aside><p>第 9 话把两段回忆隔得很近。Part 4，花帆还在和沙耶香、瑠璃乃说，那时候有那么多人响应，自己多么开心。Part 7，晴里高校的选手告诉她，决赛也是她们梦里的舞台。三节之间，联署的结果没有变，花帆却第一次听见这个人怎样记得那一天。<span class=\"lineRef\">105 期 · 第 9 话 · Part 4 · L932-995</span><span class=\"lineRef\">105 期 · 第 9 话 · Part 7 · L850-881</span></p><p>异兽UglyBill 在 2025 年 6 月的第一篇考据里，把流量与联署并列，作为我们与莲之空的世界可以互相影响的例子。他进而设想，一个与现实同步运作的虚拟系统创造了那个世界。若沿着这两件事再追一步，我首先想问的是，既然我们有机会加入一场决定，我们能听见多少受决定影响的人？<sup><a>〔18〕</a></sup></p><h3>有一封反对意见，花帆记住了后半句</h3><p>两节之后，花帆一路从金泽站跑来，气还没喘匀，就叫出了那个女孩的名字。襟川つぐみ，晴里高校三年级。花帆还记得，晴里给联署寄来过反对意见。对方难以置信，全国那么多所学校，你怎么可能记得？<span class=\"lineRef\">105 期 · 第 9 话 · Part 9 · L30-112</span><span class=\"lineRef\">105 期 · 第 9 话 · Part 9 · L315-328</span></p><p>写信的是晴里当时的三年级生。她很生气，质问莲之空到底把梦想当成了什么。襟川猜得到前辈会这么写。花帆接着说，那句话后面还有一句。那也是后辈非常珍惜的梦想啊。<span class=\"lineRef\">105 期 · 第 9 话 · Part 9 · L335-374</span></p><p>联署在一月。那时北陆预选早已结束，前辈和襟川已经因为落败大吵过一架。可就在争执之后，前辈写给对手的信里，还在替后辈惋惜。莲之空的伙伴们辗转联系上了她。花帆的手机里，这才有了一段专门写给襟川的话。<span class=\"lineRef\">105 期 · 第 9 话 · Part 9 · L379-436</span><span class=\"lineRef\">105 期 · 第 9 话 · Part 9 · L479-591</span></p><p>那段话，留到<a>再见到襟川时</a>一起读。眼下只记住一件事。直到花帆请她也来用这个舞台，襟川还在说讨厌花帆。<span class=\"lineRef\">105 期 · 第 9 话 · Part 9 · L604-713</span></p><p>同一次征集，当年靠许多人的赞成，让塞拉斯破例上了台。过了一年，却是其中一封反对意见，让另一个想和前辈同台的人有机会重新开口。倘若当时只留下了赞成票的总数，花帆今天还能给襟川带来什么？</p></section>\n<section id=\"tree\" class=\"chapter\"><h2><span>09</span>花帆记得你喜欢什么花</h2><p>看活动记录时，观众能在花帆身边多站一会儿，听完那句刺耳的质问。打开 With×MEETS，花帆会看向镜头，我们也有机会把话写进评论栏里。两种听起来都很亲近的相处方式，偏偏各少了一样东西。能听见她私下的烦恼时，插不上话。能说上话时，她愿意讲给大家听的，可能只有这一天里很小的一部分。</p><p>日本作者門津从这里谈起观看活动记录时的不对称。サトツ把玩家手里的应用想象成一台观测装置。ちーくゎーさー则问，能在同一时刻说话，是否也可能发生在两个不同的世界之间？几位作者提出的问题并不相同。一个关心彼此能看见什么，一个关心透过什么看见，一个关心两边的时钟为什么走在一起。<sup><a>〔19〕</a></sup><sup><a>〔20〕</a></sup><sup><a>〔21〕</a></sup></p><p>游戏《Link！Like！Love Live！》常被简称为 4L。日文材料里还有两个容易混淆的名称。按ちーくゎーさー收集的界面截图，介绍如何接触成员当下生活的页面写着 Link-Like O.S.，登录、数据更新和后来的特殊卡公告里又能见到 Link-Like System，以下简写为 LLS。他把应用比作连接到远方的终端，也明确保留了一个问题，那个系统究竟安放在哪里？<sup><a>〔22〕</a></sup></p><p>不妨换一个位置看。游戏里有一类标着 DR 的卡片，要把对应成员的粉丝等级升到一定程度，准备好当季的道具，再去挑战 Dream Live。费了一番功夫拿到的，偏偏是一段把熟人当成陌生人、又把陌生人当成熟人的故事。<sup><a>〔23〕</a></sup></p><p>翻开花帆的三张卡，看看每一次，花帆以为正在和她说话的「你」是谁。</p><h3>103 期 · Prism Echo</h3><div><figure><button></button><figcaption>日野下花帆 · Prism Echo</figcaption></figure><figure><button></button><figcaption>乙宗梢 · Prism Echo</figcaption></figure></div><p>一个人类旅人走进世界树的村庄。花帆向他介绍自己的工作。全村只有她一位巫女，能听见世界树的声音。她跳得好，住在树里的女神就会让村里开满鲜花。眼下她有个小小的例外要告诉客人。这一支舞，想单独跳给你看。<a>日野下花帆 · 日文卡片记录 ↗</a></p><p>换到梢的卡片，才听见那棵树自己开口。村庄热闹一点她会很高兴，旅人愿意留多久都可以。说到一半，她又想到，旅人想必还有要去的地方。那就至少尽兴地度过这一夜吧。<a>乙宗梢 · 日文卡片记录 ↗</a></p><p>请先记住梢在这里改了口。过两年，等她再以另一副模样出现，我们还会听见一个相似的邀请。</p><h3>104 期 · Ether Aria</h3><div><figure><button></button><figcaption>日野下花帆 · Ether Aria</figcaption></figure><figure><button></button><figcaption>村野沙耶香 · Ether Aria</figcaption></figure></div><p>这次，花帆一听说你醒了，就知道大家一定会赶来。你已经认识她很久，久到还记得她初当天使时的样子。她急着纠正你，那都是多少年前的事啦。你不在的时候，她忙着飞到世界各地让花开放，人类也进步了，连冬天都种得出春天的花。等会儿她要带你去看。你喜欢哪一种，她一直记得。<a>日野下花帆 · 日文卡片记录 ↗</a></p><p>前一年的花帆要靠舞蹈请女神赐下满村的花。这一次，她能自己飞到世界各地，却得等一个人醒来，才能带对方去看他喜欢的那一朵。面对漫长的离别，这张卡用了极省力的写法。你记得她还是新手，她记得你的喜好。两人的记忆停在不同的地方，一开口，才发现中间隔了这么久。</p><p>沙耶香的卡又给听者添了一双手。她把自己、缀理和小铃能履行天使职责的原因，说成是「你」给她们做了翅膀。同属一个系列，每段话都把听者放在一段具体的关系里。即使都是第二人称，仍需另外的线索，才能断言所有对白都在叫同一个人。<a>村野沙耶香 · 日文卡片记录 ↗</a></p><h3>105 期 · Oracle Étude</h3><p>这回我们误入一片寒冷的电子宇宙。解锁公告里，迎接玩家的称呼变成了「来訪者」。迎面遇见的电子精灵要带我们去一颗星球。星球上有什么，稍后再跟着她们去看。眼下先看卡片外面。为了听到新一年的故事，玩家得拿出一件连说明都读不全的道具。<a>日野下花帆 · 日文卡片记录 ↗</a><sup><a>〔24〕</a></sup></p><details><summary>旁读 · 世界树什么时候开始让人想到轮回？</summary><p>早在 2023 年 10 月，したらば 的讨论串第 37 楼就把<a>《Dream Believers》</a>、应用的科幻感和沙漏放在一起。第 41 楼半开玩笑地猜想，传统曲或许来自被放弃的时间线。第 53 楼又想到了<a>《永遠のEuphoria》</a>。第 103 楼甚至替梢想象过一幕戏，她认得笔记里的字迹，却想不起自己什么时候写下了还没发生的事。第 55 楼担心，重来一次，会不会让陪她们度过的半年被当成失败？这些楼层记录的是观众的期待和顾虑。<sup><a>〔25〕</a></sup></p><p>异兽后来举出漫画《ラブライブ！flowers*》的分镜，梦里的花帆在瑠璃乃和慈入部以前，已经见过六人演出<a>《DEEPNESS》</a>的景象。这里据异兽所列画面。漫画可以借梦提前介绍未来的伙伴，也可以容纳另一条时间线的读法。两种读法都还需要在游戏里找到相应的记忆，才谈得上同一次经历。<sup><a>〔18〕</a></sup></p></details></section>\n<section id=\"flower\" class=\"chapter\"><h2><span>10</span>一朵花，能不能证明世界出了故障？</h2><p>把三年的解锁道具放到一起，先把花的图案遮住，只看日文。</p><p>「ユメノカケラ」是一只不可思议的沙漏。「ユメノハネ」是一片装着机关的羽翼碎片。物件换了，句子的前半段却可以叠在一起。两件东西都掌管学园偶像一路延续至今、还将延续下去的历史。区别落在句末。沙漏中的梦永不褪色，羽翼所载的梦能够飞往更远的地方。日文作者粕寺从第二件道具的「ツバサ」想到沙知与<a>《ツバサ・ラ・リベルテ》</a>，于是试着在第三件里找上一届毕业生留下的痕迹。<sup><a>〔14〕</a></sup></p><div><small>日文道具表 Items 3008003　／　ユメノコトワリ · 梦之理</small><p>これまで続き、これからも続いて〓くスクールアイドル〓久遠の輪廻を彩〓福音の徒〓。その夢は〓か〓〓。</p><small>对照 3008001、3008002。接合原字段换行，七处「〓」照录。</small></div><p>第一个缺口还算好猜。拿前两年相同位置的「続いていく」来比，补一个「い」，开头就能读通。到了第二处，事情麻烦起来。前两年紧跟在学园偶像后面的「历史」消失了。眼前留下的三个词，却像有人贴心地替读者做了记号。</p><div><figure><button></button><figcaption>乙宗梢 · 輪廻の銀河へ</figcaption></figure><figure><button></button><figcaption>夕雾缀理 · 福音の銀河へ</figcaption></figure><figure><button></button><figcaption>藤岛慈 · 久遠の銀河へ</figcaption></figure></div><p>读图时，可以从右向左再回到中间。慈的「久遠」，梢的「輪廻」，缀理的「福音」，正好按这样的顺序出现在说明里。粕寺在 2025 年 4 月 11 日已经指出它们与三张银河卡名的对应。异兽在六月的文章中也把这组词同三人合唱的<a>《アステリズム》</a>相对照。到后来，花帆提议为三莲华写一首纪念三年的歌时，瑠璃乃一下子就想到了慈她们的这首歌。看到这三个词便想起三位毕业生，作品里有足够的来由。<sup><a>〔14〕</a></sup><sup><a>〔26〕</a></sup><sup><a>〔18〕</a></sup><span class=\"lineRef\">特别篇 · 20000301 · L294-310</span></p><p>第四个缺口在「徒」后面。粕寺试着补上一个「花」。日语的「徒花」既能让他想到短暂盛放就凋落的樱花，又能指向开过花却没结出果实的遗憾。读到这里，花帆的口头禅忽然变成一道难题。就算真的让大家都在台上绽放了一次，散场之后还能留下些什么？<sup><a>〔14〕</a></sup></p><p>补字有不同的把握。第一个「い」有两份几乎相同的旧句子可比。「花」得借助图案和词义。最后一句只剩下零星几个字，连「その夢は」后面究竟是祝福还是遗憾，也会随补法改变。如果先认定世界正在坏掉，再把结尾补成一个坏消息，最后用补出的坏消息证明世界正在坏掉，我们就白绕了一圈。</p><h3>让猜想等到下一次更新</h3><p>四月，サトツ想到，观察学园偶像的系统也许一直把毕业生归入已经走完的历史。花帆许下的约定却让三位毕业生还有机会回来，继续当接下来那场演出的主角。他也怀疑八个人是否还差一位，才够得上熟悉的九人阵容，随即又拿编队画面专设的自由位，反驳了自己对第九人的期待。明日賽在同月另提一种读法，未来还没有定形，谁也不知道花开之后能不能结果。那时离花帆说出新活动的名字还有一段日子。<sup><a>〔20〕</a></sup><sup><a>〔27〕</a></sup></p><p>六月三日，姬芽的卡已经开放。サトツ又数了一遍，剩下七个人，刚好七处缺字。会不会每多一个人，就有一处字恢复正常？这个猜想有个长处，只要等到第二张卡就能检验。六月二十九日瑠璃乃登场，第二天，他公布了自己的核对结果。字还是原来的样子，猜错了。他转而考虑，带有电子杂讯的外观，也可能正是这件道具预定的样子。<sup><a>〔28〕</a></sup><sup><a>〔29〕</a></sup></p><p>异兽在两次更新之间提出的猜想更大。他从养成道具里关于「倾注于 LoveLive 的心愿」的描述出发，设想这些心愿是 LLS 维持世界的能源。一旦花帆决定不参加大会，世界可能就供能不足了。这里值得请沙知也说句话。早在 103 期，她已经提醒沙耶香，不参加大会的学园偶像有很多。到了 105 期，沙耶香又亲口提醒花帆，她们是有了别的追求，才决定不去参赛。为什么唯独这一届莲之空必须参赛，其他愿望能不能维持系统，这两点都还没有答案。<sup><a>〔18〕</a></sup><span class=\"lineRef\">103 期 · 第 12 话 · Part 7 · L1016-1037</span><span class=\"lineRef\">105 期 · 第 3 话 · Part 7 · L443-446</span></p><p>还有一件事情发生在这两次更新之间。那一次，连只看活动记录、从没收集过 DR 的观众，也看见了画面出错。</p></section>\n<section id=\"noise\" class=\"chapter\"><h2><span>11</span>同一段音乐，为什么结束了两次？</h2><p>把 105 期第 3 话的 Part 8 和 Part 11 都拉到末尾。两次大家站在一起，两次花帆都提高了声音。日文演出脚本中，连最后淡出的那段配乐，文件名也一模一样。<span class=\"lineRef\">105 期 · 第 3 话 · Part 8 · L1767-1823</span><span class=\"lineRef\">105 期 · 第 3 话 · Part 11 · L1788-1825</span></p><p>不同的是，谁说了最后一句话。</p><h3>第一遍，花帆把手伸出去</h3><p>花帆和沙耶香好不容易和好。算起梦想的大小，两个人想，要是一场一场做下去，总有一天能把心意传给一百万人。花帆说，那就为每个人各演一场，演一百万场也好。然后，她请大家把手伸出来。<span class=\"lineRef\">105 期 · 第 3 话 · Part 8 · L1462-1536</span><sup><a>〔6〕</a></sup></p><p>想象这些手是一株花的茎，把大家的心意送往还没绽放的花苞。花帆宣布，大家梦想中的舞台终于有名字了，就叫 Bloom Garden Party。塞拉斯跟着念了一遍，泉把它说成花开的园宴。瑠璃乃注意到一个字眼。原来叫 Bloom Garden，没叫 Flower Garden 啊。花帆开心地回答，对呀，最要紧的就是花开这件事。她想趁下一次 Fes×LIVE，先把这个消息告诉大家。<span class=\"lineRef\">105 期 · 第 3 话 · Part 8 · L1631-1722</span></p><p>瑠璃乃这一问，让花帆说清了自己在乎什么。接着大家喊完口号，花帆高声宣布要认真追梦。画面转黑。再等两秒。</p><div><small>Part 8 末尾 · 原始演出脚本</small><p>#ここでグリッチノイズ</p><div>在这里插入故障噪点。</div><small>画面对象 ppadv767_noise　／　音效 se_adv_noise_0001</small><span class=\"lineRef\">105 期 · 第 3 话 · Part 8 · L1819-1840</span></div><p>异兽在六月的文章里，特意把这一瞬间作为连接活动记录与 DR 的证据。档案馆复核了本机 398 份主线脚本。检索这组画面、音效的完整名称，两者都只命中这个文件。这里还有明确的等待、显示、播放和停止指令。那晚有人按下重播键想查明的第一件事，可以确定了。设备好好的，画面是故意这样做的。至于故障发生在谁的世界里，脚本没有写明。<sup><a>〔18〕</a></sup></p><h3>等更新的四天</h3><div><p><time>06.18</time>日文论坛したらば 第 119 楼问起噪点。第 158 楼猜想，她们刚朝梦想的舞台迈出一步，LLS 就出现裂痕了吗？第 187 楼反倒有点害怕，自己平时说系统什么的，可一直在开玩笑啊。<sup><a>〔30〕</a></sup></p><p><time>06.19</time>第 393 楼把仅有的姬芽 DR 与她的搭档联系起来。第 424 楼猜，能说清自己的梦想，或许才是解锁条件。当天瑠璃乃开个人配信，观众等着她说出一点为难的事。<sup><a>〔30〕</a></sup><sup><a>〔19〕</a></sup></p><p><time>06.21</time>轮到花帆和沙耶香配信。按門津七月的回顾，两场节目都照常进行。有些看过活动记录的人，却很难像以往一样，单纯为她们相处愉快而开心。<sup><a>〔19〕</a></sup></p><p><time>06.22</time>看到后续，第 606 楼猜下一张 DR 会给瑠璃乃。第 634 楼回头看先前的断点，怀疑那里本来该接演出预告，三个人还有事没解决，预告才卡住了。<sup><a>〔31〕</a></sup></p></div><h3>第二遍，花帆让出最后一句话</h3><p>Part 9，花帆和沙耶香来报平安。瑠璃乃说自己还有事情要做，先走了。独自一人的时候，她才纳闷，明明根本没有事情要做，怎么就没能和她们一起回去呢？<span class=\"lineRef\">105 期 · 第 3 话 · Part 9 · L76-189</span><span class=\"lineRef\">105 期 · 第 3 话 · Part 9 · L250-292</span></p><p>在那两个最亲近的人眼里，她太善良了，有些难受的事不愿把她卷进来。可瑠璃乃害怕，连朋友吵架时，对自己的担心都多过信任。她想要的工作，恰恰是让人觉得多管闲事、会把电量耗光的那一种。她想在朋友最辛苦的时候冲进去，想当她们的英雄。<span class=\"lineRef\">105 期 · 第 3 话 · Part 9 · L327-419</span><span class=\"lineRef\">105 期 · 第 3 话 · Part 10 · L867-902</span><span class=\"lineRef\">105 期 · 第 3 话 · Part 10 · L1104-1158</span></p><p>沙耶香接下来的答复听起来甚至有点严厉。以后没电的时候，请你自己想办法。我会把希望你做的事直接交给你。瑠璃乃说好，又回过头来问花帆，你也不愿一直做被帮助的那个人吧，当年面对梢前辈的时候，你不也一样吗？她只比两个人晚入部三个月，她想做平等的伙伴。<span class=\"lineRef\">105 期 · 第 3 话 · Part 10 · L1220-1265</span><span class=\"lineRef\">105 期 · 第 3 话 · Part 10 · L1306-1340</span></p><p>到了 Part 11，瑠璃乃果然给所有人找了件麻烦事。眼看着就要到抚子祭了，要不要现在开始做首新歌？连姬芽事前都不知道。泉赶快问沙耶香，来得及吗？那个刚刚答应瑠璃乃要直接提要求的人，这回说，想办法赶上吧。<span class=\"lineRef\">105 期 · 第 3 话 · Part 11 · L1436-1564</span><span class=\"lineRef\">105 期 · 第 3 话 · Part 11 · L1629-1769</span></p><p>几个月后，瑠璃乃说，要面对那一天自己的软弱。她决定从<a>《アイドゥーミー！》</a>唱起。等她报完曲名，剧本先让我们听见花帆那句「瑠璃乃ちゃんは、優しいから」。你太温柔了，所以不想把你卷进来。和那天夜里一模一样。<span class=\"lineRef\">105 期 · 第 10 话 · Part 8 · L100-208</span><span class=\"lineRef\">105 期 · 第 3 话 · Part 9 · L327-336</span></p><p>再往前想，连迈出一步的办法都不知道时，有<a>《Colorfulness》</a>。再早些，盼着慈能来和自己一起站上舞台时，有<a>《BANG YOU グラビティ》</a>。瑠璃乃循着歌一路找回去，最后走进了遇见慈以前的幼儿园。这里的瑠璃乃，连歌都还不会唱。<span class=\"lineRef\">105 期 · 第 10 话 · Part 8 · L395-463</span><span class=\"lineRef\">105 期 · 第 10 话 · Part 8 · L641-665</span><span class=\"lineRef\">105 期 · 第 10 话 · Part 8 · L718-739</span><span class=\"lineRef\">105 期 · 第 10 话 · Part 8 · L861-902</span><span class=\"lineRef\">105 期 · 第 10 话 · Part 8 · L971-999</span></p><p>她说，现在我能唱了。她念出<a>《Echoes Beyond》</a>的名字。伴奏响起来，瑠璃乃从画面里消失了。镜头去看教室，再去看滑梯。她的声音却留了下来。<span class=\"lineRef\">105 期 · 第 10 话 · Part 8 · L1010-1066</span></p><div><div><b>Part 8</b>花帆喊出追梦的决心。配乐 bgm_adv_party_0001 淡出，黑场后出现噪点。<span class=\"lineRef\">105 期 · 第 3 话 · Part 8 · L1819-1838</span></div><div><b>Part 11</b>花帆说要把现在的大家都放进歌里。瑠璃乃接过最后一句，伸手比出胜利手势，眨了眨眼。同一段配乐淡出，接 Fes×LIVE 预告。<span class=\"lineRef\">105 期 · 第 3 话 · Part 11 · L1788-1836</span></div></div><p>第 634 楼的读法，确实有两次收尾可以互相对照。我们还不能由此断定制作中途撤换过预告。倒是有一处变化，不论怎样理解噪点都能看见。第一遍，瑠璃乃替花帆问出了她想办一场怎样的活动。第二遍，瑠璃乃自己决定，这场活动应该多唱一首怎样的歌。</p><p>六月二十九日，第二张 DR 开放。第 606 楼猜中了人选。官方为瑠璃乃挑的词是「介入」。蓮ノ土在十月的文章中把那道噪点读成她介入系统的痕迹。即使暂时不接受这个因果关系，回看她终于要求朋友们允许自己多管闲事的那一刻，也会知道这个词挑得有多贴切。<sup><a>〔32〕</a></sup><sup><a>〔33〕</a></sup></p></section>\n<section id=\"eight\" class=\"chapter\"><h2><span>12</span>七次有人说「确认」，第八次谁做主语？</h2><div><figure><button></button><figcaption>安养寺姬芽 · DESTROYER</figcaption></figure><figure><button></button><figcaption>大泽瑠璃乃 · ELIXIR</figcaption></figure></div><p>第一张卡开放时，公告称安养寺姬芽对 Link-Like System 有了「干渉」。一个月后，换成大泽瑠璃乃的「介入」。单独读任意一句，都容易被醒目的英文代号吸引。等到八张卡凑齐，日文作者ちーくゎーさー在 2026 年 2 月 26 日的追记里，把八条消息逐行抄在一起。真正改变句子含义的，还有成员名字后面那几个很小的假名。<sup><a>〔24〕</a></sup><sup><a>〔32〕</a></sup><sup><a>〔22〕</a></sup></p><p>以下按日本时间排列。日期链接到每条官方原帖。卡面下的英文是电子精灵的模式名，旁边的日文词语取自公告。把它们放回每个人的故事中，是接下来要试的一种读法。</p><div><div><figure><button></button><figcaption>DESTROYER</figcaption></figure><div><a>2025-05-31 ↗</a><b>安养寺姬芽</b><span>干渉</span> · 干涉</div></div><div><figure><button></button><figcaption>ELIXIR</figcaption></figure><div><a>2025-06-29 ↗</a><b>大泽瑠璃乃</b><span>介入</span> · 介入</div></div><div><figure><button></button><figcaption>DEVICE</figcaption></figure><div><a>2025-07-31 ↗</a><b>徒町小铃</b><span>侵蝕</span> · 侵蚀</div></div><div><figure><button></button><figcaption>FUTURE</figcaption></figure><div><a>2025-08-29 ↗</a><b>塞拉斯</b><span>遡及</span> · 追溯</div></div><div><figure><button></button><figcaption>ARCHITECTURE</figcaption></figure><div><a>2025-10-05 ↗</a><b>百生吟子</b><span>更改</span> · 更改</div></div><div><figure><button></button><figcaption>TERMINAL</figcaption></figure><div><a>2025-10-31 ↗</a><b>村野沙耶香</b><span>開展</span> · 展开</div></div><div><figure><button></button><figcaption>REALIZER</figcaption></figure><div><a>2025-11-20 ↗</a><b>桂城泉</b><span>転化</span> · 转化</div></div><div><figure><button></button><figcaption>DREAMER</figcaption></figure><div><a>2026-02-26 ↗</a><b>日野下花帆</b><span>定義</span> · 定义</div></div></div><h3>第一组 · 谁朝系统伸出了手</h3><p>头四句用的是「某人の Link-Like System への……を確認」。「へ」标出了动作的方向，朝着系统。公告说确认了这一动作，却省略了谁来确认。单凭这一行字，还认不出屏幕背后有位怎样的记录者，甚至不能确定那里一定有个人。<sup><a>〔22〕</a></sup></p><p><strong>姬芽的干涉与瑠璃乃的介入。</strong>姬芽私下约花帆谈话，说她怕自己的梦想被花帆的梦想吞掉。跟着前辈一路跑下去，也许连自己的愿望都会顺便实现。可那样总觉得利用了花帆。拿这段话和瑠璃乃放在一起，两人担心的恰好相反。姬芽怕自己搭上顺风车，瑠璃乃怕朋友们为了照顾她，连费力的工作都不肯让她一起做。两件事都得有人先打断花帆，另外一个人的愿望才说得出口。<span class=\"lineRef\">105 期 · 第 2 话 · Part 8 · L419-480</span><span class=\"lineRef\">105 期 · 第 3 话 · Part 10 · L1104-1158</span><sup><a>〔33〕</a></sup></p><p><strong>小铃的侵蚀。</strong>一开始，徒町小铃以为，自己只要陪大道广实练习，让她考进学校的学园偶像部就好了。后来她才得知，广实早已离校，约好的考试从一开始就不存在。小铃很难过。她对吟子说，就算那所学校不给广实及格，在自己这里，广实也早就合格了。到了第 4 话 Part 9，她公开说出了这件事的另一种说法，哪怕现在没有上学，学园偶像活动也属于大家。蓮ノ土把这个变化读成「侵蝕」。被一点点磨去的，是非得有在校生身份才能参加的那条界线。<span class=\"lineRef\">105 期 · 第 4 话 · Part 3 · L715-744</span><span class=\"lineRef\">105 期 · 第 4 话 · Part 7 · L937-970</span><span class=\"lineRef\">105 期 · 第 4 话 · Part 7 · L1785-1793</span><span class=\"lineRef\">105 期 · 第 4 话 · Part 9 · L104</span><sup><a>〔33〕</a></sup></p><p><strong>塞拉斯的追溯。</strong>模式名 FUTURE 指向未来，公告偏偏往回看。塞拉斯在合宿前想听的是桂城泉说自己的事。到泉终于肯把纸交出来时，她特意说，这是「我的」歌词。很久以后花帆打算临时写一首集三年之大成的新歌，泉拿<a>《フュージョンクラスト》</a>劝她，当时自己花了整整一个月。往心里潜得越深，越需要时间。蓮ノ土把「遡及」和 ABYSS 相连，设想系统得以追到泉成为学园偶像以前。这里有一条很好的时间线索，也有一处尚未填上的空白。我们并不知道系统此前能看多远。<span class=\"lineRef\">105 期 · 第 5 话 · Part 1 · L1480-1497</span><span class=\"lineRef\">105 期 · 第 5 话 · Part 8 · L281-301</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 6 · L831-855</span><sup><a>〔33〕</a></sup></p><h3>第二组 · 系统发生了怎样的变化</h3><p>从吟子起，公告换成「某人による Link-Like System の……を確認」。先前问某个人朝系统做了什么，现在可以问，因这个人而发生的，是系统的哪一种变化？以下三处对读取自各人当时的处境。<sup><a>〔22〕</a></sup></p><p><strong>吟子 · 更改。</strong>百生吟子先说起和前辈同台的约定，再讲大家如今想做的舞台，谁都能来，这里容得下每个人想要的样子。她还想把 Bloom Days 的经验带进来，把 Bloom Garden Party 办成能在金泽延续几十年的庆典。一个人喊哑了嗓子，声音能传到的地方也有限。让人们还记得这一年，吟子想到的办法是，明年再办一次。<span class=\"lineRef\">105 期 · 第 6 话 · Part 8 · L243-361</span></p><p><strong>沙耶香 · 开展。</strong>村野沙耶香害怕自己选定的路，会让最重要的人失望。缀理没有许诺她放心去飞，大家一定满意。她让沙耶香想起，那一天她已经飞出了鸟笼。一个人的将来展开了，也就可能伸到前辈和家人没有替她想过的地方。<span class=\"lineRef\">105 期 · 第 7 话 · Part 7 · L2540-2669</span></p><p><strong>泉 · 转化。</strong>一位前辈为泉高兴，她终于找到了只属于自己的新梦想。泉却纠正说，已经不只属于我了。然后她转向塞拉斯，先说这是你给我的梦想，接着说，学园偶像就是我的梦想。同一件事，她既能说出从谁手里接过来，也能承认现在是自己想做。<span class=\"lineRef\">105 期 · 第 8 话 · Part 9 · L518-604</span></p><h3>第八句 · 想把一个词说清楚的人</h3><blockquote><span>日野下 花帆 が Link-Like System を定義。</span><p>日野下花帆定义了 Link-Like System。</p><cite>2026 年 2 月 26 日 · DREAMER 解锁公告　<sup><a>〔34〕</a></sup><sup><a>〔22〕</a></sup></cite></blockquote><p>这次，句末的「确认」整个消失了。花帆的名字后面跟着「が」，她成为这句话明写的主语。ちーくゎーさー用了一个很日常的比喻，像是前七个人做了许多工作，最后由花帆盖章，把成果确定下来。这能解释为什么最后一位才叫梦想家。公告仍然没有给出一份更新清单，也没有交代究竟是谁授予她这项能力。<sup><a>〔22〕</a></sup></p><p>在活动记录里，的确有一次，花帆非得亲自给一个词下定义。</p><p>有个女孩看了 Starring Bloom，感动得想来帮忙，最后却写信说对不起。她从来没有觉得自己绽放过，怎么可能像花帆那样，让别人也绽放呢？她想知道，花开到底是一种什么样的心情。<span class=\"lineRef\">105 期 · 第 11 话 · Part 2 · L1070-1130</span></p><p>花帆花了三年时间，口口声声要让大家都做到这件事。真有人来问，她一时间竟然答不上来。她翻找自己的经历，挑不出唯一的一件。后来终于想通，那三年里，自己一次又一次地为喜欢的事着了迷，连时间怎么过去的都忘了。她给「花咲く」找到的答案是「夢中になること」。<span class=\"lineRef\">105 期 · 第 11 话 · Part 6 · L1242-1270</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L319-490</span></p><p>她把答案带上了舞台。唱完之后，花帆却觉得自己还是没能传达到。合唱部的びわこ急了。她告诉花帆，自己原本和两位朋友约好上同一所大学，继续三个人一起唱歌，偏偏只有她落榜。想到 Bloom Garden Party 会是三个人最后一次参加的合唱部活动，她一天比一天害怕。花帆说出那个答案时，她是真的感到获救了。求求你，别把我当时的心情也一起否定了。<span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L1835</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L587-649</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L740-768</span></p><p>到这一话末尾，花帆又改了一次说法。她想继续创造的，是一个让所有人「いつかきっと」都能绽放的舞台。多了一个「总有一天」。有人在台下听见她的一句话，当天就已足够。有人还需要很久。花帆终于给这两个人都留了时间。<span class=\"lineRef\">105 期 · 第 11 话 · Part 12 · L1172-1195</span></p><p>为「绽放」找到自己的解释，和替 LLS 下定义，发生在两种不同的材料里。把它们并排读，最值得带上船的问题也许是，倘若到了目的地，所有人都会幸福，那么谁来决定，每个人应该在哪一天抵达？</p></section>\n<section id=\"home\" class=\"chapter\"><div class=\"partLabel\">第四部　名为幸福的乐园</div><h2><span>13</span>买了单程票，还能回家吗？</h2><p>瑠璃乃给了旅客一张单程票。</p><p>请把这个细节留到旅程结束。因为飞船靠近目的地时，泉会告诉乘客，想回原来的世界也可以。后来，梢还会特意把这件事交给客人自己决定。</p><p>三个说法都能在日文里找到。如果只摘一张卡，很容易写出三种不同的宇宙。<a>大泽瑠璃乃 · 日文卡片记录 ↗</a> <a>桂城泉 · 日文卡片记录 ↗</a> <a>乙宗梢 · 日文卡片记录 ↗</a></p><div><figure><button></button><figcaption>大泽瑠璃乃 · ELIXIR</figcaption></figure><figure><button></button><figcaption>桂城泉 · REALIZER</figcaption></figure></div><p>先把时钟拨回第一次见到 ELIXIR 的时候。她主动自报家门，说自己是负责接待你的电子精灵，邀请你乘船去她的母星。还没说上几句话，幸福就和旅途拴在了一起。日文写的是「幸せへの片道切符」。把这几个字单独印在车票上，目的地一栏写的会是「幸福」。</p><p>她接着讲了一个很奇怪的烦恼。到了 Elysion，你以前吃过的苦、做过的努力，都会在那里得到回报。照理说，引路人该为此高兴。她却有点嫉妒那颗星。她自己也想替你做这件事。</p><p>于是飞船上有了一段很难在世界观年表上标注的时间。两个人吃饭，看网上的视频，不知什么时候一起在沙发上睡着了。等到她想问这一程休息得好不好，对方却反问她过得如何。她得先确定你开心，才肯承认自己开心。对方想的也一样。再问下去，谁也答不成，两个人干脆数着拍子一起开口。负责疗愈的精灵终于发现，自己也好好休息了一次。<a>大泽瑠璃乃 · 日文卡片记录 ↗</a></p><p>如果把每张卡压缩成「出发地、终点、到达条件」，这顿饭就会被删掉。可要回答花帆当时提出的问题，恰恰得留着它。等演出结束才来清点有谁实现了梦想，会漏掉很多在准备演出时就已经发生的事。瑠璃乃在靠岸以前，已经得到了她羡慕那颗星能给别人的东西。</p><h3>泉给乘客留了一点时间</h3><p>REALIZER 的开场颇像一个出过许多趟船的老手。她又等到了一位来客，安抚对方，答应什么问题都可以问。可问答之前先得上船，这里太冷。过了很久，到了最后一次提问，旅客才问 Elysion 有什么。</p><p>她说那里有你想要的一切。可以回原来的世界，也可能得到更大的幸福。要是你想要的恰好是陪你一路过来的这个人，那个愿望也有机会实现。回答完了，她把剩下的一点飞行时间留给乘客，好让对方想清楚自己究竟想要什么。<a>桂城泉 · 日文卡片记录 ↗</a></p><p>她自己呢？这趟航行并没有像她开头保证的那样平稳。两个人被故障追着跑，在长夜里交谈，在不落的白昼下唱歌。她提起的报酬只有一件。好久没有这么真切地感觉自己活着了。</p><p>于是，眼前至少有两个不同的问题。精灵接到的任务，要把来客送到哪里？来客到了那里，又可以去哪里？一张只负责去程的票，未必禁止持票人到了以后另选去处。也有可能，ELIXIR 从头到尾都在用一句浪漫的旅行广告招待乘客。她没有展示过一份银河交通规章供我们查阅。</p><aside><strong>对读时保留两个疑点</strong><p>不同卡中的「你」遇到了不同的精灵，旅途细节也有差别。下文把十一组入手与特训对白当作十一份观察记录来读，没有证据要求把它们剪成同一位旅客连乘十一班飞船的故事。电子精灵常被我们用成员的名字称呼，这也不自动等于本篇中的学园偶像已经进入电脑。</p><p>随段附的日文卡片链接指向日本玩家维护的 4L Wiki。核对时请看「入手時」「特訓時」两栏。中文按对白转述，数据库可另核卡号与技能。大三角三张的这两栏标有「ボイスなし」，本文不把这些文字当成听过的录音。</p></aside></section>\n<section id=\"crew\" class=\"chapter\"><h2><span>14</span>船开反了的那些日子</h2><p>塞拉斯的船一出发就走错了方向。</p><p>这位叫 FUTURE 的精灵刚刚诞生，和第一次当旅客的你一起翻说明书。名字那么有把握，实际的航行却让人对前途忧心忡忡。她下一次向你提起这场事故，已经可以笑着回忆了。绕路期间，两个人居然熟到了每天各写一首歌送给对方的地步。<a>塞拉斯 · 日文卡片记录 ↗</a></p><div><figure><button></button><figcaption>塞拉斯 · FUTURE</figcaption></figure><figure><button></button><figcaption>村野沙耶香 · TERMINAL</figcaption></figure></div><p>假如当时有人替他们把方向纠正过来，少航行一天，会少两首歌。这是读者算的一笔账。卡片没写飞了几天，更没告诉我们这些歌叫什么。它留下了一种衡量时间的方法。旅客原本只等着看终点那颗星，后来每天醒来都有一首新歌可以期待，也有一首歌要准备。</p><p>换到 TERMINAL 的船上，待遇完全不同。沙耶香早早做过功课。她知道人类常常误入银河网络，知道漂流太久可能被故障吞没，还准备好了保护、疗愈和应敌的一整套办法。到了特训那一栏，她担心的却是自己问得太勤，会不会给人添了麻烦。妹妹就常嫌她管太多。等到了 Elysion，真把妹妹介绍给你，你要是也跟着她一道操心，妹妹岂不要觉得又多了一个姐姐？<a>村野沙耶香 · 日文卡片记录 ↗</a></p><p>这样一来，关于精灵的「世代」有了一条可以查证的线索。沙耶香说自己的妹妹比她晚一代，也许此刻正带着某个人赶路。要判断妹妹是谁，可以去读另一艘船上的自述。</p><h3>能一起做饭，也能一起迎敌</h3><div><figure><button></button><figcaption>徒町小铃 · DEVICE</figcaption></figure><figure><button></button><figcaption>安养寺姬芽 · DESTROYER</figcaption></figure></div><p>DEVICE 会牵起迷路者的手。她说，给一个人安排的精灵，应当是和这个人最合得来的那一位。接着她有点不好意思地承认，和姐姐或别的精灵相比，自己没有什么特别出众的本领。等到路快走完，她看见了相似的另一面。</p><p>这位来客也说不上什么事情最拿手。可要做饭，来客能过来帮忙。遇到故障，来客居然也能参战，寻常的迷路者很少办得到。小铃终于有机会从旁边看一看，像自己这样什么都能做一点的人，作为搭档到底有多可靠。她在第一次见面时拿来道歉的事，后来可以拿来夸自己了。<a>徒町小铃 · 日文卡片记录 ↗</a></p><p>姐姐和妹妹、照顾人和担心被照顾得太多，放在一起很像读者熟悉的两个人。可是这两段文字里，双方都没有在说到姐妹时念出对方的代号。我们能把她们并排读，也应当给这层指认留下余地。</p><p>姬芽对分配搭档这件事的口气更谨慎。她听说相遇的双方很合得来，把这当作一种流传下来的说法。她希望传说是真的，因为自己在船上玩得实在太开心，有点害怕兴奋的从头到尾只有她一个。<a>安养寺姬芽 · 日文卡片记录 ↗</a></p><p>好在旅客也玩得高兴。船上的按键多得很，按下去就有东西发射。两个人一路打掉故障，救过许多精灵和旅客。眼看那颗可以给人回报的星球越来越近，DESTROYER 开始惦记奖杯。由她自己说来，拿到奖励最让人快活的地方，是知道那是自己赢回来的。</p><p>这给「所有努力都会有回报」添了一个条件。如果把奖杯直接发到刚上船的姬芽手里，她大概会错过最开心的部分。读到这里，我们已经能理解，为什么有一位分析者会被游戏里一个负号绊住。</p><h3>把十一张卡摆在一起，负号翻了过来</h3><p>2025 年 6 月 3 日，サトツ手上能细读的还是先开放的姬芽。他注意到，叫作乐园的特殊演出把 AP 恢复速度压得极低。他给出两种读法。一种是愿望得到回报，人便停下来了。另一种更不安，莫非压根就到不了目的地？他把后一条往故障的方向引申时，明说其中也有自己的喜好。<sup><a>〔28〕</a></sup></p><p>现在可以多验一步。把游戏表里的十一张卡选到同一个技能等级，只看特殊演出。AP 是发动技能要花的点数，表里写的是恢复速度的增减。每张卡还有别的效果。若只看名称，容易把后来的三个「re:」理解成对同一招的沿用。</p><div><table><caption>R2606100　／　特殊演出 · Lv.14</caption><thead><tr><th>成员 · 技能编号</th><th>AP 恢复速度</th><th>同一技能的其他效果</th></tr></thead><tbody><tr><th><a>日野下花帆</a><small>Elysion · 1031803114</small></th><td>−9999%</td><td>通过技能心获得效果取得的数量 +9999%</td></tr><tr><th><a>村野沙耶香</a><small>Elysion · 1032803114</small></th><td>−9999%</td><td>每秒 Voltage +9999 点</td></tr><tr><th><a>大泽瑠璃乃</a><small>Elysion · 1033803114</small></th><td>−9999%</td><td>每秒恢复 Mental 上限的 99%</td></tr><tr><th><a>百生吟子</a><small>Elysion · 1041802114</small></th><td>−9999%</td><td>手牌上限 +99 张</td></tr><tr><th><a>徒町小铃</a><small>Elysion · 1042802114</small></th><td>−9999%</td><td>抵消相当于 Mental 最大值 9999% 的自然减少</td></tr><tr><th><a>安养寺姬芽</a><small>Elysion · 1043802114</small></th><td>−9999%</td><td>节拍心出现数量 +99</td></tr><tr><th><a>桂城泉</a><small>Elysion · 1051801114</small></th><td>−9999%</td><td>抵消相当于 Mental 最大值 9999% 的直接伤害</td></tr><tr><th><a>塞拉斯</a><small>Elysion · 1052801114</small></th><td>−9999%</td><td>气氛为 Happy 或 Mellow 时，气氛值 +99</td></tr><tr><th><a>乙宗梢</a><small>re:Elysion · 1021803114</small></th><td>+9999%</td><td>AP 上限 +999，Voltage 等级上限 −999，Mental 上限 −99%</td></tr><tr><th><a>夕雾缀理</a><small>re:Elysion · 1022803114</small></th><td>+9999%</td><td>Voltage 等级上限 +9999，AP 上限 −99，Mental 上限 −99%</td></tr><tr><th><a>藤岛慈</a><small>re:Elysion · 1023803114</small></th><td>+9999%</td><td>Mental 上限 +9999，AP 上限 −99，Voltage 等级上限 −999</td></tr></tbody></table><p>列出技能描述的标称数值，不代表实战结算。点名字可查日文卡页，<a>表名与核对办法见附录</a>。</p></div><p>八张卡都扣掉恢复速度，同时各自给另一件事以极大的便利。后来三张恰好把那个负号换成正号，代价变成大幅压低另外两项上限。尤其值得留意，最先那八张卡仍然留在表里。读者现在可以同时检查两个方向，正反两种设计并存。这比单独看到一个「re:」多了一层可核实的联系。</p><p>但表里写的是舞台上的数值。它没有告诉我们时间因此顺流或倒流。若把前一种设计读成「到不了」，还得解释后续的吟子和花帆为何能指出前方的星球。发布得早的假说可以让我们看见当时缺了哪块拼图。新卡出来以后，原来的问题也该跟着改。</p></section>\n<section id=\"return\" class=\"chapter\"><h2><span>15</span>到了以后，还愿意和我走吗？</h2><p>吟子不太擅长笑。刚把人从电子世界冰冷的海里救起来，她就遇上了一位不大愿意听话的旅客。连身份都不清楚，怎么能信你？她只好解释自己名叫 ARCHITECTURE，为了寻找和保护来访者才被造了出来。还有别的功能吗？好像没有了。<a>百生吟子 · 日文卡片记录 ↗</a></p><div><figure><button></button><figcaption>百生吟子 · ARCHITECTURE</figcaption></figure><figure><button></button><figcaption>日野下花帆 · DREAMER</figcaption></figure></div><p>后来是她自己指给对方看那颗最明亮的蓝星。她记得好多擅长让人开心的姐妹，点名提到 DREAMER、FUTURE 和 REALIZER。她觉得自己做不来，可旅客偏说和她一路过来很开心。她笑了。</p><p>同行之初，是来访者在盘问她，凭什么相信一个陌生人。同行之末，她把选择交还给对方。如果你想，我们可以一直待在一起。那我合不合你的心意呢？</p><p>这也解释了为什么要逐人去读。只看沙耶香和小铃，我们还得猜哪两位是姐妹。到了吟子这里，精灵们确实会在彼此的故事里直呼代号。只听姬芽说报偿，乐园像发奖的地方。再听一次吟子，愿望可能小到只想确定自己是不是一位好旅伴。</p><h3>花帆先问了一件小事</h3><p>DREAMER 在出发时说，电子世界又冷又危险，自己得尽快把你送到安全的地方。她随后兴高采烈介绍起专用飞船，两个人要去星海大冒险。被来客看出她自己也很兴奋，她才坦白承认。她答应努力让这趟漫长的二人旅行不至于无聊。<a>日野下花帆 · 日文卡片记录 ↗</a></p><p>到了可以看见母星的距离，她急着核对的还是那个承诺。</p><blockquote><span>つまんなくなかった？</span><p>路上没有觉得无聊吧？</p><cite>花帆 · Oracle Étude 特训　<a>日野下花帆 · 日文卡片记录 ↗</a></cite></blockquote><p>为什么偏偏挑这么平常的一句？在 105 期第 11 话，花帆向吟子回忆自己住院的日子，形容那段时间最先用到的也是这个词。有人陪着玩的时候她很开心，读书也能读得入迷。令她难过的是想做点什么，却什么也做不了。她看见别人的梦够不着时，常常会想起那时的自己。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L1114-1206</span></p><p>说到这里，花帆怀疑，自己那么想让人绽放，归根到底都是为了自己。吟子说，您也太贪心了。两年来，我变了，我被您救了。这份心情，连花帆前辈也不给，这是我珍贵的花束。说完还郑重报上落款，日野下花帆的后辈，百生吟子。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L1201-1206</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L1319-1382</span></p><p>卡片没说精灵记得病房。两段故事里倒都有件花帆自己回答不了的事。和我一起过的这些日子，你过得怎么样？这一次，旅客告诉她，因为是一起走的，所以很开心。她高兴得在自称里冒出了「花帆」这个名字。</p><p>她这才解释，来到电子世界以前和以后的一切，将在那颗星上得到回报。她也听说那里和人们所谓的天堂相同，说到「天国」时还带着疑问。愿望说到最后，语气愈发试探。也许，只要你愿意，接下来还可以一直与她在一起。她问的是，你想在这里做一个怎样的梦。<a>日野下花帆 · 日文卡片记录 ↗</a></p><h3>风暴过后，三位前辈各自看见了什么</h3><div><figure><button></button><figcaption>乙宗梢 · UNION</figcaption></figure><figure><button></button><figcaption>夕雾缀理 · CLOUD</figcaption></figure><figure><button></button><figcaption>藤岛慈 · AXIS</figcaption></figure></div><p>梢的船队号称全银河最大。可 UNION 一登场，偏偏遇上观测以来最猛烈的宇宙风暴。仪器大半失灵，联络不上 CLOUD 和 AXIS。她还是能让乘客放心坐好，想喝红茶随时可以准备。等风暴过去，天地像拂去了噪声一样清透。她把功劳归给那些令她骄傲的妹妹们。<a>乙宗梢 · 日文卡片记录 ↗</a></p><p>还记得部室里的茶具吗？梢喝过花帆泡的茶，答应把茶壶和茶杯留在部室。花帆高兴得要把它们供起来，天天搂着睡。梢只好再提醒一次，拿来用啊。下一回，是你泡给大家喝。<span class=\"lineRef\">104 期 · 第 13 话 · Part 11 · L101-454</span></p><p>此刻在船上，仪器坏了，梢手上还有一件可以做的事。她仍然知道怎样招待一个坐立不安的客人。我们可以凭一杯茶认出梢，却不能凭一杯茶认定这艘船从部室出发。</p><p>缀理在意的是有人听得懂她。CLOUD 说乐园近来越发美了，到了那里，大家会在光辉中逐渐合而为一。她早就体验过类似的事情。她对别的精灵和妹妹们说话，经常见到一脸茫然的表情。和这个人却能聊，能一起唱，也能什么都不做地漂着。像一个人那样合拍，还能以两个人的身份互相看着。最后这半句，很难用「所有人的意识融成一体」解释干净。<a>夕雾缀理 · 日文卡片记录 ↗</a></p><p>慈忙着想去哪里绕路。世界最近大变了样，有许多星球值得去玩，她赶快改口说是去调查。等 AXIS 做起导游，向右手边介绍永远闪耀的巨星，这一路的意外险些够写一本游记。她一边摆出大忙人的样子向乘客道别，一边悄悄加上一个条件。要是你希望，也可以一直在一起。旅客说根本不用考虑，慈惊讶得连话都没说完。卡片恰好停在答案就要揭晓的地方。<a>藤岛慈 · 日文卡片记录 ↗</a></p><p>再回到梢的船上。她郑重宣布护送任务完成，由客人自己决定留下还是回家。说完公事，才肯说自己的愿望。若能多留一会儿，妹妹们应该会很高兴。嗯，她自己也会。</p><aside><strong>到这里，LLS 与 Elysion 能连到哪一步？</strong><p>公告给出花帆对 LLS 的「定义」与 Oracle Étude 随之发生的变化。日文卡片给出电子世界里可以前往的母星。游戏数据把 Elysion 和 re:Elysion 写进两组卡的特殊演出名。三者靠同一个卡系列联系起来。<sup><a>〔34〕</a></sup><sup><a>〔35〕</a></sup><sup><a>〔36〕</a></sup></p><p>我们还不知道由谁创造了这颗星，系统与星球之间有无管理关系，也不能把星球直接等同于 LLS。看得见母星，护送的任务完成了，旅客愿意留下来，这三件事在卡片里各有各的时刻。几位精灵把最后一个问题留给了旅客。到了以后，还愿不愿意在一起？</p></aside><p>现在可以翻到这组三人卡的另一个字段了。刚刚还在商量能不能多留一会儿的三个人，为什么各自带着一位远道而来的贤士的名字？</p></section>\n<section id=\"magi\" class=\"chapter\"><div class=\"partLabel\">第五部　循星而来的三个人</div><h2><span>16</span>三位前辈各自带来了什么</h2><p>把梢、缀理、慈的卡放回一起，先遮住名字。翻到「特性」一栏，三段日文从同一句话开始。</p><blockquote><span>ドローされない。</span><p>不会被抽到。</p><cite>Oracle Étude · 乙宗梢、夕雾缀理、藤岛慈　<a>乙宗梢 · 日文卡片记录 ↗</a>　<a>夕雾缀理 · 日文卡片记录 ↗</a>　<a>藤岛慈 · 日文卡片记录 ↗</a></cite></blockquote><p>这可真奇怪。我们等了这么久，终于等到三位前辈重新出现。拿到她们的卡，第一眼却读到这样一行字。紧接着，说明又花了好大篇幅写，假如她已经在你手中，会发生什么。</p><p>先把触发的困难放在一边。三张卡都写着，手里有这张卡时，收集九颗心，就有一份东西交给你。梢送来发动技能所需的行动点，缀理把舞台的热度推高，慈帮忙恢复精神。每人都在其中一项上给得格外慷慨，另外两项却要付出代价。现在把名字揭开。</p><div><small>特性名与效果摘记　／　括号内为游戏 CardSkills 编号</small><div>梢　MELCHIOR　恢复 99 AP（3021803001）</div><div>缀理　BALTHASAR　增加 9999 点 Voltage（3022803001）</div><div>慈　CASPER　回复上限 999% 的 Mental（3023803001）</div><small>三者还会产生技能心，慈另有手牌重洗。这里只列各人突出的增益，数值为技能说明值。按 R2606100 的 CardDatas.AttributeId 查 CardSkillSeries，再查 CardSkills.Description。此处与上文的特殊演出 re:Elysion 分属不同栏位。</small></div><p>日文 4L Wiki 在梢的卡片页，认出了另外两个名字和 MELCHIOR 放在一起时的意思。异兽UglyBill 在三人登场次日发表的考据，也从这三个名字展开。她们凑齐了西方传统里循星而来的东方三博士，又称三贤士。<sup><a>〔37〕</a></sup><sup><a>〔38〕</a></sup></p><p><strong>游戏里确实有三个人、三个名字、三种不同的赠予。</strong>到了这里，先别急着给三位前辈分礼物。要回答她们为什么各自拿到这个名字，有两本书得分开翻。</p><h3>一段记载来访者，一段记载他们的长相</h3><p>《马太福音》第二章写，几位来自东方的贤士看见星，动身寻访新生的王。他们见到孩子和母亲，打开宝盒，送上黄金、乳香、没药。后来他们在梦中得到警示，改走另一条路回乡。故事说了三样礼物，来客有几人、各叫什么、哪份是谁送的，经文都没有交代。<sup><a>〔39〕</a></sup></p><p>异兽引用的另一份文字《Collectanea et Flores》，通常归在伪比德名下。这份文字才把人、长相与礼物一一配上。拉丁文的出场顺序是梅尔基奥尔、卡斯帕、巴尔塔萨。下面依照莲之空的卡号重新排一次。礼物的宗教含义据这份文献，通往三个女孩的联想来自异兽。我们再沿着每条线，回日文活动记录里找一场能检验它的戏。<sup><a>〔40〕</a></sup><sup><a>〔38〕</a></sup></p><h3>梢　／　MELCHIOR　把王冠给谁</h3><p>梅尔基奥尔白发长须，是位老人。他以黄金向眼前的孩子致敬，承认对方的王权。异兽把这份金色的礼物联到了梢的目标，赢得 LoveLive 的冠军。<sup><a>〔40〕</a></sup><sup><a>〔38〕</a></sup></p><p>梢亲口向花帆说出这个目标时，自己也愣了一下。她已经很久没有提起了。去年这时候，她还会拉着连 LoveLive 是什么都不知道的缀理，兴致勃勃地把比赛视频放给她看，一直看到早上。如今，梢最想带去那个地方的人，居然记得她自己都久未提起的梦想。<span class=\"lineRef\">103 期 · 第 8 话 · Part 5 · L1494-1565</span></p><p>问题偏偏出在缀理还记得。她问清楚来挖角的学校有多强，算出梢从那里出发离冠军更近。梢听着却仿佛好友在赶自己走。后来和花帆说起去年，梢担心当时的自己可能亲手断送了缀理飞跃的机会。<span class=\"lineRef\">103 期 · 第 8 话 · Part 4 · L1315-1447</span><span class=\"lineRef\">103 期 · 第 8 话 · Part 5 · L1565-1648</span></p><p>若照献礼的方向细看，拿着黄金的贤士把黄金交给了别人。这场戏里，最像在替对方捧来王冠的，反倒是缀理。等梢再来找她，终于说出拒绝邀请的理由。梢舍不得离开伙伴，想跟大家一起在这里实现梦想。异兽的联想帮我们找到梢长久的愿望。这一场谈话让我们听见，心愿在人和人之间传过一遍，梢说起它时，已经要用到「我们」。<span class=\"lineRef\">103 期 · 第 8 话 · Part 6 · L252-372</span></p><h3>缀理　／　BALTHASAR　鸟笼也有温暖的时候</h3><p>巴尔塔萨肤色较深，蓄着一脸浓须。他带来用于安葬的没药，预示孩子将来要经历的死亡。异兽取了受难的意思，想到缀理的鸟笼。这个比喻是否贴切，要看我们停在哪一年。<sup><a>〔40〕</a></sup><sup><a>〔41〕</a></sup><sup><a>〔38〕</a></sup></p><p>从两人最早的<a>《AWOKE》</a>一路看到沙耶香升上三年级，曾经总想弄懂缀理的人，如今要自己选一条路了。缀理提醒她，害怕让前辈或姐姐失望的时候，可以不考虑她们的期待。她说沙耶香也飞出了鸟笼。那个「也」字，让两个人短暂地站在了同一个位置。<span class=\"lineRef\">105 期 · 第 7 话 · Part 7 · L2618-2669</span></p><p>到了毕业季，小铃和沙耶香听到另一种说法。大学有大学的鸟笼，关东煮店也有自己的鸟笼。缀理说，寂寞了，就去人家的屋檐下坐坐，大家都热情地迎她进去。手里的指南针终于有了新的用法，可以领她从一只鸟笼旅行到下一只。<span class=\"lineRef\">105 期 · 第 12 话 · Part 3 · L1033-1129</span></p><p>沙耶香接着问「今の鳥籠の居心地は。」如今那只鸟笼，住得舒服吗？缀理说，各有各的好。虽然你和小铃都不在，我也还过得下去。现在也有许多好心人照顾我。<span class=\"lineRef\">105 期 · 第 12 话 · Part 3 · L1129-1173</span></p><p>假如把鸟笼的意思钉死在苦难上，沙耶香这句体贴的问候就变得很难理解。三组礼物里，我对这一组的解释保留最多。</p><h3>慈　／　CASPER　全世界与电话那一端</h3><p>拉丁文里拼作 Caspar 的青年面颊红润，还没长胡子。他献上乳香，敬拜眼前的孩子。由礼拜到倾慕，再想到慈要让全世界为她着迷，这是异兽在两种语境之间架起的桥。<sup><a>〔40〕</a></sup><sup><a>〔38〕</a></sup></p><p>慈说自己早就玩腻了学园偶像，瑠璃乃却记得那通电话。电话里的慈快活得藏不住，刚向她宣布自己下一步要让全世界着迷，马上又催了一句，瑠璃乃也快点来莲之空呀。<span class=\"lineRef\">103 期 · 第 10 话 · Part 6 · L1175-1244</span></p><p>终于站在同一座舞台上，瑠璃乃谢谢慈能来，慈却把这声谢谢还给了她。赶来这里的人明明是瑠璃乃。<span class=\"lineRef\">103 期 · 第 10 话 · Part 8 · L1063-1127</span></p><blockquote><span>来てくれたのは、るりちゃんだよ。</span><p>是你来到我身边的呀，瑠璃乃。</p><cite>藤岛慈　<span class=\"lineRef\">103 期 · 第 10 话 · Part 8 · L1082-1102</span></cite></blockquote><p>回去听<a>《ド！ド！ド！》</a>时，不妨记住这一来一回。台下一整个世界都可以为慈着迷，电话另一头的人却还有一个只有她能去的位置。慈把那个大大的梦想又说了一遍，开头多出了「ふたりで」，我们两个一起。</p><details><summary>年龄、生日与另一组完全相同的拼法</summary><p>梢生日在 6 月 15 日，缀理在 11 月 17 日，慈在 12 月 20 日。三人同属 102 期，若按通常的同学年入学年龄排列，恰好是梢年长、慈最小。用人生三阶段的读法，可以把蓄须的巴尔塔萨放在两人中间。拉丁文对他的确切岁数只字未提。剑桥菲茨威廉博物馆介绍的另一种图像传统，恰好把卡斯帕画成长者，把梅尔基奥尔画得年轻。用生日验证角色分配，结果取决于先选哪一种传统。<sup><a>〔42〕</a></sup><sup><a>〔43〕</a></sup><sup><a>〔44〕</a></sup><sup><a>〔45〕</a></sup><sup><a>〔46〕</a></sup><sup><a>〔47〕</a></sup></p><p>再看拼写。《新世纪福音战士》剧场版场刊英译列出的三台 MAGI 计算机，依次为 MELCHIOR-1、BALTHASAR-2、CASPER-3。连最后的 E 都与游戏一致。这是档案馆补充的平行材料。拼法相合值得记录，直接致敬尚待制作方说明。由此把赤木直子作为科学家、母亲、女性的三面逐个套给大三角，就更难找到依据了。<sup><a>〔48〕</a></sup></p></details></section>\n<section id=\"star\" class=\"chapter\"><h2><span>17</span>花帆还需要独自留到最后吗</h2><p>现在可以翻到花帆那一页了。</p><div><figure><button></button><figcaption>日野下花帆 · DREAMER</figcaption></figure></div><p>2026 年 2 月，花帆的特性已经叫 Supernova。超新星。那时人们还没有在公告里读到三位贤士的名字。站在当时，最让人惦记的恐怕是另一个数字。<sup><a>〔34〕</a></sup><sup><a>〔49〕</a></sup><sup><a>〔35〕</a></sup></p><h3>二月，卡组里只剩下她</h3><p>日文 4L Wiki 在花帆页保留了 6 月 3 日改版前的说明。抽到这张卡，行动点、热度点数、精神三项清零。要得到后半段的效果，得想办法让整个卡组只剩下一张卡，在这时发动她的技能。随后，行动点、热度等级和精神变为无限，花帆这张卡也从卡组中除外。<sup><a>〔49〕</a></sup></p><p>把那一幕想慢一点。满桌的伙伴一个个离开，直到只剩花帆。她终于能把那些数值点亮到再也不会耗尽，自己也离场了。台上还有无限的力量，手里却连下一张可以打出的卡都没有。</p><p>2 月 27 日，署名「AI解析から見るDOLLCHESTRA考察」的日文作者在 note 上，已经把这种孤身一人的状态读成整场故事的终幕。作者设想，有一天，当屏幕另一边的连接即将断开，最后一瞬的光会送来访者去往更远的未来。可以不同意这个推测，但它抓住了当时玩家确实面对的那个「一」。<sup><a>〔50〕</a></sup></p><h3>六月，还是 Supernova</h3><p>同一张卡，日文 Wiki 在新旧文本之间画了一道线。拿游戏表对照，6 月版本的条件只用了很短的几个字。<sup><a>〔49〕</a></sup></p><div><small>日野下花帆　／　Supernova　／　触发时的卡组张数</small><div>旧　デッキ枚数が1枚</div><div>新　デッキ枚数が5枚</div><small>旧值据日文 Wiki 的更新前条目和二月读后记。新值核对本机 R2606100，CardSkills 3031803001。这里数整个卡组，不能按此刻看得见的手牌张数来算。</small></div><p>抽到她的代价也变了，改为本场 AP 恢复速度降低 55%。使用时卡组恰好五张，她仍会让三项数值变为无限，自己仍会离开。单看这一条效果，扣掉她这张，算术上还留着四张。第一次看旧说明时那个令人心惊的场面，已经不再是触发这道光的必要条件。<sup><a>〔49〕</a></sup></p><p>把这一条跟前面三份礼物并排读。梢、缀理、慈各自特别偏向一个方向，花帆改动的三项正好又是这三类。缀理给的是热度<strong>点数</strong>，花帆改变的是热度<strong>等级</strong>，具体写法有别。三个方向都对上了，游戏却没规定那四张一定要有谁。常用的三种资源，本也可能自然地出现在许多技能里。<sup><a>〔37〕</a></sup><sup><a>〔49〕</a></sup></p><aside><strong>档案馆对读　／　空位留给谁</strong><p>若把二月的花帆读成最后一个关灯的人，六月便多了一种读法。她把舞台交出去以后，场上还留着能往下唱的人。我喜欢的正是那四个位置没有写名字。把其中三个填上梢、缀理和慈，再去猜余下那一位是谁，反而给游戏添了一道它没有要求的谜题。</p></aside><h3>引路的人，也曾站在原地</h3><p>三位贤士循星而行，刚好有个女孩的特性叫超新星。把她读作伯利恒之星，是异兽UglyBill 六月文章里最动人的一笔。卡片里搭上花帆的船的是来访者。在异兽的解释里，跟着她走的却是梢、缀理和慈。<sup><a>〔38〕</a></sup><a>日野下花帆 · 日文卡片记录 ↗</a></p><p>还记得最初那个春天，梢请花帆跟着吉他从头跳一遍吗？把那场戏再往后放几秒钟。花帆很紧张，抢先声明，就算我跳得很奇怪，前辈也不许笑。梢笑着答应了。花帆立刻抓住她，刚才你是不是笑了？这下轮到梢结巴起来，说自己只是觉得开心。那天稍晚些时候，花帆发现，自己居然也过得很开心。<span class=\"lineRef\">103 期 · 第 1 话 · Part 4 · L966-1086</span></p><p>后来花帆在毕业相册里给未来的照片留出一页。再读三位前辈听完提议后的反应，会发现她们各自在想不同的事。梢叹气，明明想好好道个别的。缀理看着花帆，觉得她从初见起一点没变，偏又长得这么大了。慈试着念了一遍，毕业以后也能当学园偶像啊。<span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L1036-1128</span></p><p>写到这里，我才觉得「引路」这个词落到了实处。当年梢让花帆先跳几步，成不成为学园偶像，可以等跳过之后再想。后来花帆请梢先留一页，毕业以后能怎样见面，可以一起慢慢想。两次邀请都小到对方能在眼前答应，又大到足以改变对方往后许多日子的安排。</p><details><summary>天文学注记　／　伯利恒之星能确定为超新星吗？</summary><p>异兽援引 F. J. Tipler 关于仙女座星系一次超新星爆发的假说，并把<a>《フュージョンクラスト》</a>里的沃尔夫–拉叶星意象、卡片特性名称的变化与宇宙风暴连起来。格林尼治皇家博物馆还列出行星会合、新星等其他解释。文献中的星究竟对应何种天象，没有公认答案。即便接受超新星这一读法，也还得补上另一份独立的证据，才能认定歌、卡片和活动记录描写了同一次事件。<sup><a>〔38〕</a></sup><sup><a>〔51〕</a></sup><sup><a>〔52〕</a></sup></p></details></section>\n<section id=\"voyage\" class=\"chapter\"><h2><span>18</span>被星领到目的地以后</h2><p>贤士们的故事容易在献上礼物时结束。再往下读一节，他们还做了另一件事。贤士们避开原路，回家了。<sup><a>〔39〕</a></sup></p><p>把这一节挨着梢的卡片读，会注意到她宣布护送任务结束，交代完旅客可以住在乐园也可以回去，才补上一句「ただ、ひとつだけ」，只是，还有一件事。上一次读到这里，最引人注意的是梢舍不得旅伴。这回我更在意她说话的顺序。先得把回家的路摆在那个人眼前，她才好意思说出自己的那点私心。<a>乙宗梢 · 日文卡片记录 ↗</a></p><h3>有三段航行，很容易记成一段</h3><p>异兽UglyBill 在第二篇文章里从 Elysion 这个名字想到了荷马的《奥德赛》。把史诗翻到第四卷，有个极容易看岔的地方。海神普洛透斯先说一个男人困在海岛，想回家又没有船。下一句便提到有个人将被众神送去世界尽头的乐土。前后两句话紧紧挨着，中间却换了人。<sup><a>〔53〕</a></sup><sup><a>〔54〕</a></sup></p><p>想回家的是奥德修斯。得到乐土预言的是正在听故事的墨涅拉奥斯。再到第五卷，卡吕普索确实劝奥德修斯留下，愿意许他永生。那座岛和前一卷的乐土仍是两处地方。奥德修斯清楚回家的路还会吃很多苦，还是想走。<sup><a>〔54〕</a></sup><sup><a>〔55〕</a></sup></p><p>第三段来自我们手里的卡。来访者真的抵达了名叫 Elysion 的地方，又得到了选择留下或回去的权利。它像从史诗里两个人的故事各取了一半，把抵达与返乡都放进同一个人的未来。这样的对读能解释为什么梢那句挽留格外动人。至于编剧案头是否真放过荷马，卡片没有告诉我们。</p><div><figure><button></button><figcaption>乙宗梢 · 輪廻の銀河へ</figcaption></figure><figure><button></button><figcaption>夕雾缀理 · 福音の銀河へ</figcaption></figure><figure><button></button><figcaption>藤岛慈 · 久遠の銀河へ</figcaption></figure></div><details><summary>异兽的延伸考据　／　瑠璃乃的灵药、三张银河卡与八重天</summary><p>《奥德赛》第十卷里，神使赫尔墨斯交给奥德修斯一株药草，让他能够面对喀耳刻。英译本在这里采用罗马名 Mercury，药草叫 moly。异兽由瑠璃乃的代号 ELIXIR 想到灵药，又从神使转向赫尔墨斯主义中的「三重伟大者」。两种药物的名称不同，从这里开始走的是作者联想的路。<sup><a>〔56〕</a></sup><sup><a>〔53〕</a></sup></p><p>看上面三张银河卡的名字。异兽尝试把梢的「輪廻」配给炼金术，缀理的「福音」配给神通术，慈的「久遠」配给占星术。再往外，七层行星天与一层恒星天，恰可容纳 105 期的八人。他还把向内流溢的「太一」比作 LLS。人数能对上，哪位成员该站在哪一层、为什么非得是她，这条解释仍然没有给出可以逐个检验的答案。<sup><a>〔26〕</a></sup><sup><a>〔53〕</a></sup></p></details><details><summary>异兽的延伸考据　／　为什么三份礼物也能读成炼金术</summary><p>为把贤士、乐土与灵药放进同一幅图景，异兽追溯了 Magi 与祭司、观星传统的关联，又梳理菲奇诺关于古代智慧如何流传的说法。他介绍一种后起的象征读法，把没药、乳香、黄金依次读作净化、提升、结晶。这里的三阶段来自他讨论的神秘主义传统，《马太福音》没有这组解释。<sup><a>〔38〕</a></sup><sup><a>〔39〕</a></sup></p><p>还有三角结、星球上的光环和卡巴拉生命之树。异兽试着把「王冠、智慧、理解」配给早年的梢、慈和缀理，自己也提醒过这部分可能解读过头。看到三张卡的共同图案，可以认出她们属于同一组。要从图案推回每个女孩缺什么，或者断定 103 期的世界树就是这棵树，仍然缺少独立的线索。<sup><a>〔38〕</a></sup></p></details><p>若三位前辈的使命只是把人送到幸福的终点，任务完成，故事也就可以结束。偏偏梢在说完「到此为止」之后，又向旅客要了一点时间。她想要的那一点，究竟从哪里来？回到莲之空，这个问题已经等了我们很久。</p></section>\n<section id=\"time\" class=\"chapter\"><div class=\"partLabel\">第六部　花帆究竟改变了什么？</div><h2><span>19</span>如果明天还想见她</h2><p>在谈这六种解释之前，想请读者先选一个时刻。</p><p>花帆在车上第一次遇到沙耶香。梢拉起花帆的手。九个人唱完一首舍不得结束的歌。又或者，是偶然点开一场配信，屏幕上那个人读到了你写的字。</p><p>明天还想见她。这里的「她」，究竟是你已经知道会上车、会伸手、会念那条留言的她，还是经过了今天、明天会说什么谁也不知道的她？</p><p>两种想法都很自然。麻烦在于，我们常常拿其中一种愿望的证据，替另一种愿望作担保。下面六种读法便从这里分开。有的试图解释游戏里发生过什么，有的在问作品还能怎样继续，有的只想知道人能做点什么。它们可以同时成立，也各自有会被难住的地方。</p><div><a>世界轮回</a><a>暂停时间</a><a>平行世界</a><a>毁灭与重建</a><a>观测与记忆</a><a>现实中的重逢</a></div><h3>一　回到四月，还能记住上一个春天吗？</h3><p>把沙漏翻过来，落下去的沙又能从头数一次。这个想象早于 Oracle Étude。2023 年的日文论坛已经有人拿世界树和记忆来谈时间跳跃。异兽UglyBill 的第一篇把它同传统曲、卡名与《ラブライブ！flowers*》漫画连到了一起。按他展示的分镜，花帆在梦里认得一支当时尚未凑齐的六人队伍。倘若有某种东西穿过了两次春天，梦确实很适合收留它。<sup><a>〔25〕</a></sup><sup><a>〔18〕</a></sup></p><p>这条说法吸引我的地方，是它能让看过第一次告别的人，带着对结局的记忆再看一遍初遇。可读者确实能这样做，花帆能不能，证据要另找。一个从来没见过的场景先出现在梦里，故事可以把它写成预感，漫画也能借它向读者介绍日后的阵容。若要把「预见」推进到「记得」，最好能找到一件只在上一轮发生、这一轮已经改变的具体往事，再看谁能说出改变前的细节。</p><p>第 9 话给这件事出了很难的一道题。有人当面问花帆，跟你连上了，时间能倒回来吗？她答不行。作为系统外部的猜测，轮回当然还有藏身之地。作为花帆开给眼前这个人的承诺，倒转时间已经被她本人排除了。<span class=\"lineRef\">105 期 · 第 9 话 · Part 7 · L807-829</span></p><h3>二　明天到了，她还可以是三年级吗？</h3><p>「海螺小姐时空」这个比方处理的是年龄。今天发生的趣事还可以被记得，日历上的活动还可以继续办，人物却长久地留在同一年级。异兽在 2025 年 6 月写下这个设想时，103 期还要面对自己的毕业。他也提醒过读者，停下时钟和重来一次，都会动摇莲之空与现实一起往前走的特点。<sup><a>〔18〕</a></sup></p><p>2026 年 4 月 12 日，ジャガー记录了另一种更短暂的停顿感。间章的节目安排、成员介绍页的在校生分类，还有当时迟迟不见的毕业公演消息，让他猜测时钟可能停在日期变更之前，等 106 期启动才再往前走。把日期写在作者身边很重要。一个人在四月看到的空白，到了后来，可能已经填上了字。<sup><a>〔57〕</a></sup></p><p>现在可以查到题为「103期卒業公演」的官方公演页，活动记录里，花帆也明白地向 106 期的社团交棒。前一条能更新四月那份观察，后一条更直接地证明剧情承认换届。这些材料仍然不能单独回答所有媒介此后会以什么速度推进。短暂的叙事停顿，和人物从此不再长大，所需的证据相差很远。<sup><a>〔58〕</a></sup><span class=\"lineRef\">105 期 · 第 12 话 · Part 13 · L714-751</span></p><h3>三　两个地方的钟，能不能走在同一秒？</h3><p>ちーくゎーさー在 2025 年 5 月的文章里，特意拆开了「同一条时间轴」和「同一个世界」。设想两个房间里各挂着一块准时的钟，中间接通一部电话。你知道对方听到了刚才那句话，未必就能看见对方窗外的天气。他把这样的联系放进 Link-Like O.S. 的假说里讨论。本文沿用作者当时的写法，不用后来的公告替他改名。<sup><a>〔21〕</a></sup></p><p>这能解释为什么配信时观众确实能得到回应，活动记录中两个人吵起架来，却不会听见屏幕外的你在着急。門津的切口更贴近观看经验。同一位观众，从配信进入活动记录，能做的事情变了。<sup><a>〔19〕</a></sup></p><p>要从这一步推到「有两条互相独立的世界线」，还须排除更简单的可能。一本日记可以让人看到朋友上周的烦恼，一通电话可以让人跟她说话，日记和电话不需要两位不同的朋友。哪一次事件在两个世界分别留下了互不相容、又能独立校时的后果？目前，单靠观看方式的差异还答不上来。</p><h3>四　风暴过后，还是同一颗星吗？</h3><p>在异兽 2026 年 6 月的第三篇里，Supernova、Nuclear、宇宙风暴与 re:Elysion 组成一条先毁灭再重建的解释。他还把大三角的显现读成原本被抹去的存在重新获得了位置。这里最值得认真对待的地方，是名称、卡片描写和公告的确在相近的范围内都出现了「改变」。<sup><a>〔38〕</a></sup><sup><a>〔35〕</a></sup><sup><a>〔36〕</a></sup></p><p>把三位向导分别叫来作证，能问到的却是不同大小的变化。梢亲历过风暴，还记得失灵的仪器。缀理说目的地近来更美了。慈在惦记新出现的去处。要是她们在讲一场共同的巨变，这些话可以互相补足。若要进一步认定原来的星球已不存在，就缺了一位能明确指认「那一颗毁掉了，眼前是另一颗」的目击者。<a>乙宗梢 · 日文卡片记录 ↗</a> <a>夕雾缀理 · 日文卡片记录 ↗</a> <a>藤岛慈 · 日文卡片记录 ↗</a></p><p>「回来」也有两层意思。玩家终于能看见那三张卡，当年的后辈终于能和毕业的伙伴重逢。读到这里，等卡的人和等人的孩子，倒有了相似的心情。至于那三个人是否曾从世界上消失，卡片的开放日期回答不了。活动记录里的梢，毕业以后还有自己的生活。</p><h3>五　一个人错过了直播，能不能后来才与她相遇？</h3><p>airmiya 追问的，是当实时共处终于结束，已经发生的事还能以什么方式存在。他借用程序执行的说法，把《Dream Believers》的改写理解成运行方式的变化，把 Elysion 读成梦想的各种可能终于得到确定的状态。他写的「非同期」有一个很容易被忽略的好处。两个人不必在同一秒站在同一个地方，一次相遇仍然可以对后来的人起作用。<sup><a>〔59〕</a></sup></p><p>把这个想法放回吟子祖母的歌里，会看得更清楚。当年改动旧歌的人不认识吟子。吟子后来也很难知道每一个改动者的姓名。可是等她在部室听到<a>《Reflection in the mirror》</a>，那些没有机会与她同台的人，确实改变了她眼前能唱到的东西。<span class=\"lineRef\">104 期 · 第 1 话 · Part 18 · L396-491</span></p><p>从这里往下，是档案馆自己的理解。我们点开一场旧配信，也有两件事会一起发生。屏幕里那句问候对今天的自己仍然有用，刚刚在心里想好的回答却已经赶不上那一天的评论区。记录能保住声音和先后次序，不能保证留下一个还会回答新问题的人。谁能接住这个迟来的回答？有时是另一个也在翻旧档案的人。</p><h3>六　如果时间照走，谁来约下一场？</h3><p>最后一种读法，要经得住一个很具体的反问。如果根本没有发生过时钟回拨、世界分裂或宇宙重建，有没有可能依然在日文活动记录里，从开口邀请一直找到有人赴约的那一刻？</p><p>有。甚至还可以追到某个曾经反对花帆的人，后来从哪里找来了舞台灯。</p></section>\n<section id=\"lights\" class=\"chapter\"><h2><span>20</span>那个问她能不能倒转时间的人</h2><p>如果整篇文章只能留下一条反对意见，我会留下晴里高中的襟川つぐみ说的那一条。</p><p>为了让塞拉斯有机会站上决赛舞台，支持者们曾经一起签名。对于亲眼看着这一切发生的另一所学校，感受可以完全不同。她们也把决赛当成梦里的舞台，也想和自己的前辈夺冠。在襟川眼里，人多的一方把反对的声音压了下去，还为自己的朋友争到了例外。她甚至怀疑，花帆说的连接，会不会只是拿来实现花帆本人愿望的工具。<span class=\"lineRef\">105 期 · 第 9 话 · Part 7 · L850-881</span></p><p>这一段会改变我们看前几部材料的方式。在一次签名统计里，数字越大，越能证明有很多人被动员起来。数字再大，也无法替没有签字的人说出她到底失去了什么。如果只把这一幕写成「玩家成功影响剧情」的证据，我们读故事时恰好又让这个人消失了一次。</p><h3>花帆能转达的只有另一边说过的话</h3><p>后来在卯辰山，花帆把手机屏幕转给襟川看。那位已经毕业的前辈托人带了一段话。这里很容易听错，开头明明是写给「つぐちゃん」的，念出它的声音却是つぐみ自己的。她把前辈的心事一字一句读了出来。输掉比赛，至今仍然不甘心。更遗憾的是没能笑着和你道别。请忘了我，往后也要笑着呀。<span class=\"lineRef\">105 期 · 第 9 话 · Part 9 · L399-436</span><span class=\"lineRef\">105 期 · 第 9 话 · Part 9 · L479-524</span></p><p>花帆说，前辈一直想向你道歉，觉得自己不够可靠，给你添了麻烦。襟川立刻反驳。有前辈在，我才过得那么开心！吵架是我不好，我一直没能道歉。哪怕输了，哪怕梦想没能实现，我也想笑着道别啊。<span class=\"lineRef\">105 期 · 第 9 话 · Part 9 · L558-591</span></p><p>花帆说，一直恨我也没关系。说完赶紧补上一句，听人家说讨厌我，我也很不好受的！她自己也舍不得与前辈告别，才想做 Bloom Garden Party。她请襟川尽管去用她们做的 Starring Bloom，尽管去用那份连接的力量。襟川回她，日野下花帆，我讨厌你。<span class=\"lineRef\">105 期 · 第 9 话 · Part 9 · L604-707</span></p><p>花帆第二次举起手机。刚才襟川替前辈念出写给自己的话。现在，她对着镜头报出全名，终于轮到她说给前辈听了。<span class=\"lineRef\">105 期 · 第 9 话 · Part 9 · L776-838</span></p><blockquote><span>私……。先輩に、また会いたい……。一緒に、ステージに立ちたい……。</span><p>我……还想再见到前辈。还想一起，站上舞台……</p><cite>襟川つぐみ　<span class=\"lineRef\">105 期 · 第 9 话 · Part 9 · L835-860</span></cite></blockquote><p>这是整篇长文里我最想留下的一次邀请。那句「讨厌」说给花帆听。这句「想见你」，她望着花帆举起来的镜头，说给前辈听。</p><h3>下一次，她带着设备来了</h3><p>第 12 话，花帆把吟子带去见一个人。那人说自己也才刚到。学校暂时没有演出，灯光和音响尽管拿去用。带来的还只有一半，其余的正从新潟的高中凑，未必赶得上当天。<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L841-905</span></p><p>在场的梢认出她来自晴里。接下来冒出来的竟然是另一件旧事。梢一年级时放弃全国大会，给对方的前辈们也留下了芥蒂。梢为那件事道歉，还说自己年年都觉得晴里的表演很棒，稍有差池，输的就可能是莲之空。襟川应得有些结巴，临走前倒没忘记叮嘱，东西别弄坏了，记得还。<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L915-967</span></p><p>吟子问，为什么襟川同学会在这里？襟川说，你们部长拜托我的呀。我也在帮忙准备 Bloom Garden Party。有意见吗？<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L879-892</span></p><p>六月那朵花上的缺字，系统公告里的变质，观测以来最猛烈的宇宙风暴，都解释不了这件小事。花帆知道襟川讨厌她。缺灯的时候，她还是开口问了。襟川答应借，催她们记得还。这样一来，庆典结束以后，两边还有件事得再联络一次。</p></section>\n<section id=\"garden\" class=\"chapter\"><h2><span>21</span>拍完这张照片以后</h2><p>前面一直留着一本没有填满的相册。现在可以把它拿回来了。</p><p>花帆要接着做前辈们的相册。沙耶香说，当初约定的「总有一天」到了。缀理说，向前走的指针也会把让人高兴的事情带来。花帆马上邀请新来的两人一起入镜。塞拉斯说当然，泉也欣然应允。花帆向一年前的自己报了声平安。我好好地走到今天啦。<span class=\"lineRef\">105 期 · 第 12 话 · Part 2 · L1761-1939</span></p><p>再开口，她先说了声，糟糕。</p><p>一年前的我，笨蛋！这么小一本相册，怎么装得下 Bloom Garden Party 的回忆！<span class=\"lineRef\">105 期 · 第 12 话 · Part 2 · L1957-2025</span></p><p>一年以前，只剩一页的时候，花帆试探过，能不能再做一本？这回她痛快多了。前辈们，那本好好留着，我去拿本新的！慈大叫，那还有什么感动可言呀？瑠璃乃也觉得，总该挑一张，替这一本收个尾吧。<span class=\"lineRef\">104 期 · 第 13 话 · Part 6 · L604-660</span><span class=\"lineRef\">105 期 · 第 12 话 · Part 2 · L2044-2136</span></p><blockquote><span>いっぱいの思い出を、一枚の写真に収めよう。</span><p>咱们把这么多回忆，装进一张照片里吧。</p><cite>夕雾缀理　<span class=\"lineRef\">105 期 · 第 12 话 · Part 2 · L2151-2205</span></cite></blockquote><p>花帆说「収まるわけがない」，怎么装得下。缀理说「収めよう」，我们来装吧。一个在量相册有多小，一个在想一张照片究竟能拍进多少东西。</p><p>缀理的主意是把照片拍进照片里。花帆找来沙耶香和瑠璃乃，再拿出来给大家看的时候，塞拉斯迟疑地问了声，树？剧本在这里指定了花帆用来示范的那一张。她和吟子一起演出时的合照。花帆像挂许愿笺一样，把它系上树枝。看，开了一朵花！<span class=\"lineRef\">105 期 · 第 12 话 · Part 2 · L2222-2251</span><span class=\"lineRef\">105 期 · 第 12 话 · Part 2 · L2350-2458</span></p><h3>一棵宣布完成过两次的树</h3><p>第一次宣布完成的人是花帆。她还把起初的点子还给了后辈。大家想在相片背面给她们写留言，她才顺势提议做成部室的装饰。有了想说的话，就去拍张照片。再翻过别人的照片，看看人家给自己写了什么。一棵相册树就这样长了出来。<span class=\"lineRef\">105 期 · 第 12 话 · Part 7 · L674-727</span></p><p>两节以后，吟子说它还没有完成。假如眼前这一树的东西代表她们一路走到 105 期的足迹，那么 105 期最重要的庆典还没办，怎么能就此宣布结束？她想把庆典那天的感动一并带回来，再让每一个人把照片和花各自带走。离开以后，知道彼此手里拿着同一棵树上开的花。<span class=\"lineRef\">105 期 · 第 12 话 · Part 9 · L577-716</span></p><p>她接着做了一件只有在这种时候才能做的事。以 106 期社团部长的身份，百生吟子当面请 102 期的前辈参加小队曲的演唱。花帆曾经替三位前辈提出「哪怕只在那一刻」的可能。现在，连发出邀请的人都换了一届。<span class=\"lineRef\">105 期 · 第 12 话 · Part 9 · L873-893</span><span class=\"lineRef\">105 期 · 第 12 话 · Part 9 · L1093-1172</span></p><p>第二次，小铃宣布刚刚做好。树上又有了 Fes×LIVE 的照片。塞拉斯舍不得从好不容易装点好的树上取走相片。泉说，光是放在这里，还不能算真的完成。来吧，吟子新部长。<span class=\"lineRef\">105 期 · 第 12 话 · Part 10 · L407-498</span></p><p>吟子却让开了。提议做这棵树的是花帆前辈呀。拜托了，花帆部长。<span class=\"lineRef\">105 期 · 第 12 话 · Part 10 · L519-567</span></p><p>刚刚还在说「一张」的花帆，这时数出了十一张。一个人一张。<span class=\"lineRef\">105 期 · 第 12 话 · Part 10 · L635-743</span></p><h3>部室里的站位</h3><p>电影官方简介把同一天写成两件事。和毕业生相约的梦想终于实现。对 103 期的三个人来说，作为莲之空学生和伙伴们度过的最后一天也到了。那两句话紧挨在一起，读完前一句，不能把后一句划掉。<sup><a>〔60〕</a></sup></p><p>等一人拿到一张，才轮到那一张。梢提议，就在部室，跟相册树一起拍吧。缀理早就把相册带来了。每一次翻看，她都在等今天。塞拉斯问，我们也……？吟子一口答应，小铃拉人，姬芽又招呼泉靠近些。<span class=\"lineRef\">105 期 · 第 12 话 · Part 10 · L762-864</span><span class=\"lineRef\">105 期 · 第 12 话 · Part 10 · L1355-1611</span></p><p>在所有人都快站好的时候，梢说，这次真的是最后了。</p><blockquote><span>約束が終わったら、また次の約束をすれば、いいんですよ。</span><p>一个约定完成了，我们再约下一次就好啦。</p><cite>日野下花帆 · 本篇据日文意译　<span class=\"lineRef\">105 期 · 第 12 话 · Part 10 · L1638-1675</span></cite></blockquote><p>梢道谢，说自己总是被花帆救。花帆回她，彼此彼此呀，梢前辈。<span class=\"lineRef\">105 期 · 第 12 话 · Part 10 · L1688-1712</span></p><p>还有两处容易被这段对话盖过去。沙耶香问缀理，旁边还有空位吗？缀理反问，那个位置什么时候空过呢？从沙耶香大声喊出她名字时起，身边就一直有她。另一边，慈把瑠璃乃抱住了。反正拍完就得回去，多抱上一个小时又有什么关系。瑠璃乃当然要抗议。最后，喊大家看镜头的是花帆。<span class=\"lineRef\">105 期 · 第 12 话 · Part 10 · L1735-1883</span><span class=\"lineRef\">105 期 · 第 12 话 · Part 10 · L1970-1997</span></p><p>现在再读一遍旅途将尽时的三个人。缀理喜欢两个人那么合拍，又还能彼此看见。慈强调自己忙得很，话说完了却还在等人挽留。梢把选择交给乘客，过一会儿才肯承认自己也想让人多留一阵子。把卡面和这张合影并排放着，即使还不相信银河里发生过一次重建，也足以认出三个人各自舍不得离开的样子。<a>夕雾缀理 · 日文卡片记录 ↗</a> <a>藤岛慈 · 日文卡片记录 ↗</a> <a>乙宗梢 · 日文卡片记录 ↗</a></p><h3>如果一朵花没有养活</h3><p>相册树完成以后，花帆对吟子说，自己已经能相信就算分开了也仍然在一起。紧接着，她又说自己很怕寂寞，接下来大概会难过一阵子。要是方便的话，可以联系你吗？<span class=\"lineRef\">105 期 · 第 12 话 · Part 12 · L692-728</span></p><p>她还有最后一个请求。花坛已经托了园艺部的同学照顾，吟子偶尔也去看一眼好不好？吟子没有独立照料花草的经验，她给花帆帮过忙，仅此而已。花帆的答复只有很短的一句。</p><blockquote><span>枯らしてもいいんだよ。</span><p>养枯了也没关系呀。</p><cite>日野下花帆 · 谈留在学校的花坛　<span class=\"lineRef\">105 期 · 第 12 话 · Part 12 · L804-872</span></cite></blockquote><p>这是我重读三年以后，最想放在「让所有人绽放」旁边的一句话。花帆说，照料过一样东西，这份经验对吟子也会有用。吟子却说，太狡猾了。最初你明明说把你当朋友就好，到头来，一直到最后，你都是我的前辈。<span class=\"lineRef\">105 期 · 第 12 话 · Part 12 · L841-893</span></p><p>再过一会儿，吟子自己许了个更大的诺言。花我也一定会照顾得尽善尽美。花帆说，别勉强哦。<span class=\"lineRef\">105 期 · 第 12 话 · Part 12 · L928-960</span></p><p>下一节她把这个想法讲给全社团听。前辈们的心愿如果全要下一届背着，未免太沉了。把它们当成种子就好。可以照料，也可以不种，还可以自己另种新的。瑠璃乃补上的一句更彻底。连「花咲く」都是花帆先说出来的，往后要不要沿用这个词，也由你们决定。<span class=\"lineRef\">105 期 · 第 12 话 · Part 13 · L614-751</span><span class=\"lineRef\">105 期 · 第 12 话 · Part 13 · L811-824</span></p><p>写到这里，六种解释的分量已经有了区别。关于系统究竟做过什么，尚有不止一种读法。关于花帆究竟做成了什么，剧本给了我们一张照片、借来的灯、一首能够重写的歌，还有一个后辈说得出口的邀请。她把「下一次」交到了别人手里，也允许那个人有一天想去做别的事。</p><h3>还有一趟车</h3><p>事情都交代完了，花帆忽然又想到一件最后想做的事。三个人坐巴士回去吧。她觉得她们的故事从巴士开始，也该在巴士上收尾。沙耶香马上指出，这个说法好像把瑠璃乃排除在外了。花帆抗议，明明跟瑠璃乃也坐过。瑠璃乃这才反应过来，难道说的是自己逃跑、花帆追过来那次？那也能算感人的回忆吗？<span class=\"lineRef\">105 期 · 第 12 话 · Part 13 · L1052-1128</span></p><p>翻到 103 期最初那一话。花帆坐在沙耶香身边，为两人在巴士上成了邻座而兴奋，觉得这是命运。到了第 9 话，巴士又卷进瑠璃乃的故事。两位同伴的记忆显然没有乖乖摆成花帆期待的漂亮首尾。这趟车上有人肯当场纠正她，实在太好了。<span class=\"lineRef\">103 期 · 第 1 话 · Part 1 · L206</span><span class=\"lineRef\">103 期 · 第 9 话 · Part 4 · L258</span><span class=\"lineRef\">103 期 · 第 9 话 · Part 5 · L383</span></p><aside>最初坐上巴士时，花帆满心欢喜，以为邻座是命运替她安排好的。<br>三年后，该回去了。<br>这一次，是她自己开口约的另外两个人。</aside></section>\n<section id=\"trail\" class=\"chapter\"><div class=\"partLabel\">附录　重读与查证</div><h2><span>22</span>沿着歌和原文，再走三条路</h2><div class=\"songtrail\"><h3>一首歌怎样传到后来的人手里</h3><a>《Reflection in the mirror》</a><span>吟子祖母记得的歌</span><a>《明日の空の僕たちへ》</a><span>同一片天空，两个人想要的明天</span><a>《繋いだ今日の僕たちより》</a><span>从后辈的立场再听一次</span><a>《Dream Believers》</a><span>比较传统曲、樱花版和 B.G.P. 版</span><a>《いつでも、いつまでも》</a><span>九个人共同给出的回答</span></div><div><figure><button></button><figcaption>日野下花帆 · 今、過去、未来の三原色</figcaption></figure><figure><button></button><figcaption>日野下花帆 · ペレニアル</figcaption></figure></div><div class=\"songtrail\"><h3>想再约一次的人</h3><a>《水彩世界》</a><span>还自称经纪人的花帆</span><a>《アステリズム》</a><span>梢、缀理、慈的三人曲</span><a>《今、過去、未来の三原色》</a><span>花帆如何回答「绽放」</span><a>《ペレニアル》</a><span>间章里，三莲华想留下怎样的三年　<span class=\"lineRef\">特别篇 · 20000301 · L210-345</span></span></div><h3>回到当时还不知道结局的读者身边</h3><details><summary>异兽UglyBill 的三篇文章，分别从哪里读起</summary><p>第一篇从 105 期第 3 话出发，把道具、漫画分镜、应援事件和时间假说连起来。可对照<a>预告的噪点</a>和<a>轮回说</a>。<sup><a>〔18〕</a></sup></p><p>第二篇自述着重设计原型。对《奥德赛》、赫尔墨斯与炼金术的延伸，请看<a>第五部的航行考据</a>。<sup><a>〔53〕</a></sup></p><p>第三篇从三贤士的名字走到超新星和世界重建。卡片字段与宗教传统见<a>三贤士</a>，重建的假设单列在<a>风暴之后</a>。<sup><a>〔38〕</a></sup></p></details><details><summary>日文讨论并不只有一种答案</summary><p>从早期论坛的<a>世界树猜想</a>，到第 3 话播出时对下一位成员的预测，读者手中的材料一直在变。原帖也有玩笑和互相反驳，楼层只代表相应发言者。<sup><a>〔25〕</a></sup><sup><a>〔30〕</a></sup><sup><a>〔31〕</a></sup></p><p>同一批材料，サトツ从目的地和技能入手，ちーくゎーさー关心两个世界怎样共用时间，門津问的是观看位置。airmiya 走得更远，试着把歌曲的改变读成系统的运行方式发生变化。本文在<a>船上</a>和<a>六种解释</a>中分别检验，没有把意见的相近当成作者互相引用的证据。<sup><a>〔28〕</a></sup><sup><a>〔29〕</a></sup><sup><a>〔21〕</a></sup><sup><a>〔19〕</a></sup><sup><a>〔59〕</a></sup></p></details></section>\n<section id=\"atlas\" class=\"chapter\"><h2><span>23</span>三代 DR 与三张银河卡</h2><p>这里收录三个学年的 26 张 DR 和三张银河卡。游戏的 61 个图号中，部分入手与特训使用同一幅图。按画面去重后共有 32 幅，放大可查图号、日文卡片页和 Oracle Étude 对应字段。银河系列每人保留两张不同画面。正文另选了 12 幅歌曲卡面，来自同版本的 image_card_half，按图号可回查相应单曲。</p><details><summary>Prism Echo <small>·　6 幅</small></summary><div><figure><button></button><figcaption>乙宗梢 · 10218011</figcaption></figure><figure><button></button><figcaption>夕雾缀理 · 10228011</figcaption></figure><figure><button></button><figcaption>藤岛慈 · 10238011</figcaption></figure><figure><button></button><figcaption>日野下花帆 · 10318011</figcaption></figure><figure><button></button><figcaption>村野沙耶香 · 10328011</figcaption></figure><figure><button></button><figcaption>大泽瑠璃乃 · 10338011</figcaption></figure></div></details><details><summary>Ether Aria <small>·　9 幅</small></summary><div><figure><button></button><figcaption>乙宗梢 · 10218021</figcaption></figure><figure><button></button><figcaption>夕雾缀理 · 10228021</figcaption></figure><figure><button></button><figcaption>藤岛慈 · 10238021</figcaption></figure><figure><button></button><figcaption>日野下花帆 · 10318021</figcaption></figure><figure><button></button><figcaption>村野沙耶香 · 10328021</figcaption></figure><figure><button></button><figcaption>大泽瑠璃乃 · 10338021</figcaption></figure><figure><button></button><figcaption>百生吟子 · 10418011</figcaption></figure><figure><button></button><figcaption>徒町小铃 · 10428011</figcaption></figure><figure><button></button><figcaption>安养寺姬芽 · 10438011</figcaption></figure></div></details><details><summary>Oracle Étude <small>·　11 幅</small></summary><div><figure><button></button><figcaption>乙宗梢 · 10218031</figcaption></figure><figure><button></button><figcaption>夕雾缀理 · 10228031</figcaption></figure><figure><button></button><figcaption>藤岛慈 · 10238031</figcaption></figure><figure><button></button><figcaption>日野下花帆 · 10318031</figcaption></figure><figure><button></button><figcaption>村野沙耶香 · 10328031</figcaption></figure><figure><button></button><figcaption>大泽瑠璃乃 · 10338031</figcaption></figure><figure><button></button><figcaption>百生吟子 · 10418021</figcaption></figure><figure><button></button><figcaption>徒町小铃 · 10428021</figcaption></figure><figure><button></button><figcaption>安养寺姬芽 · 10438021</figcaption></figure><figure><button></button><figcaption>桂城泉 · 10518011</figcaption></figure><figure><button></button><figcaption>塞拉斯 · 10528011</figcaption></figure></div></details><details><summary>银河系列 <small>·　6 幅</small></summary><div><figure><button></button><figcaption>乙宗梢 · 10215230</figcaption></figure><figure><button></button><figcaption>乙宗梢 · 10215231</figcaption></figure><figure><button></button><figcaption>夕雾缀理 · 10225210</figcaption></figure><figure><button></button><figcaption>夕雾缀理 · 10225211</figcaption></figure><figure><button></button><figcaption>藤岛慈 · 10235200</figcaption></figure><figure><button></button><figcaption>藤岛慈 · 10235201</figcaption></figure></div></details><details><summary>游戏数据如何复查</summary><p>本机版本 R2606100。以 CardDatas.Id 查卡，按 SpecialAppealSeriesId、SkillSeriesId 和 AttributeId 分别连接 CardSkillSeries，核对特殊演出、普通技能与特性。数值通过 CardSkills.CardSkillSeriesId 与 SkillLevel 复核。可参照线上差分表，版本更新可能影响结果。<sup><a>〔61〕</a></sup><sup><a>〔62〕</a></sup></p><p>图像取自游戏 image_card_full 系列。日文卡片页由玩家维护，图鉴中的链接用于核对日文转录与改动记录，出现不同写法时优先注明版本。剧本按日文原始演出脚本定位，保留换行指令所在的原行数。</p></details></section>\n<section id=\"sources\" class=\"chapter\">\n<h2><span>※</span>参考资料与图源</h2>\n<p>剧情优先核对 4L 的日文活动记录，解说与译意为中文整理。引文的编号指向本页的资料条目。日文论坛楼层按原帖顺序，发布日期与后文追记可能不同。引用个人文章只代表该作者的判断。</p>\n<p>编号定位到日文演出脚本，网页与离线分享版只保留章、节和行号。 例如 104 期第 13 话 Part 9 对应 <code>story_main_10401309.txt</code>。特殊篇保留八位脚本编号。外部文章、官方公告与日文卡片记录需联网，原站可能要求登录。</p>\n<p>游戏数据核对版本为 R2606100。道具为 Items 3008001–3008003，卡片与技能按 CardDatas 和 CardSkillSeries 对读。图鉴 32 幅卡面使用 image_card_full 的 1728 × 1120 构图，另有 12 幅曲库卡面和两张唱片封面。可查阅<a>卡片编号表</a>。版本变化另据文章截图与日文资料对比，当前表不能独立还原更新前的每个字段。</p>\n<ol><li><a>若 · 简易书留《蓮ノ空 104期3月度》· 2025.04.13｜第 13 话、毕业配信与当时的读法 ↗</a> <a>回正文</a></li><li><a>莲之空官方频道 · 104 期莲华祭毕业演出预告｜2025 年 3 月 30 日开演信息 ↗</a> <a>回正文</a></li><li><a>官方莲 Note · リンクラ新聞部 Vol.16 · 2025.05.30｜第 13 话、毕业配信与莲华祭演出顺序 ↗</a> <a>回正文</a></li><li><a>オッドナンバー ·《Link！Like！ラブライブ！》一周年公告｜实时校历与项目介绍 ↗</a> <a>回正文</a></li><li><a>莲之空官方 · 105 期开场演出应援上映｜2025 年 4 月 30 日开演信息 ↗</a> <a>回正文</a></li><li><a>莲之空官方 · 105 期活动记录目录 ↗</a> <a>回正文</a></li><li><a>藍藤唯 · 官方莲 Note ·《叶えた夢のそのムコウに》后篇 1/3 · 2026.12.11｜刊载页 ↗</a> <a>回正文</a></li><li><a>藍藤唯 · 官方莲 Note ·《叶えた夢のそのムコウに》后篇 3/3 · 2026.12.11｜刊载页 ↗</a> <a>回正文</a></li><li><a>ぱの字 · 2026.10.26 ·《自己実現の血統》｜沙知的说法与作者「接近合写」的读法 ↗</a> <a>回正文</a></li><li><a>异兽UglyBill · 2026.12.12 ·《101 期活动记录 在实现梦想的彼岸 后篇》中译｜第三章与终章 ↗</a> <a>回正文</a></li><li><a>toqsan · 2026.11.23 ·《叶えた夢のそのムコウに》中篇感想｜琉亚娜如何看待未来 ↗</a> <a>回正文</a></li><li><a>toqsan · 2026.12.14 ·《叶えた夢のそのムコウに》后篇感想｜北陆名次、两首歌与琉亚娜的证明 ↗</a> <a>回正文</a></li><li><a>官方莲 Note · ほぼ10分で読める蓮ノ空（103期編）Part 4｜沙知的毕业与《抱きしめる花びら》 ↗</a> <a>回正文</a></li><li><a>粕寺 · 2025.04.11 · ユメシリーズについて｜歌曲、排序与道具 ↗</a> <a>回正文</a></li><li><a>蓮ノート · リンクラ新聞部 Vol.1｜北陆预选与三十分钟的流量 ↗</a> <a>回正文</a></li><li><a>gamebiz · 2023.12.25 · 北陆预选联动活动说明｜游戏内流量的目标与限制 ↗</a> <a>回正文</a></li><li><a>シガナ · 蓮ノ空最速スタートマニュアル｜加赛期间游戏内联署与支援票的操作记录 ↗</a> <a>回正文</a></li><li><a>异兽UglyBill · 2025.06.23 · 关于 Link-Like System｜故障、两种时间假说与《flowers*》分镜 ↗</a> <a>回正文</a></li><li><a>門津 · 2025.07.03 · 我々が活動記録を観る時、彼女たちは我々を観ていない｜配信与旁观 ↗</a> <a>回正文</a></li><li><a>サトツ · 2025.04.11 · 叶えた夢のそのムコウには｜观测、毕业与八人阵容 ↗</a> <a>回正文</a></li><li><a>ちーくゎーさー · 2025.05.12 · 蓮ノ空の実在性について備忘録｜同步与平行世界 ↗</a> <a>回正文</a></li><li><a>ちーくゎーさー · Link-Like Systemとは｜八次公告的原帖、助词与动词 ↗</a> <a>回正文</a></li><li><a>Gamerch · リンクラ攻略Wiki · ドリームライブ｜DR 卡的入手挑战、粉丝等级和三期道具 ↗</a> <a>回正文</a></li><li><a>莲之空官方 · 2025.05.31 · DESTROYER 解锁公告 ↗</a> <a>回正文</a></li><li><a>したらば · 2023.10.18 起 · 世界树与时间跳跃讨论，第 15、37、40、41、53、55、56、100、103 楼 ↗</a> <a>回正文</a></li><li><a>日文 4L Wiki · 2024 PARTY! LIMITED COLLECTION｜三张银河系列卡名 ↗</a> <a>回正文</a></li><li><a>明日賽 · 2025.04.27 · Link-Like Systemに見る顧問的役割｜未来的不确定性 ↗</a> <a>回正文</a></li><li><a>サトツ · 2025.06.03 · 夢の理を考える｜姬芽、旅途与七处缺字 ↗</a> <a>回正文</a></li><li><a>サトツ · 2025.06.30 · 夢の理は正しく異常を示している｜瑠璃乃实装后复核 ↗</a> <a>回正文</a></li><li><a>したらば · 105 期第 3 话 · 第 119、158、187、267、393、424 楼｜当日反应 ↗</a> <a>回正文</a></li><li><a>したらば · 2025.06.22 · 第 606、617、634 楼｜瑠璃乃与预告的预测 ↗</a> <a>回正文</a></li><li><a>莲之空官方 · 2025.06.29 · ELIXIR 解锁公告 ↗</a> <a>回正文</a></li><li><a>蓮ノ土 · 2025.10.27 · 105期展開とOracle Étudeシリーズの関係について｜剧情与公告对读 ↗</a> <a>回正文</a></li><li><a>莲之空官方 · 2026.02.26 · DREAMER 解锁公告 ↗</a> <a>回正文</a></li><li><a>莲之空官方 · 2026.06.03 · UNION、CLOUD、AXIS 显现公告 ↗</a> <a>回正文</a></li><li><a>ラブライブ！まとめちゃんねる！！ · 2026.06.03 · 保留三人公告原文与当日讨论 ↗</a> <a>回正文</a></li><li><a>日文 4L Wiki · ［Oracle Étude］乙宗梢｜特性与页末「東方の三博士」条目 ↗</a> <a>回正文</a></li><li><a>异兽UglyBill · 2026.06.04 · 东方三博士与 Oracle Étude 之终极｜特性、天体与重建说 ↗</a> <a>回正文</a></li><li><a>《马太福音》2 章 1–12 节 · 美国天主教主教团文本 ↗</a> <a>回正文</a></li><li><a>伪比德《Collectanea et Flores》拉丁文节选 · 见 PDF 第 15 页三贤士形象与礼物 ↗</a> <a>回正文</a></li><li><a>芝加哥洛约拉大学艺术博物馆 · The Adoration of the Magi｜礼物与另一种长幼次序 ↗</a> <a>回正文</a></li><li><a>莲之空官方 · 乙宗梢｜个人经历与生日 ↗</a> <a>回正文</a></li><li><a>莲之空官方 · 夕雾缀理｜个人经历与生日 ↗</a> <a>回正文</a></li><li><a>LL-Fans · 夕霧綴理｜生日与成员资料 ↗</a> <a>回正文</a></li><li><a>莲之空官方 · 藤岛慈｜个人经历与生日 ↗</a> <a>回正文</a></li><li><a>Catholic Culture · 三贤士与人生三个阶段的传统说法 ↗</a> <a>回正文</a></li><li><a>剑桥大学菲茨威廉博物馆 · The Adoration of the Magi｜艺术传统中的不同分配 ↗</a> <a>回正文</a></li><li><a>《The End of Evangelion》剧场版场刊英译 · MAGI 条目｜三台计算机的名称 ↗</a> <a>回正文</a></li><li><a>日文 4L Wiki · ［Oracle Étude］日野下花帆｜特性栏及 2026.06.03 更新前文本 ↗</a> <a>回正文</a></li><li><a>AI解析から見るDOLLCHESTRA考察 · 2026.02.27 · Link-Like Systemについて｜「一张」条件与终幕的解读 ↗</a> <a>回正文</a></li><li><a>F. J. Tipler · The Star of Bethlehem: a Type Ia/Ic Supernova in the Andromeda Galaxy｜作者提出的天文假说 ↗</a> <a>回正文</a></li><li><a>格林尼治皇家博物馆 · What was the Christmas Star?｜不同天文解释及其局限 ↗</a> <a>回正文</a></li><li><a>异兽UglyBill · 2025.07.05 · LLS 与新 DR 假药的拓展阅读｜航行、赫尔墨斯与八重天 ↗</a> <a>回正文</a></li><li><a>荷马《奥德赛》第四卷 · 第 554–569 行附近，普洛透斯的预言｜S. Butler 英译，MIT 古典文库 ↗</a> <a>回正文</a></li><li><a>荷马《奥德赛》第五卷 · 第 203–224 行附近，卡吕普索的挽留｜S. Butler 英译，MIT 古典文库 ↗</a> <a>回正文</a></li><li><a>荷马《奥德赛》第十卷 · 第 274–307 行附近，神使与药草｜S. Butler 英译，MIT 古典文库 ↗</a> <a>回正文</a></li><li><a>ジャガー · 2026.04.12 · 蓮ノ大三角は二十歳を迎えられるのか？｜间章期间的时间猜想 ↗</a> <a>回正文</a></li><li><a>莲之空官方 · Link Live Dream ～103期卒業公演～｜公演名与出演名单，供复核早期预测 ↗</a> <a>回正文</a></li><li><a>airmiya · 2026.03.31 · Elysionとは何か｜脱离实时限制的解释 ↗</a> <a>回正文</a></li><li><a>电影《Bloom Garden Party》官方 · 故事简介 ↗</a> <a>回正文</a></li><li><a>Link！Like！数据差分 · CardDatas｜与游戏表核对卡号及各字段 ↗</a> <a>回正文</a></li><li><a>Link！Like！数据差分 · CardSkills｜按技能编号查描述与等级，线上版本可能不同 ↗</a> <a>回正文</a></li></ol>\n</section>\n<footer><a>← 莲之空档案馆</a><a>从日野下同学，到花帆</a><a>回到开头 ↑</a></footer>\n</article></div>\n</main>\n<dialog><div><strong>阅读目录</strong><button>关闭</button></div><nav><div>第一部 · 时间不会停下来</div><a><span>01</span>相册还剩一页</a><a><span>02</span>我们等过的三月</a><a><span>03</span>三位前辈的明天</a><div>第二部 · 人离开以后，什么能够留下？</div><a><span>04</span>大仓库里的题注</a><a><span>05</span>沙知想留给谁</a><a><span>06</span>三个人的两次改稿</a><a><span>07</span>轮到谁来回答</a><div>第三部 · 那个世界能够被改变吗？</div><a><span>08</span>观众的两次选择</a><a><span>09</span>旅人、伙伴、来访者</a><a><span>10</span>七个缺字</a><a><span>11</span>瑠璃乃的那一拍</a><a><span>12</span>八句话里的花帆</a><div>第四部 · 名为幸福的乐园</div><a><span>13</span>单程票与回程</a><a><span>14</span>谁护送谁</a><a><span>15</span>靠岸前的十一人</a><div>第五部 · 循星而来的三个人</div><a><span>16</span>三贤士与三份礼物</a><a><span>17</span>一张牌与五张牌</a><a><span>18</span>另一条回家的路</a><div>第六部 · 花帆究竟改变了什么？</div><a><span>19</span>六种解释，六个问题</a><a><span>20</span>一批借来的灯</a><a><span>21</span>相册的最后一页</a><div>附录 · 重读与查证</div><a><span>22</span>重读与出处</a><a><span>23</span>卡面图鉴</a><a><span>※</span>参考资料与图源</a></nav><a>↑　返回开头</a></dialog>\n<dialog><div><button>←</button><strong></strong><button>→</button><button>关闭</button></div>\n<div><span></span><a>日文卡片资料 ↗</a><a>查看原图 ↗</a></div></dialog>\n{\"10215230\":{\"title\":\"輪廻の銀河へ\",\"member\":\"乙宗梢\",\"file\":\"covers/card10215230.webp\",\"ids\":[\"10215230\"],\"who\":\"乙宗梢\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BB%E8%BC%AA%E5%BB%BB%E3%81%AE%E9%8A%80%E6%B2%B3%E3%81%B8%EF%BC%BD%E4%B9%99%E5%AE%97%E6%A2%A2\"},\"10215231\":{\"title\":\"輪廻の銀河へ\",\"member\":\"乙宗梢\",\"file\":\"covers/card10215231.webp\",\"ids\":[\"10215231\",\"10215232\"],\"who\":\"乙宗梢\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BB%E8%BC%AA%E5%BB%BB%E3%81%AE%E9%8A%80%E6%B2%B3%E3%81%B8%EF%BC%BD%E4%B9%99%E5%AE%97%E6%A2%A2\"},\"10218011\":{\"title\":\"Prism Echo\",\"member\":\"乙宗梢\",\"file\":\"covers/card10218011.webp\",\"ids\":[\"10218011\",\"10218012\"],\"who\":\"乙宗梢\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBPrism%20Echo%EF%BC%BD%E4%B9%99%E5%AE%97%E6%A2%A2\"},\"10218021\":{\"title\":\"Ether Aria\",\"member\":\"乙宗梢\",\"file\":\"covers/card10218021.webp\",\"ids\":[\"10218021\",\"10218022\"],\"who\":\"乙宗梢\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBEther%20Aria%EF%BC%BD%E4%B9%99%E5%AE%97%E6%A2%A2\"},\"10218031\":{\"title\":\"Oracle Étude\",\"member\":\"乙宗梢\",\"file\":\"covers/card10218031.webp\",\"ids\":[\"10218031\",\"10218032\"],\"mode\":\"UNION\",\"trait\":\"MELCHIOR\",\"appeal\":\"re:Elysion\",\"who\":\"乙宗梢\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBOracle%20%C3%89tude%EF%BC%BD%E4%B9%99%E5%AE%97%E6%A2%A2\"},\"10225210\":{\"title\":\"福音の銀河へ\",\"member\":\"夕霧綴理\",\"file\":\"covers/card10225210.webp\",\"ids\":[\"10225210\"],\"who\":\"夕雾缀理\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BB%E7%A6%8F%E9%9F%B3%E3%81%AE%E9%8A%80%E6%B2%B3%E3%81%B8%EF%BC%BD%E5%A4%95%E9%9C%A7%E7%B6%B4%E7%90%86\"},\"10225211\":{\"title\":\"福音の銀河へ\",\"member\":\"夕霧綴理\",\"file\":\"covers/card10225211.webp\",\"ids\":[\"10225211\",\"10225212\"],\"who\":\"夕雾缀理\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BB%E7%A6%8F%E9%9F%B3%E3%81%AE%E9%8A%80%E6%B2%B3%E3%81%B8%EF%BC%BD%E5%A4%95%E9%9C%A7%E7%B6%B4%E7%90%86\"},\"10228011\":{\"title\":\"Prism Echo\",\"member\":\"夕霧綴理\",\"file\":\"covers/card10228011.webp\",\"ids\":[\"10228011\",\"10228012\"],\"who\":\"夕雾缀理\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBPrism%20Echo%EF%BC%BD%E5%A4%95%E9%9C%A7%E7%B6%B4%E7%90%86\"},\"10228021\":{\"title\":\"Ether Aria\",\"member\":\"夕霧綴理\",\"file\":\"covers/card10228021.webp\",\"ids\":[\"10228021\",\"10228022\"],\"who\":\"夕雾缀理\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBEther%20Aria%EF%BC%BD%E5%A4%95%E9%9C%A7%E7%B6%B4%E7%90%86\"},\"10228031\":{\"title\":\"Oracle Étude\",\"member\":\"夕霧綴理\",\"file\":\"covers/card10228031.webp\",\"ids\":[\"10228031\",\"10228032\"],\"mode\":\"CLOUD\",\"trait\":\"BALTHASAR\",\"appeal\":\"re:Elysion\",\"who\":\"夕雾缀理\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBOracle%20%C3%89tude%EF%BC%BD%E5%A4%95%E9%9C%A7%E7%B6%B4%E7%90%86\"},\"10235200\":{\"title\":\"久遠の銀河へ\",\"member\":\"藤島慈\",\"file\":\"covers/card10235200.webp\",\"ids\":[\"10235200\"],\"who\":\"藤岛慈\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BB%E4%B9%85%E9%81%A0%E3%81%AE%E9%8A%80%E6%B2%B3%E3%81%B8%EF%BC%BD%E8%97%A4%E5%B3%B6%E6%85%88\"},\"10235201\":{\"title\":\"久遠の銀河へ\",\"member\":\"藤島慈\",\"file\":\"covers/card10235201.webp\",\"ids\":[\"10235201\",\"10235202\"],\"who\":\"藤岛慈\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BB%E4%B9%85%E9%81%A0%E3%81%AE%E9%8A%80%E6%B2%B3%E3%81%B8%EF%BC%BD%E8%97%A4%E5%B3%B6%E6%85%88\"},\"10238011\":{\"title\":\"Prism Echo\",\"member\":\"藤島慈\",\"file\":\"covers/card10238011.webp\",\"ids\":[\"10238011\",\"10238012\"],\"who\":\"藤岛慈\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBPrism%20Echo%EF%BC%BD%E8%97%A4%E5%B3%B6%E6%85%88\"},\"10238021\":{\"title\":\"Ether Aria\",\"member\":\"藤島慈\",\"file\":\"covers/card10238021.webp\",\"ids\":[\"10238021\",\"10238022\"],\"who\":\"藤岛慈\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBEther%20Aria%EF%BC%BD%E8%97%A4%E5%B3%B6%E6%85%88\"},\"10238031\":{\"title\":\"Oracle Étude\",\"member\":\"藤島慈\",\"file\":\"covers/card10238031.webp\",\"ids\":[\"10238031\",\"10238032\"],\"mode\":\"AXIS\",\"trait\":\"CASPER\",\"appeal\":\"re:Elysion\",\"who\":\"藤岛慈\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBOracle%20%C3%89tude%EF%BC%BD%E8%97%A4%E5%B3%B6%E6%85%88\"},\"10318011\":{\"title\":\"Prism Echo\",\"member\":\"日野下花帆\",\"file\":\"covers/card10318011.webp\",\"ids\":[\"10318011\",\"10318012\"],\"who\":\"日野下花帆\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBPrism%20Echo%EF%BC%BD%E6%97%A5%E9%87%8E%E4%B8%8B%E8%8A%B1%E5%B8%86\"},\"10318021\":{\"title\":\"Ether Aria\",\"member\":\"日野下花帆\",\"file\":\"covers/card10318021.webp\",\"ids\":[\"10318021\",\"10318022\"],\"who\":\"日野下花帆\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBEther%20Aria%EF%BC%BD%E6%97%A5%E9%87%8E%E4%B8%8B%E8%8A%B1%E5%B8%86\"},\"10318031\":{\"title\":\"Oracle Étude\",\"member\":\"日野下花帆\",\"file\":\"covers/card10318031.webp\",\"ids\":[\"10318031\",\"10318032\"],\"mode\":\"DREAMER\",\"trait\":\"Supernova\",\"appeal\":\"Elysion\",\"who\":\"日野下花帆\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBOracle%20%C3%89tude%EF%BC%BD%E6%97%A5%E9%87%8E%E4%B8%8B%E8%8A%B1%E5%B8%86\"},\"10328011\":{\"title\":\"Prism Echo\",\"member\":\"村野さやか\",\"file\":\"covers/card10328011.webp\",\"ids\":[\"10328011\",\"10328012\"],\"who\":\"村野沙耶香\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBPrism%20Echo%EF%BC%BD%E6%9D%91%E9%87%8E%E3%81%95%E3%82%84%E3%81%8B\"},\"10328021\":{\"title\":\"Ether Aria\",\"member\":\"村野さやか\",\"file\":\"covers/card10328021.webp\",\"ids\":[\"10328021\",\"10328022\"],\"who\":\"村野沙耶香\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBEther%20Aria%EF%BC%BD%E6%9D%91%E9%87%8E%E3%81%95%E3%82%84%E3%81%8B\"},\"10328031\":{\"title\":\"Oracle Étude\",\"member\":\"村野さやか\",\"file\":\"covers/card10328031.webp\",\"ids\":[\"10328031\",\"10328032\"],\"mode\":\"TERMINAL\",\"trait\":\"Nuclear\",\"appeal\":\"Elysion\",\"who\":\"村野沙耶香\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBOracle%20%C3%89tude%EF%BC%BD%E6%9D%91%E9%87%8E%E3%81%95%E3%82%84%E3%81%8B\"},\"10338011\":{\"title\":\"Prism Echo\",\"member\":\"大沢瑠璃乃\",\"file\":\"covers/card10338011.webp\",\"ids\":[\"10338011\",\"10338012\"],\"who\":\"大泽瑠璃乃\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBPrism%20Echo%EF%BC%BD%E5%A4%A7%E6%B2%A2%E7%91%A0%E7%92%83%E4%B9%83\"},\"10338021\":{\"title\":\"Ether Aria\",\"member\":\"大沢瑠璃乃\",\"file\":\"covers/card10338021.webp\",\"ids\":[\"10338021\",\"10338022\"],\"who\":\"大泽瑠璃乃\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBEther%20Aria%EF%BC%BD%E5%A4%A7%E6%B2%A2%E7%91%A0%E7%92%83%E4%B9%83\"},\"10338031\":{\"title\":\"Oracle Étude\",\"member\":\"大沢瑠璃乃\",\"file\":\"covers/card10338031.webp\",\"ids\":[\"10338031\",\"10338032\"],\"mode\":\"ELIXIR\",\"trait\":\"Nuclear\",\"appeal\":\"Elysion\",\"who\":\"大泽瑠璃乃\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBOracle%20%C3%89tude%EF%BC%BD%E5%A4%A7%E6%B2%A2%E7%91%A0%E7%92%83%E4%B9%83\"},\"10418011\":{\"title\":\"Ether Aria\",\"member\":\"百生吟子\",\"file\":\"covers/card10418011.webp\",\"ids\":[\"10418011\",\"10418012\"],\"who\":\"百生吟子\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBEther%20Aria%EF%BC%BD%E7%99%BE%E7%94%9F%E5%90%9F%E5%AD%90\"},\"10418021\":{\"title\":\"Oracle Étude\",\"member\":\"百生吟子\",\"file\":\"covers/card10418021.webp\",\"ids\":[\"10418021\",\"10418022\"],\"mode\":\"ARCHITECTURE\",\"trait\":\"Nuclear\",\"appeal\":\"Elysion\",\"who\":\"百生吟子\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBOracle%20%C3%89tude%EF%BC%BD%E7%99%BE%E7%94%9F%E5%90%9F%E5%AD%90\"},\"10428011\":{\"title\":\"Ether Aria\",\"member\":\"徒町小鈴\",\"file\":\"covers/card10428011.webp\",\"ids\":[\"10428011\",\"10428012\"],\"who\":\"徒町小铃\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBEther%20Aria%EF%BC%BD%E5%BE%92%E7%94%BA%E5%B0%8F%E9%88%B4\"},\"10428021\":{\"title\":\"Oracle Étude\",\"member\":\"徒町小鈴\",\"file\":\"covers/card10428021.webp\",\"ids\":[\"10428021\",\"10428022\"],\"mode\":\"DEVICE\",\"trait\":\"Nuclear\",\"appeal\":\"Elysion\",\"who\":\"徒町小铃\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBOracle%20%C3%89tude%EF%BC%BD%E5%BE%92%E7%94%BA%E5%B0%8F%E9%88%B4\"},\"10438011\":{\"title\":\"Ether Aria\",\"member\":\"安養寺姫芽\",\"file\":\"covers/card10438011.webp\",\"ids\":[\"10438011\",\"10438012\"],\"who\":\"安养寺姬芽\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBEther%20Aria%EF%BC%BD%E5%AE%89%E9%A4%8A%E5%AF%BA%E5%A7%AB%E8%8A%BD\"},\"10438021\":{\"title\":\"Oracle Étude\",\"member\":\"安養寺姫芽\",\"file\":\"covers/card10438021.webp\",\"ids\":[\"10438021\",\"10438022\"],\"mode\":\"DESTROYER\",\"trait\":\"Nuclear\",\"appeal\":\"Elysion\",\"who\":\"安养寺姬芽\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBOracle%20%C3%89tude%EF%BC%BD%E5%AE%89%E9%A4%8A%E5%AF%BA%E5%A7%AB%E8%8A%BD\"},\"10518011\":{\"title\":\"Oracle Étude\",\"member\":\"桂城泉\",\"file\":\"covers/card10518011.webp\",\"ids\":[\"10518011\",\"10518012\"],\"mode\":\"REALIZER\",\"trait\":\"Nuclear\",\"appeal\":\"Elysion\",\"who\":\"桂城泉\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBOracle%20%C3%89tude%EF%BC%BD%E6%A1%82%E5%9F%8E%E6%B3%89\"},\"10528011\":{\"title\":\"Oracle Étude\",\"member\":\"セラス柳田リリエンフェルト\",\"file\":\"covers/card10528011.webp\",\"ids\":[\"10528011\",\"10528012\"],\"mode\":\"FUTURE\",\"trait\":\"Nuclear\",\"appeal\":\"Elysion\",\"who\":\"塞拉斯\",\"wiki\":\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBOracle%20%C3%89tude%EF%BC%BD%E3%82%BB%E3%83%A9%E3%82%B9%20%E6%9F%B3%E7%94%B0%20%E3%83%AA%E3%83%AA%E3%82%A8%E3%83%B3%E3%83%95%E3%82%A7%E3%83%AB%E3%83%88\"},\"10314011\":{\"ids\":[\"10314011\"],\"title\":\"水彩世界\",\"who\":\"日野下花帆\",\"file\":\"covers/card10314011.webp\",\"wiki\":\"index.html#gallery/s504\",\"song\":\"s504\"},\"10314010\":{\"ids\":[\"10314010\"],\"title\":\"水彩世界\",\"who\":\"日野下花帆\",\"file\":\"covers/card10314010.webp\",\"wiki\":\"index.html#gallery/s504\",\"song\":\"s504\"},\"10314190\":{\"ids\":[\"10314190\"],\"title\":\"抱きしめる花びら\",\"who\":\"日野下花帆\",\"file\":\"covers/card10314190.webp\",\"wiki\":\"index.html#gallery/s662\",\"song\":\"s662\"},\"10315390\":{\"ids\":[\"10315390\"],\"title\":\"今、過去、未来の三原色\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315390.webp\",\"wiki\":\"index.html#gallery/s883\",\"song\":\"s883\"},\"19315010\":{\"ids\":[\"19315010\"],\"title\":\"ペレニアル\",\"who\":\"日野下花帆\",\"file\":\"covers/card19315010.webp\",\"wiki\":\"index.html#gallery/s890\",\"song\":\"s890\"},\"10215271\":{\"ids\":[\"10215271\"],\"title\":\"いつでも、いつまでも\",\"who\":\"乙宗梢\",\"file\":\"covers/card10215271.webp\",\"wiki\":\"index.html#gallery/s747\",\"song\":\"s747\"},\"10215270\":{\"ids\":[\"10215270\"],\"title\":\"いつでも、いつまでも\",\"who\":\"乙宗梢\",\"file\":\"covers/card10215270.webp\",\"wiki\":\"index.html#gallery/s747\",\"song\":\"s747\"},\"10225180\":{\"ids\":[\"10225180\"],\"title\":\"抱きしめる花びら\",\"who\":\"夕雾缀理\",\"file\":\"covers/card10225180.webp\",\"wiki\":\"index.html#gallery/s662\",\"song\":\"s662\"},\"10225271\":{\"ids\":[\"10225271\"],\"title\":\"いつでも、いつまでも\",\"who\":\"夕雾缀理\",\"file\":\"covers/card10225271.webp\",\"wiki\":\"index.html#gallery/s747\",\"song\":\"s747\"},\"10225270\":{\"ids\":[\"10225270\"],\"title\":\"いつでも、いつまでも\",\"who\":\"夕雾缀理\",\"file\":\"covers/card10225270.webp\",\"wiki\":\"index.html#gallery/s747\",\"song\":\"s747\"},\"10235241\":{\"ids\":[\"10235241\"],\"title\":\"いつでも、いつまでも\",\"who\":\"藤岛慈\",\"file\":\"covers/card10235241.webp\",\"wiki\":\"index.html#gallery/s747\",\"song\":\"s747\"},\"10235240\":{\"ids\":[\"10235240\"],\"title\":\"いつでも、いつまでも\",\"who\":\"藤岛慈\",\"file\":\"covers/card10235240.webp\",\"wiki\":\"index.html#gallery/s747\",\"song\":\"s747\"}}</script>\n\n</template><template id=\"layout-names\">\n\n<header><div>\n<a><i></i>莲之空档案馆</a>\n<div><button>目录</button><button>A−</button><button>A＋</button><button>◐</button></div>\n</div><div><div></div></div></header>\n<main>\n<section>\n\n<div><div>档案馆长读　／　02　　 人物篇</div>\n<h1>从日野下同学，<br>到花帆</h1>\n<p>梢什么时候开始这样叫她？<br>花帆又为什么留下了那声「前辈」？</p>\n<div><span>创作</span> <span>Morphesius</span>\n<span>整理、排版</span> <span>ChatGPT</span>\n<time>2026.12.30</time></div></div>\n<button>花帆　／　Reflection in the mirror　⤢</button>\n</section>\n<div><span>六部 · 二十三章 · 双向称呼索引　<span>含 103 至 105 期毕业剧情</span></span><a>世界观长读　↗</a></div>\n<div>\n<aside><a></a><h2>阅读目录</h2><nav><div>第一部 · 还在叫姓的时候</div><a><span>01</span>迷路的新生</a><a><span>02</span>吉他与舞步</a><a><span>03</span>练习表</a><div>第二部 · 可以靠你吗</div><a><span>04</span>再组一次</a><a><span>05</span>梢的愿望</a><a><span>06</span>枫糖红茶</a><div>第三部 · 轮到花帆当前辈</div><a><span>07</span>花帆的第一份词</a><a><span>08</span>吟子肯叫到哪里</a><a><span>09</span>两位前辈的分工</a><div>第四部 · 留在名字后面的字</div><a><span>10</span>她舍不得的那杯茶</a><a><span>11</span>两次出门</a><a><span>12</span>天亮以后</a><a><span>13</span>下一杯，给大家</a><div>第五部 · 镜头前的两个人</div><a><span>14</span>直播间里的两副引号</a><a><span>15</span>花帆观察日记</a><a><span>16</span>一百七十天</a><a><span>17</span>借来的口头禅</a><div>第六部 · 欢迎回来</div><a><span>18</span>没有声音的电话</a><a><span>19</span>就算没有我</a><a><span>20</span>请换一句问候</a><a><span>21</span>两个字的分量</a><a><span>22</span>彼此彼此</a><a><span>23</span>两杯都要</a><div>附录 · 重读与查证</div><a><span>24</span>称呼索引</a><a><span>25</span>花帆怎样叫梢</a><a><span>※</span>参考资料与图源</a></nav><a>↑　返回开头</a></aside>\n<article>\n<div></div>\n<div><p>先从一句请人帮忙的话读起。后来，同一个人又开口请了她很多次，帮忙写歌，陪自己走一段路，替大家泡下一杯茶。每一回，她怎样叫住花帆？</p>\n<div><a>从头读</a><a>花帆篇 · 所有人都要绽放吗？ ↗</a><a>山上的改口</a><a>花帆试叫</a><a>WM 对读</a><a>吟子的请求</a><a>梢怎样叫花帆</a><a>花帆怎样叫梢</a></div>\n<p>补读　<a>梢的努力</a> · <a>九个人的茶</a> · <a>部室外的声音</a> · <a>那通电话</a> · <a>就算没有我</a> · <a>两种「前辈」</a> · <a>按写法查</a></p>\n<details><summary>查证与听读　·　406 处剧本定位　／　40 条书目</summary>\n<p>日文短引随附中文意译。「日野下同学」是本文对「日野下さん」的译法，涉及称呼差别时保留「さん」和「センパイ」。对白中的省略号按剧本，表演指示会另外说明。推想与感想归本文整理者。</p>\n<p>网页与离线分享版保留卡号、语音类别、节目时间和来源，不附音视频或剧本。 逐处注明配信原声、官方回顾或观众笔记。<a>查书目与图源</a>。</p></details>\n<button>简化行号</button></div>\n<section id=\"first\" class=\"chapter\"><div class=\"partLabel\">第一部　还在叫姓的时候</div><h2><span>01</span>再帮我一个忙，好吗</h2><p>梢第一次给花帆讲学校的掌故，说的是每年有一百个新生在山里遇难，大半下落不明。说到这里，她还叹了一句，自己的同班同学也有好些人没能回来。眼前的女孩子才刚吓得腿软了一回。梢听她叫得厉害，指给她看了看，那头怪物是学校养的水獭，学生会常来喂的。好容易从水獭那里捡回一条命，转眼又赶上一百人的大案。梢这才承认，失踪的事是开玩笑的。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L52-254</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L485-541</span></p><p>连这孩子姓什么都还不知道，梢已经有了好几个叫法。起初叫她活泼可爱的新同学，抱起她要往保健室送，听她说可以自己走了，犹自担心有没有扭到哪里。等问起怎么会在山里，花帆差点说漏嘴，忙改口说迷了路。梢给她算了算，从学校迷到山里，得先走出正门，或者翻过很高的围栏。好厉害的小路痴呀。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L220-460</span></p><p>要是请两个人各自讲讲那天的事，恐怕很难选中同一个开头。花帆可以说，有位漂亮的前辈把我救了下来，还替我弄干净了新制服。若把镜头多留给梢一会儿，会发现她已经跟这孩子道过别了。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L588-628</span></p><p>叫住她的是花帆。看前辈有东西要搬，想搭把手。梢逗她说，放心，我不会告诉别人你想逃出学校的。花帆急了，她才道歉，收下了这份好意。到了部室，梢才说，刚才想想要一个人把东西搬这么远，心里还有点犯愁。一路上有人陪着说说话，已经帮了大忙。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L641-795</span></p><p>我很喜欢她们在路上颠倒过来的这点次序。往后有好长一段时间，花帆总在算自己离帮得上梢还缺多少东西，歌，舞，体力，前辈们一届届积下来的经验。那天在山里她一样也没有。梢已经很高兴回去的路上有她了。</p><p>到这时梢才想起来问名字。女孩子先交出了两个字，又连名带姓说了一遍。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L795-837</span></p><blockquote><span>花帆です。日野下花帆っていいます。</span><p>花帆。我叫日野下花帆。</p><cite>花帆 · 103 期第 1 话　<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L795-826</span></cite></blockquote><p>二年级的乙宗梢请她坐下来喝茶，算作谢礼。顺便一问，为什么要逃跑？花帆说自由太远了，明明蓝天一直伸向远方，自己却够不着。梢小声纠正，天已经全是暮色了。花帆追问，前辈在这里过了一年，难道没觉得拘束过吗？关于她自己这一年，梢几乎没讲什么。她只说，自由也有眼睛看不见的。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L826-1041</span></p><p>第一声带着名字的「前辈」就落在这段近乎审问的茶话里。「はい、梢センパイ……。」是的，梢前辈……花帆老老实实地认下了逃跑的理由。她还在为自己没能逃出去而伤心。等到下一回连名带称呼说起梢，话尾已经变了。她说，梢前辈正闪闪发光地绽放着呢。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L968-982</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L1337-1344</span></p><p>紧接着就是那一声「ねえ、日野下さん。」日野下同学，你能不能再帮我一个忙？你的烦恼我没办法马上解决，不过有个你还不知道的世界，我想让你看看。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L1055-1092</span></p><div><div><div><small>活动记录 · 梢　10300102 / L1055</small><div>梢想请这位新生帮个忙</div></div></div></div><p>花帆到了台下，发现同年级的沙耶香也受人邀请来了。演出开始，她望着台上发亮的梢，在身旁的沙耶香说出好漂亮的时候，用自己最珍重的一个词形容了这位前辈。花开了。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L1197-1337</span></p><p>接下来的几分钟里，花帆看见一件她自己还做不到的事。沙耶香走到缀理跟前，请她让自己入部。梢还在向日野下同学解说，眼下活动的成员就是自己和缀理两个人，缀理已经把人数数到三了。她有了后辈，亲昵地叫她「さや」。花帆的台词栏里只有一串省略号。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L1731-1944</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L1979-2087</span></p><p>梢转过来，开口说日野下同学，要是你愿意的话。花帆结结巴巴地接了一声。停了一停，梢说，下周还有演出，人手实在不够，你肯来帮忙吗？花帆答应了，这点忙的话，我可以。告别前，她鼓起勇气把梢又叫住了一次。她有一句话无论如何想亲口告诉前辈，刚才的演出真好看。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L2107-2218</span></p><p>她也要开出自己的花来。猜猜花帆下一步往哪儿跑？</p><p>学生会室。请多开几班到金泽站前的接驳巴士吧，最好天天都有！人家问理由。花帆倒觉得奇怪，这还用问？那样肯定更好玩呀。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L2253-2272</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 3 · L27-80</span></p></section>\n<section id=\"guitar\" class=\"chapter\"><h2><span>02</span>经纪人的工作，刚刚又多了一项</h2><p>班上有个同学想退学。花帆这么跟梢说。进来一看，和想象里差得太远，连别的学校的介绍册都在要了。花帆差点把想退学三个字说死，又赶紧改口，那位同学好像是这么想的。梢顺着这个说法问下去，那孩子想上怎样的学校呢？花帆纠正了她，重要的大概是想怎么过日子。每天都闪闪发亮，身边有一圈过得开心的朋友，自己也很开心。<span class=\"lineRef\">103 期 · 第 1 话 · Part 3 · L504-691</span></p><p>于是梢向日野下同学提了个主意。由你来替那孩子把这里变得有趣，怎么样？<span class=\"lineRef\">103 期 · 第 1 话 · Part 3 · L696-744</span></p><p>想象一下，假若听完那些烦恼，梢当即向花帆作了保证，你只要加入我们，以后一定很开心。花帆所能做的，大概就是进部等着看她说得准不准。偏偏梢请她给那位同学想办法，手边又正有一大堆能拜托给她的活儿。忙着忙着，花帆就有了个新称呼，学园偶像部的经纪人。<span class=\"lineRef\">103 期 · 第 1 话 · Part 3 · L812-889</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 3 · L946-1048</span></p><p>梢准备在新生欢迎会上拿一首新曲出来。她作曲惯用吉他或键盘，曲子写到半截，想找个人听听。花帆一口气说了三遍想听。听完要把有问题的地方指出来哟。那办不到！梢叫她别拒绝得这么精神，拜托啦，经纪人。花帆抗议，没听说经纪人还有这种工作。刚加上的，梢说。我会用心唱，专唱给你一个人听。<span class=\"lineRef\">103 期 · 第 1 话 · Part 4 · L195-325</span></p><p>挑毛病的结果是，声音清亮，舒展，有劲儿，音乐考试能拿一百二十分，真拿到台上唱，感动得流下来的眼泪能把莲之空淹到湖里。梢听得有些不好意思。平时很少有人这么使劲儿地夸她。到头来，这位没能提半句修改意见的经纪人，倒给写曲子的人添了信心。<span class=\"lineRef\">103 期 · 第 1 话 · Part 4 · L394-548</span></p><p>有了词曲，还要编一段合适的舞。梢平时会托缀理帮着试一试，这回缀理正忙着带村野同学。梢又叫了声日野下同学。花帆听到这几个字，已经知道要问这回又是什么事了。<span class=\"lineRef\">103 期 · 第 1 话 · Part 4 · L758-898</span></p><blockquote><span>それじゃあ私のギターに合わせて、最初から踊ってみて。</span><p>那么，跟着我的吉他，从头跳一遍试试吧。</p><cite>梢 · 103 期第 1 话　<span class=\"lineRef\">103 期 · 第 1 话 · Part 4 · L911-971</span></cite></blockquote><p>背再挺直一点，想象有根细铁丝一直通到指尖。对，很好。说好了跳得奇怪也不许笑，梢答应的时候就笑了，被花帆当场抓住。梢慌忙辩解，只是自己觉得开心了。第一次听这段对话，也许会觉得前辈又在捉弄人。重读时我倒很愿意照她说的去听。刚才还在问她作曲居然真的是把曲子写出来的那个人，已经在跟着她教的动作跳舞了。刚才独自抱着吉他写歌的人，如今也有舞伴了。<span class=\"lineRef\">103 期 · 第 1 话 · Part 4 · L195-225</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 4 · L911-1023</span></p><p>等花帆说到自己不会上台，梢轻轻巧巧地反问，要不就上去试试？一直肯过来帮我，真的从头到尾都只出于好心吗？她看花帆胸口藏着一股劲，急着就要冲出来了。接下去这一步，需要花帆自己来走。<span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L277-451</span></p><p>日文读者 NONBA 在读第 1 话时对这里颇有保留。一个连学都想退的人，最强烈的感受恐怕仍是对处境的失望。由她仰慕的前辈替她指认另一种心情，会不会连她自己都分不清到底想要什么？这个疑问值得留着。花帆当面问过梢，我该怎么办。听过一场很棒的演出，跟着吉他跳起来很开心，和决定要在这里过上三年，中间还有很长一段路。<sup><a>〔1〕</a></sup><span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L518-634</span></p><p>梢拿自己家里的事回答她。家中几代人都做音乐，花了那么多心思送她去学，当初听她说要做学园偶像，反对得很厉害。要是再发现这双手为了做衣服被针扎伤，怕是要晕过去了。花帆以为前辈硬顶过去了。梢说她和家人谈过，讲了自己到底想做什么。到现在，她也不敢说父母全懂了。<span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L645-857</span></p><p>花帆给出的回答，最后兜回了那位想退学的同学。她先向班里的朋友宣布，自己决定不退学了。还有好些人和自己一样，也觉得在这里过得没意思。想让她们过得开心，像梢前辈曾经为自己做过的那样。她跑去告诉梢，她决定做能让大家都开出花来的学园偶像。梢说，在台上望见她的时候就隐约觉得会有这么一天。说不定，还要早到初次见面的时候。<span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1359-1496</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1662-1778</span></p><p>然后，梢叫了她的名字。</p><blockquote><span>花帆さん、あなたを歓迎するわ。ようこそスクールアイドルクラブへ。</span><p>花帆，欢迎你。欢迎加入学园偶像部。</p><cite>梢 · 103 期第 1 话　<span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1788-1817</span></cite></blockquote><p>梢送出第一份礼物，剧本在这里放进了<a>《水彩世界》</a>的器乐声。演出过后，同学们围上来讨签名。梢在旁边笑着说，这么快就有人给你加油了呀，日野下同学。<span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1817-1869</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1938-2015</span></p><aside><strong>原声复核 · 第一次听见「花帆さん」</strong><p>日文读者成成　戌把第 3 话当作梢最初这样叫花帆的场景。沿着这条线往回听，第 1 话第 5 节欢迎入部时已经能听到「花帆さん」，同节演出后又是「日野下さん」。两处日文文本和配音一致。游戏日文语音 R2606100 对应的两句分别是 vo_adv_10300105_0532_m1021_01@kozue 和 vo_adv_10300105_0544_m1021_01@kozue。版本里确有这一来一回，原因没有交代。<sup><a>〔2〕</a></sup><span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1788-1817</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L2004-2015</span></p></aside><div><div><div><small>活动记录 · 梢　10300105 / L1788</small><div>欢迎入部时的「花帆さん」</div></div></div><div><div><small>活动记录 · 梢　10300105 / L2004</small><div>同一节又回到了「日野下さん」</div></div></div></div><div><figure><button></button><figcaption>日野下花帆 · 水彩世界</figcaption></figure><figure><button></button><figcaption>乙宗梢 · 水彩世界</figcaption></figure></div><h3>同一件衣服，一边在做，一边在算日子</h3><p>听两张《水彩世界》的卡，可以试着把顺序倒过来。先听花帆。她喜欢极了自己身上这套衣服，数着它的来头，第一次和梢前辈一起踏上舞台，还有，梢前辈特意给自己做的！数着数着，话题就跑到了明年。等我上了二年级，是不是也能像前辈那样什么都会了？说出口，自己好像先觉得有点悬。</p><p>换梢来讲。她把这段记忆往前拨到衣服还没有做好的时候。花帆穿什么最漂亮？光是这么想就很开心。接着她说起，从舞台到歌到衣装，都可以自己动手。所以，想成为怎样的自己，就能朝那边试一试。花帆在想「到了她的年纪」，梢想的却是「穿在她身上」。两个人隔着同一件衣服，朝不同的方向望。</p><div><figure><button></button><figcaption>日野下花帆 · 水彩世界</figcaption></figure><figure><button></button><figcaption>乙宗梢 · 水彩世界</figcaption></figure></div><div><div><div><small>日野下花帆 · 特训 1　00:00–00:25</small><div>花帆想起一起迈出的第一步，算起离二年级还有多久</div><a>1031401 · 水彩世界 ↗</a></div></div><div><div><small>乙宗梢 · 特训 1　00:00–00:28</small><div>梢拿起笔，先想什么衣服最衬花帆</div><a>1021402 · 水彩世界 ↗</a></div></div></div><p>这段回忆里，梢已经说「花帆さん」。衣装是哪一回的衣装，讲它的时候梢又习惯怎么叫人，要各记一笔。不能把回忆的声音剪下来，贴回两人初次见面的那天。</p></section>\n<section id=\"lesson\" class=\"chapter\"><h2><span>03</span>她想把自己的办法教给花帆吗</h2><p>第 2 话，花帆郑重报上全名，宣布从今天起正式入部。部长乙宗梢也郑重欢迎日野下同学。缀理在一旁道喜，这下好了呢，梢。梢问什么意思。缀理说，你每天每天一开口就是，要是花帆肯进部就好……咳！梢抢过话头，人多了活动范围就会扩大，部费也好申请了。<span class=\"lineRef\">103 期 · 第 2 话 · Part 1 · L508-572</span></p><p>这几句比梢自己的预感多告诉了我们一点。迎新那天她说的是觉得花帆会来。缀理听了好多天的，是梢盼她来。</p><p>可人真的来了，轮到梢跑去问缀理，我该怎么办。花帆刚起步，马上上台，又去做配信，光看她玩得开心就让她一口气做这么多，真没问题吗？梢最熟悉的是沙耶香练基本功那条路。认准一件事，一步一步往前走，回头看看自己走过的脚印，心里就安定了。可她认识缀理。万一日野下同学也能靠感觉一下子做到许多事，拿现成的模子教，教没了她身上最好的东西怎么办？缀理出了个极简单的主意。问问她本人呢？<span class=\"lineRef\">103 期 · 第 2 话 · Part 3 · L792-1000</span></p><p>有趣的是，花帆也在看沙耶香。梢拿她作参照，想弄明白花帆适合怎么练。花帆看着人家练习的样子，心里冒出来的感想是，好漂亮。直到梢跟她说起自己为什么愿意把天天努力的样子也播出去，花帆才把那份心动，和坐在台下看梢表演那一天接到了一起。看着有个人那么用功，自己也想跟着努力一把。原来这个念头，在演出开始以前就能传给观众。<span class=\"lineRef\">103 期 · 第 2 话 · Part 5 · L595-799</span></p><p>梢很羡慕她的讨人喜欢，觉得自己能拿出来给人看的，只有一路下过的功夫。花帆偏偏点名想学这个。她把同一个词说了两遍，头一遍说光是开心还不够，听起来像是新生终于懂得该吃苦了。后半句紧跟着跑出来，她想办一场超级、超级开心的演出！<span class=\"lineRef\">103 期 · 第 2 话 · Part 5 · L633-669</span><span class=\"lineRef\">103 期 · 第 2 话 · Part 5 · L794-865</span></p><p>这回梢答应得很彻底。市里有场许多学园偶像参加的活动，按观众投票排位，既然要去，目标就定第一吧。离演出还有几天。花帆接过练习表，怯生生地确认，这是一星期的量吗？梢说，当然是一天。我把自己初中时练的内容整理了一下。<span class=\"lineRef\">103 期 · 第 3 话 · Part 1 · L310-546</span></p><p>梢还要和她穿一套传下来的衣装。两个人头一次一起穿，也是梢盼了许久的一天。面对这样高兴的前辈，花帆知道了台上有件多要紧的东西等着自己。梢也在这段日子里听花帆讲了名字的来历。<span class=\"lineRef\">103 期 · 第 3 话 · Part 2 · L378-533</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 2 · L552-615</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 2 · L1002-1089</span></p><p>她家种花毛茛，春天一到，颜色清淡得像粉彩，铺开一大片。“花帆”就是家里人想着那片花起的。花帆小时候却有些怕这个名字。隔窗看过去，每一株都长得整整齐齐。自己常生病，在学校有时连别人的游戏都参加不了。好像连名字都在期望她规规矩矩长好，偏偏她不知道自己能不能像它们那样漂亮地开出来。后来两个妹妹带她上了山坡。在那里，她见到了同样的花，自己长在那里，也开了。<span class=\"lineRef\">103 期 · 第 3 话 · Part 2 · L1035-1089</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 2 · L1128-1332</span></p><p>听过她讲花毛茛的故事，再想起那张练习表，我就有点笑不出来了。花帆从小有好多事想做，怕自己一逞强又发烧，惹父母担心，只好作罢。好不容易有个人把这样一张表交到她手里，相信她能做得到。可站在她眼前的梢，也有一个想穿上那套衣装的梦。自己的脚踝不对劲，是该立刻告诉她，还是多练一点，好赶上她？<span class=\"lineRef\">103 期 · 第 3 话 · Part 2 · L1002-1023</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 1 · L1383-1474</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 3 · L306-478</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 4 · L218-389</span></p><p>花帆选了后者。夜里偷偷练，脚上一直不舒服，先以为是用功不够，又拿撞到柜子的小脚趾搪塞。一个转身没站稳，梢护住了她。等到脚上裹着绷带的梢先说出对不起，花帆听见她道歉的理由，竟是把你珍贵的舞台弄砸了。<span class=\"lineRef\">103 期 · 第 3 话 · Part 3 · L829-896</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 3 · L944-1061</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 3 · L1181-1332</span></p><p>同一座还没登上去的舞台，到了两个人嘴里，都成了对方的。</p><div><figure><button></button><figcaption>日野下花帆 · 謳歌爛漫</figcaption></figure><figure><button></button><figcaption>乙宗梢 · 謳歌爛漫</figcaption></figure></div></section>\n<section id=\"partner\" class=\"chapter\"><div class=\"partLabel\">第二部　可以靠你吗</div><h2><span>04</span>大仓库里，梢把邀请又说了一遍</h2><p>是个忘在部室的书包把花帆领回了梢身边。</p><p>她本来已经在想，梢前辈一定讨厌我了。回去取书包，险些给地上的纸箱绊一跤，低头才认出来，箱子里有梢偶尔会摊开的那种本子。学园偶像笔记。一本又一本，前辈的前辈，往上还要数好多届。页面上画着奇形怪状的人像，花帆边翻边笑，这要是给本人发现了，怕是得挨骂吧。笑到一半，她读见一位不知哪一年入学的女孩子留下的几行字。<span class=\"lineRef\">103 期 · 第 3 话 · Part 4 · L218-389</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 4 · L530-629</span></p><p>那孩子也想帮上前辈的忙，苦于自己本领不够，偷偷下了好大功夫。原想少给前辈添点麻烦，可前辈一点也没高兴。写到自己太傻，只顾着自己，其实还想和前辈多……后面的字被眼泪洇开了。花帆认出了自己。<span class=\"lineRef\">103 期 · 第 3 话 · Part 4 · L633-648</span></p><p>假如箱子里只装着过去几届的成绩、衣装和奖状，花帆大概还会继续算自己差了多少。幸好连这样一张写得难为情的纸，莲之空都给她留了下来。她忽然想到，倘若一本本接到了今年，那这一年的后辈，也可以看到前辈在想什么了。</p><p>找到了。给花帆安排的训练，梢竟写得这样细。可花帆自己呢，偏偏跑去偷偷加练。再往下读，日文剧本把两个人的名字并排写在了台词前面。纸上明明是梢的心事，读它的人和写它的人在这里共用一行台词。<span class=\"lineRef\">103 期 · 第 3 话 · Part 4 · L652-697</span></p><p>教后辈，尽是不如意的地方。可是有意思，值得做。看着她一天一天长进，简直像自己有了长进一样高兴。希望她能一直做下去，往后一定有许多辛苦，许多叫她受伤的事，走过去还有更开心的事在等着她。原来后辈可以这么可爱。为了这个孩子，自己什么都愿意做。<span class=\"lineRef\">103 期 · 第 3 话 · Part 4 · L680-697</span></p><p>这里有一处很温柔的错位。花帆担心自己努力得还不够，悄悄把练习的时间加长。她最想让梢看到的，纸上的梢早就看到了。连花帆自己都没留心的那一点点进步，有个人一直在按天数。花帆拿上本子去找她。这次，她有话要讲。<span class=\"lineRef\">103 期 · 第 3 话 · Part 4 · L701-794</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L126-146</span></p><p>缀理指了条路，找不到梢就去大仓库看看。花帆绕了几圈，先把出口弄丢了。她喊救命，冒出来一位迷宫精灵，仔细一看，是学生会长沙知。沙知把她领到地方，没等一句谢谢说完，人已经不见了。花帆正对着一张照片发愣，身边有人开口，告诉她那是莲之空的前辈们拿下 LoveLive 冠军的一刻。梢也从缀理那里听说，花帆可能往这里来了。<span class=\"lineRef\">103 期 · 第 3 话 · Part 4 · L839-865</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 4 · L919-1041</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L29-116</span></p><p>花帆手里的笔记，梢自己拿来读的理由，和她刚才读到那片泪痕的感受很像。那些让她憧憬的人，原来也有天天发愁、不知道还能怎么改进的时候。梢总有这样的烦恼，所以至少在后辈面前，要挺起背来，摆出一点好看的样子。还记得试舞时梢怎么教花帆的吗？把背再挺直一点。如今花帆知道，这个动作，梢自己也一直在练。<span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L146-222</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 4 · L911-933</span></p><p>花帆请梢好好骂她一顿。梢信任自己，自己却没能信任梢说的话，越过了那张练习表。她还想把这个组合做下去，所以今天一定要把错处说清楚。梢答应了。日野下同学，你做得不对。你受伤，我会难过。下回别这样了。<span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L232-316</span></p><p>接下来梢说，轮到我了。你也得批评我呀。演出日期是我硬定下来的，早该听听你在怕什么，好好跟你商量。花帆一下子说不出这有什么好责备的地方。对花帆来说，能被前辈好好训一次，已经足够表明她在这里还有下一次了。梢却要她学着指出来，前辈也会把事情弄错。<span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L326-373</span></p><p>再听听梢接下来怎么开口。日野下同学，要是你愿意的话。和梢第一次请花帆看完演出后，那句没说完的邀请多像。那一回梢停顿过后，请她来帮忙。这一次梢把自己笨拙、爱认死理、不知变通的毛病都带上了，问她还愿不愿意跟这样的我一起做学园偶像，和我一起穿这身衣服。花帆还是过不去，觉得自己没资格穿。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L2107-2161</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L393-416</span></p><blockquote><span>お願い、花帆さん。</span><p>拜托了，花帆。</p><cite>梢 · 103 期第 3 话　<span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L421-436</span></cite></blockquote><div><div><div><small>活动记录 · 梢　10300305 / L421</small><div>大仓库的「お願い」</div></div></div></div><p>再和我组一次吧。我想站在努力的你身旁。</p><p>在「日野下さん」和「花帆さん」之间，花帆连一步舞都没来得及多练。她问的是自己够不够格穿上前辈传下来的衣服，梢只能把邀请说得再明白一点。这个位置，她自己很想要。想要的是那个可以站在花帆身旁的位置。<span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L393-436</span></p><p>这次花帆也发出了一份邀请。原先她相信，只要努力，一个人也能开花。现在她想和梢前辈一起开。两个人对演出大小已经没什么要求，伤还要好好休养几天。后来她们一起报出「スリーズブーケ」的名字。那时响起的<a>《Reflection in the mirror》</a>，花帆后来记得很清楚，成为这个组合的一员后，头一首唱的就是它。<span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L446-529</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L565-682</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L803-885</span><span class=\"lineRef\">104 期 · 第 1 话 · Part 18 · L227-242</span></p><p>要分辨这声「花帆さん」和欢迎入部那次有什么不同，还得多听一会儿。商量下回演出时，梢这么叫她。花帆拿到四月的月度 MVP，梢为她高兴，也这么叫她。转过头就问，今天早练怎么没来？花帆一听要补练，马上拿梢叮嘱自己好好休息的话去堵她。现在她连前辈给的练习量是不是太大，都敢当着前辈的面嚷嚷了。<span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L667-682</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L951-1024</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L1065-1157</span></p><h3>台下有个人，看得眼睛疼</h3><p>刚才在台上，梢和花帆都说想站到对方身旁。到下一话开头，镜头往台下挪了一排。那里也有两个人并肩站着。</p><p>沙耶香在台下喊，花帆，乙宗前辈，好漂亮呀！胸口涨得满满的，怎么也得喊出来才行。身边的缀理倒是说了句极轻的话。小梢，你当上了呀。学园偶像。沙耶香问，您说什么？缀理说，没什么。<span class=\"lineRef\">103 期 · 第 4 话 · Part 1 · L57-141</span><span class=\"lineRef\">103 期 · 第 4 话 · Part 1 · L166-229</span></p><p>下回碰上花帆来跟她们练习，缀理跳着跳着，跳起了花帆她们的舞。沙耶香一问，她自己也才发觉。能请花帆再跳一遍给我看吗？可等梢把下一回登台的机会带回来，问缀理要不要跟村野同学一起上，缀理连着推掉了两次。<span class=\"lineRef\">103 期 · 第 4 话 · Part 2 · L570-781</span><span class=\"lineRef\">103 期 · 第 4 话 · Part 2 · L913-1053</span></p><p>梢请花帆去陪沙耶香练习，等花帆跑远了，才问缀理到底怎么回事。缀理说，忘不掉。小梢和花帆留在眼睛里，烙得好疼。谁来看都知道，那两个人合起来就是一支小队。「完璧じゃないのに完璧。」明明不完美，却又完美极了。自己怎么跳，台上都只有一个夕雾缀理。<span class=\"lineRef\">103 期 · 第 4 话 · Part 2 · L1140-1197</span><span class=\"lineRef\">103 期 · 第 4 话 · Part 2 · L1205-1285</span></p><p>梢可不肯让她漏数一个人。那个想跟你一起演出、为此拼命努力的孩子呢？缀理说，小沙老问我该怎么做。我又讲不好。她还一个劲儿地来配合我。就像……去年的小梢。<span class=\"lineRef\">103 期 · 第 4 话 · Part 2 · L1332-1395</span></p><p>镜头在「去年」两个字说出口以前，已经转到了梢脸上。梢低下头，握紧了拳头。我们说好不再提去年的事了吧。可没过几句，她自己就提了。至少那时候，我还想再多知道一点你的心情。你也有过什么希望我替你做的事吧？<span class=\"lineRef\">103 期 · 第 4 话 · Part 2 · L1382-1424</span><span class=\"lineRef\">103 期 · 第 4 话 · Part 2 · L1510-1543</span></p><p>在她们两次提到「去年」中间，梢有点生气了。村野同学一句怨言都没有，自己练习去了，说不定还以为上不了台是自己做得不够好。缀理急得直摇头，我可没那个意思。梢数给她听，把自己的心情告诉对方，想一想对方的心情，你两样都不擅长。<span class=\"lineRef\">103 期 · 第 4 话 · Part 2 · L1446-1483</span></p><p>缀理叫了一声小梢。梢说起了花帆。</p><blockquote><span>私だって、花帆さんともっと信頼関係を築けるように、今だって努力しているの。</span><p>我也是呀。为了让我和花帆能再多信任对方一点，直到现在，我也还在努力呢。</p><cite>梢　<span class=\"lineRef\">103 期 · 第 4 话 · Part 2 · L1493-1509</span></cite></blockquote><div><div><div><small>活动记录 · 綴理　10300402 / L1243</small><div>缀理眼中的两个人</div></div></div><div><div><small>活动记录 · 梢　10300402 / L1505</small><div>梢说她到现在也还在努力</div></div></div></div><p>刚才还抱着胳膊在生气，讲到这里，剧本让梢闭上眼睛，拿手掩着嘴笑了。站在台下看，谁都知道她们两个是一队。站在花帆身边，梢用的是「もっと」，还想再多一点。</p><p>把她这两句话放在一起听，「私だって」和「今だって」在头尾各响一次。连我也是呀，到现在也还在。要是只留下台上彼此伸手那一幕，很容易以为组好了小队，信赖这件事就已经办妥了。原来梢和缀理一样，第二天起来，还是得想一想，今天要怎样才能让那个人再相信我一点。</p><p>后来缀理喘着气追上沙耶香，说想谈谈。她终于把自己的苦恼讲了一遍，忐忑地问，讲明白了吗？沙耶香答，没有。接下来轮到您听我讲。在我眼里，您才是学园偶像！缀理还想争辩，那时候我在台上只有一个人呀。沙耶香说，要是您非说一个人不行，那我就站在您身边。<span class=\"lineRef\">103 期 · 第 4 话 · Part 3 · L559-568</span><span class=\"lineRef\">103 期 · 第 4 话 · Part 4 · L30-81</span><span class=\"lineRef\">103 期 · 第 4 话 · Part 4 · L414-527</span><span class=\"lineRef\">103 期 · 第 4 话 · Part 4 · L658-784</span></p><h3>「一起」究竟从哪一步开始</h3><p><a>《フォーチュンムービー》</a>的两段声音能拼出一次商量。梢说她想往小队的歌里多添一点花帆自己的可爱，于是开口邀她一起写词。她很坦白，有的事一个人做起来挺难，两个人就能做得有趣。轮到花帆说，她把这件事说成了一种惯例。每逢要写新歌，前辈都会来和她商量。好开心呀。也好难啊。</p><p>最有意思的是花帆说到一半停下来想。该写什么好呢？过了一会儿，点子来了，干脆写一首我们自己当女主角的可爱的歌！梢在等的「花帆的颜色」有了很具体的形状。她请来的这个人一动笔，就把发出邀请的那个人也拉进故事里面了。</p><div><figure><button></button><figcaption>乙宗梢 · フォーチュンムービー</figcaption></figure><figure><button></button><figcaption>日野下花帆 · フォーチュンムービー</figcaption></figure></div><div><div><div><small>乙宗梢 · 特训 1　00:00–00:26</small><div>梢想把花帆的颜色也放进歌里</div><a>1021507 · フォーチュンムービー ↗</a></div></div><div><div><small>日野下花帆 · 特训 1　00:00–00:34</small><div>花帆试着想一个能让两个人都当上女主角的点子</div><a>1031506 · フォーチュンムービー ↗</a></div></div></div></section>\n<section id=\"wish\" class=\"chapter\"><h2><span>05</span>既然你说你有我</h2><p>「綴理にはもう村野さんが居て、私には花帆さんが居るから。」缀理已经有村野同学了，我也有花帆了。<span class=\"lineRef\">103 期 · 第 7 话 · Part 5 · L381-407</span></p><p>单把这句话摘出来，简直可以接在大仓库那声拜托之后，做个再圆满不过的收尾。放回第 7 话里，梢说它，是想让两个一年级不要再问了。</p><p>花帆和沙耶香很想看梢和缀理一起登台。她们查到，去年两位前辈明明已经通过了地区赛，却辞退了全国大会。梢告诉她们，自从前辈引退，另一位同伴又受了伤，就只剩自己和缀理去参赛。两人步调合不来，再继续下去谁也不会幸福。她没能站到缀理身边。现在各有各的搭档，大家大可以放心，这件事聊到这里为止。<span class=\"lineRef\">103 期 · 第 7 话 · Part 4 · L730-912</span><span class=\"lineRef\">103 期 · 第 7 话 · Part 4 · L1305-1331</span><span class=\"lineRef\">103 期 · 第 7 话 · Part 5 · L274-407</span></p><p>快到熄灯时间了。沙耶香提议，干脆穿睡衣去吧。于是梢在熄灯前，见到了要来继续刚才那个话题的花帆。你的好意我很高兴，可我现在不需要这些。花帆大声说，需要！梢想让她小点声，不如明天再谈，花帆已经把刚才那句话送还给她。是前辈自己说的，缀理前辈有沙耶香，梢前辈有我。<span class=\"lineRef\">103 期 · 第 7 话 · Part 5 · L981-1119</span></p><blockquote><span>今の梢センパイには、あたしが必要なんです！</span><p>现在的梢前辈，需要我！</p><cite>花帆 · 103 期第 7 话　<span class=\"lineRef\">103 期 · 第 7 话 · Part 5 · L1105-1123</span></cite></blockquote><p>大仓库里梢伸出手，花帆还在问自己有没有资格。隔了几话，她已经敢把“你需要我”说得比梢本人还响。这样强的口气，她拿来给谁争一个站在梢身边的位置呢？给缀理。她和沙耶香都在这里，两位前辈再也用不着像去年那样，只靠两个人去做。抚子祭的舞台，四个人一起上。<span class=\"lineRef\">103 期 · 第 7 话 · Part 5 · L1131-1215</span></p><p>梢到底在怕什么，还有好久才说出口。缀理察觉到她近来几乎不提 LoveLive 了，主动问她。梢说还有很多事得做，缀理能帮忙的话，她会很高兴。末了补上一句。<span class=\"lineRef\">103 期 · 第 8 话 · Part 3 · L1181-1253</span></p><blockquote><span>頼りにしているわ、綴理。</span><p>我就指望你了，缀理。</p><cite>梢 · 103 期第 8 话　<span class=\"lineRef\">103 期 · 第 8 话 · Part 3 · L1233-1253</span></cite></blockquote><p>请暂且记住这句话。梢完全能够叫着一个人的名字，说出自己有多倚重她，同时把她最想听的事藏起来。</p><p>直到一所强校向梢发出邀请，缀理问起那边是不是更有希望实现她的梦想，花帆才从梢口中听见去年那支舞的另一半。只剩两个人的时候，缀理兴冲冲做了一首让两人一起努力的曲子。梢练了又练，还是跳不好。嘴上一直告诉缀理自己没问题，临到上场却擅自把编舞改成只突出缀理一个人的版本。当时她认定这样胜算最大，能让学园偶像部延续下去。地区赛过了。站在她身边的人问她，为什么？<span class=\"lineRef\">103 期 · 第 8 话 · Part 4 · L1240-1432</span><span class=\"lineRef\">103 期 · 第 8 话 · Part 5 · L1235-1362</span></p><p>缀理当时也有被挖走的可能。梢如今怕自己当年耽误了她，偏偏这回轮到自己有机会去强校，她又打算拒绝。越说越绕的时候，梢终于把自己的目标说给花帆听。拿下 LoveLive 冠军。说完她自己才发现，已经好一阵子没提了。竟然连花帆都还没听她说过。去年这个时候，她能兴致勃勃地给还不懂 LoveLive 是什么的缀理放各种视频，一直看到天亮。<span class=\"lineRef\">103 期 · 第 8 话 · Part 5 · L1406-1569</span></p><p>我读到这里，才发觉自己也和花帆一样，把大仓库那张照片看得太快了。梢给她讲过莲之空拿下冠军的那一刻。她连一起去参加市里的活动都要大声说出争第一。可站在那张照片前的乙宗梢，有多想成为照片里面的人？花帆和她做了这么久的搭档，今天才听到她亲口说。<span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L69-106</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 1 · L418-452</span><span class=\"lineRef\">103 期 · 第 8 话 · Part 5 · L1494-1510</span></p><p>花帆能确认的只有一点，梢前辈当时一定没想拖缀理前辈的后腿。梢顺着她的话往下说，当然没想过，倒不如说，我只是……终于，她得去找缀理了。剩下一句加油，梢前辈，留给花帆说。<span class=\"lineRef\">103 期 · 第 8 话 · Part 5 · L1583-1671</span></p><p>梢亲自告诉缀理，自己那时候舍不得和她分开。现在也舍不得离开大家。她想留在这里实现这个梦。缀理说，她早知道梢带着没说出来的事去参加了预选。要是自己也能好好问一问就好了。后来四个人一起跳了<a>《DEEPNESS》</a>。官方莲 Note 在抚子祭回顾里选了梢同名卡的特训后语音。回想那场谈话，梢记得两只来牵自己的手，花帆和沙耶香，还有一直在等的缀理。<span class=\"lineRef\">103 期 · 第 8 话 · Part 6 · L173-288</span><span class=\"lineRef\">103 期 · 第 8 话 · Part 6 · L395-450</span><sup><a>〔3〕</a></sup></p><p>演出后，梢还有一句相当费劲的话要说。她先叫「村野さん」，等对方答应，自己改口，「いいえ、さやかさん。」同一个部的伙伴，一直这样客气，难道不觉得生分吗？缀理夸梢努力了。花帆像个实况解说员，等着看沙耶香选手怎么回答。等到对面终于叫出一声梢前辈，花帆笑了。这下子有种四个人是一支队伍的感觉了。<span class=\"lineRef\">103 期 · 第 8 话 · Part 7 · L203-377</span></p><p>和大仓库那一声对读，才知道梢也会把改称呼这件事本身，郑重拿出来跟人商量。她和沙耶香谈的是彼此能不能再亲近一点。她和花帆谈的是能不能再组一次。都从姓改叫名字，各自记住了不同的一天。</p><div><figure><button></button><figcaption>日野下花帆 · DEEPNESS</figcaption></figure><figure><button></button><figcaption>乙宗梢 · DEEPNESS</figcaption></figure></div></section>\n<section id=\"maple\" class=\"chapter\"><h2><span>06</span>要靠你了，花帆</h2><p>去年是自己放弃了全国大会。今年走到决赛，输了。</p><p>练了那么久，原来真的一天就结束了。花帆说自己到现在脚底下都还轻飘飘的，倒是梢前辈看起来和平常一样。梢反问，看起来是这样吗？部里的每个人都是头一次在 LoveLive 大会上尝到落败的滋味，做部长的，至少这种时候得打起精神来。<span class=\"lineRef\">103 期 · 第 15 话 · Part 1 · L620-745</span></p><p>她想过一会儿去看看大家，问花帆能不能一起来。花帆迟疑，梢等了等，再请她一次。<span class=\"lineRef\">103 期 · 第 15 话 · Part 1 · L755-834</span></p><blockquote><span>ね、お願い、花帆さん。</span><p>好不好，拜托你了，花帆。</p><cite>梢 · 103 期第 15 话　<span class=\"lineRef\">103 期 · 第 15 话 · Part 1 · L794-834</span></cite></blockquote><p>只比大仓库的那句话多了开头轻轻一声「ね」。花帆并不知道自己能做什么，先应下来。梢又像那天刚把东西搬进部室的时候一样，说要泡茶谢她。今天冷，先暖和暖和再出门。花帆赶快说我来帮忙。<span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L421-424</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L795-837</span><span class=\"lineRef\">103 期 · 第 15 话 · Part 1 · L834-876</span></p><p>等外头都跑过一圈，花帆以为大功告成，梢却说，还有个人想聊聊。原来还有自己。回到部室，这一回茶里放了枫糖。梢说，出门走了一趟，喝点甜的心里好安定些。花帆自觉并没像大家那样垂头丧气。那好，稍微听一会儿吧。梢拿出了吉他。<span class=\"lineRef\">103 期 · 第 15 话 · Part 5 · L765-799</span><span class=\"lineRef\">103 期 · 第 15 话 · Part 6 · L66-191</span></p><p>这一回我们终于可以听到，当初那个老抱怨经纪人工作太多的女孩子，跟着吉他迈出第一步的时候在想什么了。她记得梢弹琴，自己试着跳了跳。她那时想，说不定我也能做学园偶像呢。梢也承认了，为了让她感兴趣，自己着实想了不少办法。<span class=\"lineRef\">103 期 · 第 15 话 · Part 6 · L397-447</span></p><p>有那么多比我好的人，为什么偏偏是我？<span class=\"lineRef\">103 期 · 第 15 话 · Part 6 · L465-470</span></p><blockquote><span>この子となら、きっと、ラブライブ！を目指せると思ったの。</span><p>我想，和这个孩子一起，一定能以 LoveLive 为目标。</p><cite>梢 · 103 期第 15 话　<span class=\"lineRef\">103 期 · 第 15 话 · Part 6 · L470-486</span></cite></blockquote><blockquote><span>あるいは……この子と一緒に、ラブライブ！を目指したいと思ったのよ。</span><p>或者说……我想和这个孩子一起，向着 LoveLive 去。</p><cite>梢 · 103 期第 15 话　<span class=\"lineRef\">103 期 · 第 15 话 · Part 6 · L486-501</span></cite></blockquote><p>这两句话，连官方莲 Note 回顾故事时也把它们并排留了下来。第一句说的是「目指せる」，能。第二句换成了「目指したい」，想。梢没有撤回第一句，她确实看好花帆。可花帆问的是明明还有更好的人，为什么选我。假使梢只答到第一句，决赛刚刚输掉的这一天，花帆还有多少理由怀疑前辈当初看走了眼呢？<sup><a>〔4〕</a></sup><span class=\"lineRef\">103 期 · 第 15 话 · Part 6 · L465-501</span></p><p>果然，花帆接着就数起了自己的失误。初次站到那样的舞台上，慌了神，从头到尾全靠梢，连给她加油的人的脸都没看见。拖了后腿。明明已经练了那么多。说到这里，那句在脚底下轻飘飘地悬了好久的话终于落下来。输了。<span class=\"lineRef\">103 期 · 第 15 话 · Part 6 · L520-596</span></p><p>而梢偏偏提起了她的笑脸。你那么开心地在台上笑，我很喜欢。因为有你一起，我才能每天都这么努力。花帆认定自己一直在依靠梢的那些日子里，梢有一件事，也一直靠花帆。<span class=\"lineRef\">103 期 · 第 15 话 · Part 6 · L616-670</span></p><p>从部室出去，花帆还有兴致想今天是要练一会儿，还是开配信，好好向应援的人道谢。忽然想起来，茶杯忘了收！这下要让梢前辈替自己收拾了。<span class=\"lineRef\">103 期 · 第 15 话 · Part 6 · L902-970</span><span class=\"lineRef\">103 期 · 第 15 话 · Part 6 · L1044-1056</span></p><p>上一次折回部室取书包，她读见梢写在笔记上的心事。这一次折回去收杯子，写那些字的人就在眼前，正一个人掉眼泪。</p><p>梢说没事，不用担心。花帆问，我不行吗？梢说，这件事说给别人听也没用。花帆说，可是我想听。我想知道前辈为什么哭。她把那短短一句又问了一遍。<span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L81-203</span></p><blockquote><span>あたしじゃ、だめですか……？</span><p>我来听，也不行吗……？</p><cite>花帆 · 103 期第 15 话　<span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L165-203</span></cite></blockquote><p>不甘心。明明已经近到伸手就够得着了。梢看见大家都在学园偶像这条路上找到了某样东西，一个个在发光。自己呢？如果拿不到冠军，自己就什么也没有了。花帆急得说，前辈明明什么都会。梢答，那样也不够啊。小时候跑去告诉母亲，自己也要像那些女孩子一样拿到冠军的乙宗梢，为了那个梦把能押上去的全押上了。<span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L218-478</span><span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L522-601</span></p><p>花帆说，那就拿冠军吧。话一出口，她先承认了一件相当难堪的事。明明一直在梢身边，明明已经听她说过那么多次，自己却只以为自己懂了。第 8 话那个没能告诉搭档的梦，到第 15 话已经讲过许多遍。梢得哭得这样厉害，花帆才知道她输掉了什么。<span class=\"lineRef\">103 期 · 第 8 话 · Part 5 · L1494-1510</span><span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L654-776</span></p><p>她记得自己想要退学的时候，是谁来拉了她一把。她不要梢以后回想起做学园偶像的日子，只剩一段伤心的记忆。早练会天天来的，绝不再偷懒。怨言嘛，也许偶尔还是会有一点……她要让自己开出花，也要让梢前辈开出花来。<span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L794-942</span></p><p>这段话说到最后，花帆把自己的名字报得格外完整。</p><blockquote><span>梢センパイには、日野下花帆がいるんだって。そう信じてもらえるように、がんばりますから。</span><p>梢前辈还有日野下花帆。我会努力，让你能相信这一点。</p><cite>花帆 · 103 期第 15 话　<span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L996-1040</span></cite></blockquote><p>先前穿着睡衣跑来，她敢替梢断定，你现在需要我。今天她把这份笃定用在自己身上。要做到让梢往后在难以为继的时候，真的想得起来，身边有这么一个人。梢问她，愿意和我一起相信这个梦吗？花帆答应了。请留意紧接在这里的称呼。梢哭过，听过她的承诺，向她道了谢，仍然叫的是「花帆さん」。<span class=\"lineRef\">103 期 · 第 7 话 · Part 5 · L1116-1123</span><span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L1065-1123</span></p><p>还要再等一会儿。</p><p><a>《Dream Believers》</a>的器乐声响起来。六个人到了卯辰山公园，晚霞照着街道，她们来许下一年的愿。花帆要让自己开花，要让许多人绽开笑脸，要办一百万人一起参加的演出，要好好做基础练习，晚上尽量忍住不吃零食。慈已经嫌她愿望太多了。花帆还有，还有。她望着梢笑了笑，说出最后一项。拿下 LoveLive 冠军！<span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L1184-1276</span><span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L1290-1386</span><sup><a>〔4〕</a></sup></p><p>梢说，明年大家一定要一起实现愿望。口号喊完，拳头举起来了。照理，一个讲述六个人怎样从败北中重新出发的故事，已经可以在这里结束。剧本却让花帆和梢转了身，把镜头留给她们两个。等两秒。梢笑了。<span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L1433-1562</span></p><blockquote><span>頼りにしているわね、花帆。</span><p>要靠你了，花帆。</p><cite>梢 · 103 期第 15 话　<span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L1555-1566</span></cite></blockquote><p>和当初对缀理的那一句多么接近。这一次，梢已经说完她为什么那么想赢，已经让眼前的人知道，自己也会觉得再也走不下去。刚才花帆还把她的梦放进了自己的愿望里，当着大家的面说了出来。现在，梢可以把那份拜托交给她了。<span class=\"lineRef\">103 期 · 第 8 话 · Part 3 · L1205-1253</span><span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L1362-1433</span></p><p>部室里，花帆郑重地报出了自己最长的名字。到了晚霞里，梢停了一停，用最短的叫法回答她。日文配音里，名字后面那声听惯了的「さん」没有再跟上来。花帆笑着睁大眼睛，响亮地应了一声，轻轻握了个拳。<span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L1562-1576</span></p><div><div><div><small>活动记录 · 梢　10301507 / L1123</small><div>先听部室里那声谢谢</div></div></div><div><div><small>活动记录 · 梢　10301507 / L1563</small><div>再听山上这声「花帆」</div></div></div></div><p>「ーーはい！」<span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L1570-1571</span></p><div><figure><button></button><figcaption>日野下花帆 · Link to the FUTURE</figcaption></figure><figure><button></button><figcaption>乙宗梢 · Link to the FUTURE</figcaption></figure></div><h3>改口之前，已经可以把功劳让给她了</h3><p>把<a>《Link to the FUTURE》</a>的梢卡留到这里听，有个好处。刚才山上那声「花帆」还留在耳朵里，再碰见名字后面的小尾巴，会听得格外清楚。梢自认不擅长借别人的力，想不出这样的点子。谈到歌终于能送到大家面前，她先谢一直支持她们的人，停了停，接着说「花帆さんのおかげです」。多亏了花帆。</p><div><div><div><small>乙宗梢 · 特训 1　00:12–00:48</small><div>梢承认自己不擅长借力，停了一下才说出花帆的名字</div><a>1021415 · Link to the FUTURE ↗</a></div></div></div><p>还有「さん」的时候，她就能把自己最做不来的那件事，明明白白地指给旁人看，说多亏了她。把两个人的变化全算在两个假名头上，会对这时候的梢不大公平。</p></section>\n<section id=\"spring\" class=\"chapter\"><div class=\"partLabel\">第三部　轮到花帆当前辈</div><h2><span>07</span>让梢前辈等一等</h2><p>花帆冲进来，说自己想到了一个好主意。</p><blockquote><span>あら、どうしたの、花帆。</span><p>哎呀，怎么了，花帆？</p><cite>梢 · 103 期第 16 话　<span class=\"lineRef\">103 期 · 第 16 话 · Part 1 · L600-625</span></cite></blockquote><div><div><div><small>活动记录 · 梢　10301601 / L625</small><div>回到部室的一句「怎么了」</div></div></div></div><p>只这一声，花帆就站住了。她承认，对，对呀，我是花帆呀。然后开始傻笑。</p><p>连同前一句一起读，花帆简直答非所问。梢想知道她跑来做什么，花帆光顾着听自己的名字，怎么跑来的都忘了。演出脚本还嫌我们看得不够仔细。先让花帆小小地吃一惊，接着左右扭动身体，再拿手掩着嘴笑。镜头回到梢。这里有一句写给表演者的提示。<span class=\"lineRef\">103 期 · 第 16 话 · Part 1 · L643-664</span></p><div><small>演出注释 · 103 期第 16 话 Part 1</small><p>花帆の態度にメチャメチャ恥ずかしくなる梢。</p><div>看花帆这个样子，梢也变得特别、特别不好意思。</div><small>随后注明，梢不想让人看出来，便拿出气势催花帆快说。</small><span class=\"lineRef\">103 期 · 第 16 话 · Part 1 · L666-673</span></div><p>于是梢咳了一声，把「怎么了」拆得一字一顿，又问了一遍。花帆这才想起，她是来提议办一场演唱会，向这一年支持她们的人道谢。瑠璃乃告诉她，大家刚好就在说这件事。<span class=\"lineRef\">103 期 · 第 16 话 · Part 1 · L668-821</span></p><p>官方蓮ノート在回顾 1 月 11 日的新年配信时，也提醒大家听一听梢怎样叫花帆。山上的约定已经跟着两人回到了日常。平时只消随口一叫，花帆就能停下来玩味半天，梢也得费点劲才能把一句话问完。<sup><a>〔5〕</a></sup></p><h3>她在谁面前，才敢说一本都写坏了</h3><p>有一件事，花帆想让梢刮目相看。这次道谢的歌，她要自己填词。她还没有独自写过一首歌的词。沙知问，那你怎么就答应了？花帆老实交代，想耍帅呀！都说了要让梢前辈拿冠军，连词都写不了，和以前有什么两样？她替梢想好了一整段暗自失望的话，才小声报出进度，已经写坏一本笔记本了。<span class=\"lineRef\">103 期 · 第 16 话 · Part 1 · L987-1145</span></p><p>等沙知和她一起去见梢，读者一下就有机会检验花帆模仿得像不像。梢迫不及待要把好消息说给沙知听。以前她先作曲，再由两个人并肩写词。这回她得等花帆先写出来。原来梢也在经历一次头一回，光是想到这个新顺序，她就已经很期待了。<span class=\"lineRef\">103 期 · 第 16 话 · Part 1 · L1332-1485</span></p><p>花帆还在硬撑，灵感遍地开花，像蒲公英一样多，挑都挑不过来。沙知刚听完她把本子写坏了的事。梢倒是信了，夸她不愧是花帆。等花帆问还有什么能搭把手，梢又把她送回去写词。<span class=\"lineRef\">103 期 · 第 16 话 · Part 1 · L1553-1610</span><span class=\"lineRef\">103 期 · 第 16 话 · Part 1 · L1765-1784</span></p><p>接下来，帮她写下去的人没有教她一句作词的技巧。花帆出去向人道谢，一路听回来许多声谢谢。奇怪，受到大家鼓励的明明是自己，怎么他们也说从自己这里得到了勇气？沙知问，你就没有过这种体验吗？花帆马上想起她看别人的直播和演出，看得心里发亮，觉得自己也得努力了。她越说越快。沙知在那句话说完前拦下她，剩下的留到台上吧，用你的词。<span class=\"lineRef\">103 期 · 第 16 话 · Part 2 · L600-763</span></p><p><a>《Special Thanks》</a>交到梢手里，紧张得连旁边的沙耶香都快受不了了。梢读完，觉得很像花帆，就这么定了。她夸花帆越来越可靠，接着又漏出一句，这么突然就用不着依靠我了，还真有点寂寞。花帆一惊。梢忙说开玩笑的，开玩笑的……就一点点。究竟哪一句是玩笑？花帆也追问了。<span class=\"lineRef\">103 期 · 第 16 话 · Part 3 · L78-339</span><sup><a>〔5〕</a></sup></p><p>这段还有下文。等做舞台的人凑齐，准备全力把词谱成歌的梢先开了口。</p><blockquote><span>花帆、手伝ってくれる？</span><p>花帆，能来帮我吗？</p><cite>梢　<span class=\"lineRef\">103 期 · 第 16 话 · Part 3 · L1175-1205</span></cite></blockquote><h3>花帆写的词，怎么有一点像我</h3><div><figure><button></button><figcaption>乙宗梢 · Special Thanks</figcaption></figure><figure><button></button><figcaption>日野下花帆 · Special Thanks</figcaption></figure></div><p>还有一处几乎错过的笑声。在梢的入手语音里，她说两个人以前一直一起做歌，难怪这次挑字眼，有些地方和自己的口吻挺像。她笑了一下。到后半段她才叫出「花帆」，说那个老觉得自己还差得远的人，已经很能派上用场了。</p><p>剧本里的梢说「像花帆」，卡里的梢听出了自己。想想她手里拿的恰好是花帆第一次独力写完的歌词，这就很可爱。做了这么久的搭档，要把哪些字是跟谁学的分清，恐怕比让花帆自己写完一首还难。花帆在另一张卡里讲得很准，她头一回把<strong>全部</strong>的词写了。前面一起写过的那些歌，一首也不必从她的经历里抹去。</p><div><div><div><small>乙宗梢 · 入手　00:00–00:24</small><div>梢听出熟悉的措辞，说花帆已经能独当一面</div><a>1021416 · Special Thanks ↗</a></div></div><div><div><small>日野下花帆 · 特训 1　00:00–00:31</small><div>花帆亲口界定这一次的「第一次」</div><a>1031516 · Special Thanks ↗</a></div></div></div><p>再点开梢的特训语音，留心她说话的方向又换了。开头她点明在跟屏幕前的大家说话。谢谢你们看着我，谢谢不安的时候有人出声鼓励，谢谢你们支持我们的梦。她给每一次谢谢都留了一点空白。听到这里，就不大舍得把这首歌只留给小队的两个人了。</p><div><div><div><small>乙宗梢 · 特训 1　00:00–00:45</small><div>梢向屏幕那头逐一道谢，留下一句请再等一等</div><a>1021416 · Special Thanks ↗</a></div></div></div><h3>一个人能拿出的全部，有时要两个人来做</h3><p>到三月，这个请求有了更清楚的样子。缀理想起去年的部室，梢坐在老地方，慈躺在那里，然后沙知推门进来。她想写首新歌送给那个推门进来的人。梢把花帆带回家，在音乐室里和她一点点试旋律。她已经想好了大致的轮廓，最费工夫的细节还没动。两个人一头钻进去，回过神来，该吃饭了。<span class=\"lineRef\">103 期 · 第 18 话 · Part 1 · L598-664</span><span class=\"lineRef\">103 期 · 第 18 话 · Part 1 · L1327</span><span class=\"lineRef\">103 期 · 第 18 话 · Part 2 · L389-650</span></p><p>梢又笑起来。上回是作词，这回连作曲都能来帮忙了。她告诉花帆，自己越想越高兴。再晚些，梢才说起这首歌为什么一定得做好。沙知前辈的恩情，怎么还也还不完。还好，花帆跟着来了。<span class=\"lineRef\">103 期 · 第 18 话 · Part 2 · L675-720</span><span class=\"lineRef\">103 期 · 第 18 话 · Part 2 · L1351-1448</span></p><p>可是轮到三位二年级生把各自准备的成果拿出来，梢迟疑了。她有花帆帮忙，似乎很难说已尽了自己一个人的全力。缀理听得莫名其妙，找人帮忙就是尽全力啊，我也拜托了沙耶。慈更干脆，她当然把瑠璃乃也拉了进来，那也是她的本事。梢想了一下，改口承认，自己也尽了全力。<span class=\"lineRef\">103 期 · 第 18 话 · Part 8 · L205-324</span></p><p>所以查<a>《抱きしめる花びら》</a>的剧中分工，作曲栏写梢，和那天音乐室里有花帆，两件事都要记得。かにかまのナカマ按曲整理的资料能帮助我们认出作品。要知道梢怎样才肯承认，把后辈请到自己身边也是一种本事，还得回来听这三个朋友聊天。<sup><a>〔6〕</a></sup></p><div><figure><button></button><figcaption>日野下花帆 · 抱きしめる花びら</figcaption></figure><figure><button></button><figcaption>乙宗梢 · 抱きしめる花びら</figcaption></figure></div><p>《抱きしめる花びら》的梢卡里，倒有件当时没有做的事。沙知退部后，梢仍有机会见她，明知道她寂寞，却觉得有一条线不能越。梢说自己装成大人，过一天就为分别做一天准备。早知如此，约她一起去咖啡店玩多好。最后那声「センパイ」落得很轻。这句话，等看到毕业以后的梢为该不该打电话而犯难时，不妨再回来听一次。</p><div><div><div><small>乙宗梢 · 特训 1　00:06–01:02</small><div>梢回想自己在沙知前辈面前划过的一道线</div><a>1021518 · 抱きしめる花びら ↗</a></div></div></div></section>\n<section id=\"pupil\" class=\"chapter\"><h2><span>08</span>请你也叫我一声花帆吧</h2><p>新学年，花帆遇见一件比填词更棘手的事。她想给刚到部室的百生吟子泡杯茶。</p><p>壶里没有水。茶叶该选哪种？她记得以前看梢大概放过这么多。等等，是先注一点热水，焖一焖吗？吟子一声不吭地看着。最后花帆只好问，用茶包行吗？吟子很客气地说，您不用费心。<span class=\"lineRef\">104 期 · 第 1 话 · Part 2 · L447-560</span></p><p>她有好多事想像梢前辈那样做好。包括让这个新生喜欢上スリーズブーケ。花帆的计划是先打听吟子的事，再把小队的好处介绍一遍，让她自己生出加入的念头。缀理听完，觉得和梢当年干的事一模一样。慈立刻把这话讲得像一桩诱骗新生的案子。梢抗议完，清清嗓子，不要太勉强人家哦，花帆。<span class=\"lineRef\">104 期 · 第 1 话 · Part 3 · L495-682</span><sup><a>〔7〕</a></sup></p><p>过了没多久，花帆就当着吟子的面，把自己也在这个队的好处归结到了一句话上。能跟梢前辈在一起哎！你也想来了吧？好，那就这么决定啦！</p><p>吟子只来得及说了声「呃……」。</p><blockquote><span>花帆さん。</span><p>花帆同学。</p><cite>梢　<span class=\"lineRef\">104 期 · 第 1 话 · Part 3 · L984-1039</span></cite></blockquote><p>梢已经叫了她好几个月的「花帆」，怎么又多出一个「さん」？这里恰好有一条罕见的旁证。剧本在这行正上方写着「笑顔のまま花帆を注意する梢」，梢脸上仍然带着笑，提醒花帆收一收。花帆马上改口，啊，不，没什么！接下来梢说，吟子这一阵子的基础训练，就拜托花帆来带了。提到她时，「さん」已经收了回去。<span class=\"lineRef\">104 期 · 第 1 话 · Part 3 · L1022-1088</span></p><div><div><div><small>活动记录 · 梢　10400103 / L1023</small><div>过于热情的招募被叫停</div></div></div></div><p>同一个人，先是花帆，再是花帆同学，接着又是花帆。那点突然多出来的客气，给还没答应的吟子争到了一点空隙。更有意思的是，梢刚制止了花帆自作主张，就把教导新人的责任交到她手上。</p><h3>保温壶里的第二次机会</h3><p>花帆倒也准备周到。她告诉吟子，要先从基本功练起，单调吧，辛苦吧，每天积累才会长出明天的肌肉哦。然后突然换上一套格外讲究的措辞，连自称都变成「あたくし」。吟子同学，今天人家有好好泡了红茶带过来呢！看，水壶！渴不渴呀？吟子说，还好。镜头里的梢一言不发。<span class=\"lineRef\">104 期 · 第 1 话 · Part 3 · L1173-1371</span></p><p>等吟子跑出去了，花帆正在努力回忆，梢前辈接下来会做什么。梢本人走过来喊她，花帆的回答还带着那股学来的腔调。于是梢讲了一句站在花帆的位置上很难想明白的话。她当然知道当初这样做，花帆就喜欢上了她们的小队。可吟子又不是花帆呀。<span class=\"lineRef\">104 期 · 第 1 话 · Part 4 · L61-250</span></p><p>要花帆自己看，自己想，自己去和这个后辈商量。因为接下来陪吟子最久的人会是花帆。说到这里，梢也给自己留了一个位置。你有事，我什么时候都会帮忙的。作为你的前辈。<span class=\"lineRef\">104 期 · 第 1 话 · Part 4 · L280-420</span></p><h3>轮到另一个人从姓氏改叫名字</h3><p>花帆撞见吟子在用手账记自己说过的话。吟子吓得方言都冒了出来，喊的是「日野下先輩」。她觉得学园偶像前辈说的话，当然该好好记下来。花帆凑过去，觉得她可爱极了。吟子终于说出自己一直很为难，哪有人次次都靠这么近的？她能和家乡的爷爷奶奶聊得开心，和同龄人倒不大知道怎样交朋友。<span class=\"lineRef\">104 期 · 第 1 话 · Part 4 · L800-1072</span></p><p>花帆说，那我来当你的朋友好了。要不先试着叫声「花帆ちゃん」？敬语也不用了！</p><div><div><b>花帆想听的</b>吟子叫了一声「日野下先輩」，花帆还嫌差一点。等她结结巴巴地叫出「花帆先輩」，花帆连声说好。<span class=\"lineRef\">104 期 · 第 1 话 · Part 4 · L1182-1240</span></div><div><b>吟子愿意叫的</b>花帆说，要是不喜欢，就按吟子中意的办法来。吟子当即划了线。到「花帆先輩」为止！这样行了吧？花帆答应，还向她道谢。<span class=\"lineRef\">104 期 · 第 1 话 · Part 4 · L1252-1354</span></div></div><p>过两节花帆又试了一回，想趁吟子说得正随便时，哄她喊一声「花帆ちゃん」。吟子用很不客气的口气回她，都说了那个不行吧！你看，敬语可以先放一放，前辈两个字还得留着。用花帆自己的老办法来衡量，两个人明明已经亲近得不得了。<span class=\"lineRef\">104 期 · 第 1 话 · Part 6 · L1420-1543</span></p><p>这个春天，有两位前辈都发现，自己能给对方起一个喜欢的叫法，却很难替对方决定该怎样喊回来。等来年二月花帆认真琢磨，毕业以后该怎样称呼梢，还有机会再听一遍她们的答案。</p><div><figure><button></button><figcaption>日野下花帆 · アオクハルカ</figcaption></figure><figure><button></button><figcaption>乙宗梢 · アオクハルカ</figcaption></figure></div></section>\n<section id=\"cloth\" class=\"chapter\"><h2><span>09</span>请梢前辈替我说，可以吗？</h2><p>头一天带练时，花帆还想教吟子做二十秒的平板支撑。吟子说可以再严格些。练着练着花帆发现，新人搞不好比自己还有体力。那就跑步决胜负！吟子刚想问怎么变成比赛了，花帆已经喊完预备、跑。梢看着她们，笑说这下大概没事了。<span class=\"lineRef\">104 期 · 第 1 话 · Part 4 · L1545-1823</span></p><p>等到真的需要把吟子留下来，花帆却走到一年级教室，看见了人，开不了口。她把这件事告诉梢的时候很懊恼。说好要努力当个好前辈，怎么连这点勇气也没有？</p><p>梢认得这种胆怯。万一自己的选择夺走了对方原本可以拥有的未来呢？她说，去年我也是这样。沙知前辈，还有更早的前辈，大概都重复过同样的事。花帆接下去说，吟子就像去年的自己，明明有劲使不出来，每一天都过得透不过气。上一次梢替她打破了那堵墙。梢前辈，如果是你去说的话，吟子一定肯听。<span class=\"lineRef\">104 期 · 第 1 话 · Part 16 · L132-334</span></p><p>花帆这次带来两个很像、又恰好相反的比方。去年那个犹豫的自己，如今梢在花帆身上看见了。去年那个想往外走的自己，花帆又在吟子身上看见了。两位前辈都碰到了熟悉的困境。谁该去敲这扇门？</p><p>梢答应，如果交给我，我一定为你们把该说的话说尽。她多问了一句，你真的希望这样吗？花帆立刻讲出自己有多不甘心。学梢的样子没做好，照自己的办法也失败了，到了最紧要的关头又让梢出面，自己岂不又成了那个只会跟在梢前辈身后的人？<span class=\"lineRef\">104 期 · 第 1 话 · Part 16 · L347-424</span></p><h3>一句没讲完的话</h3><p>梢带她回忆第一次真正成为搭档的那一天。她俩也曾互相误解，撞疼过对方。那时候只要有一个人先放弃，后面这些事都不会发生。她说，从前辈那里接过来的东西，自己都尽力传给了花帆。你的话，吟子会听见的。<span class=\"lineRef\">104 期 · 第 1 话 · Part 16 · L464-591</span></p><p>等大家从旧资料里认出了吟子祖母记忆中的《逆さまの歌》，部室里好一阵欢呼。梢留给花帆的那句话短极了。</p><blockquote><span>花帆、後は。</span><p>花帆，接下来……</p><cite>梢　<span class=\"lineRef\">104 期 · 第 1 话 · Part 17 · L1867-1996</span></cite></blockquote><p>花帆自己把话接完了。交给我吧，我去招揽一个很有前途的新社员回来。她去向吟子讲<a>《Reflection in the mirror》</a>，讲这首歌怎样经由那么多双手，变成今天这个样子。吟子问，为什么要为一个刚认识的后辈做到这个地步？花帆答得痛快，我是前辈呀！可等到真正发出邀请，她倒给吟子留了一个条件。知道了这段往事以后，假如你还想做学园偶像，就和我们一起吧。<span class=\"lineRef\">104 期 · 第 1 话 · Part 18 · L227-242</span><span class=\"lineRef\">104 期 · 第 1 话 · Part 18 · L491-763</span></p><p>只隔了十几节，花帆已经从「就这么决定啦」走到了「假如你想」。吟子答应下来，在「请多关照」后面添了一个称呼。</p><blockquote><span>私の、先輩。</span><p>我的，前辈。</p><cite>吟子　<span class=\"lineRef\">104 期 · 第 1 话 · Part 18 · L791-849</span></cite></blockquote><p>最早花帆一心想请吟子摘掉的两个字，到这里，吟子郑重地留给了她。</p><h3>梢还没提花帆的名字</h3><p>沙耶香带队，六个人一起去敦贺演出那一次，三年级正好去修学旅行。临行前梢还在安慰花帆，你们几个一定做得好。上了新干线，叹了两回气的人倒是她。要是自己跟着去，沙耶香她们身上的担子就能轻一半了呀。<span class=\"lineRef\">104 期 · 第 2 话 · Part 1 · L1437</span><span class=\"lineRef\">104 期 · 第 2 话 · Part 1 · L1593-1721</span><span class=\"lineRef\">104 期 · 第 2 话 · Part 2 · L376</span><span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L220-339</span></p><p>头天晚上，慈跑到缀理房间，发现梢已经来了。两人各自给缀理买了同一种点心，又都说是顺手。慈兴致勃勃，来开个一〇二期生大爆料大会吧！讲点平时说不出口的。梢想了想，正好，有件关于 Love Live! 的事。<span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L557-733</span><span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L807-903</span></p><p>今年是最后一次，当然想拿冠军。可最后一次，终归是我们自己的事。新来的一年级喜欢怎么演出都行，光做配信也好，歌和衣服都可以不自己做。她们要是自己想去比赛，梢很高兴。可身为部长，她不想强求谁，哪怕是自己小队的孩子。说到这里，梢偷偷看了看那两个人的神色。我这样想，奇怪吗？<span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L982-1094</span></p><p>慈说，还是那么麻烦啊你。梢转头问缀理。</p><blockquote><span>こずは、みんなにかほと同じことをしてあげたいんだね。</span><p>小梢是想把当初为花帆做的事，也为大家做一遍呀。</p><cite>缀理　<span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L1106-1158</span></cite></blockquote><p>说起要怎样带这一届新生，梢还没提过花帆的名字。缀理先听出来了。梢一想，是呀。还得添上一条，等到时候，我也要把我们想做的事好好说给她们听，免得再像我和花帆那样，两个人的心意错过去。<span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L1166-1175</span></p><p>演出注释写，缀理知道梢认真想过了，温柔地笑着点了点头。接着她说，可是大家朝着同一个目标一起努力，也自有一份乐趣哦。梢笑着道谢。她怕自己的愿望太重，会妨碍后辈享受做学园偶像的快乐。缀理惦记着另一种快乐，要等你把愿望说出来，才有人能来跟你一起享受。<span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L1186-1209</span></p><div><div><div><small>活动记录 · 綴理　10400391 / L1144</small><div>缀理先提起花帆</div></div></div><div><div><small>活动记录 · 梢　10400391 / L1166</small><div>梢补了一句自己要做的事</div></div></div><div><div><small>活动记录 · 綴理　10400391 / L1194</small><div>缀理想到的另一种快乐</div></div></div></div><p>去年梢还得追着问缀理，你希望村野同学将来成为什么样的人呢？这回轮到缀理，她看着手里的点心包装，先说自己想成为怎样的人。我想当沙知。巧得很，这也是沙知爱吃的点心。哪怕没法跟三个一年级站在一起，她也想看顾着她们。要是有谁蹲在阴影里，就告诉她，哪里晒得到太阳。<span class=\"lineRef\">103 期 · 第 4 话 · Part 2 · L1554-1559</span><span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L650-652</span><span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L1262-1364</span></p><p>过了一会儿，缀理说，这个爆料大会真好，想每天都开。剧本还特意替她记了一笔。看大家想说什么就能彼此说出来，缀理心里也暖洋洋的。<span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L1626-1653</span></p><h3>先听见她，才等到她回来</h3><p>回到部室，三个人给白板上的星星添了三种颜色，让它们开成花。梢说，真好看，像梦想的种子开花了。慈说像句歌词。缀理说，刚才有点像花帆呢。啊。<span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L1696-1808</span><span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L2013-2104</span><span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L2110-2127</span></p><p>这个「啊」后面，要开声音。镜头留在原处，剧本吩咐，接下来几句不出字幕。先传来花帆的声音，前辈们回来了没有呀？缀理高高兴兴地转向梢和慈，回来了。梢笑起来，这下子，泡九人份的茶可有得忙了。<span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L2139-2175</span><span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L2180-2197</span></p><div><div><div><small>活动记录 · 梢　10400391 / L2104</small><div>梢看见梦想的种子开花</div></div></div><div><div><small>活动记录 · 綴理　10400391 / L2127</small><div>缀理听出了花帆的口气</div></div></div><div><div><small>活动记录 · 花帆　10400391 / L2143</small><div>画面仍在部室，远处传来花帆的声音</div></div></div></div><p>花帆的这一声听上去比另外两个人远。剧本在第 2143 行单独让声音响起，下一行本来能用来显示台词的指令，却被注释掉了。刚才缀理说梢有点像花帆，我们还可以笑她联想得快。紧接着真有一个人从画外答到了，连名字都省得打出来。<span class=\"lineRef\">104 期 · 第 3 话 · 幕间《Bloom the stars》 · L2139-2144</span></p><p>我尤其喜欢梢最后算的那笔账。开头她坐在新干线上发愁，六个后辈自己出门，会不会太辛苦。这会儿六个人回来了，梢把自己、缀理和慈也算进去。九个人。她又有得忙了。</p><h3>有些话，花帆比梢会讲</h3><p>到了夏天，吟子和两位前辈又为旧东西犯难。这回她们找到的是三个初代小队登台时的衣装，已经破损得连吟子的祖母都无力原样修好。花帆自然想起春天找歌的事，提议换一个样子把它们留下来。吟子问，可要是由我来改，岂不会糟蹋了大家的心意？<span class=\"lineRef\">104 期 · 第 4 话 · Part 2 · L1322-1338</span><span class=\"lineRef\">104 期 · 第 4 话 · Part 8 · L147-266</span><sup><a>〔8〕</a></sup></p><p>这次梢自己来讲。她出生在音乐世家，若是一心守着乙宗家的传统，就不会有今天的她。她选择了学园偶像。吟子听下来，只觉得果然梢前辈总是那么堂堂正正，跟我可不一样。梢越适合做一个榜样，吟子离那个榜样好像就越远。<span class=\"lineRef\">104 期 · 第 4 话 · Part 8 · L278-374</span></p><p>花帆这时候接过话头。梢前辈也犹豫过，家里也反对过。她和你一样，哪里是一开始就这么了不起的。吟子这才问出一句，您当时不害怕吗？梢回答，当然怕呀，每次要开始做新事情的时候都怕。<span class=\"lineRef\">104 期 · 第 4 话 · Part 8 · L386-445</span></p><p>同一段往事，梢讲自己怎样选择，花帆补上她怎样害怕。光听前一半，吟子只能仰头看着梢。听完后半句，她终于有个问题可以直接问眼前的人。春天花帆曾经以为自己说不到的地方，只要请梢来就好。原来梢也有说不到的地方，正好需要她。</p><p>最后连祖母都来拆传说的台。最初那些学生跑来告诉她，想把艺乐部改成学园偶像俱乐部，希望毕业的前辈们也支持她们。祖母就教了她们做衣服。什么初代，什么传说，那时候那点不成熟的手艺，衣服能留到今天都算奇迹了。<span class=\"lineRef\">104 期 · 第 4 话 · Part 8 · L710-817</span></p><p>于是吟子主动请求，让她把旧衣再拆散些，取出还能用的布做九件新衣。她仍会脱口说出「像我这种人」，却已经能当着所有人纠正自己。身为学园偶像的我，可不能这样说自己。梢说，这话像你。花帆已经凑了上去。吟子熟练地小声抱怨，又靠得太近了。<span class=\"lineRef\">104 期 · 第 4 话 · Part 9 · L184-279</span><span class=\"lineRef\">104 期 · 第 4 话 · Part 9 · L414-443</span><span class=\"lineRef\">104 期 · 第 4 话 · Part 9 · L507-540</span></p><p>七月的舞台上，三个人穿着新衣唱了<a>《アオクハルカ》</a>。据官方蓮ノート记录的现场谈话，早在四月开幕场结束以后，两位前辈就把吟子讲的传统听进去了。三个人聊了好多次，要接下什么，又该怎样交到下一个人手上，才写成了这首歌。<sup><a>〔8〕</a></sup></p><p>等到冬天，花帆会听见吟子再提起这一天。轮到她来提醒前辈，你曾经那么喜欢的那个我，是和怎样的你一起走到这里的。</p><div><figure><button></button><figcaption>乙宗梢 · Dream Believers</figcaption></figure><figure><button></button><figcaption>日野下花帆 · Dream Believers</figcaption></figure></div></section>\n<section id=\"tea\" class=\"chapter\"><div class=\"partLabel\">第四部　留在名字后面的字</div><h2><span>10</span>花帆前辈，请给我五分钟</h2><p>缀理办了场大嗓门比赛，给大家一个机会，把闷在心里的话喊出来。小铃喊，时间啊，停下吧！轮到花帆，她先声明，现在一门心思扑在 Love Live! 夺冠上，顾不上想别的。何况她和梢前辈要做一辈子的スリーズブーケ，这个心愿向来没变过。<span class=\"lineRef\">104 期 · 第 8 话 · Part 7 · L241-344</span><span class=\"lineRef\">104 期 · 第 8 话 · Part 7 · L535-554</span></p><p>然后她不知不觉用了过去时。</p><blockquote><span>でもやっぱりあたしは、部室の雰囲気が、好きでした。</span><p>可我果然，还是好喜欢，那时候部室里的气氛啊。</p><cite>花帆　<span class=\"lineRef\">104 期 · 第 8 话 · Part 7 · L572-643</span></cite></blockquote><p>梢前辈给大家泡茶，慈前辈和缀理前辈聊天，三个前辈都爱来逗她们。这几件小事说下来，开头那个一辈子的约定已经不大管用了。花帆哭着喊，不要毕业嘛！要一辈子一起做学园偶像啊！喊完还端端正正谢谢大家听她讲。梢沉默了一阵，等沙耶香也说起一口气要走三个人，才笑着应声。热热闹闹的演出结束以后，最寂寞了。<span class=\"lineRef\">104 期 · 第 8 话 · Part 7 · L671-724</span></p><p>毕业拦不住。花帆能替梢做的，还剩一件大事。</p><p>她和吟子看完瑞河的演出，才知道这件事有多难。梢看出她不安，请她到每一组的特训里去一次，接触一下大家的心，找找自己还缺什么。花帆马上想到实力。看见沙耶香那么好胜，又猜是斗志。等她跟吟子断言梢一定想告诉我，我缺自信，吟子终于忍不住了。你还记得吗？我说当学园偶像的我不能瞧不起自己，第一个替我高兴的就是花帆前辈啊。<span class=\"lineRef\">104 期 · 第 10 话 · Part 2 · L51-235</span><span class=\"lineRef\">104 期 · 第 10 话 · Part 2 · L1700-1782</span><span class=\"lineRef\">104 期 · 第 10 话 · Part 3 · L1428-1438</span><span class=\"lineRef\">104 期 · 第 10 话 · Part 4 · L559-615</span></p><p>吟子只要她听五分钟。花帆越说越急，我答应了要让梢前辈夺冠啊！今年是她最后一次了，赢不了就没有意义！吟子也急了。就算是这样，别把我们一起过的那些日子说得好像全错了呀。我过得很快乐。要是你得变成泉那样的人才能赢，那对我有什么意义？平日里说要让大家绽放的，又是谁呀？<span class=\"lineRef\">104 期 · 第 10 话 · Part 4 · L709-817</span><span class=\"lineRef\">104 期 · 第 10 话 · Part 4 · L886-1100</span></p><p>去年落败，花帆究竟悔恨什么？她终于记起，站在台上，自己连来为她们加油的人的脸都看不见了。今年她又差点重来一回。让台下的人也感到自己的快乐，才是花帆最会的事。梢松了一口气。她本来就想请花帆找回最初的梦想，那是自己最喜欢的一个。可一想到花帆是为了谁才这么拼命，她就说不出「你错了」。这句话，吟子替她说了。<span class=\"lineRef\">104 期 · 第 10 话 · Part 5 · L1140-1299</span></p><p>吟子为昨天的态度道歉，小声补了一句，花帆前辈，我喜欢你这一点。花帆大声答，我也最喜欢学园偶像了！吟子一愣，啊，嗯，对，学园偶像！<span class=\"lineRef\">104 期 · 第 10 话 · Part 5 · L1325-1387</span></p><p>接下来有两声谢谢。谢谢吟子来莲之空，谢谢花帆说要让我绽放。梢也曾觉得，既然要夺冠，哪有工夫享受？结果眼看花帆一天天有了前辈的样子，吟子进了小队那么努力，她竟然过了做梦一样快乐的一年。当初让她憧憬的那些学园偶像，和最好的伙伴一起站在最好的舞台上。自己也早就在这里了。<span class=\"lineRef\">104 期 · 第 10 话 · Part 5 · L1429-1663</span></p><blockquote><span>私には、日野下花帆が……かけがえのない仲間たちが、いてくれる。</span><p>我有日野下花帆……有无可替代的伙伴们，在我身边。</p><cite>梢　<span class=\"lineRef\">104 期 · 第 10 话 · Part 5 · L1689-1715</span></cite></blockquote><p>请把这里和去年部室里那句挨着听。那天花帆说「梢センパイには」，梢前辈有日野下花帆。我会努力让您相信这一点。今天梢说「私には」，我有日野下花帆。花帆要她相信的那句话，她连姓带名记下了。只换掉开头那个说话的位置，就成了梢亲口给出的答复。<span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L1022-1040</span></p><div><div><div><small>活动记录 · 花帆　10301507 / L1040</small><div>花帆先说「梢センパイには」</div></div></div><div><div><small>活动记录 · 梢　10401005 / L1689</small><div>一年后，梢把开头换成了「私には」</div></div></div></div><p>听到这里，还会觉得称呼越长越生分吗？当着花帆的面，梢把她的姓和名叫得完完整整。接着，她邀请两个人一起去拿冠军，向全世界证明，自己有一群多么好的伙伴。<span class=\"lineRef\">104 期 · 第 10 话 · Part 5 · L1770-1815</span></p><h3>瑞河的走廊里，为什么会有一声「花帆さん」</h3><p>到了第 11 话，花帆才知道，瑞河将要废校，还在念初中的塞拉斯已经没机会代表它参加 Love Live!。她走在瑞河的走廊里，想着小塞的梦想，忽然听见梢在介绍一首莲之空的传统曲，<a>《Dream Believers》</a>。梢叫她「花帆さん」。<span class=\"lineRef\">104 期 · 第 11 话 · Part 5 · L1561-1618</span><span class=\"lineRef\">104 期 · 第 11 话 · Part 6 · L114-136</span></p><div><div><div><small>活动记录 · 梢　10401106 / L126</small><div>回忆里的「花帆さん」</div></div></div></div><p>这几句要连着换景一起读。第 6 节第 79 行明写「回想」。瑞河走廊隐去，部室出现，画面转成褐色。说完又撤下部室，切回走廊。这里重现的是梢最初向花帆介绍这首歌的情景。若按播出顺序记成梢在第 11 话改回旧称，就会把两个时间的花帆混在一起。<span class=\"lineRef\">104 期 · 第 11 话 · Part 6 · L57-99</span><span class=\"lineRef\">104 期 · 第 11 话 · Part 6 · L285-363</span></p><p>回想没标日期，倒有两张旧书签可供夹在左右。103 期第 7 话，花帆看见相册上的题注，还得猜这是不是个歌名。到第 9 话，她已经盼着凑齐三个小队来唱了。<span class=\"lineRef\">103 期 · 第 7 话 · Part 4 · L1061-1105</span><span class=\"lineRef\">103 期 · 第 9 话 · Part 1 · L648-708</span></p><p>当年花帆一听就觉得，这简直是为我写的歌嘛！如今她带着一个新问题走回来。还相信梦想的人，我知道怎样替她加油。已经放弃的人呢？这回，花帆往前走去，叫了一声「せっちゃん」，问小塞愿不愿意和她一起试到最后。<span class=\"lineRef\">104 期 · 第 11 话 · Part 6 · L215-279</span><span class=\"lineRef\">104 期 · 第 11 话 · Part 6 · L335-363</span><span class=\"lineRef\">104 期 · 第 11 话 · Part 6 · L1132-1157</span><sup><a>〔9〕</a></sup></p><div><figure><button></button><figcaption>日野下花帆 · 月夜見海月</figcaption></figure><figure><button></button><figcaption>乙宗梢 · 月夜見海月</figcaption></figure></div></section>\n<section id=\"night\" class=\"chapter\"><h2><span>11</span>一个要当她姐姐，一个说要带她私奔</h2><p>还有一种人，花帆没想过要怎样替她加油。</p><p>那个人的梦想已经实现了。</p><p>莲华祭将近，梢三年来头一次写不出曲子。要是到时候只有她们小队拿不出新歌呢？她向吟子提议，自己退到一旁帮忙，请两个后辈来写，更有把握些。吟子坚持还是想听梢写的歌。细腻，带一点缥缈，又那么雅致。要有一首歌百年以后还留在莲之空，她希望是这样的歌。至于少掉的练习时间，她会想办法！<span class=\"lineRef\">104 期 · 第 12 话 · Part 2 · L222-421</span></p><p>梢这才承认自己有多想亲手把它写好。哪怕过了五十年，话已经记不清了，歌还在，三个人走过的日子就能回来。吟子，能不能陪我再挣扎一会儿？<span class=\"lineRef\">104 期 · 第 12 话 · Part 2 · L457-565</span></p><p>吟子做了很周到的安排，陪她去听音乐会，还向前辈们讨教。沙耶香和瑠璃乃想到手做便当。梢正夸她准备充分，值得依靠，吟子鼓起勇气，说出了另外两位前辈出的主意。<span class=\"lineRef\">104 期 · 第 12 话 · Part 3 · L131-183</span><span class=\"lineRef\">104 期 · 第 12 话 · Part 3 · L370-482</span></p><blockquote><span>きょうは吟子お姉ちゃんと一緒に、がんばろうね、梢ちゃん。</span><p>今天和吟子姐姐一起加油哦，小梢。</p><cite>吟子　<span class=\"lineRef\">104 期 · 第 12 话 · Part 3 · L497-564</span></cite></blockquote><p>缀理记得梢说过想要姐姐，还叫过瑠璃乃姐姐。慈便让吟子去当一天。梢赶快说，我没事。吟子早有准备，慈前辈说过，梢要是说没事，那就是害羞！梢叹气告诉她，你给两个坏心眼的高年级捉弄了。吟子大惊，那两位还会干这种事吗？会呀，对我就会。<span class=\"lineRef\">104 期 · 第 12 话 · Part 3 · L624-879</span></p><p>这天有个问题，两位军师谁也没替吟子预备过。梢问，你入部就说要夺冠，接下来要做什么？吟子想了想，自己原先就打算借大赛让更多人知道莲之空和金泽的传统文化。如今大家都看着这边，正是该努力的时候。她照样问了回去，梢前辈实现梦想，感觉怎样？梢停了一下。当然，棒极了。<span class=\"lineRef\">104 期 · 第 12 话 · Part 3 · L1584-1696</span></p><h3>换花帆来问</h3><p>花帆的安排是，先把身上背的东西统统扔下，今晚跟我私奔吧！到了校外，梢还在惦记没交外出申请，得回去写歌。花帆拿出一桩旧账来。决赛之前，我信了梢前辈的话，去参加大家的练习。这回只要一个晚上，梢前辈愿意相信花帆吗？<span class=\"lineRef\">104 期 · 第 12 话 · Part 3 · L2146-2272</span><span class=\"lineRef\">104 期 · 第 12 话 · Part 4 · L74-320</span></p><p>梢答应了。走着走着，两人聊到当初，为什么梢先请她做经纪人？梢说，想让你自己选。她当时觉得和这个耀眼的孩子组队，夺冠也有希望。只为了自己的愿望就去招揽新生，又不大情愿。说要夺冠，终究还不够坚决。花帆听完立刻给这份犹豫起了另一个名字。梢前辈，那叫温柔哦。<span class=\"lineRef\">104 期 · 第 12 话 · Part 4 · L710-836</span></p><p>途中还经过花帆差点从台上摔下来的公园。梢说，这段回忆我俩好像都不太想重温。花帆承认景点没选好。好在从这里说到了笔记本、大仓库，终于说到梢从「日野下さん」改叫「花帆さん」的那一天。<span class=\"lineRef\">104 期 · 第 12 话 · Part 4 · L954-1118</span></p><blockquote><span>そうだったわね、花帆さん。</span><p>是有这么回事呢，花帆同学。</p><cite>梢　<span class=\"lineRef\">104 期 · 第 12 话 · Part 4 · L1136-1157</span></cite></blockquote><p>这一次，旧称是今晚的梢当面喊给她听的。花帆觉得好怀念。那，梢前辈毕业以后，我该怎么称呼你呢？</p><div><div><b>「梢さん！」</b>嗯。</div><div><b>「梢ちゃん！」</b>听着有点痒痒的呢。</div><div><b>「梢！」</b>没想到你会来这一手呢。</div><div><b>「こずたん。」</b>这个免了。</div></div><p>梢明明让她随便叫。花帆全试过一遍，自己选了「梢センパイ」。毕业以后，做学园偶像也好，过人生也好，梢都是教了她很多很多事的前辈。春天吟子在「花帆先輩」那里停下来。今天花帆也停在了同一个地方。<span class=\"lineRef\">104 期 · 第 12 话 · Part 4 · L1172-1321</span></p><div><div><div><small>活动记录 · 梢　10401204 / L1136</small><div>梢重温以前的叫法</div></div></div><div><div><small>活动记录 · 梢　10401204 / L1157</small><div>梢觉得叫姓已经是很久以前的事了</div></div></div><div><div><small>活动记录 · 花帆　10401204 / L1208</small><div>花帆试叫第一声</div></div></div><div><div><small>活动记录 · 花帆　10401204 / L1228</small><div>第二声</div></div></div><div><div><small>活动记录 · 花帆　10401204 / L1253</small><div>第三声</div></div></div><div><div><small>活动记录 · 花帆　10401204 / L1274</small><div>第四声</div></div></div><div><div><small>活动记录 · 梢　10401204 / L1286</small><div>梢的答复</div></div></div><div><div><small>活动记录 · 花帆　10401204 / L1298</small><div>花帆最后的选择</div></div></div></div><p>「梢前辈，巴士要开了，快上车，快上车！」梢应着，好好好，今晚的我归花帆嘛。两个人一路说着话，到了车站，梢才发现，怎么这么快？两年的事，用一个晚上还真讲不完。花帆有办法，那我们每天晚上都溜出来！梢提醒她，光是聊天，在房间里也能聊呀。<span class=\"lineRef\">104 期 · 第 12 话 · Part 4 · L1362-1423</span><span class=\"lineRef\">104 期 · 第 12 话 · Part 4 · L1468-1612</span></p><p>还记得刚入学时，花帆跑去学生会要求加开巴士吗？那时候也是这两个字。每天。</p><p>这次到了车站，她问的却是，要是我说就这样让时间停住吧，梢前辈会笑我吗？她连梢会怎样训她都学好了，当然不行呀，还得回去写歌呢。梢却说，那样也许也不错。</p><p>日文读者ゆきおかP把两个人的夜行读作<a>《眩耀夜行》</a>里的一幕。我在这儿听见了大嗓门比赛上小铃喊过的愿望。<sup><a>〔10〕</a></sup></p><p>换乘出租车，赶到卯辰山，天快亮了。那一声花帆对她意味着什么，终于有机会听她亲口讲。</p><blockquote><span>梢センパイがあたしのことを認めて、花帆って呼んでくれたの……すっごく、嬉しかったんですからね。</span><p>梢前辈认可了我，叫我花帆……那时候，我真的好开心好开心啊。</p><cite>花帆　<span class=\"lineRef\">104 期 · 第 12 话 · Part 4 · L1658-1794</span><sup><a>〔11〕</a></sup></cite></blockquote><p>花帆希望梢也喜欢这里。梢说，当然。为了夺冠，她一直跑，一直跑。再往后呢？她说不下去了。花帆还在劝她，把那些顾虑都忘了，写一首你真心喜欢的歌。等只属于我们两个人的这一夜过去，下一个，我们做个怎样的梦呢？<span class=\"lineRef\">104 期 · 第 12 话 · Part 4 · L1856-2076</span></p><p>梢这才明白自己为什么写不出歌。她谢谢花帆给了她一个美好的夜晚，提议回莲之空去。<span class=\"lineRef\">104 期 · 第 12 话 · Part 4 · L2095-2185</span></p><div><figure><button></button><figcaption>日野下花帆 · 眩耀夜行</figcaption></figure><figure><button></button><figcaption>乙宗梢 · 眩耀夜行</figcaption></figure></div></section>\n<section id=\"dawn\" class=\"chapter\"><h2><span>12</span>为什么等到缀理来了，梢才有了答案</h2><p>「我已经写不出歌了。你们两个来写吧。」</p><p>吟子忙说，音乐会我可以陪您去多少次都行。花帆也抢着说，我还能想出好多让梢前辈打起精神的好主意。梢解释，梦想已经实现，写歌的力气和热情一道漏光了。她做学园偶像的日子，已经结束了。<span class=\"lineRef\">104 期 · 第 12 话 · Part 5 · L71-203</span></p><p>她回去收拾东西，才发现有这么多份乐谱。给大家写的，点子想得太多、没能收尾的。练习、念书，累得要死，还得坐到桌前。这么苦的日子，回头想来，居然那样快乐。就在这时，有人来问她，我写了首曲子，想再改好些，你肯听听吗，小梢？<span class=\"lineRef\">104 期 · 第 12 话 · Part 5 · L290-458</span></p><p>缀理能听见梢没对后辈讲的下一句。她连音乐还能不能做下去都不知道了。缀理问，那你自己想停下吗？梢说，能继续当然想做到最后。可花帆和吟子已经可以自己写出很好的歌了呀。<span class=\"lineRef\">104 期 · 第 12 话 · Part 5 · L472-637</span></p><p>细想这个答法。缀理问的是「你想不想」，梢说的是「她们用不用得着我」。要是两个后辈能力差些，梢倒还有个继续写下去的理由。可梢一直那么用心地教她们，终于把她们教到了自己也放心的地步。</p><p>缀理有点结巴地说，自己想当老师。这件事从没跟谁讲过。梢问，那为什么告诉我？她想靠近别人，陪在别人闪闪发亮的时刻旁边。现在把这件事说给梢听，就是她能想到的，陪在梢身边的办法。<span class=\"lineRef\">104 期 · 第 12 话 · Part 5 · L653-857</span></p><p>ゆきおかP写第 12 话时，也曾盼着梢在天亮的山上就能重新振作。后来又想到，梢也得从スリーズブーケ毕业。如果再靠小队里的两个人给她活力，或许她还是很难走出去。作者特地说明，这是自己的猜想，没向剧本团队求证过。<sup><a>〔10〕</a></sup></p><p>再看这段戏怎样安排两位后辈出场。缀理说，曾经那样憧憬过的心情，会一直留在胸口。梢重复了一遍。接下来的两段回想，一段是吟子说，正是该努力的时候。一段是花帆问，下一个，我们做个怎样的梦呢？原来两次送梢出门，各自给她带回来了一句话。直到缀理问起她自己想做的事，两句话才接上了。<span class=\"lineRef\">104 期 · 第 12 话 · Part 5 · L924-1042</span></p><p>属于我的下一场 Love Live!，也可以从现在开始吗？还不知道能不能做到啊。缀理反问，小梢当年是觉得自己能赢，才去争冠军的吗？我也不觉得自己当得好老师。可是，我想当。<span class=\"lineRef\">104 期 · 第 12 话 · Part 5 · L1072-1155</span></p><h3>那次缺掉的晨练</h3><p>梢回来时，花帆跟吟子正在吵。花帆想再快乐一点点，吟子要她讲具体点。花帆说，这么说梢前辈就懂！吟子嚷起来，我们两个在这儿赶底稿，不就是为了请那个梢前辈回来吗！<span class=\"lineRef\">104 期 · 第 12 话 · Part 6 · L93-173</span></p><p>这里可以顺手捡回一首歌。据日文 4L Wiki 收录的［Celebration!］百生吟子第二次特训对白，两人替<a>《ユメワズライ》</a>准备的这份底稿，搁置了太可惜，后来又做完了，成了另一首全然不同的<a>《Chu! Chocolate》</a>。<sup><a>〔12〕</a></sup></p><p>梢说，自己居然忘了教过花帆的话。做过一场最好的演出，下一场就要超过它。往后她想一次又一次，做出比 Love Live! 还好的舞台。翻回这话的来处，103 期第 3 话，花帆还叫「花帆さん」。她说刚做了场最好的演出，想必可以多睡几天。梢的这番教诲，末尾还附带了一份放学后的加练，正好把她睡过去的晨练补上。<span class=\"lineRef\">104 期 · 第 12 话 · Part 6 · L291-431</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 5 · L991-1104</span></p><p>那一次，梢很清楚该怎样安排花帆的明天。轮到她自己，有一个人肯陪她说说没有把握的将来，两个人守着一份吵吵闹闹的草稿等她。她终于肯回头夸一夸那个曾经那么努力的自己。梢说，要来写三个人最后的歌了。吟子接上，也是走向梢前辈新梦想的第一首歌吧。<span class=\"lineRef\">104 期 · 第 12 话 · Part 6 · L446-654</span></p><div><figure><button></button><figcaption>百生吟子 · ユメワズライ</figcaption></figure><figure><button></button><figcaption>日野下花帆 · ユメワズライ</figcaption></figure></div><details><summary>两张《ユメワズライ》把天亮以后的事又各讲了一点</summary><p>二月在卯辰山等天亮，梢果然感冒了。原来还得有人替她俩瞒过宿舍点名。官方蓮ノート第 15 期末尾收录了两张卡的特训台词。吟子那张说，点名的办法是从慈前辈那里听来的。她好佩服花帆的行动力，自己升上二年级，也能当上那样的前辈吗？<span class=\"lineRef\">104 期 · 第 12 话 · Part 6 · L769-911</span><sup><a>〔11〕</a></sup></p><p>花帆那张却在问梢前辈，这回你真的一个人也没问题了吧？再听她一遍遍说太好了，才发觉，当年那句「用不着依靠我了，还真有点寂寞」，花帆或许也渐渐能听懂了。<sup><a>〔11〕</a></sup></p></details></section>\n<section id=\"cup\" class=\"chapter\"><h2><span>13</span>三个人只做了一小会儿同班同学</h2><p>梢说，自己要去音乐大学读声乐，等她再上大舞台，两个人来看吗？花帆高兴得赶紧把好消息又讲给身旁的吟子听。吟子这才肯说，她以为自己再也听不到梢前辈的曲子了。<span class=\"lineRef\">104 期 · 第 12 话 · Part 7 · L638-760</span></p><p>知道以后还会见面，跟明天还能不能一推门就见到，是两件相当不同的事。</p><p>拍照那天，吟子让花帆坐到三年级教室里，挨着梢。花帆说，像同班同学一样呢。梢马上入戏。真是的，花帆，又忘带课本了？来，给你看我的。花帆立刻接住，谢谢小梢！最喜欢你了！<span class=\"lineRef\">104 期 · 第 13 话 · Part 2 · L1035-1279</span><sup><a>〔13〕</a></sup></p><p>吟子也学着直呼花帆的名字，磕磕巴巴，才说了两句就露馅。花帆，你老让梢照顾你，等梢毕业了怎么办？花帆说，咦，我们三个明明同年级，要一起毕业呀。我就要一直一直跟你们两个撒娇。<span class=\"lineRef\">104 期 · 第 13 话 · Part 2 · L1301-1523</span></p><p>最喜欢这一幕的余兴。课已经「上」完了，吟子也恢复了平日的敬语。梢否决了《乙宗梢三十六景》，答应陪她们拍《スリーズブーケ三十六景》。吟子悄声问，是为了花帆前辈吗？梢说，为了我自己呀。我最喜欢花帆的笑容了。吟子答，我懂。因为我也是。<span class=\"lineRef\">104 期 · 第 13 话 · Part 2 · L1630-1747</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 2 · L1986-2163</span></p><blockquote><span>今からでも遅くありませんよ。……梢。</span><p>现在开始也不迟哦。……梢。</p><cite>吟子　<span class=\"lineRef\">104 期 · 第 13 话 · Part 2 · L2188-2213</span></cite></blockquote><p>梢说，看来我们也许能成为好朋友呢。吟子这样回答了她。一句恭恭敬敬的话，末尾搁了个光秃秃的名字。梢也笑着叫回去，吟子。用不着再给她们俩借一间教室了。</p><h3>给我泡一杯，和以后给大家泡</h3><p>真要分开，花帆还是没能忍住。听过前辈们的梦想，她不想再说挽留的话，可她是真的不想分开。梢也想一直跟她做演出。偏偏就是和花帆一起度过的日子，才让她有了新的梦想。后来花帆想出一个办法，如果想做就能做学园偶像，哪怕只在她们想回来的那一刻，也可以回来吧？<span class=\"lineRef\">104 期 · 第 13 话 · Part 6 · L2393-2484</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 6 · L2718-2774</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 9 · L986-1012</span></p><p>有件东西可以先留下来。天狗高尾整理的红茶记录里，2 月 13 日已提到条件，花帆得通过泡茶考试。15 日她还在学，许诺学会就开三人的茶会。到 3 月 27 日梢最后的 With×MEETS，大家问起成绩，梢还把宣布的机会留给新学年的花帆。<sup><a>〔14〕</a></sup></p><blockquote><span>私に一杯、紅茶を淹れてもらえるかしら？花帆さん。</span><p>可以请你给我泡一杯红茶吗？花帆同学。</p><cite>梢　<span class=\"lineRef\">104 期 · 第 13 话 · Part 11 · L96-151</span></cite></blockquote><p>吟子看她紧张，问要不要我来。花帆摇头，让我来。镜头陪她把茶泡好、递过去。梢喝了一口。好喝。这下放心了，杯子和茶壶可以留在部室。花帆大喜，我要把它们供起来，每天抱着睡觉！梢又叮嘱了一次，要用哦……？<span class=\"lineRef\">104 期 · 第 13 话 · Part 11 · L185-270</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 11 · L325-400</span></p><p>幸好吟子也在。她还记得，自己第一次来部室，花帆忙得团团转，最后只能用茶包。花帆说，这就叫进步的空间！梢在这时又唤了她一声。<span class=\"lineRef\">104 期 · 第 13 话 · Part 11 · L420-441</span></p><blockquote><span>次からは、あなたがみんなに淹れてあげてね、花帆。</span><p>下一回起，就由你来泡给大家喝吧，花帆。</p><cite>梢　<span class=\"lineRef\">104 期 · 第 13 话 · Part 11 · L454</span></cite></blockquote><div><div><div><small>活动记录 · 梢　10401311 / L101</small><div>梢开口要茶</div></div></div><div><div><small>活动记录 · 梢　10401311 / L454</small><div>梢把为大家泡茶的事交给花帆</div></div></div></div><p>这一声「花帆さん」的旁边，没有春天那条提醒她收一收的注释。我们无从断定梢是不是存心重温旧日。倒是两个句子里喝茶的人，换得很清楚。刚才是「私に」，给我。下一回是「みんなに」，给大家。</p><p>花帆又学起梢的口气，等新生来，我就问她们「どうかしら？」吟子问，万一全是咖啡派呢？那就让她们也喜欢上红茶。我会告诉她们，这个味道，是一个对我特别特别重要的人教给我的。做学园偶像有多快乐，也是那个人全教给我的。因为有她，我才开了花。<span class=\"lineRef\">104 期 · 第 13 话 · Part 11 · L468-571</span></p><p>花帆说自己没哭。上一行动作指示刚让她擦掉眼泪。那个人说过，最喜欢她的笑容了。花帆希望下回见面以前，梢都能好好记得。梢伸手抱住她，说怎么会忘呢。来，吟子也来。今晚三个人一起晚点睡吧。<span class=\"lineRef\">104 期 · 第 13 话 · Part 11 · L605-640</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 11 · L678-714</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 11 · L784-866</span></p><p>临别，花帆又约她，哪一天再一起演出吧。我们可是一辈子的スリーズブーケ。梢答应了。<span class=\"lineRef\">104 期 · 第 13 话 · Part 11 · L925-976</span></p><p>等梢最后再叫到这两个人，还是「花帆、吟子さん」。她说，我很期待哦。花帆答，交给我吧！吟子还记得把同样的祝愿送回去。梢前辈的将来，我也很期待。<span class=\"lineRef\">104 期 · 第 13 话 · Part 12 · L410-445</span></p><div><figure><button></button><figcaption>乙宗梢 · いつでも、いつまでも</figcaption></figure><figure><button></button><figcaption>乙宗梢 · いつでも、いつまでも</figcaption></figure></div></section>\n<section id=\"stream\" class=\"chapter\"><div class=\"partLabel\">第五部　镜头前的两个人</div><h2><span>14</span>那天晚上，有两个人只打出了「花帆」</h2><p>2024 年 1 月 11 日晚，台湾的 PTT 有个帖子正跟着看莲之空的新年配信。预告 19:30 开播，19:33 还有人在为全国大赛的结果难过。又过一分钟，有人说刚才谁吃了螺丝，有人觉得可爱。忽然，连续两条留言都只写了一个人的名字。</p><div><small>PTT · LoveLive_Sip 板　2024.01.11　当日直播讨论帖</small><div>19:34　v789678901　花帆</div><div>19:34　pl726　\"\"花帆\"\"</div><small>保留了第二位读者打出的两对引号。这里是台湾当地发帖时间，日本时间为 20:34。原帖由 YuiiAnitima 开立。<sup><a>〔15〕</a></sup></small></div><p>只看这两行，很难猜出来她们那晚还有好几件正经事要谈。上一次六个人一起跟观众说话还是上一年的 12 月 31 日。隔了十来天，第一场 With×MEETS 总得拜个年，向一直应援的大家报告比赛结果，再聊聊过年在金泽吃点心、抽「辻占」签的事。官方蓮ノート在回顾里，唯独为梢怎么叫花帆，多拨了一行。<sup><a>〔16〕</a></sup><sup><a>〔5〕</a></sup><sup><a>〔4〕</a></sup></p><blockquote><span>「花帆さん」から「花帆」になっている</span><p>从「花帆同学」变成「花帆」了。</p><cite>官方蓮ノート · 103 期回顾 Part 4，2024 年 1 月 11 日配信条目节选　<sup><a>〔4〕</a></sup></cite></blockquote><p>我最喜欢第二条里的两副引号。把两个字圈起来，好像就能指给旁边的人看，这里少了一个「さん」呀。</p><h3>往前退三天，结局还没定</h3><p>1 月 8 日，第 15 话七节公开。中午十二点半前后，日本论坛したらば已经有人开了个只用「梢『花帆』」做题目的帖子。把当天几层楼放在一起，能看见大家在等什么。<span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L1563-1571</span><sup><a>〔17〕</a></sup><sup><a>〔18〕</a></sup></p><p>第 6 楼想知道，能不能开始期待 11 日的配信了。第 5 楼觉得，按梢前辈的性子，很快又会叫回「花帆さん」。第 14 楼想象她平时照旧，只在要紧关头才叫一声花帆。第 15 楼恰巧反过来，既然直呼名字代表信赖，那只在花帆懈怠、泄气的时候再用回「さん」，也很有意思。这几条都是看了剧情的观众在猜。整理站保留了发帖时间和楼号，原串并未在这里完整收录。<sup><a>〔18〕</a></sup></p><p>我们刚读过吟子入学第一天那场戏。花帆兴冲冲地替人家决定该进哪个小队，梢笑眯眯地叫了声「花帆さん」，几句话之后又把指导新生的任务交给了「花帆」。回头看，倒是第 15 楼猜中了一半。梢确实会在提醒后辈时临时加回敬称，只不过那天要制止的花帆干劲十足，丝毫没有偷懒的意思。<span class=\"lineRef\">104 期 · 第 1 话 · Part 3 · L984-1078</span></p><p>夹在那两天之间，星崎連維于 1 月 10 日发表第 15 话感想。作者想到的是两个人终于能够信任彼此心里的梦。就像面对缀理和慈时一样，梢也可以让花帆和自己并肩，放心把背后交给她。这种读法解释了山上的那一声有多重。第 15 话公开三天后，大家来听的，却是一场寻常的六人闲聊。恰恰在这里又听见一次，才能让人放心，那个位置今天还在。<sup><a>〔19〕</a></sup><sup><a>〔16〕</a></sup></p><h3>为什么明明知道，还要再惊讶一次？</h3><p>日文读者あぼます后来写过一种看配信的乐趣。活动记录里早就看过两人改口，等在 With×MEETS 里听到了，观众还要在留言区演一回惊讶。咦，什么时候开始这么叫了？</p><p>让作者想起这桩惯例的，是 105 期有一回次序倒了过来。按文中回忆，2025 年 11 月 6 日，吟子介绍节目时顺嘴叫了泉的名字。观众先听见那一声，后来才等到活动记录交代缘由。偏偏那场还是录播，留言里热闹极了，屏幕上的人照讲她们的。<sup><a>〔20〕</a></sup></p><p>这个对照替开头两条留言留下了一点余地。我们无从知道发帖的两个人是否看过第 15 话，能确定的是，1 月 8 日已经有人惦记着直播里的下一声，11 日确实有人把那两个字圈了出来。论坛的时钟只能定位到留言出现的那一分钟。想听梢本人，可以从新年场的开头找起。别把 19:34 直接换算成回放的秒数。<sup><a>〔16〕</a></sup></p><aside><strong>这一部怎样核对配信</strong><p>日期和出场名单据日文节目目录。新年场的称呼有官方蓮ノート明记，留言按当日讨论帖抄录。下文 3 月 4 日附收听位置的段落据节目复听。其余场次依文中署名的观众笔记转述，所附回放链接供查找节目，未逐场核听。直播后的 AFTER 未必收进公开回放。</p></aside></section>\n<section id=\"diary\" class=\"chapter\"><h2><span>15</span>「さん」还在的那些日子</h2><p>听过那两副引号，很容易把前面九个月的「花帆さん」听成一种等待。翻回去才发现，梢曾经在这几个字后头又接了四个字，凑成一本很想借来读读的书。</p><p>2023 年 4 月 20 日，入学不久的花帆第一次和梢单独做 With×MEETS。节目名《梢センパイを紹介します！》，由她来介绍梢前辈。后来写四月应援记录的こにー还记得梢讲红茶讲得好详细，白板上的画也很不错。写到末了，忽然拐了个弯，祝她们肌肉训练顺利。对照天狗高尾那天的笔记，才知道这句祝福有多实在。还会为了上 Fes×LIVE 不紧张带着鲸鲨玩偶的花帆，一下播就有一整套训练等着她。<sup><a>〔21〕</a></sup><sup><a>〔22〕</a></sup><sup><a>〔23〕</a></sup></p><p>五月中间，两人的教学分工有过一次很好的示范。13 日梢开烦恼咨询室，教大家画画，诀窍是要好好对着实物比较，抓住特点，多画几遍。轮到自己结束配信，她以为只要嘴里念一声模拟按键的「ポチッ」就行。两天后，期中考试前，花帆和梢第二次搭档。梢画了鹿，花帆教她该按哪里。<sup><a>〔23〕</a></sup></p><p>8 月 21 日第三回，天狗高尾记下梢又画了羊、小羊，还有羊毛。花帆呢？盂兰盆节回家也没把肌肉训练落下。四月一下播就要做的功课，到了八月，前辈看不到的地方，她自己也会做了。<sup><a>〔23〕</a></sup></p><h3>连叫一声沙耶香都在心里练过</h3><p>这期间还有件花帆肯定知道的事。抚子祭后，梢鼓起勇气叫「村野同学」，等对方答了声「是」，才纠正自己，改叫「沙耶香同学」。沙耶香只好又答一遍，答到一半才发现哪里不一样。梢正努力表示她们之间也可以再亲近一些，缀理夸梢真努力。花帆在旁边很有看比赛的兴致，还给大家做起了实况解说。沙耶香会怎么回答呢？<span class=\"lineRef\">103 期 · 第 8 话 · Part 7 · L218-344</span></p><p>9 月 9 日，梢做客《村野さやかのラジオ》第四回。按天狗高尾的笔记，梢从五月起就在脑海里预演，过了抚子祭才终于说出来。想到花帆在旁边等着听下文，倒有点想告诉她，你只等了沙耶香回答的那几秒，你家前辈可从五月就开始等了。<sup><a>〔23〕</a></sup></p><h3>温泉旅馆的九分钟</h3><p>又过一周，9 月 16 日，第 11 话前五节公开。慈等着看梢训迟到的花帆。梢先要全员自律，接着特地点名「花帆さん」。慈摩拳擦掌，等来的却是一句，下次要迟到，记得尽量跟我联系，我会担心你出了什么事。慈大失所望。梢倒有很具体的理由，现在的花帆早就跟刚入部时不一样，晨练一直在好好努力。<span class=\"lineRef\">103 期 · 第 11 话 · Part 1 · L1213-1373</span><sup><a>〔23〕</a></sup></p><p>同一天，两个女孩子从温泉旅馆开了第四次双人配信。天狗高尾在当天的记录和后来整理的名言集里，都记下了这小段对话。花帆从前跑完步会瘫倒，最近已经不大这样了。她要梢好好看着，毕竟养花是件很细致的活。梢顺着问回去，要不要干脆写一本「花帆さん観察日記」呢？<sup><a>〔24〕</a></sup><sup><a>〔25〕</a></sup><sup><a>〔23〕</a></sup><sup><a>〔26〕</a></sup></p><p>如果想再找一处佐证，得离开这位作者的两份笔记，回去看慈没等到的那顿骂。花帆向梢强调要仔细看着自己长大的时候，四月的体力、夏天的坚持、如今能做到的事，梢心里已经有了比较。真要给这本《花帆同学观察日记》写第一页，晨练那段就很好。</p><p>而这一话的花帆也早就有自己的叫法。慈激她，说梢也就念书在行，花帆当场决定参战。她说的是「あたしの梢センパイ」，我的梢前辈世界最强。紧接着就宣布，国产牛肉要统统归我们。拿掉后面那一句，会少掉好多花帆。<span class=\"lineRef\">103 期 · 第 11 话 · Part 2 · L1083-1273</span></p><div><figure><button></button><figcaption>乙宗梢 · 眩耀夜行</figcaption></figure><figure><button></button><figcaption>日野下花帆 · 眩耀夜行</figcaption></figure></div></section>\n<section id=\"beside\" class=\"chapter\"><h2><span>16</span>明明一直在一起，怎么会觉得久违了呢？</h2><p>温泉旅馆之后，再等这两人单独开一次 With×MEETS，要等到雪也下过，年也过完，花帆把自己做的巧克力蛋糕送到梢手里。</p><p>日历上是整整 170 天。翻一翻配信名单，倒有件好笑的事。在这两个日子中间，梢和花帆的名字一起出现过十五次，整整齐齐，十五次都是六个人。最近的一次就在两天以前。</p><details><summary>把两个人的节目单摊开看</summary><p>按档案馆采用的日文节目目录，只取 With×MEETS，出场栏同时列出日野下花帆和乙宗梢的有 49 场。仅列两人的有七场，依次是 2023 年 4 月 20 日、5 月 15 日、8 月 21 日、9 月 16 日，2024 年 3 月 4 日、10 月 7 日，2025 年 2 月 15 日。9 月 16 日至次年 3 月 4 日之间的十五场从 9 月 27 日算到 3 月 2 日，含开头那场新年配信。<sup><a>〔25〕</a></sup><sup><a>〔27〕</a></sup></p><p>拿名册能数出观众隔多久才等到两人搭档。中途谁串过场，六个人里谁挨着谁坐，她们放学后见过多少面，都不能这样数。</p></details><p>可巧，这半年里要看她们怎样看对方，有几次得找节目单上只写了她们当中一个人名字的场次。</p><p>10 月 15 日，慈带来一个点子，秋天是艺术的季节，学园偶像俱乐部也有自己的艺术。三位二年级生，请把你们觉得拍得最好的后辈截图带过来。后来这个环节做了好几次，官方蓮ノート特地把头一回挑出来介绍。<sup><a>〔28〕</a></sup></p><p>梢给其中一张起的题目，照天狗高尾记下的语气，大概是「花帆同学，怎么都这么有大人模样了呀」。前一张还是刚出生的辉夜姬，这一张的辉夜姬已经长大，快要回月亮上去了。离开学才半年，梢已经能把花帆的两张照片讲出一个女孩子的一生。<sup><a>〔26〕</a></sup></p><p>到 1 月 20 日，陪梢做节目的是缀理。这回只消一行俳句，花帆就从两人上学的雪路上走了进来。按同一位作者的记录，梢在雪地和冬日天空之间，放了一面轻轻摇晃的「花の帆」。把花和帆分开，中间添个「の」，就有了眼前的风景。听得出她写的是谁，还能在那面帆上看见走路的动静。<sup><a>〔29〕</a></sup><sup><a>〔27〕</a></sup><sup><a>〔26〕</a></sup></p><p>天狗高尾还记下，这天缀理想听梢去掉敬称叫一声沙耶香，临关播前，梢当真试了声「さやか」。后来第 17 话，梢夸沙耶香做得好，脱口而出的仍是「さやかさん」。这也是为什么看完第 15 话，还会有人等着新年那场闲聊。听过她叫得出口，还想知道她往后聊起这个人，会怎么叫。<sup><a>〔17〕</a></sup><span class=\"lineRef\">103 期 · 第 17 话 · Part 4 · L190-200</span></p><h3>「我回来了，スリーズブーケ！」</h3><p>3 月 4 日，终于等到第五回。原定 2 月 22 日的场次改到这天，临时重组小队的活动也结束了。花帆在节目简介里预告，今天和梢前辈做小队配信，怎么还有点紧张呢？<sup><a>〔27〕</a></sup><sup><a>〔30〕</a></sup></p><p>成成　戌在《乙宗梢的魅力》里，记的是花帆忽然看起了梢的脸。久违了的，是梢前辈就在「隣」，就在自己身旁。十月梢带来花帆的照片，这回轮到花帆挑梢在 Fes×LIVE 上的好照片。作者还记得，开场就有观众在评论里起哄。<sup><a>〔2〕</a></sup></p><h3>红茶备好了，蛋糕却摔了</h3><p>这里值得把 3 月 4 日两人单独出镜的那一场稍稍往前倒。先别急着去听她们讲了哪首歌。刚开场一分钟多一点，梢叫了声「花帆」。花帆说好奇怪呀，明明一直都在一起，大家一起配信时也有见面。梢说自己也很高兴。两个人之间空出来那么一小会儿，忽然，花帆像刚看见坐在对面的第三个人，提醒了一声「配信中です！」。她们这才赶紧去谢评论。<sup><a>〔31〕</a></sup></p><div><div><div><small>2024.03.04 · WM　01:13–01:43</small><div>梢叫了一声花帆，花帆忽然想起还在直播</div><a>节目来源 ↗</a></div></div></div><p>一句「花帆」在这里能做的事很少。它甚至不用负责把下一句话引出来。看着另一个人，等她笑出来，等到差点把开着的镜头给忘了。这么一小段没人接话的时间，在整理成文字的速记里最容易消失。</p><p>再听第二次。梢说自己备好了配巧克力的茶，正在等花帆来。这里的名字镶在「花帆が来るのを」里。对面的人已经坐在旁边了，她却要把那天还在往自己房间赶的花帆，介绍给屏幕前的我们。迎上来的那个人手里提着蛋糕，路上摔了一跤，盒子里的东西也遭了殃。梢先庆幸人没事。可是花帆那副表情，又实在让人不知道该拿她怎么办。<sup><a>〔31〕</a></sup></p><p>花帆想出来的补救措施，是问梢周末要不要一起去吃巧克力。梢讲到这里自己笑了。手里明明还拿着蛋糕呢。花帆有她的道理。她想让梢吃到那块蛋糕原本好端端的样子。摔坏的那份后来也吃了，味道很好。</p><div><div><div><small>2024.03.04 · WM　04:30–06:03</small><div>红茶已经备好，蛋糕路上出了事</div><a>节目来源 ↗</a></div></div></div><p>第一次是叫她，第二次是讲她。把「花帆」一共出现了几次加起来，恰好会把这两件事混在一起。要我选一个更能说明改口已经成了习惯的地方，我会选第二次。她在心里重走了一遍那段等人的时间，嘴里就是这么叫的。</p><p>聊到照片，花帆又很好奇，自己没有看着梢前辈的时候，梢前辈究竟是什么表情？她能看见一只手摆得有多好看，却得请别人替她留住那个自己恰好没看见的瞬间。记住这个小小的愿望。等到花帆一个人坐到麦克风前，点起一首冬天的歌，她记得最清楚的，恰恰是梢的表情。<sup><a>〔31〕</a></sup></p><div><div><div><small>2024.03.04 · WM　08:05–08:57</small><div>花帆想知道，自己没看梢的时候，梢是什么表情</div><a>节目来源 ↗</a></div></div></div><p>等到真的要说再见，还有件五月的旧事可以收个尾。按天狗高尾的记录，梢这天又没能顺利关掉配信，和花帆说话还给大家听见了。她决定对机器也该多夸夸，好让它进步。最后，师生俩一块儿按，配信才结束。<sup><a>〔17〕</a></sup></p><p>说到教人按按钮这门课，老师当然是花帆。</p><div><figure><button></button><figcaption>日野下花帆 · Special Thanks</figcaption></figure><figure><button></button><figcaption>乙宗梢 · Special Thanks</figcaption></figure></div></section>\n<section id=\"weekend\" class=\"chapter\"><h2><span>17</span>花帆学梢说话，倒把自己的名字也学了进去</h2><p>3 月那天过后，两个人下一次单独配信，要到 2024 年 10 月 7 日，隔了 217 天。这一回，光说两人有多久没单独上节目，容易漏看中间最要紧的变化。五月给花帆过十七岁生日，六月给梢过十八岁生日，七月一起为 TWINKLE STAR FESTIVAL!! 暖场，出场栏都恰好有三个人。现在说スリーズブーケ的小队配信，吟子也在里面。</p><p>难得只有她们俩，花帆请全体观众替自己出个主意。周末要和梢前辈出去玩，该怎么安排好呢？节目名取得很有气势，《让大家来决定吧！》。学园偶像直播平台刚加了问卷功能，花帆拿来排了一天的行程。平島秀剛在十月份日程表上给这段节目写的提要里，用的就是「デートプラン」，约会计划。<sup><a>〔32〕</a></sup><sup><a>〔33〕</a></sup></p><p>几点集合，午饭前先拐去哪里，吃什么，看哪部电影。照天狗高尾的笔记，问到电影，得出来个恐怖片，梢还想看看害怕的花帆。问到晚饭，记录里忽然出现一句极像梢说的话。<sup><a>〔34〕</a></sup></p><blockquote><span>花帆と外で食べるのだけれど</span><p>我是要和花帆在外头吃的呀……</p><cite>天狗高尾 2024 年 10 月 7 日条目，原注「花帆の梢モノマネ」，花帆在模仿梢。此处据作者笔记节引。<sup><a>〔34〕</a></sup></cite></blockquote><p>认人时最容易先认出句尾的「だけれど」。还记得梢在沙耶香的电台里讲起暑假的事吗？慈有作业要补，梢去陪她，花帆和瑠璃乃一起练肌肉。瑠璃乃模仿起梢来，花帆还要指导人家学得像不像。照笔记，梢本人对那句口头禅颇有意见，大意是「我倒觉得自己不大说『可是』，可是……」。<sup><a>〔23〕</a></sup></p><p>如今轮到老师亲自示范。最像梢的是句尾，最让我意外的是句首。要是梢前辈去告诉别人晚饭有约，会怎么说？照天狗高尾记下的这句，花帆借来梢的口气，连自己的名字也学了进去。一月论坛里还有人猜，前辈会不会又叫回「花帆さん」。到了十月，连学她说话的人都把「さん」省了。</p><p>花帆有一门课倒还不大敢放手。梢表示自己也想在个人配信时用用问卷，据说被她劝住了。平島把正片和 AFTER 分开记，留在后半场给两人商量的是在家里约会怎么过。这才轮到做饭、在家唱卡拉 OK 这些主意。投票经过和家里能做什么的设想都很好玩，真到周末，电影票究竟买了哪一场，两份笔记就没有告诉我们了。<sup><a>〔33〕</a></sup><sup><a>〔34〕</a></sup></p><h3>介绍梢前辈，轮到最后一回</h3><p>2025 年 2 月 15 日，第七次，也是节目单上最后一次只列她俩。第一回是花帆介绍梢前辈，末一回是花帆和梢一起回顾梢前辈。花帆还记得刚见面就给人家一把公主抱了起来。她谢谢梢让自己成了学园偶像。到 AFTER，题目交还给观众，请大家也讲讲自己记得的梢。<sup><a>〔35〕</a></sup><sup><a>〔36〕</a></sup><sup><a>〔26〕</a></sup></p><p>梢留给花帆的题目要久一些才能答。天狗高尾把两年的茶事一笔笔抄在一起。2 月 15 日聊起初尝前辈泡的红茶时的惊讶，笔记上有铃兰红茶和苹果派。正在学泡茶的花帆打算，等学会就来筹划三个人的茶会。3 月 13 日，吟子也一起来向梢道谢。花帆说，那位又美丽又风雅的前辈，自己一直在最近的地方看着呢。<sup><a>〔14〕</a></sup><sup><a>〔26〕</a></sup></p><p>再翻一页，4 月 19 日，距那场《梢センパイを紹介します！》满两周年还差一天。节目单上只有日野下花帆。她照旧做介绍，今天介绍的是她自己。<sup><a>〔14〕</a></sup></p><p>按茶记所录，这一回，花帆已经把泡红茶当成了自己的拿手本领。还给两位新生泡过铃兰红茶。</p><p>只凭一个茶名，我们认不出它和当年梢泡的是不是同一款，也还找不到三个人坐下来开茶会的确切日子。倒是突然很想去翻翻两个一年级生的笔记。将来若有人问起初次喝到前辈泡的茶，她们要讲的故事，就得从花帆前辈说起了。</p><div><figure><button></button><figcaption>乙宗梢 · アオクハルカ</figcaption></figure><figure><button></button><figcaption>日野下花帆 · アオクハルカ</figcaption></figure></div></section>\n<section id=\"absence\" class=\"chapter\"><div class=\"partLabel\">第六部　欢迎回来</div><h2><span>18</span>「喂，花帆」的前半句</h2><p>有一天，花帆对着电话说，梢前辈早上好。</p><p>后面没有梢的台词。</p><p>镜头这边，花帆有点意外。前辈主动打给我？好少见呀。她笑起来，说好久没听见您的声音了，真开心。活动的准备很顺利，有人来帮忙，再加把劲就好了。哎呀，巴士马上就来了，等一下给您打回去！<span class=\"lineRef\">105 期 · 第 9 话 · Part 6 · L193-250</span></p><p>如果读到这里把剧本翻过一页，电话就和一张极短的工作进度表没多大差别。下一行才知道，梢似乎连回电都没要。</p><blockquote><span>声が聞きたかっただけ、ですか……？</span><p>只是想听听我的声音吗……？</p><cite>花帆复述她听见的话　<span class=\"lineRef\">105 期 · 第 9 话 · Part 6 · L259-278</span></cite></blockquote><p>花帆当场宣布，随时欢迎，二十四小时营业。放下电话，她给自己打足了气，又去招呼来帮忙的大家。</p><p>写到这里，很想把「ねえ、花帆」安在电话那头。听上去多顺呀。可是梢怎么叫她的，我们一个字也没听见。连那句「只想听声音」，都得从花帆的疑问句里取。</p><h3>只是想听听你的声音</h3><p>梢是从什么时候起，知道听见花帆的声音，自己会高兴起来的呢？</p><p>有一回，花帆自己就在说话。十月的安排，沙耶香接了个头，花帆接着讲地方预选，讲完马上往梢那边看。是吧，梢前辈！梢鼓励她，照这样主持下去就好。换瑠璃乃介绍完参赛方式，也要找慈确认一遍。慈索性说，别老往我们这儿看，哪里讲得不对，我们自然会插嘴的。二年级继续往下讲。三年级果然插嘴了。<span class=\"lineRef\">104 期 · 第 7 话 · Part 1 · L140-239</span><span class=\"lineRef\">104 期 · 第 7 话 · Part 1 · L259-298</span></p><p>先是缀理，说小沙稳稳当当的，好了不起。慈一听就不服气，我们家小瑠璃才最会带着大家往下走呢！剧本让梢斜眼看了看这两位，开口也带了个「でも」，可是呀。<span class=\"lineRef\">104 期 · 第 7 话 · Part 1 · L338-368</span></p><blockquote><span>でも、花帆の声には力があるのよね。<br>胸の奥から勇気がわいてくるというか。</span><p>可是，花帆的声音里有一股力量呢。怎么说好呢，听着就觉得，勇气从心底里涌上来了。</p><cite>梢　<span class=\"lineRef\">104 期 · 第 7 话 · Part 1 · L367-368</span></cite></blockquote><div><div><div><small>活动记录 · 綴理　10400701 / L338</small><div>缀理先夸沙耶香</div></div></div><div><div><small>活动记录 · 慈　10400701 / L353</small><div>慈马上替瑠璃乃接话</div></div></div><div><div><small>活动记录 · 梢　10400701 / L368</small><div>梢想起花帆的声音</div></div></div></div><p>接下来三个人相互看了一眼。谁也没说话。</p><div><small>演出指示 · 104 期第 7 话 Part 1</small><p>どうしてふたりとも急に自分の後輩を褒めているんだろう……</p><div>怎么另外两个人忽然都夸起自己的后辈来了……</div><small>这一行特地交代，三人没有闹僵。每个人都把自己也做了同一件事给忘了。</small><span class=\"lineRef\">104 期 · 第 7 话 · Part 1 · L411-419</span></div><p>瑠璃乃只好提醒慈，这种嘴倒也不必插！沙耶香咳嗽一声，接着讲去年全国大赛的事。话题已经走远了。<span class=\"lineRef\">104 期 · 第 7 话 · Part 1 · L453-514</span></p><p>要是请她们接着夸，慈和缀理都有现成的事可以指给人看。沙耶香正站在前面，瑠璃乃一句话就把场子接了回来。梢说到一半，话却拐到了自己的心口。听花帆说话，勇气会从这里冒出来。日语里没有明说是谁的心口。我把它读成梢本人的感受，理由要到她毕业后才能说清楚。</p><p>回头再听早上那通电话。花帆还不知道梢为什么打来，已经先说了「声が聞けて」，能听见您的声音。聊完活动进度，话题又转回声音上来。这一次，花帆说到「だけ」停了一下，才轻轻把「ですか」补完。就为这个呀？</p><div><div><div><small>活动记录 · 花帆　10500906 / L230</small><div>听到前辈的声音，花帆先笑了</div></div></div><div><div><small>活动记录 · 花帆　10500906 / L259</small><div>这通电话只能听见花帆的反问</div></div></div></div><div><small>演出指示 · 105 期第 9 话 Part 6</small><p>電話相手は、乙宗梢。<br>ここでは、梢からの声は描写せず。</p><div>通话的另一方是乙宗梢。这里不呈现梢那头的声音。</div><span class=\"lineRef\">105 期 · 第 9 话 · Part 6 · L209-221</span></div><p>想起<a>修学旅行归来的傍晚</a>。那时镜头看着梢，听得见花帆，没有字幕。今天镜头看着花帆，剧本把梢的名字写得清清楚楚，声音却只给花帆听。</p><h3>一道门究竟有多远</h3><p>先往回退半年。瑠璃乃、沙耶香和花帆好容易说起前辈们不在的日子。瑠璃乃说，原来我一直被慈保护着啊。花帆也承认，梢前辈要是在，肯定会拦住我做那些乱来的事。她们当然都记得约好要再一起开演唱会。花帆说，想到遇上事情的时候，已经不能马上跑到她的房间去了，就觉得寂寞。沙耶香提醒她们，前辈们住过的房间已经住进了新生。<span class=\"lineRef\">105 期 · 第 3 话 · Part 10 · L989-1028</span></p><div><figure><button></button><figcaption>日野下花帆 · 不思議と君とライブラリー</figcaption></figure><figure><button></button><figcaption>百生吟子 · 不思議と君とライブラリー</figcaption></figure></div><aside>图为<a>《不思議と君とライブラリー》</a>的花帆与吟子。借两张卡对读各自想起的人，配图不作宿舍场景的现场记录。</aside><p>那天提着摔坏的蛋糕跑过来的人，至少知道该敲哪扇门。毕业以后，两个人的号码都在。少了从自己房间到对方房间，没想好说什么也能先走起来的那段路。</p><p>还有另一道门，这次是花帆想进去。她听吟子说，梢前辈要上大学里第一个大舞台，来宾却限音乐大学相关人士。怎样才能算相关呢？她很快替两个人想好，去乙宗家当养女！这样就有了梢前辈的两个妹妹，乙宗花帆，乙宗吟子。吟子脱口而出，奶奶会哭的！<span class=\"lineRef\">105 期 · 第 9 话 · Part 1 · L957-1054</span></p><p>这么郑重地讨论一个人的姓，想出来的用途倒很小。她只是想坐到台下，看一看梢。</p><h3>前辈也有一点怕</h3><p>到头来，先坐在屏幕前看后辈演出的那个人，是梢。她和大学同学一起看了 StarringBloom。花帆她们请有意参加下一次活动的观众把梦想写下来。梢带着留言来，还反省自己是不是把引以为傲的后辈们夸得太卖力了些。<span class=\"lineRef\">105 期 · 第 9 话 · Part 12 · L543-692</span></p><p>一圈招呼打完，花帆说很期待三月前辈回来。梢答，你就好好期待吧。缀理的手写留言让沙耶香叫出了声，慈的愿望还是想把全世界都迷住。大家忙着读留言。梢这才叫她。<span class=\"lineRef\">105 期 · 第 9 话 · Part 12 · L972-1132</span></p><blockquote><span>ねえ、花帆。</span><p>欸，花帆。</p><cite>梢　<span class=\"lineRef\">105 期 · 第 9 话 · Part 12 · L1129-1142</span></cite></blockquote><div><div><div><small>活动记录 · 梢　10500912 / L1129</small><div>一声「ねえ」之后</div></div></div></div><p>梢说的是那场花帆进不去的演出。自己很快就要在大学第一次登上那么大的舞台了，有一点害怕。她今天来，有一半是觉得见到大家，或许能得到勇气。</p><p>这个「一半」值得留下来。它让前头那些热热闹闹的留言和夸耀都好端端留在那里，又容得下一个刚进大学、第一次要上大舞台的新人。她告诉花帆，我为你骄傲。花帆叫了半声「梢、センパイ……」，停一下，突然说，还有好多好多事想做，每天都开心得不得了！连请梢期待三月的话，她也重新讲了一遍。<span class=\"lineRef\">105 期 · 第 9 话 · Part 12 · L1162-1276</span></p><div><div><div><small>活动记录 · 梢　10500912 / L1137</small><div>梢把一点害怕说给花帆听</div></div></div><div><div><small>活动记录 · 梢　10500912 / L1142</small><div>梢说想见的是「你们」</div></div></div></div><p>去年十月，梢说听着花帆的声音，勇气会自己涌上来。今天她又说到「勇気」。先叫一声「花帆」，再说「あなたたち」，你们。她把自己害怕的事说给一个人听，想从中得到勇气的，却是这一群人。<span class=\"lineRef\">104 期 · 第 7 话 · Part 1 · L368</span><span class=\"lineRef\">105 期 · 第 9 话 · Part 12 · L1129-1142</span></p><p>很想顺着这两句话猜，她那天打来电话，是不是也有点怕了？花帆没问，梢也没有把那通电话和这次登台连起来讲。我们就把这个问题，留在巴士进站以前那一小会儿吧。</p><p>梢来时，花帆说的是，我很期待三月您能回来。等听完前辈有一点怕，她又说了一遍。这回的意思成了，三月有好事等着您，您可得好好期待呀。</p></section>\n<section id=\"biwako\" class=\"chapter\"><h2><span>19</span>「就算没有我……」是谁接了下一句</h2><p>二月，离毕业还差一个月。那个说自己不能老依赖朋友的花帆，刚靠着沙耶香哭了一场，说好不想毕业啊。等到眼泪干了些，她去见另一个人。说着说着，念出了一串名字。<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L130-234</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L333-361</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L525-559</span></p><blockquote><span>びわこちゃんだって……梢センパイだって、吟子ちゃんだって……さやかちゃんも、瑠璃乃ちゃんも、みんなも……きっと、あたしがいなくっても……。</span><p>びわこ也是……梢前辈也是，吟子也是……沙耶香、瑠璃乃，还有大家……就算没有我，也一定……</p><cite>花帆　<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L725-730</span></cite></blockquote><p>听到梢的名字，很容易就想替花帆把句子接下去。就算没有我，前辈也一定能绽放。前一句她已经跟人争过了，你之所以能绽放，是因为你本来就有这个本事呀。</p><p>排在梢前面的那个女孩子可不肯听。她接的那一句只有「でも！」。可是！<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L730-740</span></p><p>有些事，确实只有排在头一个的びわこ才知道。</p><h3>三个人原想再报一次名</h3><p>花帆入学没多久，把えな、びわこ、しいな叫了出来。びわこ抢着猜，是不是这就要转学，特地来告别的？听说花帆决定不退学了，她又抢着猜，难道是舍不得跟我们分开？しいな倒说了句好话，能留下来当然开心，就算分开也还是朋友呀。<span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1291-1385</span></p><p>当年替花帆猜了两遍离别的人，三年后自己落了单。三人商量好上同一所大学，到时候再一起去报合唱部。只有びわこ没考上。现在她得眼看着 Bloom Garden Party 一天天临近。别人往前数还有几天就能登台，她往回数，还剩几天能在合唱部跟这两个人一起唱歌。<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L566-605</span></p><p>她们三个一块儿去看了花帆的演出。有个地方，光看画面会错过一桩心事。镜头一直对着握麦克风的花帆。她一低头鞠躬，响起来的却是えな的声音。</p><blockquote><span>……来てよかったね、びわこ。</span><p>……还好我们来了呀，びわこ。</p><cite>えな　<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L911-916</span></cite></blockquote><p>花帆再抬起头，しいな把刚听到的答案慢慢重复出来。びわこ说，嗯！直到稍后她自己讲起落榜，才听得出刚才那声招呼里，朋友是替谁松了一口气。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L911-940</span></p><div><div><div><small>活动记录 · えな　10501107 / L916</small><div>花帆鞠躬，开口的却是えな</div></div></div><div><div><small>活动记录 · びわこ　10501107 / L930</small><div>びわこ答了一声</div></div></div></div><p>花帆说，投入一件事，入迷到忘了别的，就是绽放。びわこ自认没像花帆那样做出什么了不起的成绩。可要是拿放榜的结果来评定过去三年，三个人唱同样的歌，难道独独她一个人白唱了？她听完歌，心里生出来的那句回答是，这样就很好了。<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L740-754</span></p><p>至于今后，她给自己想了个办法。</p><blockquote><span>新しくサークルを作ってもいい。</span><p>也可以干脆另组一个社团呀。</p><cite>びわこ　<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L640-649</span></cite></blockquote><p>请把这句话送回一年级的她面前。那天花帆说自己还有许多事可以做，びわこ打断她，「そんなこと言っても、この学校じゃ。」话是这么说，可在这所学校里……如今三个人连同一所学校都去不成了，她倒想得出办法了。她还把想出办法的诀窍告诉了花帆。要是换了花帆来，多半会这么做吧。末了才说，早就想跟你道谢了，谢谢你呀，花帆。<span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1447-1482</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L643-649</span></p><div><div><div><small>活动记录 · びわこ　10300105 / L1458</small><div>一年级的びわこ还没想好自己能做什么</div></div></div><div><div><small>活动记录 · びわこ　10501109 / L646</small><div>びわこ想到了上大学以后还能做的事</div></div></div></div><h3>能不能让我把这声谢谢说完</h3><p>花帆有她不敢收下这句谢谢的理由。有人看过演出，越发觉得那样的梦自己够不着，连筹备活动的碰头会也渐渐不来了。答应过要让所有人都开花的她，回来一路想，自己的三年究竟算什么呢？偏巧びわこ也刚为自己的三年找到答案。花帆说，我的歌没能传过去。びわこ这才急了。你连我当时那份心情也要一块儿否定吗，花帆？<span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L796-841</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L952-1017</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L1827-1851</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L670-754</span></p><div><div><div><small>活动记录 · 花帆　10501109 / L730</small><div>花帆一个一个地数起名字</div></div></div><div><div><small>活动记录 · びわこ　10501109 / L735</small><div>びわこ接上的第一句话</div></div></div><div><div><small>活动记录 · びわこ　10501109 / L748</small><div>びわこ说起自己的三年</div></div></div><div><div><small>活动记录 · びわこ　10501109 / L751</small><div>这样就很好</div></div></div><div><div><small>活动记录 · びわこ　10501109 / L754</small><div>这份心情也要被否定吗</div></div></div></div><p>还记得日野下花帆和乙宗梢头一回互报全名之前，聊的是什么吗？梢本来想到要把东西一路搬到部室就有些泄气，光有人陪她说说话就已经帮了大忙。花帆说，太好了，我最喜欢聊天了，能帮上忙真好。人家说帮到了，她就高高兴兴认了。后来跑去敲梢的门，她连「现在的梢前辈需要我」都敢说。怎么到了今天，眼前这个人亲口说了谢谢，她反倒不敢信了呢？<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L748-826</span><span class=\"lineRef\">103 期 · 第 7 话 · Part 5 · L1105-1123</span></p><p>有一年，梢害怕自己会一无所有，花帆把全名报给她听。后来梢自己把那句话接了回来，我有日野下花帆，有无可替代的伙伴们。</p><p>现在又有人把花帆的名字讲给她听。偏偏这一次，她把所有人的心愿都装进了「大家」两个字里。只顾惦记着歌没能送到的人，连眼前这一声「多亏了你」也听不进去了。<span class=\"lineRef\">103 期 · 第 15 话 · Part 7 · L1022-1040</span><span class=\"lineRef\">104 期 · 第 10 话 · Part 5 · L1689-1715</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L670-730</span></p><p>びわこ说，刚进这所学校就灰了心的人，我也是呀。她讲得很清楚，三年前，听了花帆的话，她才下决心去报合唱部。一个人原本就有本事把歌唱好，跟她曾经需要一点勇气才肯去报名，原来这两件事全都是真的。<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L637-640</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L771-777</span></p><div><div><div><small>活动记录 · びわこ　10501109 / L777</small><div>是谁给了她踏出那一步的勇气</div></div></div><div><div><small>活动记录 · 花帆　10501109 / L783</small><div>花帆把这个词念了一遍</div></div></div></div><p>花帆跟着念了一遍。「勇気を……。」勇气……。梢说过，这份勇气会从心底里涌上来。びわこ还告诉了她，自己拿这份勇气去做了什么。去报名。去和朋友唱歌。<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L771-783</span></p><p>花帆想起来了。她一直在唱一个人全心投入以后多么快活，偏偏落下了走进去以前那一步。等她说完还想唱些什么，两个女孩子又互相说了好喜欢你。临了，花帆终于也有一句话，能好好地答给眼前这位合唱部的朋友听。<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L1189-1225</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L1241-1250</span></p><p>我很期待 Bloom Garden Party 上合唱部的演出哦。<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L1257-1267</span></p></section>\n<section id=\"again\" class=\"chapter\"><h2><span>20</span>早上好，还是欢迎回来</h2><p>三月到了。梢在路上先叫了一声花帆。花帆脱口而出，欢迎回来！</p><p>梢觉得早了些。花帆愣住，那该说什么？梢给她两个候选，好久不见，或者早上好。两句都对。前几个月那通电话，花帆明明自己就很会说早上好。可她这回把声音拖得老长，想了半天，说按我的心情，还是得说欢迎回来。梢前辈回到莲之空来了呀。<span class=\"lineRef\">105 期 · 第 12 话 · Part 1 · L167-300</span></p><p>梢先是否认了一半。回来什么的……然后就自己改了口。嗯，是回来了。回到莲之空，回到花帆和学园偶像俱乐部大家的身边。花帆于是再说一遍。<span class=\"lineRef\">105 期 · 第 12 话 · Part 1 · L310-346</span></p><blockquote><span>だから、おかえりなさい、梢センパイ。<br>……ええ。<br>ただいま、花帆。</span><p>所以，欢迎回来，梢前辈。<br>……嗯。<br>我回来了，花帆。</p><cite>花帆、梢　<span class=\"lineRef\">105 期 · 第 12 话 · Part 1 · L346-370</span></cite></blockquote><p>这是全文我最喜欢的一次改口。改的是问候。她们为这件事多停了一会儿，认真计较哪句话才配得上这次见面。花帆负责把前一句说两次，梢负责在第二次接上那句只有回来的人才说得出口的回答。</p><p>接下来又有实际问题。花帆拉人去部室，已经毕业的梢担心，自己能随便进学校吗？花帆给出两条理由。第一，眼下已经是 Bloom Garden Party 的筹备期。第二，梢前辈就是梢前辈呀！梢完全没听懂第二条，随即也讲出了一句几乎一模一样的话。<span class=\"lineRef\">105 期 · 第 12 话 · Part 1 · L384-451</span></p><div><div><div><small>活动记录 · 花帆　10501201 / L346</small><div>花帆决定再说一次</div></div></div><div><div><small>活动记录 · 梢　10501201 / L370</small><div>梢这回接住了</div></div></div><div><div><small>活动记录 · 梢　10501201 / L451</small><div>梢的评语</div></div></div></div><div><div><small>花帆替梢作保</small><p>梢センパイは、梢センパイですから！</p><p>因为梢前辈就是梢前辈呀！</p></div><div><small>梢拿花帆没办法</small><p>花帆は、相変わらず、花帆ね……。</p><p>花帆还是老样子，真是花帆啊……</p></div></div><p>换两个名字，句子就走样了。把前一句换成「毕业生就是毕业生」，那道校门反而更难进。后一句换成「毕业班的学生就是毕业班的学生」，哪里还有那点拿她没办法的笑意。说同一个名字两次，第二次装进去的，是面前这个人一路做过的那些事。</p><h3>这一次，梢坐在哪一边</h3><div><figure><button></button><figcaption>日野下花帆 · 今、過去、未来の三原色</figcaption></figure><figure><button></button><figcaption>乙宗梢 · 今、過去、未来の三原色</figcaption></figure></div><p>到了写歌的地方，花帆先问，吟子，这里的旋律怎么样？吟子说轻巧又华丽，整首曲子已经看得出样子了。花帆高兴地说赶得上了，接着才转头问梢前辈有没有什么意见。隔了好长一串省略号，梢答，你们两个，真的好厉害。<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L60-170</span></p><p>我们是跟着梢一路看到这里的，很自然会等她来给这段旋律下个结论。花帆和吟子已经商量好了，才想起来，哎，今天还有一个人可以问！</p><p>花帆赶紧把功劳还给梢留下的学园偶像笔记，作曲那部分写得可仔细了。梢却想起自己没来得及教的东西。花帆两年，吟子一年，过完才知道这么短。吟子也说，是呀。话锋一转，那就现在教嘛，还来得及！<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L209-330</span></p><p>梢说起毕业后常惦记她们，没少跟慈和缀理商量。这下两个人都不干了。花帆问，怎么找那两位前辈说呀？吟子说，担心我们就直接联系我们呀。连开场白都替她拟好了，最近怎么样，有没有什么烦心事？梢嫌这样太像妈妈。吟子回敬，DOLLCHESTRA 一直都这样啊！</p><p>梢愣了愣，说吟子变了呢。吟子从小住在本地，周遭的日子一直按熟悉的步子往前走。她哪知道一年、两年过起来这么快。多亏一位「せっかちな先輩」，一位性急的前辈，才让她懂得这件事。剧本在这里给了花帆一声笑。<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L375-603</span></p><p>上一次梢说，早知道就该约沙知前辈去喝咖啡。如今有人隔着一年，把邀请往回递了。只要梢肯开口，有人连第一句说什么都替她想好了。还有一位，赶着上巴士也不忘宣布，二十四小时营业。</p><p>梢终于说，那我也来帮忙写歌吧。上了大学还一直在作曲，有时想静下来，有时想把心里的东西都倒出来。花帆刚兴奋地提到新曲，吟子就抢着问，能不能给我们听听？梢松了口，两个人一起欢呼。<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L619-732</span></p><blockquote><span>……なんだか、花帆がふたりに増えたみたいだわ。</span><p>……怎么觉得，花帆好像变成两个了。</p><cite>梢　<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L732</span></cite></blockquote><p>这句玩笑有个很短的有效期。等到大家要回家，其中一个「花帆」就会请她好好叫一声自己的名字。</p><aside><strong>哪一首歌，谁在帮谁</strong><p>日文整理者かにかまのナカマ把这段筹备与开场的<a>《ハナ咲けばユメ駆ける》</a>放在一起，列小队为创作中心，并记下其他人的参与。这里的对话没有直接报曲名。下文卡片里三人明说曲名的<a>《今、過去、未来の三原色》</a>另有一段问答。把两段并起来，很容易把小队共同赶工的曲子和梢专门问花帆的那首混在一起。<sup><a>〔6〕</a></sup><span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L60-170</span></p></aside></section>\n<section id=\"pause\" class=\"chapter\"><h2><span>21</span>「吟子。」说完以后</h2><p>梢说今天总得回家吧，明天还会来的。花帆高兴起来，明天要请梢喝自己泡的红茶，这一年又进步了哦。吟子加上一杯热咖啡。梢两杯都要。然后她道谢。<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L1107-1167</span></p><blockquote><span>……ありがとう、花帆。　吟子さん。</span><p>……谢谢你们，花帆。吟子同学。</p><cite>梢 · 谢谢她们为自己留出了能回来的地方　<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L1167</span></cite></blockquote><p>这是一个可以不翻译就听懂的不对称。两个名字挨在一起，一个到「帆」就收住，另一个再往后多走两拍。</p><p>吟子先替花帆说话。花帆前辈为了大家，也为了让梢前辈她们回来，很努力了。梢说，你也一样呀，吟子同学。就在这个「你也一样」后面，吟子开口问了一件想跟花帆一样的事。能不能，也叫我一声「吟子」试试看呢？<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L1184-1231</span></p><div><small>105 期第 12 话 Part 5 · 保留日文剧本的换人顺序</small><p>梢　……そうね、吟子。<br>吟子　！<br>梢　さん。<br>吟子　！？</p><div>梢　……也是呢，吟子。<br>吟子　！<br>梢　同学。<br>吟子　！？</div><span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L1264-1294</span></div><p>花帆都看傻了，梢前辈竟然捉弄人？梢赶快否认。可吟子已经在往自己身上找毛病，是不是还有哪里做得不够好？是不是太得意忘形了？<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L1304-1338</span></p><div><div><div><small>活动记录 · 吟子　10501205 / L1231</small><div>吟子鼓起勇气开口</div></div></div><div><div><small>活动记录 · 梢　10501205 / L1270</small><div>梢的第一句</div></div></div><div><div><small>活动记录 · 梢　10501205 / L1289</small><div>等吟子反应过来，梢补的那一句</div></div></div><div><div><small>活动记录 · 梢　10501205 / L1343</small><div>梢怎样说明「吟子さん」</div></div></div></div><p>这里的两次惊叹，在日文脚本里分属两条吟子的反应。梢说的「さん」也有自己单独的语音。上面的按钮按句拆开听，能核对这个分法。两次点击之间隔了多久由读者决定，不能拿来给演出里的停顿计时。</p><h3>要是它只是一块奖牌</h3><p>还记得第一年吗？吟子曾经为了能把「花帆先輩」里的「先輩」留下来，很认真地和花帆讨价还价。她知道称呼里可以放进自己的愿望。所以，眼下这个要求也很容易理解。日本读者 toqsan 猜，她急着想要一件凭证，好让自己与两位前辈分开以后，还能感觉到三个人确实连在一起。作者原文留了问号。吟子稍后自己承认的是，也许有点着急了。<sup><a>〔37〕</a></sup><span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L1418-1422</span></p><p>如果我在山上那声「花帆」响起的时候就写完本文，很可能会留下一张过于好懂的成绩单。被叫姓，是新生。叫名字，是搭档。等到名字后面什么也没有了，才算终于站到了前辈身边。拿这张表往吟子面前一放，刚才她问「我还有哪里不够好」，倒成了一道必须回答的问题。</p><p>请听梢自己的解释。</p><blockquote><span>呼び方がどうであれ、あなたは私の大切な後輩で、友人よ、吟子さん。</span><p>无论怎么称呼，你都是我珍视的后辈，也是我的朋友，吟子同学。</p><cite>梢　<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L1343-1349</span></cite></blockquote><p>梢说，不必特地找件东西作证。毕业以后住得远些，心意也不会变。说这番话时，她仍旧叫「吟子さん」。留在名字后头的那个「さん」，前面足足放了两重关系。后辈，也是朋友。</p><p>这回梢答应了，哪怕只有件小事，我也会主动联系。花帆肯定也会……</p><p>剩下半句被花帆抢了去。我要每天都给你发消息！</p><p>吟子说，那可能稍微多了点。<span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L1373-1409</span></p><p>「なんで！？　喜んでよー！」为什么呀！？你倒是高兴一下嘛！</p><p>梢笑出了声。</p><p>后来她真的听见梢换了一个叫法。临时又得学一首歌，时间这么紧，梢还是接下了。</p><blockquote><span>わかったわ、吟子部長。</span><p>明白了，吟子部长。</p><cite>梢 · 接着保证一定会赶上　<span class=\"lineRef\">105 期 · 第 12 话 · Part 9 · L1290-1344</span></cite></blockquote><p>名字后面又多了两个字。这回，轮到梢听她的了。</p></section>\n<section id=\"equal\" class=\"chapter\"><h2><span>22</span>花帆前辈和梢前辈</h2><p>把<a>《今、過去、未来の三原色》</a>花帆卡的特训语音打开。大约第六秒，梢问，这首歌是花帆做的吧。花帆先对自己的作品很有底气地说了声是，里面装了好多心意。然后马上补充，当然也有吟子和大家的帮忙。梢说，光重叠起来，像开了花一样。再往下听，吟子叫了声「花帆先輩」。在这四十来秒里，坐在中间的同一个人先后回过两次头。我们没拿到这场对话的镜头，我说的是听起来的感觉。</p><div><figure><button></button><figcaption>日野下花帆 · 今、過去、未来の三原色</figcaption></figure><figure><button></button><figcaption>百生吟子 · 今、過去、未来の三原色</figcaption></figure></div><div><div><div><small>日野下花帆 · 特训 1　00:00–00:41</small><div>同一段对话里，先听见「花帆」，再听见「花帆先輩」</div><a>1031539 · 今、過去、未来の三原色 ↗</a></div></div></div><p>第一年，花帆想象自己升上二年级，就会像梢一样什么都能做了。真的会做了，她花在一首歌的介绍上、最不愿省掉的工夫，倒是那句「还有谁帮了忙」。梢当初为了把一份属于自己的心意送给沙知，很在意能不能算上花帆的力气。也许花帆这句补充，就是她们两个那时候一道找到的答案。</p><p>去梢的同名卡上听听，又是另一回事。梢很犹豫，都这个年纪了，还穿这身衣服跟后辈混在一起跳，不觉得有点难为情吗？举例说，自己和塞拉斯差了整整三岁。缀理不介意。慈顺势把年龄这件事安到了花帆头上。梢马上反驳，花帆穿着很合适，有什么关系！缀理轻轻巧巧接了一句，梢也很合适哦。</p><div><div><div><small>乙宗梢 · 特训 1　00:00–00:34</small><div>梢为衣装难为情，直到话题转到花帆身上</div><a>1921501 · 今、過去、未来の三原色 ↗</a></div></div><div><div><small>乙宗梢 · 特训 2　00:00–00:53</small><div>三位毕业生聚到一起，梢又回到过去的样子</div><a>1921501 · 今、過去、未来の三原色 ↗</a></div></div></div><p>在另一段语音里，梢还得接受老朋友们对自己端庄品行的质疑。她说，明明上了大学，也一个人住了，怎么三个人一聚齐，又是这副样子。很高兴能在她替花帆留了那么多余地以后，看见有人用同一个办法照顾她。她不用替自己解释这身衣服。那两个认识她很久的人，已经把她给花帆的理由原样送回来了。</p><h3>做半年后辈，也得尽全力</h3><p>日文连载「活動記録を読む」提出一个很细的观察，吟子的「私の、先輩。」一共出现过三次。文章以缝纫为线索来读吟子，作者也交代了写作中用到的 AI 协作。这里我把那句带着逗号的话单独拿回来，在 103 至 105 期日文主线里只挑吟子的发言，再找了一遍。正好三行。<sup><a>〔38〕</a></sup></p><div><small>第一次 · 刚答应一起把心意送往未来</small><p>はい。よろしくお願いします……。私の、先輩。</p><div>好。请多指教……我的，前辈。</div><span class=\"lineRef\">104 期 · 第 1 话 · Part 18 · L828-849</span></div><div><small>第二次 · 还剩半年</small><p>大好きな……。私の、先輩。</p><div>我最喜欢的……我的，前辈。</div><span class=\"lineRef\">105 期 · 第 6 话 · Part 10 · L476-535</span></div><div><small>第三次 · 已经要接任部长</small><p>ありがとうございました。私の、先輩。</p><div>一直以来，谢谢您。我的，前辈。</div><span class=\"lineRef\">105 期 · 第 12 话 · Part 12 · L973-1065</span></div><p>我喜欢中间那回。只留下前后两声，很像规规矩矩的入部和离部致辞。中间还剩半年，吟子已经尝过后悔的滋味。明知说出口可能会在夜里翻来覆去，抱着脑袋，懊恼自己怎么能说出那种话，她也决定了。既然都要后悔，宁愿选自己想做的。她说，剩下半年，她也要全力以赴做花帆前辈的后辈。<span class=\"lineRef\">105 期 · 第 6 话 · Part 10 · L409-489</span></p><p>这话放到早春的花帆身上，也一样合适。看见前辈跑得太远，想追上她。跑到可以并肩了，还是要叫她前辈。光靠入学早一年，再顺顺当当地毕业，就能一直有这个身份吗？吟子觉得，做后辈也需要使出力气。</p><h3>下一次由谁先开口</h3><p>在 Bloom Garden Party，花帆把「即使分开」说到一半，梢就替她接上了「也连在一起」。可等大家真的挤完了那张合照，梢还是说出了「真的，到这里就是最后……」。<span class=\"lineRef\">105 期 · 第 12 话 · Part 10 · L894-928</span><span class=\"lineRef\">105 期 · 第 12 话 · Part 10 · L1522-1638</span></p><p>花帆给的办法很简单。一个约定结束，再定下一个就好了。一定要再一起开演唱会哦。梢说，谢谢你，花帆。我好像一直都在被你救着呢。<span class=\"lineRef\">105 期 · 第 12 话 · Part 10 · L1648-1698</span></p><blockquote><span>お互い様ですよ、梢センパイっ！</span><p>彼此彼此呀，梢前辈！</p><cite>花帆　<span class=\"lineRef\">105 期 · 第 12 话 · Part 10 · L1712</span></cite></blockquote><div><div><div><small>活动记录 · 梢　10501210 / L1688</small><div>梢说谢谢</div></div></div><div><div><small>活动记录 · 花帆　10501210 / L1712</small><div>花帆回敬她的前辈</div></div></div></div><p>刚才梢那句谢谢里，有个「ばっかり」。总是我受你照顾呀。花帆把这笔账分给两个人。说的是彼此彼此，喊的还是梢前辈。</p><p>相册树完成以后，吟子正为花帆下个月一个人住发愁。得自己做饭，自己洗衣服，早上起得来吗？交朋友倒不用担心，毕竟是花帆前辈嘛。</p><p>花帆叫住吟子。相册树做好了，我也相信了，分开也能在一起。可我这个人怕寂寞，恐怕还得寂寞一阵子。</p><blockquote><span>だから……吟子ちゃんがよかったら、連絡してもいいかな？</span><p>所以……要是吟子愿意的话，我可以联系你吗？</p><cite>花帆　<span class=\"lineRef\">105 期 · 第 12 话 · Part 12 · L637-750</span></cite></blockquote><p>那天在梢面前，她说「毎日メッセージ送るよ」，每天都要发消息。今天这句「連絡してもいいかな」，哪天联系，怎么联系，全没定。只等吟子说愿不愿意。</p><p>「そ、それは……。……もちろん、です。」那、那……当然可以。</p><p>临走花帆还惦记着自己借来的花坛。她已经拜托了园艺部，想请吟子偶尔也去瞧瞧。吟子只在给前辈打下手的时候照顾过花。花帆说，养枯了也没关系呀。亲手养过什么的经验，总有一天会对吟子有用的。</p><p>吟子说，真狡猾呀。一开始明明说可以把你当朋友，结果一直到最后，花帆前辈在我这里，都是前辈。花帆连忙确认，我当好前辈了吗？吟子说，再好不过了。<span class=\"lineRef\">105 期 · 第 12 话 · Part 12 · L769-960</span></p><p>隔了一会儿，她又补上一句。</p><p>「……私からも、連絡しますから。」……我也会主动联系您的。</p><p>花帆这回不用催谁高兴了。剧本让她闭着眼睛笑。嗯，我等着。</p></section>\n<section id=\"coffee\" class=\"chapter\"><h2><span>23</span>一个人坐在麦克风前</h2><p>3 月 28 日，花帆最后一场 With×MEETS 的 AFTER。有人问，咖啡和红茶，你是哪一派？<sup><a>〔39〕</a></sup></p><p>这个问题，毕业交茶具那晚的吟子好像已经替观众排练过一次。万一新生都是咖啡派呢？那时候花帆的口气可大了，要把大家都变成红茶派。后来梢真的回来，桌上要摆两杯，一杯红茶，一杯热咖啡。梢很乐意，两杯都要。<span class=\"lineRef\">104 期 · 第 13 话 · Part 11 · L468-571</span><span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L1130-1167</span></p><p>这回只问花帆一个。她想了想，讲到苦味，又提起「梢センパイ」。梢前辈也教过她怎么泡红茶。咖啡呢，吟子替她找到了合她口味的牛奶和糖的比例。结果花帆干脆给自己立了一派，咖啡红茶派！</p><div><div><div><small>2026.03.28 · WM AFTER　31:53–32:43</small><div>花帆回答咖啡和红茶选哪一个</div><a>节目来源 ↗</a></div></div></div><p>天狗高尾的茶记把不同时期、不同人泡的茶一杯杯排在一起。循着这条线索回去听这场 AFTER，才留意到花帆用的是「教わった」。她说梢教过她怎么泡茶。光记下她喜欢喝梢泡的茶，就会漏掉后来那一杯，出自花帆的手，端到了新生面前。<sup><a>〔14〕</a></sup><sup><a>〔39〕</a></sup></p><h3>别人没有替她拍的那张照片</h3><p>再往后，到 12 月的《花帆のミュージックボックス》。这是 SOUND ONLY 的个人节目，和刚才有评论、有 AFTER 的 With×MEETS 分列。花帆一人坐在声音里，倒也像平时带着一屋子人。歌名一报，谁做了什么，谁那时露出了怎样的表情，一个个跟着进来了。<sup><a>〔40〕</a></sup></p><p>比如<a>《Snow halation》</a>。听到花帆提起梢前辈，大概许多人都有过和我一样的冲动，想替这首歌挂一张小签，写「梢最喜欢的一首」。可把进度往前拉一点，从八分十五秒附近开始，花帆先说起梢前辈憧憬、喜爱的学园偶像，谈的是 μ’s。再往后，她把梢当时有多开心讲了一遍，像还没讲够，又想起她的笑脸。<sup><a>〔40〕</a></sup></p><div><div><div><small>花帆的音乐盒　08:15–08:48</small><div>听花帆说梢憧憬的对象，再听她想起谁的笑脸</div><a>节目来源 ↗</a></div></div></div><p>在梢心里这首歌排第几，花帆没替她选。倒是两年多以前，花帆在镜头前好奇的那件事，我又想起来了。自己没在看梢的时候，梢会是什么表情？这一回，听花帆讲起那张笑脸，至少知道那天她有好好看着梢。<sup><a>〔31〕</a></sup></p><h3>同一首歌的两头</h3><div><figure><button></button><figcaption>乙宗梢 · ハナムスビ</figcaption></figure><figure><button></button><figcaption>日野下花帆 · ハナムスビ</figcaption></figure></div><p>节目走到二十一分钟，花帆想把<a>《ハナムスビ》</a>送给吟子。先别把进度继续往前推。去听这首歌那时的两张卡。</p><p>梢谢过来到现场的观众，也谢过看配信的观众。回想刚结束的舞台，她一口气说到「花帆や吟子さん」，又说起自己平日受了另外两个小队多少帮助。最后留下一句，希望还会有再见的那天。她跟屏幕前的人拉了个钩。</p><p>花帆的开头却落在散场。大家一块收拾东西，约好明天继续加油，各自回去。钻进被窝，闭上眼睛，今天的舞台还在发亮。心里暖乎乎的，可马上又想见今天来看演出的大家了。讲到一半她突然快活起来，这回不要紧，我们约好了嘛！原来只要再约好下一次就行了，这首歌就是为这个做的。</p><div><div><div><small>乙宗梢 · 特训 1　00:16–00:52</small><div>梢谈到花帆与吟子，最后向观众伸出小指</div><a>1021421 · ハナムスビ ↗</a></div></div><div><div><small>日野下花帆 · 特训 1　00:00–00:54</small><div>花帆从散场讲到钻进被窝，再想起下一个约定</div><a>1031524 · ハナムスビ ↗</a></div></div></div><p>花帆后来回答梢的那句话，在这张卡的被窝里已经想过一遍了。要留意她那时思念的人是来听歌的观众。回到音乐盒里，同一首歌，花帆说了另一层寂寞。这回她想起的是，自己也曾是从梢前辈那里接过这首歌的人。</p><div><figure><button></button><figcaption>百生吟子 · ハナムスビ</figcaption></figure><figure><button></button><figcaption>日野下花帆 · ハナムスビ</figcaption></figure></div><p>现在可以继续往下听了。花帆在短短一段话里换了两次站的位置。先是「受け取る側」，当初自己在收下歌的那一边，舍不得。等到要把这首歌交给吟子，站到「渡す側」，才更懂得梢前辈当初在歌里寄放了多少希望还能再见的心情。她也想让吟子知道，离得再远，还是连在一起。<sup><a>〔40〕</a></sup></p><div><div><div><small>花帆的音乐盒　21:24–23:11</small><div>从收到歌的人到送出歌的人</div><a>节目来源 ↗</a></div></div></div><p>能想到下一次，和舍不得这一次结束，原来可以在同一天发生。替观众约好下次见的花帆，钻进被窝就开始想念大家。</p><p>梢惦记两个后辈，常找慈和缀理商量。有一天早上她打给花帆，花帆惊讶得要问，前辈怎么主动打给我啦？换了花帆，人还没走，就把「每天」两个字说出了口。要巴士每天开，想每天陪梢溜出门，这回又要每天给吟子发消息。</p><p>可我最舍不得的，还是她把「每天」收起来，问一句可不可以。还有吟子后来补给她的那个「も」。我也会。</p><p>如果把这三年只抄在一张小纸条上，纸条正面大概就是这篇文章的题目。从日野下同学，到花帆。中间别忘了留出「花帆さん」的位置。梢用它说过欢迎，拜托，谢谢，毕业以前还用它讨过一杯茶。</p><p>背面呢？背面我想留给那个练习过四种新叫法、又一声一声试回原处的人。</p><div>「おかえりなさい、梢センパイ。」<br>「ただいま、花帆。」</div><p><span class=\"lineRef\">105 期 · 第 12 话 · Part 1 · L346-370</span></p></section>\n<section id=\"concordance\" class=\"chapter\"><div class=\"partLabel\">附录　重读与查证</div><h2><span>24</span>如果只搜「花帆」会漏掉什么</h2><p>从 103 期入学到 105 期毕业，按剧本编号和行序排下来，可以先挑这几处重读。每个名字都能跳回相应章节。也可以翻到下一节，听听<a>花帆怎样叫梢</a>，或者直接<a>按写法查原文行号</a>。</p><div><a><small>103 · 第 1 话</small><strong>日野下さん</strong><span>请新生帮忙 →</span></a><a><small>103 · 第 1 话</small><strong>花帆さん</strong><span>欢迎与回转 →</span></a><a><small>103 · 第 3 话</small><strong>花帆さん</strong><span>拜托你了 →</span></a><a><small>103 · 第 15 话</small><strong>花帆</strong><span>把背后交给她 →</span></a><a><small>104 · 第 12 话</small><strong>梢センパイ</strong><span>试过四种叫法 →</span></a><a><small>105 · 第 12 话</small><strong>吟子さん</strong><span>两个字的分量 →</span></a></div><h3>山上改口之后，梢还说过几次「花帆さん」？</h3><p>按下表的口径，正好有四行，都在 104 期。在这四个场面里，称呼做的事各不相同。</p><p><a>①　叫她收一收。</a>花帆急着给吟子定小队，梢只说了一个名字。接下来把指导新生的工作托给她，已经又是「花帆」。<span class=\"lineRef\">104 期 · 第 1 话 · Part 3 · L1023-1062</span></p><p><a>②　记起从前。</a>这是转进回忆画面以后的一句。拿事件发生的先后来排，它就该放回过去。<span class=\"lineRef\">104 期 · 第 11 话 · Part 6 · L79-126</span></p><p><a>③　学以前那样叫她。</a>当事人自己翻出这本旧账。往下几行还会翻出「日野下さん」，说已经像是很久以前的事。<span class=\"lineRef\">104 期 · 第 12 话 · Part 4 · L1136-1157</span></p><p><a>④　请她泡杯茶。</a>场面本身没有告诉我们为什么添上「さん」。后面那句交代她以后给大家泡，收在「花帆」。<span class=\"lineRef\">104 期 · 第 13 话 · Part 11 · L101-454</span></p><p>还有个特别容易算错的例子。104 期第 10 话，梢说自己并非一无所有，她有「日野下花帆」，有无可替代的伙伴。写出全名的这一行，光搜「花帆」也会中。要是在一张表上把它计成梢朝着花帆又喊了一次名字，读出来就会是另一场戏。<span class=\"lineRef\">104 期 · 第 10 话 · Part 5 · L1689</span></p><div><table><caption>梢的发言中含相应写法的行数 · 共检查 384 份剧本</caption><thead><tr><th>学年</th><th>日野下さん</th><th>花帆さん</th><th>花帆</th><th>日野下花帆</th></tr></thead><tbody><tr><th>103 期</th><td>51</td><td>78</td><td>25</td><td>0</td></tr><tr><th>104 期</th><td>1</td><td>4</td><td>84</td><td>1</td></tr><tr><th>105 期</th><td>0</td><td>0</td><td>12</td><td>0</td></tr></tbody></table><p>按剧本显示行计。直接呼唤和提到对方都包含在内，不代表当面叫人的次数。全名单列。</p></div><details><summary>复核办法和范围</summary><p>逐份读 4L 日文主线的 story_main_103、104、105 开头的剧本。只取「メッセージ表示」的说话人恰为「梢」的显示行，跳过角色标识与语音编号。在正文中找各写法，每种写法同一行至多记一次。「花帆」一栏排除紧跟「さん」或紧接「日野下」之后的情形。多行有时共用一段录音。包含向别人提及、回想、引用、模仿、重复场面。合说、演出注释、间章的其他编号、卡片和直播不混入。四行例外按 10301507 第 1563 行之后的剧本顺序寻找。</p><p>卡片的时间从对应语音开头起算。同系列不同角色分列，初始与特训画面均可放大查看图号。图只作相邻主题的配图。语音有时发生在图中场面之前或之后。</p><p>节目名册用来统计出场，文字笔记用来追查细节。标了起止分秒的六处 With×MEETS 或 SOUND ONLY 听记，沿用本馆视频的片头位置。上传版与官方回放可能有几秒差异。直播留言显示的是当地时钟，不能当成播放器时间。</p></details></section>\n<section id=\"reverse\" class=\"chapter\"><h2><span>25</span>把纸条翻过来，听花帆这一边</h2><p>山里相遇时，两人还不知道彼此的名字。进了部室，先报上姓名的是花帆。梢说自己叫乙宗梢，二年级。原文没有接一句「以后就叫我梢前辈吧」。她请花帆喝茶，顺手把话题又带回了这位一年级生企图逃跑的事。花帆老实认了，第一声「梢センパイ」就在这里。再往下七十多行，才轮到梢说「ねえ、日野下さん」。<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L732-837</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L968-982</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L1055-1060</span></p><p>把这声「梢センパイ」写在纸条背面，接下来三年，大概很少需要橡皮。可有一次，连着喊了三遍，听起来分明是三句不同的话。</p><blockquote><span>梢センパイ……？<br>梢センパイ！<br>梢センパイっ！</span><p>梢前辈……？<br>梢前辈！<br>梢前辈！</p><cite>花帆 · 练习中梢冲过来护住她，镜头转向花帆　<span class=\"lineRef\">103 期 · 第 3 话 · Part 3 · L1004-1061</span></cite></blockquote><p>第一声尾音还悬着。接着短短吸了口气，第二声大起来，第三声几乎是喊出来的。剧本把这三声放在同一个显示框，配音也只给了一个编号。若把这段誊成「花帆叫了声梢前辈」，恰好会丢掉她发现事情不对的那几秒。</p><p>再过一节，她到大仓库找梢，碰上沙知。花帆才说出「梢センパイ」，半途一个「じゃなくて」，又把那个人从头介绍了一遍，您见过当学园偶像的乙宗梢同学吗？我猜她是在替学生会长考虑，学校这么大，只说一声梢前辈，人家知道我找谁吗？有意思的是，沙知一听就知道，回答用的恰好是后来花帆要拿来试一试的「梢ちゃん」。<span class=\"lineRef\">103 期 · 第 3 话 · Part 4 · L1041-1066</span><span class=\"lineRef\">103 期 · 第 3 话 · Part 4 · L1127-1169</span></p><div><div><div><small>活动记录 · 花帆　10300102 / L978</small><div>花帆第一次把梢的名字和前辈连在一起</div></div></div><div><div><small>活动记录 · 花帆　10300303 / L1061</small><div>一行，三声，听她怎么越叫越急</div></div></div><div><div><small>活动记录 · 花帆　10300304 / L1152</small><div>找人时，她向沙知补报全名</div></div></div></div><p>还有两次，花帆念梢的全名，梢就在她跟前。一次，花帆要让那位名叫乙宗梢的美人永远活在传说里。走过的地方，脚印上开满鲜花。歌声一响，全世界的小鸟都飞过来。梢听完，觉得花帆还是再歇一会儿比较好。<span class=\"lineRef\">104 期 · 第 12 话 · Part 2 · L1047-1110</span></p><p>另一次，花帆想拍一套《乙宗梢三十六景》，请梢前辈站到日本各处名胜前面去。梢说，好大的手笔呀。吟子想了一想，「……ええかもしれん。」……说不定挺好呢。<span class=\"lineRef\">104 期 · 第 13 话 · Part 2 · L159-222</span></p><p>可见要找全花帆嘴里的「乙宗梢」，还得再看一眼平常那声「梢センパイ」。她给吟子介绍搭档那天，先得意洋洋地来了一声「じゃーん！」然后才是，瞧，这位漂亮得不得了的三年级生，就是乙宗梢前辈！这一次，全名和前辈连在了一起。<span class=\"lineRef\">104 期 · 第 1 话 · Part 3 · L841</span></p><h3>梢先輩，还是梢センパイ</h3><p>把两种写法放到同一行的，是一个小小的合声。</p><div><div><b>花帆</b><p>さすが梢センパイ！</p><p>不愧是梢前辈！</p></div><div><b>沙耶香</b><p>さすが梢先輩です。</p><p>真不愧是梢前辈。</p></div></div><p>沙耶香刚说完频道订阅数在涨，两个人一起夸起梢来。剧本把两人的名字写在同一栏，两句台词中间只隔一道斜线。下一行先安排花帆的口型，再安排沙耶香。梢倒听出了竞争的意思，怎么你们俩还较上劲了？<span class=\"lineRef\">103 期 · 第 9 话 · Part 1 · L453-508</span></p><p>单看这个例子，很容易订出一个规矩，花帆用片假名，沙耶香用汉字。把花帆自己说话的地方通读一遍，会撞见两行例外。</p><p><strong>第一次，去找场地。</strong>大家还想把演出办下去，梢打算去问问体育馆之类的地方能不能借到。花帆说我也去，转过来又拜托缀理，一定要一起让演出成功。说完朝梢招呼，「行きましょう、梢先輩！」走吧，梢前辈！回去看第 859 行，她刚才叫缀理，用的也是「綴理先輩」。<span class=\"lineRef\">103 期 · 第 13 话 · Part 5 · L839-941</span></p><p><strong>第二次，给梢挑照片。</strong>花帆越选越没信心，说脑子里住了个阴沉的沙耶香，一直在耳边追问，这真是重要的回忆吗？看了会笑吗？本人立刻声明自己没说过这种话。花帆举着梢扛起优胜旗的照片，还在问，挑这些梢前辈真的会高兴吗？日文在这里写的又是「梢先輩」。沙耶香忍不住再抗议一次，能不能别说得像我的台词一样呀！<span class=\"lineRef\">104 期 · 第 13 话 · Part 1 · L1087-1154</span></p><div><div><div><small>活动记录 · 花帆　10301305 / L941</small><div>演出场地出了问题，花帆要和梢一起去找</div></div></div><div><div><small>活动记录 · 花帆　10401301 / L1126</small><div>花帆担心自己挑错了照片</div></div></div><div><div><small>活动记录 · さやか　10401301 / L1140</small><div>沙耶香本人抗议了</div></div></div></div><p>第二处的汉字，放在这个模仿沙耶香的笑话里，读来很传神。可第一处，花帆忙着出门，看不出她在学谁。两段配音里念出来也都是「こずえせんぱい」。我们听得出一回是催人动身，一回是急得要命，听不出哪一回写了汉字。单凭字形，还不能给这段关系另定一个改口的日子。</p><h3>一句话里，两次梢前辈</h3><p>有天晚上，来电话的是缀理。她说，小梢让我打来的，轮到我了。聊到最后，电话那头传来梢催人早点睡的声音。缀理接了句「她这么说呢」，就跟花帆道别。<span class=\"lineRef\">104 期 · 第 10 话 · Part 3 · L1763-1791</span><span class=\"lineRef\">104 期 · 第 10 话 · Part 3 · L2288-2350</span></p><blockquote><span>あ、梢センパイと、ちょっとぐらいお喋り……ううん！<br>おやすみなさい、綴理センパイ、梢センパイ！</span><p>啊，我还想和梢前辈说上一小会儿……算啦！<br>晚安，缀理前辈，梢前辈！</p><cite>花帆　<span class=\"lineRef\">104 期 · 第 10 话 · Part 3 · L2359-2370</span></cite></blockquote><p>第一次，梢是她想找来讲话的人。第二次，花帆隔着缀理，索性也跟梢道了晚安。至于真要跟梢聊天，花帆给自己加了个条件，等课题做完再说。</p><div><div><div><small>活动记录 · 花帆　10401003 / L2359</small><div>想再聊一会儿，最后向两个人道了晚安</div></div></div></div><p>还有一回，光听花帆的声音，很容易把电话两边的人弄错。塞拉斯刚道过谢，花帆说，一定能实现的呀，这么多人都在看着我们呢。然后她有了个主意。「梢センパイ！？」要是全都顺利，到那时，我们把<a>《AURORA FLOWER》</a>改一改好吗？</p><p>第 508 行标明，和塞拉斯的通话到此为止。第 536 行，花帆左手拿着手机通话。夹在两道指示之间，那句「这么多人都在看着我们呢」，原来是挂了电话才说的。<span class=\"lineRef\">104 期 · 第 11 话 · Part 7 · L492-521</span><span class=\"lineRef\">104 期 · 第 11 话 · Part 7 · L532-574</span></p><div><div><div><small>活动记录 · 花帆　10401107 / L546</small><div>第二通电话，花帆这回有个主意</div></div></div><div><div><small>活动记录 · 花帆　10401107 / L555</small><div>她想和梢商量改歌</div></div></div></div><h3>谁叫的「梢ちゃん」</h3><p><a>夜里试叫的那一串名字</a>，花帆各试了一遍。可「梢ちゃん」另有三个落点。后来她们坐到一起，觉得真像同班同学。花帆立刻喊了一声，谢谢小梢！最喜欢你啦！再往后两回，她在向吟子解释，自己、梢和吟子明明是同年级，要一起毕业，自己打算一直向她们两个撒娇。头一声叫给梢，后两声都在讲梢。<span class=\"lineRef\">104 期 · 第 13 话 · Part 2 · L1171-1279</span><span class=\"lineRef\">104 期 · 第 13 话 · Part 2 · L1375-1510</span></p><p>要是前后多搜几节，另有两场戏看着很像。大仓库里答话的是沙知。说今天要和吟子姐姐一起加油的，是临时当上姐姐的吟子。吟子在这里一连叫了两声「梢ちゃん」。都不该算到花帆头上。<span class=\"lineRef\">103 期 · 第 3 话 · Part 4 · L1169</span><span class=\"lineRef\">104 期 · 第 12 话 · Part 3 · L506-538</span></p><p>还有个叫法值得单独听。花帆兴冲冲地告诉大家，梢前辈被选中当大学一年级演出的主演。紧接着的一句是「さすが梢大先輩ですね！」把说话人那一栏拿回来，夸人的是小铃。三届主线里，四次「梢大先輩」都出自她。<span class=\"lineRef\">104 期 · 第 5 话 · Part 5 · L235</span><span class=\"lineRef\">104 期 · 第 9 话 · Part 2 · L1582</span><span class=\"lineRef\">105 期 · 第 1 话 · 第 0 节《A NEW STORY!!!!!!+》 · L1467</span><span class=\"lineRef\">105 期 · 第 9 话 · Part 1 · L916-965</span></p><div><div><div><small>活动记录 · 花帆　10401302 / L1279</small><div>要是三个人真成了同学</div></div></div><div><div><small>活动记录 · 小鈴　10500901 / L940</small><div>叫「梢大先輩」的是小铃</div></div></div></div><h3>有一声喊得格外远</h3><p>梢毕业后，有一天，花帆拍拍吟子的肩膀，当前辈很辛苦，加油哦。用不着学我，做你自己就好。剧本在旁边悄悄交代，花帆把去年梢教给她的话，原样教给了吟子。吟子看看她，我才绝对不想学花帆前辈呢。花帆大叫，为什么呀！<span class=\"lineRef\">105 期 · 第 1 话 · Part 3 · L306-333</span></p><p>等大家换好练习服，来到操场，花帆听见塞拉斯很会写歌，马上动了把她拉进小队的心思。吟子承认，没有梢前辈在，今年她们俩恐怕要费一番工夫了。可是不行哦，花帆前辈。梢前辈交给我的《花帆前辈使用说明书》里写了，要是她开始硬拉别人入队，得拦住她。<span class=\"lineRef\">105 期 · 第 1 话 · Part 3 · L347-353</span><span class=\"lineRef\">105 期 · 第 1 话 · Part 3 · L630-710</span></p><p>花帆先追问，什么叫我的使用说明书呀？等吟子接着说，我可是受托要好好照看花帆前辈的，花帆终于急了。反了吧！吟子才是我的后辈吧！这到底是怎么一回事啊，梢前辈——！<span class=\"lineRef\">105 期 · 第 1 话 · Part 3 · L686-724</span></p><div><div><div><small>活动记录 · 吟子　10500103 / L686</small><div>吟子搬出了梢交给她的说明书</div></div></div><div><div><small>活动记录 · 花帆　10500103 / L720</small><div>花帆喊得很响，梢却不在场</div></div></div></div><p>一年前，花帆要替吟子拍板入队，梢把她的名字郑重地叫了一声，又添上「さん」，花帆赶紧收声。一年后，同一个吟子在同一件事上把她拦了下来。剧本写，花帆仰头向天空发问。当然，没有人回答她。我们只听见吟子转述「说明书」里的内容，姑且不去猜究竟有没有那么一本册子。这一回，那句「花帆さん」好像借了吟子的嘴，又管了一次用。<span class=\"lineRef\">104 期 · 第 1 话 · Part 3 · L984-1062</span></p><h3>按写法查日文原文</h3><div><table><caption>只取说话人标为花帆的日文台词，按写法出现次数统计</caption><thead><tr><th>写法</th><th>103 期</th><th>104 期</th><th>105 期</th><th>合计</th></tr></thead><tbody><tr><th>梢センパイ</th><td>251</td><td>154</td><td>33</td><td>438</td></tr><tr><th>梢、センパイ</th><td>4</td><td>0</td><td>1</td><td>5</td></tr><tr><th>拖长音与浊音标记</th><td>5</td><td>3</td><td>1</td><td>9</td></tr><tr><th>梢先輩</th><td>1</td><td>1</td><td>0</td><td>2</td></tr><tr><th>带「前辈」合计</th><td>261</td><td>158</td><td>35</td><td>454</td></tr></tbody></table><p>454 次，分布在 446 行，涉及 429 个配音编号。包含对话、转述、独白和模仿。一行连喊三声记三次，一段录音分成两行显示也可能只算一个编号。原样连写的 438 次分布在 430 行。</p><p>按 103 至 105 期共 384 份日文脚本逐行查找，含同号段幕间。排除演出注释、合说与单独的「センパイ」。若把花帆与沙耶香合说那一行中花帆的半句也添上，带「前辈」的写法共 455 次。前一节统计梢的发言时按显示行数计，不能直接拿来比较两人的呼唤次数。</p><p>展开可查每一处。L 后是文件行号，× 后是该行的出现次数。「乙宗梢センパイ」并入第一项。全名另列寻人、讲传说和给相册构思标题的三处。</p><div><details><summary>梢センパイ　·　438 次</summary><details><summary>103 期 · 251 次</summary><div><b>103 期 · 第 1 话 · 第 2 节</b><div><span>L978</span><span>L1337</span><span>L1573</span></div></div><div><b>103 期 · 第 1 话 · 第 3 节</b><div><span>L337</span></div></div><div><b>103 期 · 第 1 话 · 第 4 节</b><div><span>L132</span><span>L408</span><span>L502</span><span>L587</span><span>L1121</span></div></div><div><b>103 期 · 第 1 话 · 第 5 节</b><div><span>L373</span><span>L513</span><span>L576</span><span>L615</span><span>L634</span><span>L1189</span><span>L1693</span><span>L1801</span></div></div><div><b>103 期 · 第 2 话 · 第 1 节</b><div><span>L739</span><span>L840</span></div></div><div><b>103 期 · 第 2 话 · 第 2 节</b><div><span>L516</span><span>L720</span><span>L733</span><span>L1042</span></div></div><div><b>103 期 · 第 2 话 · 第 3 节</b><div><span>L63</span><span>L334</span></div></div><div><b>103 期 · 第 2 话 · 第 4 节</b><div><span>L207</span><span>L243</span><span>L249</span><span>L295</span><span>L331</span><span>L370</span><span>L1178</span></div></div><div><b>103 期 · 第 2 话 · 第 5 节</b><div><span>L595</span><span>L765</span><span>L794</span><span>L812</span><span>L986</span></div></div><div><b>103 期 · 第 3 话 · 第 1 节</b><div><span>L1023</span><span>L1383</span><span>L1499</span><span>L1714</span></div></div><div><b>103 期 · 第 3 话 · 第 2 节</b><div><span>L1371</span><span>L1445</span></div></div><div><b>103 期 · 第 3 话 · 第 3 节</b><div><span>L253</span><span>L324</span><span>L478</span><span>L752</span><span>L1061 ×3</span><span>L1244</span><span>L1372</span><span>L1389</span></div></div><div><b>103 期 · 第 3 话 · 第 4 节</b><div><span>L160</span><span>L292</span><span>L306</span><span>L604</span><span>L652</span><span>L673</span><span>L684</span><span>L794</span><span>L936</span><span>L1152</span></div></div><div><b>103 期 · 第 3 话 · 第 5 节</b><div><span>L106</span><span>L194</span><span>L281</span><span>L484</span><span>L489</span><span>L667</span><span>L682</span><span>L1006</span><span>L1111</span></div></div><div><b>103 期 · 第 4 话 · 第 4 节</b><div><span>L993</span></div></div><div><b>103 期 · 第 5 话 · 第 1 节</b><div><span>L215</span></div></div><div><b>103 期 · 第 6 话 · 第 2 节</b><div><span>L864</span><span>L1476</span></div></div><div><b>103 期 · 第 6 话 · 第 6 节</b><div><span>L405 ×2</span></div></div><div><b>103 期 · 第 7 话 · 第 1 节</b><div><span>L453</span><span>L539</span><span>L616</span><span>L1111</span><span>L1237</span><span>L1274</span><span>L1339</span><span>L1706</span><span>L1740</span><span>L1809</span><span>L1849</span><span>L2048</span></div></div><div><b>103 期 · 第 7 话 · 第 2 节</b><div><span>L43</span><span>L120</span><span>L282</span><span>L311</span><span>L345</span><span>L543</span><span>L790</span><span>L898</span><span>L1075</span><span>L1107</span><span>L1294</span><span>L1302</span><span>L1381</span><span>L1553</span></div></div><div><b>103 期 · 第 7 话 · 第 4 节</b><div><span>L137</span><span>L149</span><span>L360</span><span>L363</span><span>L591</span><span>L595</span><span>L679</span><span>L764</span><span>L1105</span></div></div><div><b>103 期 · 第 7 话 · 第 5 节</b><div><span>L236</span><span>L417</span><span>L515</span><span>L776</span><span>L841</span><span>L1061</span><span>L1105</span><span>L1116</span><span>L1119</span><span>L1190</span></div></div><div><b>103 期 · 第 8 话 · 第 1 节</b><div><span>L875</span><span>L1507</span><span>L2537</span><span>L2708</span></div></div><div><b>103 期 · 第 8 话 · 第 3 节</b><div><span>L551</span></div></div><div><b>103 期 · 第 8 话 · 第 4 节</b><div><span>L133</span><span>L265</span><span>L858</span><span>L1186</span></div></div><div><b>103 期 · 第 8 话 · 第 5 节</b><div><span>L614</span><span>L658</span><span>L691</span><span>L1264</span><span>L1468</span><span>L1479</span><span>L1583</span><span>L1671</span></div></div><div><b>103 期 · 第 8 话 · 第 6 节</b><div><span>L580 ×2</span><span>L683</span></div></div><div><b>103 期 · 第 8 话 · 第 7 节</b><div><span>L542</span></div></div><div><b>103 期 · 第 9 话 · 第 1 节</b><div><span>L331</span></div></div><div><b>103 期 · 第 9 话 · 第 3 节</b><div><span>L379</span><span>L511</span><span>L842</span><span>L874</span></div></div><div><b>103 期 · 第 9 话 · 第 5 节</b><div><span>L373</span><span>L400 ×2</span><span>L669</span><span>L735</span><span>L862</span><span>L885</span><span>L910</span></div></div><div><b>103 期 · 第 10 话 · 第 1 节</b><div><span>L317</span></div></div><div><b>103 期 · 第 10 话 · 第 2 节</b><div><span>L200</span></div></div><div><b>103 期 · 第 10 话 · 第 3 节</b><div><span>L208</span><span>L524</span><span>L607</span><span>L1825</span></div></div><div><b>103 期 · 第 10 话 · 第 4 节</b><div><span>L853</span><span>L1042</span><span>L1506</span></div></div><div><b>103 期 · 第 11 话 · 第 1 节</b><div><span>L1019</span></div></div><div><b>103 期 · 第 11 话 · 第 2 节</b><div><span>L110</span><span>L1083</span><span>L1210</span><span>L1245</span></div></div><div><b>103 期 · 第 11 话 · 第 3 节</b><div><span>L805</span></div></div><div><b>103 期 · 第 11 话 · 第 8 节</b><div><span>L704</span></div></div><div><b>103 期 · 第 12 话 · 第 1 节</b><div><span>L369</span></div></div><div><b>103 期 · 第 12 话 · 第 2 节</b><div><span>L139</span><span>L217</span><span>L620</span><span>L2079</span></div></div><div><b>103 期 · 第 12 话 · 第 3 节</b><div><span>L872</span><span>L1072</span><span>L1193</span><span>L1612</span></div></div><div><b>103 期 · 第 12 话 · 第 4 节</b><div><span>L134</span></div></div><div><b>103 期 · 第 12 话 · 第 5 节</b><div><span>L604</span></div></div><div><b>103 期 · 第 12 话 · 第 9 节</b><div><span>L117</span></div></div><div><b>103 期 · 第 12 话 · 第 10 节</b><div><span>L387</span></div></div><div><b>103 期 · 第 13 话 · 第 1 节</b><div><span>L1018</span></div></div><div><b>103 期 · 第 14 话 · 第 1 节</b><div><span>L517</span><span>L603</span><span>L842</span></div></div><div><b>103 期 · 第 14 话 · 第 2 节</b><div><span>L777</span><span>L1697</span><span>L1859</span></div></div><div><b>103 期 · 第 14 话 · 第 6 节</b><div><span>L68</span><span>L181</span><span>L277</span><span>L310</span><span>L435</span></div></div><div><b>103 期 · 第 14 话 · 第 7 节</b><div><span>L488</span><span>L545</span><span>L904</span></div></div><div><b>103 期 · 第 14 话 · 第 8 节</b><div><span>L361</span></div></div><div><b>103 期 · 第 15 话 · 第 1 节</b><div><span>L536</span><span>L620</span></div></div><div><b>103 期 · 第 15 话 · 第 2 节</b><div><span>L97</span><span>L1185</span></div></div><div><b>103 期 · 第 15 话 · 第 5 节</b><div><span>L751</span></div></div><div><b>103 期 · 第 15 话 · 第 6 节</b><div><span>L401</span><span>L470</span><span>L525</span><span>L567</span><span>L659</span><span>L664</span><span>L853</span><span>L957</span><span>L1056</span></div></div><div><b>103 期 · 第 15 话 · 第 7 节</b><div><span>L81</span><span>L154</span><span>L263</span><span>L675</span><span>L794</span><span>L816</span><span>L836</span><span>L863</span><span>L942</span><span>L1040</span></div></div><div><b>103 期 · 第 16 话 · 第 1 节</b><div><span>L1063</span><span>L1085</span><span>L1593</span></div></div><div><b>103 期 · 第 16 话 · 第 2 节</b><div><span>L132</span><span>L140</span></div></div><div><b>103 期 · 第 16 话 · 第 3 节</b><div><span>L250</span><span>L522</span></div></div><div><b>103 期 · 第 17 话 · 第 6 节</b><div><span>L1145</span></div></div><div><b>103 期 · 第 18 话 · 第 1 节</b><div><span>L1079</span><span>L1117</span><span>L1209</span><span>L1308</span></div></div><div><b>103 期 · 第 18 话 · 第 2 节</b><div><span>L261</span><span>L352</span><span>L430</span><span>L664</span><span>L897</span><span>L1002</span><span>L1019</span><span>L1204</span><span>L1510</span><span>L1531</span><span>L1615</span></div></div><div><b>103 期 · 第 18 话 · 第 10 节</b><div><span>L374</span></div></div><div><b>103 期 · 第 18 话 · 第 11 节</b><div><span>L378</span></div></div></details><details><summary>104 期 · 154 次</summary><div><b>104 期 · 第 1 话 · 第 1 节</b><div><span>L592</span><span>L809</span><span>L856</span></div></div><div><b>104 期 · 第 1 话 · 第 3 节</b><div><span>L517</span><span>L539</span><span>L682</span><span>L744</span><span>L841</span><span>L984</span></div></div><div><b>104 期 · 第 1 话 · 第 4 节</b><div><span>L98</span><span>L155</span><span>L308</span><span>L427</span></div></div><div><b>104 期 · 第 1 话 · 第 5 节</b><div><span>L139</span></div></div><div><b>104 期 · 第 1 话 · 第 13 节</b><div><span>L570</span><span>L650</span><span>L660</span><span>L691</span><span>L768</span><span>L870</span></div></div><div><b>104 期 · 第 1 话 · 第 14 节</b><div><span>L647</span><span>L729</span><span>L931</span></div></div><div><b>104 期 · 第 1 话 · 第 15 节</b><div><span>L951</span></div></div><div><b>104 期 · 第 1 话 · 第 16 节</b><div><span>L86</span><span>L226</span><span>L307</span><span>L322</span><span>L334</span><span>L385</span><span>L397</span><span>L403</span><span>L488</span><span>L602</span><span>L649</span><span>L718</span></div></div><div><b>104 期 · 第 1 话 · 第 17 节</b><div><span>L1456</span></div></div><div><b>104 期 · 第 1 话 · 第 18 节</b><div><span>L1047</span><span>L1346</span><span>L1449</span><span>L1577</span></div></div><div><b>104 期 · 第 2 话 · 第 2 节</b><div><span>L90</span><span>L603</span></div></div><div><b>104 期 · 第 4 话 · 第 1 节</b><div><span>L1073</span></div></div><div><b>104 期 · 第 4 话 · 第 4 节</b><div><span>L1037</span><span>L1091</span><span>L1220</span></div></div><div><b>104 期 · 第 4 话 · 第 8 节</b><div><span>L393</span></div></div><div><b>104 期 · 第 5 话 · 第 3 节</b><div><span>L426</span><span>L933</span></div></div><div><b>104 期 · 第 7 话 · 第 1 节</b><div><span>L175</span></div></div><div><b>104 期 · 第 8 话 · 第 7 节</b><div><span>L554</span><span>L587</span></div></div><div><b>104 期 · 第 8 话 · 第 8 节</b><div><span>L506</span></div></div><div><b>104 期 · 第 9 话 · 第 1 节</b><div><span>L395</span></div></div><div><b>104 期 · 第 10 话 · 第 2 节</b><div><span>L243</span><span>L674</span><span>L1670</span></div></div><div><b>104 期 · 第 10 话 · 第 3 节</b><div><span>L318</span><span>L764</span><span>L1906</span><span>L2320</span><span>L2359 ×2</span><span>L2370</span></div></div><div><b>104 期 · 第 10 话 · 第 4 节</b><div><span>L489</span><span>L559</span><span>L851</span><span>L902</span><span>L964</span><span>L1169</span><span>L1445</span></div></div><div><b>104 期 · 第 10 话 · 第 5 节</b><div><span>L883</span><span>L891</span><span>L993</span><span>L1064</span><span>L1165</span><span>L1565</span><span>L1732</span><span>L1770</span></div></div><div><b>104 期 · 第 10 话 · 第 6 节</b><div><span>L623</span></div></div><div><b>104 期 · 第 11 话 · 第 1 节</b><div><span>L1945</span><span>L2036</span><span>L2318</span></div></div><div><b>104 期 · 第 11 话 · 第 5 节</b><div><span>L861</span></div></div><div><b>104 期 · 第 11 话 · 第 6 节</b><div><span>L2081</span></div></div><div><b>104 期 · 第 11 话 · 第 7 节</b><div><span>L546</span></div></div><div><b>104 期 · 第 11 话 · 第 8 节</b><div><span>L1042</span></div></div><div><b>104 期 · 第 12 话 · 第 2 节</b><div><span>L717</span><span>L1009</span><span>L1262</span></div></div><div><b>104 期 · 第 12 话 · 第 3 节</b><div><span>L1902</span><span>L1982</span><span>L2000</span><span>L2042</span><span>L2146</span><span>L2188</span></div></div><div><b>104 期 · 第 12 话 · 第 4 节</b><div><span>L182</span><span>L247</span><span>L261</span><span>L320</span><span>L366</span><span>L710</span><span>L800</span><span>L888</span><span>L965</span><span>L1012</span><span>L1118</span><span>L1172</span><span>L1298 ×2</span><span>L1321</span><span>L1329</span><span>L1362</span><span>L1582</span><span>L1728</span><span>L1773</span><span>L1794</span><span>L1911</span><span>L1923</span><span>L1939</span><span>L1973</span><span>L1982</span><span>L2003</span><span>L2136</span></div></div><div><b>104 期 · 第 12 话 · 第 5 节</b><div><span>L135</span><span>L169</span></div></div><div><b>104 期 · 第 12 话 · 第 6 节</b><div><span>L116</span><span>L173</span><span>L546</span><span>L638</span><span>L789</span><span>L800</span><span>L844</span><span>L1082</span></div></div><div><b>104 期 · 第 12 话 · 第 7 节</b><div><span>L620</span><span>L686</span></div></div><div><b>104 期 · 第 13 话 · 第 1 节</b><div><span>L680</span><span>L2472</span></div></div><div><b>104 期 · 第 13 话 · 第 2 节</b><div><span>L51</span><span>L100</span><span>L185</span><span>L195</span><span>L245</span><span>L259</span><span>L1048</span><span>L1767</span></div></div><div><b>104 期 · 第 13 话 · 第 8 节</b><div><span>L160</span></div></div><div><b>104 期 · 第 13 话 · 第 9 节</b><div><span>L587</span></div></div><div><b>104 期 · 第 13 话 · 第 11 节</b><div><span>L702</span><span>L925</span></div></div><div><b>104 期 · 第 13 话 · 第 13 节</b><div><span>L938</span><span>L2290</span><span>L2310</span></div></div></details><details><summary>105 期 · 33 次</summary><div><b>105 期 · 第 3 话 · 第 10 节</b><div><span>L998</span></div></div><div><b>105 期 · 第 7 话 · 幕间《これまで→ここから》</b><div><span>L1152</span></div></div><div><b>105 期 · 第 9 话 · 第 1 节</b><div><span>L341</span><span>L847</span><span>L1033</span></div></div><div><b>105 期 · 第 9 话 · 第 2 节</b><div><span>L1419</span></div></div><div><b>105 期 · 第 9 话 · 第 4 节</b><div><span>L989</span></div></div><div><b>105 期 · 第 9 话 · 第 6 节</b><div><span>L209</span><span>L1468</span></div></div><div><b>105 期 · 第 9 话 · 第 7 节</b><div><span>L1707</span></div></div><div><b>105 期 · 第 9 话 · 第 8 节</b><div><span>L243</span></div></div><div><b>105 期 · 第 9 话 · 第 12 节</b><div><span>L574</span><span>L1272</span></div></div><div><b>105 期 · 第 11 话 · 第 2 节</b><div><span>L1438</span></div></div><div><b>105 期 · 第 11 话 · 第 7 节</b><div><span>L255</span></div></div><div><b>105 期 · 第 11 话 · 第 9 节</b><div><span>L730</span></div></div><div><b>105 期 · 第 12 话 · 第 1 节</b><div><span>L214</span><span>L285</span><span>L346</span><span>L384</span><span>L429 ×2</span></div></div><div><b>105 期 · 第 12 话 · 第 5 节</b><div><span>L92</span><span>L209</span><span>L314</span><span>L657</span><span>L1135</span><span>L1304</span><span>L1469</span></div></div><div><b>105 期 · 第 12 话 · 第 7 节</b><div><span>L371</span></div></div><div><b>105 期 · 第 12 话 · 第 10 节</b><div><span>L894</span><span>L1648</span><span>L1712</span></div></div></details></details><details><summary>梢、センパイ　·　5 次</summary><div><b>103 期 · 第 7 话 · 第 5 节</b><div><span>L73</span></div></div><div><b>103 期 · 第 8 话 · 第 5 节</b><div><span>L1615</span></div></div><div><b>103 期 · 第 15 话 · 第 7 节</b><div><span>L109</span><span>L618</span></div></div><div><b>105 期 · 第 9 话 · 第 12 节</b><div><span>L1200</span></div></div></details><details><summary>拖长音与浊音标记　·　9 次</summary><div>梢センパぁぁぁぁぁイ</div><div><b>103 期 · 第 2 话 · 第 5 节</b><div><span>L46</span></div></div><div>梢゛セン゛パイ゛</div><div><b>103 期 · 第 3 话 · 第 1 节</b><div><span>L1212</span></div></div><div>梢センパーイ</div><div><b>103 期 · 第 8 话 · 第 6 节</b><div><span>L462</span></div></div><div><b>103 期 · 第 12 话 · 第 1 节</b><div><span>L2129</span></div></div><div><b>103 期 · 第 17 话 · 第 6 节</b><div><span>L1098</span></div></div><div><b>104 期 · 第 8 话 · 第 5 节</b><div><span>L1214</span></div></div><div><b>105 期 · 第 1 话 · 第 3 节</b><div><span>L720</span></div></div><div>梢センパ～イ</div><div><b>104 期 · 第 2 话 · 第 1 节</b><div><span>L1593</span></div></div><div>梢センパ～～～イ</div><div><b>104 期 · 第 4 话 · 第 6 节</b><div><span>L638</span></div></div></details><details><summary>梢先輩　·　2 次</summary><div><b>103 期 · 第 13 话 · 第 5 节</b><div><span>L941</span></div></div><div><b>104 期 · 第 13 话 · 第 1 节</b><div><span>L1126</span></div></div></details><details><summary>乙宗梢さん、乙宗梢　·　3 次</summary><div>乙宗梢さん</div><div><b>103 期 · 第 3 话 · 第 4 节</b><div><span>L1152</span></div></div><div>乙宗梢</div><div><b>104 期 · 第 12 话 · 第 2 节</b><div><span>L1056</span></div></div><div><b>104 期 · 第 13 话 · 第 2 节</b><div><span>L159</span></div></div></details><details><summary>梢さん　·　1 次</summary><div><b>104 期 · 第 12 话 · 第 4 节</b><div><span>L1208</span></div></div></details><details><summary>梢ちゃん　·　4 次</summary><div><b>104 期 · 第 12 话 · 第 4 节</b><div><span>L1228</span></div></div><div><b>104 期 · 第 13 话 · 第 2 节</b><div><span>L1279</span><span>L1444</span><span>L1510</span></div></div></details><details><summary>梢　·　1 次</summary><div><b>104 期 · 第 12 话 · 第 4 节</b><div><span>L1253</span></div></div></details><details><summary>こずたん　·　1 次</summary><div><b>104 期 · 第 12 话 · 第 4 节</b><div><span>L1274</span></div></div></details></div></div><p>把「梢」这个字单独拿来搜，还有一处会从纸上消失。花帆试叫的最后一个名字，整句只写了四个平假名。「こずたん。」梢当场回绝，那个就算了。<span class=\"lineRef\">104 期 · 第 12 话 · Part 4 · L1274-1286</span></p></section>\n<section id=\"sources\" class=\"chapter\">\n<h2><span>※</span>参考资料与图源</h2>\n<p>正文以《Link！Like！LoveLive！》日文活动记录为底本。例　103 期第 15 话 Part 7，查 <code>story_main_10301507.txt</code>。L1563 从文件第一行起算。演出指示与对白分别引用。<a>称呼检索的范围与例外</a>。</p>\n<p>原声索引包含 70 条角色台词、14 段卡片语音、六处节目片段。游戏声音按馆藏 R2606100 的语音与卡号核对。台词逐条独立，省略其间的声音、音乐与转场。卡片可点编号返回档案，节目片段按所列存档的时间定位。网页与离线分享版保留卡号、语音类别、节目时间和来源，不附音视频或剧本。</p>\n<p>全篇 45 幅图取自游戏卡面，与曲库共用。封面为日野下花帆［Reflection in the mirror］初始画面。点击任一图可查图号与同曲卡片。<a>卡片编号表 ↗</a>。图片与节目权利归原权利人。</p>\n<p>书目按首次引用排序。署名笔记与讨论帖保留作者的判断，官方节目链接用来定位场次。文中只按日语听校的片段说明实际听见的内容。点脚注后，可从条目后的「回正文」返回刚才的位置。</p>\n<ol><li><a>NONBA · シャニのオタクが蓮ノ空のストーリーを読む（1話）｜对花帆的退学意愿与梢的邀请的疑问 ↗</a> <a>回正文</a></li><li><a>成成　戌 · 乙宗梢の魅力について【蓮ノ空感想文】｜三种称呼的日文读者梳理，与第 1 话原声对读 ↗</a> <a>回正文</a></li><li><a>官方蓮ノート · ほぼ10分で読める蓮ノ空（103期編）〜Part 1〜｜抚子祭、四人《DEEPNESS》及梢同名卡特训后语音 ↗</a> <a>回正文</a></li><li><a>官方蓮ノート · ほぼ10分で読める蓮ノ空（103期編）〜Part 4〜｜第 15 话、枫糖红茶之后的谈话与卯辰山公园的誓言 ↗</a> <a>回正文</a></li><li><a>官方蓮ノート · リンクラ新聞部 Vol.2｜《Special Thanks》与 2024.01.11 新年配信的称呼变化 ↗</a> <a>回正文</a></li><li><a>かにかまのナカマ · 蓮ノ空 全楽曲の作中設定まとめ｜《抱きしめる花びら》剧中分工与相关出处 ↗</a> <a>回正文</a></li><li><a>官方蓮ノート · リンクラ新聞部 Vol.5｜吟子到访、花帆的邀请与三个人的春天 ↗</a> <a>回正文</a></li><li><a>官方蓮ノート · リンクラ新聞部 Vol.8｜旧衣装、九件新衣与七月 Fes×LIVE ↗</a> <a>回正文</a></li><li><a>官方蓮ノート · リンクラ新聞部 Vol.14｜决赛、加赛与塞拉斯的愿望 ↗</a> <a>回正文</a></li><li><a>ゆきおかP · 活動記録104期12話「明日の君に花束を」を読み解く｜对夜行、缀理与毕业的个人解读 ↗</a> <a>回正文</a></li><li><a>官方蓮ノート · リンクラ新聞部 Vol.15｜第 12 话、卯辰山、文末第 4、5 张《ユメワズライ》卡片特训对白 ↗</a> <a>回正文</a></li><li><a>日文 4L Wiki · ［Celebration!］百生吟子｜第二次特训对白与两首歌的关系 ↗</a> <a>回正文</a></li><li><a>官方蓮ノート · リンクラ新聞部 Vol.16｜三人的假想同学生活与相册 ↗</a> <a>回正文</a></li><li><a>天狗高尾 · 乙宗梢と紅茶について｜各期活动记录与 With×MEETS 红茶话题索引 ↗</a> <a>回正文</a></li><li><a>YuiiAnitima · PTT LoveLive_Sip 板 2024.01.11 新年配信讨论帖｜19:34，v789678901 与 pl726 的连续两条留言 ↗</a> <a>回正文</a></li><li><a>官方 With×MEETS 回放 · 2024.01.11 あけましておめでとうございます｜六人新年场 ↗</a> <a>回正文</a></li><li><a>天狗高尾（てんぐたかお）· 今週の蓮ノ空トピックス 2023年度 後半版｜1 月 8、11、20 日与 3 月 4 日条目 ↗</a> <a>回正文</a></li><li><a>ぷちそく！！ · 【画像】梢「花帆」【リンクラ】｜转载 2024.01.08 したらば 讨论，第 5、6、14、15 楼 ↗</a> <a>回正文</a></li><li><a>星崎連維（れん）· 2024.01.10 蓮ノ空活動記録第15話感想「梢の『運命の人』の本当の意味」｜关于信赖与并肩 ↗</a> <a>回正文</a></li><li><a>あぼます · 105期With×MEETSの好きな回6選｜2025.11.06「蓮ノ空あるある」条目，对照花帆、姬芽和泉的称呼 ↗</a> <a>回正文</a></li><li><a>官方 With×MEETS 回放 · 2023.04.20 梢センパイを紹介します！ ↗</a> <a>回正文</a></li><li><a>こにー · 蓮ノ空応援記録【103期4月】｜4 月 20 日，白板和红茶 ↗</a> <a>回正文</a></li><li><a>天狗高尾（てんぐたかお）· 今週の蓮ノ空トピックス 2023年度版｜4 月 20 日、5 月 13 与 15 日、8 月 21 日、9 月 9 与 16 日条目 ↗</a> <a>回正文</a></li><li><a>官方 With×MEETS 回放 · 2023.09.16 温泉旅館特別配信：スリーズブーケ ↗</a> <a>回正文</a></li><li><a>日文 4L Wiki · With×MEETS 103期 Summer｜夏季节目、温泉旅馆配信与出场人 ↗</a> <a>回正文</a></li><li><a>天狗高尾（てんぐたかお）· 蓮ノ空 配信名言集｜梢与花帆条目，按学年与日期整理的观众笔记 ↗</a> <a>回正文</a></li><li><a>日文 4L Wiki · With×MEETS 103期 Winter｜1 月 20 日、3 月 4 日简介，含 2 月 22 日原定场次调整公告链接 ↗</a> <a>回正文</a></li><li><a>官方蓮ノート · ほぼ10分で読める蓮ノ空（103期編）〜Part 3〜｜2023.10.15 慈首次提案截图鉴赏会 ↗</a> <a>回正文</a></li><li><a>官方 With×MEETS 回放 · 2024.01.20 こず、あそぼ。｜乙宗梢、夕雾缀理 ↗</a> <a>回正文</a></li><li><a>官方 With×MEETS 回放 · 2024.03.04 ただいまスリーズブーケ！ ↗</a> <a>回正文</a></li><li><a>With×MEETS · 2024.03.04《ただいまスリーズブーケ！》｜本次日语听校所用的 B 站存档，时间从该版片头计 ↗</a> <a>回正文</a></li><li><a>官方 With×MEETS 回放 · 2024.10.07 みんなに決めてもらっちゃおう！ ↗</a> <a>回正文</a></li><li><a>平島秀剛 · 【蓮ノ空】2024年10月のスケジュール｜10 月 7 日，区分正片投票与 AFTER 居家计划 ↗</a> <a>回正文</a></li><li><a>天狗高尾（てんぐたかお）· 今週の蓮ノ空トピックス｜2024.10.07 问卷、花帆模仿梢与晚饭 ↗</a> <a>回正文</a></li><li><a>官方 With×MEETS 回放 · 2025.02.15 梢センパイの振り返り！ ↗</a> <a>回正文</a></li><li><a>平島秀剛 · 【蓮ノ空】2025年2月のスケジュール｜2 月 15 日，梢与花帆的回忆、AFTER 的观众征集 ↗</a> <a>回正文</a></li><li><a>toqsan · 105期第12話『ずっと花咲く僕らの桜』PART4～5感想｜关于吟子想得到一个凭证的推想 ↗</a> <a>回正文</a></li><li><a>活動記録を読む · 私の、先輩。——百生吟子の仕立て直し｜三次相同呼语的检索线索，作者披露有人机协作，本文另按日文脚本核对 ↗</a> <a>回正文</a></li><li><a>With×MEETS · 2026.03.28 日野下花帆最终回 AFTER｜咖啡和红茶，B 站存档约 31:53 起 ↗</a> <a>回正文</a></li><li><a>官方 SOUND ONLY · 2026.12.27《花帆のミュージックボックス》｜节目入口，文中秒数依本馆核听版 ↗</a> <a>回正文</a></li></ol>\n</section>\n<footer><a>← 莲之空档案馆</a><a>让前辈再一次站上舞台</a><a>回到开头 ↑</a></footer>\n</article></div>\n</main>\n<dialog><div><strong>阅读目录</strong><button>关闭</button></div><nav><div>第一部 · 还在叫姓的时候</div><a><span>01</span>迷路的新生</a><a><span>02</span>吉他与舞步</a><a><span>03</span>练习表</a><div>第二部 · 可以靠你吗</div><a><span>04</span>再组一次</a><a><span>05</span>梢的愿望</a><a><span>06</span>枫糖红茶</a><div>第三部 · 轮到花帆当前辈</div><a><span>07</span>花帆的第一份词</a><a><span>08</span>吟子肯叫到哪里</a><a><span>09</span>两位前辈的分工</a><div>第四部 · 留在名字后面的字</div><a><span>10</span>她舍不得的那杯茶</a><a><span>11</span>两次出门</a><a><span>12</span>天亮以后</a><a><span>13</span>下一杯，给大家</a><div>第五部 · 镜头前的两个人</div><a><span>14</span>直播间里的两副引号</a><a><span>15</span>花帆观察日记</a><a><span>16</span>一百七十天</a><a><span>17</span>借来的口头禅</a><div>第六部 · 欢迎回来</div><a><span>18</span>没有声音的电话</a><a><span>19</span>就算没有我</a><a><span>20</span>请换一句问候</a><a><span>21</span>两个字的分量</a><a><span>22</span>彼此彼此</a><a><span>23</span>两杯都要</a><div>附录 · 重读与查证</div><a><span>24</span>称呼索引</a><a><span>25</span>花帆怎样叫梢</a><a><span>※</span>参考资料与图源</a></nav><a>↑　返回开头</a></dialog>\n<dialog><div><button>←</button><strong></strong><button>→</button><button>关闭</button></div>\n<div><span></span><a>日文卡片资料 ↗</a><a>查看原图 ↗</a></div></dialog>\n{\"10314020\":{\"ids\":[\"10314020\"],\"title\":\"Reflection in the mirror\",\"who\":\"日野下花帆\",\"file\":\"covers/card10314020.webp\",\"wiki\":\"index.html#gallery/s541\",\"song\":\"s541\"},\"10314010\":{\"ids\":[\"10314010\"],\"title\":\"水彩世界\",\"who\":\"日野下花帆\",\"file\":\"covers/card10314010.webp\",\"wiki\":\"index.html#gallery/s504\",\"song\":\"s504\"},\"10214020\":{\"ids\":[\"10214020\"],\"title\":\"水彩世界\",\"who\":\"乙宗梢\",\"file\":\"covers/card10214020.webp\",\"wiki\":\"index.html#gallery/s504\",\"song\":\"s504\"},\"10314011\":{\"ids\":[\"10314011\"],\"title\":\"水彩世界\",\"who\":\"日野下花帆\",\"file\":\"covers/card10314011.webp\",\"wiki\":\"index.html#gallery/s504\",\"song\":\"s504\"},\"10214021\":{\"ids\":[\"10214021\"],\"title\":\"水彩世界\",\"who\":\"乙宗梢\",\"file\":\"covers/card10214021.webp\",\"wiki\":\"index.html#gallery/s504\",\"song\":\"s504\"},\"10314031\":{\"ids\":[\"10314031\"],\"title\":\"謳歌爛漫\",\"who\":\"日野下花帆\",\"file\":\"covers/card10314031.webp\",\"wiki\":\"index.html#gallery/s548\",\"song\":\"s548\"},\"10214030\":{\"ids\":[\"10214030\"],\"title\":\"謳歌爛漫\",\"who\":\"乙宗梢\",\"file\":\"covers/card10214030.webp\",\"wiki\":\"index.html#gallery/s548\",\"song\":\"s548\"},\"10215070\":{\"ids\":[\"10215070\"],\"title\":\"フォーチュンムービー\",\"who\":\"乙宗梢\",\"file\":\"covers/card10215070.webp\",\"wiki\":\"index.html#gallery/s542\",\"song\":\"s542\"},\"10315061\":{\"ids\":[\"10315061\"],\"title\":\"フォーチュンムービー\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315061.webp\",\"wiki\":\"index.html#gallery/s542\",\"song\":\"s542\"},\"10314070\":{\"ids\":[\"10314070\"],\"title\":\"DEEPNESS\",\"who\":\"日野下花帆\",\"file\":\"covers/card10314070.webp\",\"wiki\":\"index.html#gallery/s565\",\"song\":\"s565\"},\"10215081\":{\"ids\":[\"10215081\"],\"title\":\"DEEPNESS\",\"who\":\"乙宗梢\",\"file\":\"covers/card10215081.webp\",\"wiki\":\"index.html#gallery/s565\",\"song\":\"s565\"},\"10315150\":{\"ids\":[\"10315150\"],\"title\":\"Link to the FUTURE\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315150.webp\",\"wiki\":\"index.html#gallery/s632\",\"song\":\"s632\"},\"10214151\":{\"ids\":[\"10214151\"],\"title\":\"Link to the FUTURE\",\"who\":\"乙宗梢\",\"file\":\"covers/card10214151.webp\",\"wiki\":\"index.html#gallery/s632\",\"song\":\"s632\"},\"10214160\":{\"ids\":[\"10214160\"],\"title\":\"Special Thanks\",\"who\":\"乙宗梢\",\"file\":\"covers/card10214160.webp\",\"wiki\":\"index.html#gallery/s648\",\"song\":\"s648\"},\"10315161\":{\"ids\":[\"10315161\"],\"title\":\"Special Thanks\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315161.webp\",\"wiki\":\"index.html#gallery/s648\",\"song\":\"s648\"},\"10314190\":{\"ids\":[\"10314190\"],\"title\":\"抱きしめる花びら\",\"who\":\"日野下花帆\",\"file\":\"covers/card10314190.webp\",\"wiki\":\"index.html#gallery/s662\",\"song\":\"s662\"},\"10215181\":{\"ids\":[\"10215181\"],\"title\":\"抱きしめる花びら\",\"who\":\"乙宗梢\",\"file\":\"covers/card10215181.webp\",\"wiki\":\"index.html#gallery/s662\",\"song\":\"s662\"},\"10315220\":{\"ids\":[\"10315220\"],\"title\":\"アオクハルカ\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315220.webp\",\"wiki\":\"index.html#gallery/s665\",\"song\":\"s665\"},\"10215210\":{\"ids\":[\"10215210\"],\"title\":\"アオクハルカ\",\"who\":\"乙宗梢\",\"file\":\"covers/card10215210.webp\",\"wiki\":\"index.html#gallery/s665\",\"song\":\"s665\"},\"10215010\":{\"ids\":[\"10215010\"],\"title\":\"Dream Believers\",\"who\":\"乙宗梢\",\"file\":\"covers/card10215010.webp\",\"wiki\":\"index.html#gallery/s502\",\"song\":\"s502\"},\"10315011\":{\"ids\":[\"10315011\"],\"title\":\"Dream Believers\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315011.webp\",\"wiki\":\"index.html#gallery/s502\",\"song\":\"s502\"},\"10315230\":{\"ids\":[\"10315230\"],\"title\":\"月夜見海月\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315230.webp\",\"wiki\":\"index.html#gallery/s675\",\"song\":\"s675\"},\"10214201\":{\"ids\":[\"10214201\"],\"title\":\"月夜見海月\",\"who\":\"乙宗梢\",\"file\":\"covers/card10214201.webp\",\"wiki\":\"index.html#gallery/s675\",\"song\":\"s675\"},\"10315080\":{\"ids\":[\"10315080\"],\"title\":\"眩耀夜行\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315080.webp\",\"wiki\":\"index.html#gallery/s579\",\"song\":\"s579\"},\"10214091\":{\"ids\":[\"10214091\"],\"title\":\"眩耀夜行\",\"who\":\"乙宗梢\",\"file\":\"covers/card10214091.webp\",\"wiki\":\"index.html#gallery/s579\",\"song\":\"s579\"},\"10415120\":{\"ids\":[\"10415120\"],\"title\":\"ユメワズライ\",\"who\":\"百生吟子\",\"file\":\"covers/card10415120.webp\",\"wiki\":\"index.html#gallery/s739\",\"song\":\"s739\"},\"10315271\":{\"ids\":[\"10315271\"],\"title\":\"ユメワズライ\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315271.webp\",\"wiki\":\"index.html#gallery/s739\",\"song\":\"s739\"},\"10215270\":{\"ids\":[\"10215270\"],\"title\":\"いつでも、いつまでも\",\"who\":\"乙宗梢\",\"file\":\"covers/card10215270.webp\",\"wiki\":\"index.html#gallery/s747\",\"song\":\"s747\"},\"10215271\":{\"ids\":[\"10215271\"],\"title\":\"いつでも、いつまでも\",\"who\":\"乙宗梢\",\"file\":\"covers/card10215271.webp\",\"wiki\":\"index.html#gallery/s747\",\"song\":\"s747\"},\"10214090\":{\"ids\":[\"10214090\"],\"title\":\"眩耀夜行\",\"who\":\"乙宗梢\",\"file\":\"covers/card10214090.webp\",\"wiki\":\"index.html#gallery/s579\",\"song\":\"s579\"},\"10315081\":{\"ids\":[\"10315081\"],\"title\":\"眩耀夜行\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315081.webp\",\"wiki\":\"index.html#gallery/s579\",\"song\":\"s579\"},\"10315160\":{\"ids\":[\"10315160\"],\"title\":\"Special Thanks\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315160.webp\",\"wiki\":\"index.html#gallery/s648\",\"song\":\"s648\"},\"10214161\":{\"ids\":[\"10214161\"],\"title\":\"Special Thanks\",\"who\":\"乙宗梢\",\"file\":\"covers/card10214161.webp\",\"wiki\":\"index.html#gallery/s648\",\"song\":\"s648\"},\"10215211\":{\"ids\":[\"10215211\"],\"title\":\"アオクハルカ\",\"who\":\"乙宗梢\",\"file\":\"covers/card10215211.webp\",\"wiki\":\"index.html#gallery/s665\",\"song\":\"s665\"},\"10315221\":{\"ids\":[\"10315221\"],\"title\":\"アオクハルカ\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315221.webp\",\"wiki\":\"index.html#gallery/s665\",\"song\":\"s665\"},\"10315380\":{\"ids\":[\"10315380\"],\"title\":\"不思議と君とライブラリー\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315380.webp\",\"wiki\":\"index.html#gallery/s880\",\"song\":\"s880\"},\"10415230\":{\"ids\":[\"10415230\"],\"title\":\"不思議と君とライブラリー\",\"who\":\"百生吟子\",\"file\":\"covers/card10415230.webp\",\"wiki\":\"index.html#gallery/s880\",\"song\":\"s880\"},\"10315390\":{\"ids\":[\"10315390\"],\"title\":\"今、過去、未来の三原色\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315390.webp\",\"wiki\":\"index.html#gallery/s883\",\"song\":\"s883\"},\"19215010\":{\"ids\":[\"19215010\"],\"title\":\"今、過去、未来の三原色\",\"who\":\"乙宗梢\",\"file\":\"covers/card19215010.webp\",\"wiki\":\"index.html#gallery/s883\",\"song\":\"s883\"},\"10315391\":{\"ids\":[\"10315391\"],\"title\":\"今、過去、未来の三原色\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315391.webp\",\"wiki\":\"index.html#gallery/s883\",\"song\":\"s883\"},\"19415011\":{\"ids\":[\"19415011\"],\"title\":\"今、過去、未来の三原色\",\"who\":\"百生吟子\",\"file\":\"covers/card19415011.webp\",\"wiki\":\"index.html#gallery/s883\",\"song\":\"s883\"},\"10214210\":{\"ids\":[\"10214210\"],\"title\":\"ハナムスビ\",\"who\":\"乙宗梢\",\"file\":\"covers/card10214210.webp\",\"wiki\":\"index.html#gallery/s705\",\"song\":\"s705\"},\"10315241\":{\"ids\":[\"10315241\"],\"title\":\"ハナムスビ\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315241.webp\",\"wiki\":\"index.html#gallery/s705\",\"song\":\"s705\"},\"10415091\":{\"ids\":[\"10415091\"],\"title\":\"ハナムスビ\",\"who\":\"百生吟子\",\"file\":\"covers/card10415091.webp\",\"wiki\":\"index.html#gallery/s705\",\"song\":\"s705\"},\"10315240\":{\"ids\":[\"10315240\"],\"title\":\"ハナムスビ\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315240.webp\",\"wiki\":\"index.html#gallery/s705\",\"song\":\"s705\"}}</script>\n\n</template><template id=\"layout-bloom\">\n\n<header><div>\n<a><i></i>莲之空档案馆</a>\n<div><button>目录</button><button>A−</button><button>A＋</button><button>◐</button></div>\n</div><div><div></div></div></header>\n<main>\n<section>\n\n<div><div>档案馆长读　／　03　　 日野下花帆</div>\n<h1>所有人都要<br>绽放吗？</h1>\n<p>花帆收到了一封信。<br>写信的人，也想知道开花的滋味。</p>\n<div><span>创作</span> <span>Morphesius</span>\n<span>整理、排版</span> <span>ChatGPT</span>\n<time>2026.12.30</time></div></div>\n<button>花帆　／　今、過去、未来の三原色　⤢</button>\n</section>\n<div><span>四部 · 十五章　<span>含 103 至 105 期毕业剧情</span></span><a>世界观长读　↗</a></div>\n<div>\n<aside><a></a><h2>阅读目录</h2><nav><div>第一部 · 写信的那个人</div><a><span>01</span>写信的人</a><a><span>02</span>不喜欢的名字</a><a><span>03</span>入学的车票</a><div>第二部 · 替谁加油</div><a><span>04</span>让人替你加油</a><a><span>05</span>两家甜品店</a><a><span>06</span>九个人的口号</a><a><span>07</span>一百万个人</a><div>第三部 · 十三米八的背影</div><a><span>08</span>十三米八</a><a><span>09</span>一个也挑不出来</a><a><span>10</span>吟子的花束</a><a><span>11</span>花帆好厉害</a><div>第四部 · 不来的人</div><a><span>12</span>第一步以前</a><a><span>13</span>两句回答</a><a><span>14</span>没有回来的人</a><a><span>15</span>可以不养</a><div>附录 · 两种读法</div><a><span>16</span>回去找一找</a><a><span>※</span>参考资料与图源</a></nav><a>↑　返回开头</a></aside>\n<article>\n<div></div>\n<div><p>一年级的春天，花帆坐在巴士里，向刚认识的同学宣布自己要开花。快毕业的那个冬天，另一班车上，她读到一封信。我们从这里往回走，看看她有没有一句话，能回给那个写信的人。</p>\n<div><a>从头读</a><a>病房的窗户</a><a>欠下的歌</a><a>十三米八</a><a>吟子的花束</a><a>两句回答</a><a>留给后辈的话</a><a>重读线索</a></div>\n<p>同读　<a>从日野下同学，到花帆 ↗</a></p>\n<details><summary>查证与听读　·　141 处剧本定位　／　12 条书目</summary>\n<p>日文引文附中文意译，叙述中的对白以中文转述。文中把「花咲く」译作「开花」。标题里的问句，是读完来信后想问花帆的话。</p>\n<p>网页与离线分享版保留卡号、语音类别、节目时间和来源，不附音视频或剧本。 原声、听写和读者感想逐处标明。<a>查书目与图源</a>。</p></details>\n<button>简化行号</button></div>\n<section id=\"letter\" class=\"chapter\"><div class=\"partLabel\">第一部　写信的那个人</div><h2><span>01</span>我也想知道，那是什么感觉</h2><p>花帆收到一封很短的信。</p><p>开头提到花帆同学。像你一样让别人开花，我觉得我做不到。接着，写信的人解释了原因。</p><blockquote><span>だって私は、花咲いたって思えたことが、ないから。</span><p>因为我自己，从来没有觉得，啊，我开花了。</p><cite>花帆读到的邮件　<span class=\"lineRef\">105 期 · 第 11 话 · Part 2 · L1070-1110</span></cite></blockquote><p>来信的人看了 Starring Bloom，很感动，也想出一份力。信写到这里，忽然道了个歉。最后还有一句。</p><blockquote><span>花咲くって気持ち、知りたかったです。</span><p>我也好想知道，开花是种什么样的感觉。</p><cite>同一封邮件的末尾　<span class=\"lineRef\">105 期 · 第 11 话 · Part 2 · L1110-1130</span></cite></blockquote><div><div><div><small>活动记录 · 花帆　10501102 / L1103</small><div>花帆读信。说「我」的另有其人</div></div></div><div><div><small>活动记录 · 花帆　10501102 / L1120</small><div>读到最后，写信的人说想知道那是什么感觉</div></div></div></div><p>这里有个听原声时才会遇上的麻烦。读这封信的，是日野下花帆。前面有一句「我从来没觉得自己开了花」，也是用她的声音念的。要是只读中文，刚好又听过她一年级时的事，很容易以为她在讲自己。可她把信里的「私」念成了「わたし」。留心听听下一章，她讲到自己时，嘴里那个轻快的「あたし」。同一副嗓音里，原来坐着两个女孩子。</p><p>这是花帆的回忆。那天，她和吟子刚去见过一位已经退出筹备的学园偶像。<span class=\"lineRef\">105 期 · 第 11 话 · Part 2 · L997-1003</span>回来的路上，吟子有点拿不准。大家看上去都很过意不去，我们特地跑去见人家，是不是做错了呢？手机偏在这个时候响起来。花帆认出是刚刚见过的那个人。<span class=\"lineRef\">105 期 · 第 11 话 · Part 2 · L1034-1084</span></p><p>见面时说不出来的话，分开以后写给了她。</p><h3>空出来的位置</h3><p>离花帆毕业还有一个月。她发起的 Bloom Garden Party 要在许多地方开起来。一块儿筹办的人结成了运营联盟。<span class=\"lineRef\">105 期 · 第 11 话 · Part 1 · L246</span>上一次，大家曾经追着同一个人手里的旗子跑。这一次，举旗的还是花帆。各地要办什么样的活动，怎么把自己想做的事办成，却得自己想办法了。</p><p>泉给大家解释困难在哪里。外地那许多会场，可没有莲之空女学院学园偶像俱乐部在。她嫌这句话还差一点，又说得确切了些。</p><p>那里没有花帆前辈。<span class=\"lineRef\">105 期 · 第 11 话 · Part 2 · L383-514</span></p><p>吟子一早就能想象那个人的口气。花帆前辈她们办成了那么了不起的事，轮到我来做？我跟花帆前辈可不一样。我很普通啊。她赶紧补上一句，当然，现在我已经不这么想了。<span class=\"lineRef\">105 期 · 第 11 话 · Part 2 · L151-254</span></p><p>其实就算有人退出，庆典也办得成。花帆坐着想了好久，久到沙耶香和瑠璃乃都去参加社团活动了，她还没发现已经放学。她也算得出，照现在的样子办下去，规模小些，前辈一样会回来，最初许的愿一样能实现。可要是只数最后来的人，有些半路上把梦放下的人，就谁也看不见了。<span class=\"lineRef\">105 期 · 第 11 话 · Part 2 · L784-974</span></p><p>读完信，吟子先开口。果然还是放不下吧。</p><p>花帆说，嗯！<span class=\"lineRef\">105 期 · 第 11 话 · Part 2 · L1130-1168</span></p><p>我想在这里停一会儿。花帆该怎么回这封信呢？把自己这三年过得有多快乐，讲给对方听吗？那个人已经看过她那样快乐地站在舞台上了。</p><p>我们先回长野去。那里也有个觉得自己开不了花的孩子。她每天从窗口往外看，偏偏就能看见一片开得很好的花。</p></section>\n<section id=\"window\" class=\"chapter\"><h2><span>02</span>窗户底下开着她的名字</h2><p>家里种花。每到春天，淡淡的、像粉彩一样的颜色一下子铺开来。爸爸妈妈看着那些洋牡丹，给女儿取名叫花帆。她后来讲起这件事，先忙着告诉梢，花可漂亮了哦。</p><p>梢听她又说，其实以前不大喜欢窗外那片景色，便问，为什么呢？<span class=\"lineRef\">103 期 · 第 3 话 · Part 2 · L1035-1065</span></p><p>花帆的回答里有个很不容易跟「漂亮」放在一起的词。規則正しく。规规矩矩，整整齐齐。有人照料的花，开得那么齐整。小时候的她三天两头生病，到了学校也有别人不带她一起玩的时候。对着窗外整片开得那样好的花，她怎么看，都觉得自己做不到。</p><p>连自己的名字听起来，也有点像一句嘱咐。你要好好地，照着该有的样子长大啊。<span class=\"lineRef\">103 期 · 第 3 话 · Part 2 · L1076-1089</span></p><div><div><div><small>活动记录 · 花帆　10300302 / L1083</small><div>比起那些花，小时候的自己好像差得远</div></div></div><div><div><small>活动记录 · 花帆　10300302 / L1089</small><div>名字让她有点为难</div></div></div></div><p>那是小花帆从自己名字里听出来的意思。我们没听见爸爸妈妈这样要求过她。相反，等她身体已经好多了，两个人最怕的还是女儿逞强，再发一次烧。上了初中，花帆觉得自己早就好了，可在爸爸妈妈眼里，自己好像还是小时候的样子。<span class=\"lineRef\">103 期 · 第 3 话 · Part 2 · L992-1013</span></p><p>她很想跟别的孩子一起玩。可是有多少人自己愿意做那个在一旁说「花帆不行哦」的人呢？大概连当时的花帆自己，也很难找出一个该去生气的对象。</p><h3>妹妹们领她去看一朵花</h3><p>两个妹妹忽然吵着要姐姐出去散散步。她还吓唬她们，擅自跑进山里挨了骂，我可不管哦。两个小的一个说就快到了，一个催她快点。到了才知道，还是要她看花。</p><p>咦，洋牡丹？你们俩种的？</p><p>不是呀。大概是从种子长起来的吧。就这一朵！<span class=\"lineRef\">103 期 · 第 3 话 · Part 2 · L1128-1260</span></p><div><figure><button></button><figcaption>日野下花帆 · 水彩世界</figcaption></figure><figure><button></button><figcaption>日野下花帆 · 水彩世界</figcaption></figure></div><aside>日野下花帆［水彩世界］。两幅画选来对读她在故事里谈起的颜色。这里的山路和妹妹们的对白，出处是活动记录。</aside><p>后来花帆解释，她家这种花平常养在温室，在山野里自己长出来，难得一见。她学那朵花说话，「あたしはここだよ」。我在这儿哦。她还替这朵花猜了个开花的理由。「ただ自分のために」。只为了自己。<span class=\"lineRef\">103 期 · 第 3 话 · Part 2 · L1293-1302</span></p><p>这下似乎可以回去数落那些排得太整齐的花了。偏偏花帆讲到最后，特意回头去把温室里的也夸了一遍。</p><blockquote><span>だから、山で育ったあの一輪の花だって、温室で育てられた花だって、みんなみんな、すごいんです。</span><p>所以呀，在山里长起来的那一朵也好，在温室里让人养大的也好，每一朵、每一朵，都很了不起。</p><cite>花帆　<span class=\"lineRef\">103 期 · 第 3 话 · Part 2 · L1307-1332</span></cite></blockquote><div><div><div><small>活动记录 · 花帆　10300302 / L1302</small><div>好像在说，我在这儿哦</div></div></div><div><div><small>活动记录 · 花帆　10300302 / L1321</small><div>山里的一朵，温室里的花，她都数进去了</div></div></div></div><p>假如非得自己从山里长出来才叫漂亮，那个生病时让人细心照料、好不容易才长大的孩子，又要到哪里去呢？</p><p>她把两种花都留下了。给自己挑的愿望也很小。不特别也没关系，想用只有自己才有的颜色，开出自己的一朵花。</p></section>\n<section id=\"ticket\" class=\"chapter\"><h2><span>03</span>从「我」到「大家」，要说几句话</h2><p>开往莲之空的巴士上，花帆忙着向邻座宣布，到了这里，再没有什么能拦住我的梦想了。我要在这里开花！</p><p>邻座的村野沙耶香很有礼貌地问了一件急需确认的事。</p><p>请问，我们在哪里见过吗？<span class=\"lineRef\">103 期 · 第 1 话 · Part 1 · L60-110</span></p><p>那时候沙耶香还不知道，她将来有多少次要替这位邻座把话问清楚。</p><div><div><div><small>活动记录 · 花帆　10300101 / L1603</small><div>她以为离开家就能开花</div></div></div><div><div><small>活动记录 · 花帆　10300105 / L1722</small><div>我要让大家开花</div></div></div></div><p>后来花帆告诉她，来莲之空这张车票，自己跟爸爸妈妈磨了好久才拿到。万一没考上，就死了心，听话，当个不给人添麻烦的好孩子。可是，考上了呀！她看见朋友们做喜欢的事时好漂亮，心里一直羡慕。以为只要离开家，自由自在地过自己喜欢的日子，也就轮到她了。<span class=\"lineRef\">103 期 · 第 1 话 · Part 1 · L1494-1625</span></p><p>可学校在山里。她高高兴兴争来的那点自由，眼看着又没了。打算逃出去的路上，遇见了乙宗梢。几天里的事，别处已经<a>从她们头一次互报姓名讲过</a>。这里只捡一张卷子回来。</p><p>梢弹了琴，想问问还有哪里值得改。花帆先给了她一百二十分。又说，要是登台表演，感动的眼泪足以让莲之空沉到湖底。梢试图插嘴。花帆宣布，完美！这下连梢都不好意思了，听你这么说，我都有信心了。<span class=\"lineRef\">103 期 · 第 1 话 · Part 4 · L419-492</span></p><p>花帆当时还没答应自己上台。她已经想到了别的孩子。让梢前辈的歌把大家的笑容都开出来吧。后来梢叫她跟着吉他从头跳一遍。那一刻留了好久，到这学年快结束，花帆还会想起来。第一话末尾响起的，是<a>《水彩世界》</a>的伴奏。<span class=\"lineRef\">103 期 · 第 1 话 · Part 4 · L492-502</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 4 · L911-971</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1832</span><span class=\"lineRef\">103 期 · 第 15 话 · Part 6 · L401-415</span><sup><a>〔1〕</a></sup></p><h3>她把自己刚说的话改了一半</h3><p>同学们发愁，这所学校能做的事毕竟有限。花帆说，那我把学校变个样，好玩到不输给任何一座大城市。大家吓了一跳。她起了个头，「あたしが花咲いて……」。等我开了花……</p><p>说到一半又改口。嗯，不光是我。大家一块儿开花，那就更好玩了！<span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1454-1585</span></p><p>过一会儿，等她在舞台侧幕把决定告诉梢，又多走了一步。她要让和自己一样觉得日子无聊的孩子也快活起来，就像梢为她做的那样。她要当个能让大家开花的学园偶像。<span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1649-1722</span></p><div><div><b>あたしはここで、花咲くんだよ！</b><p>轮到我了。</p></div><div><b>みんなで花開くの！</b><p>你们也一起来呀。</p></div><div><b>みんなを花咲かせる</b><p>这一次，我想替大家做点什么。</p></div></div><aside>三句下面写的是我听出的口气。第一句在巴士上，第二句在同学面前，最后一句说给梢听。最后两处，分别留意「みんなで」和「みんなを」。<span class=\"lineRef\">103 期 · 第 1 话 · Part 1 · L75</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1566</span><span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1722</span></aside><p>写到这里，我想起那封邮件。少女花帆从「我想」走到「我们一起」，再走到「我想帮你」，顺得几乎不必想。写信的人却只好一路倒着往回问。我得先帮别人开花吗？可是我连自己开花是什么滋味，都还不知道。</p><p>我读到这里，差点替她下了结论。她和花帆之间，大概隔了一个梢前辈。</p></section>\n<section id=\"thanks\" class=\"chapter\"><div class=\"partLabel\">第二部　替谁加油</div><h2><span>04</span>花帆欠了大家一首歌</h2><p>一年级的冬天，日野下花帆给自己找了个好大的麻烦。</p><p>她想亲口谢谢给自己加油的人。一冲动，说了这次由自己写词。沙知听着觉得挺好呀。花帆急得要命，我从来没一个人填过词啊！<span class=\"lineRef\">103 期 · 第 16 话 · Part 1 · L987-1011</span></p><p>沙知在花坛边遇见愁眉苦脸的花帆，问她，那你当时怎么会答应呢？花帆总算招供了。因为想耍个帅呀！<span class=\"lineRef\">103 期 · 第 16 话 · Part 1 · L852-958</span><span class=\"lineRef\">103 期 · 第 16 话 · Part 1 · L1023-1040</span></p><p>平常梢先写曲，两个人碰着头商量词。这一次梢也得等。她等得还挺高兴，跟沙知说起这个新鲜的顺序，很期待花帆会交出什么。<span class=\"lineRef\">103 期 · 第 16 话 · Part 1 · L1328-1485</span></p><div><figure><button></button><figcaption>日野下花帆 · Special Thanks</figcaption></figure><figure><button></button><figcaption>乙宗梢 · Special Thanks</figcaption></figure></div><p>花帆从应援她的人那里听到一句奇怪的回礼。有人说，得到了力量。还有人说，得到了勇气。她想不通。明明让人家替自己加油的人，是我呀。</p><p>沙知问，这样的事，花帆自己就没碰到过吗？</p><p>有的。看其他人的配信，看舞台，看人家亮得晃眼，自己也会想更努力一点。欸，这是一回事吗？原来一直以为自己单方面从别人那里拿到的东西，会转一圈，再回去。<span class=\"lineRef\">103 期 · 第 16 话 · Part 2 · L648-733</span></p><p>沙知及时喊了停。接下去的话，请从舞台上告诉大家。用你写的词。<span class=\"lineRef\">103 期 · 第 16 话 · Part 2 · L740-763</span></p><div><div><div><small>活动记录 · 花帆　10301602 / L672</small><div>明明得到应援的人是我</div></div></div><div><div><small>活动记录 · 沙知　10301602 / L751</small><div>沙知请她把后面的话留到台上</div></div></div><div><div><small>活动记录 · 花帆　10501103 / L1431</small><div>两年后，宣传时间还没用完</div></div></div></div><h3>剩下的时间够唱一首歌</h3><p>第三段原声，比前两段晚了两年。花帆在电视节目里赢得一段宣传时间，先说，今天的话要说给筹办活动的人听。她知道有人想帮忙，又觉得做不到。请你看着我，你看我进了这所学校，一路努力，已经开出这样的花了。</p><p>说完报上姓名，道了谢，才发觉怎么还剩下这么多时间呀。啊，那我来唱首歌吧！</p><p>她报出了<a>《Special Thanks》</a>。<span class=\"lineRef\">105 期 · 第 11 话 · Part 3 · L1251-1431</span></p><p>我想，一年级时教给她的办法，这时她已经熟得不能再熟了。说话没能说完的事，留给一首歌。可这回请听歌的人换了。一年级那些给她勇气的人，主动来告诉她，自己也得到了勇气。三年级写信来的人，偏偏觉得自己做不到花帆做成的事。</p><p>同一首歌，花帆自己还是站在道谢的那一边。可坐在屏幕前的人，要怎样告诉她，我连做那个被你感谢的人，都觉得自己还不够格呢？</p><div><small>卡片听读 · 日野下花帆［Special Thanks］</small><p>一月的 Fes×LIVE 结束，花帆先说这是自己第一次把一整首词写完。她把这首歌说成回礼。末了那点小小的贪心我也喜欢，回过礼，还想请大家往后继续给她们加油。</p></div><div><div><div><small>日野下花帆 · 特训 1　00:00–00:31</small><div>一月的演出结束以后，花帆想把收到的心意还给大家</div><a>1031516 · Special Thanks ↗</a></div></div></div><aside>这里说的是花帆在故事里承担的工作。唱片制作人员见官方发行页。<sup><a>〔2〕</a></sup></aside></section>\n<section id=\"nextdoor\" class=\"chapter\"><h2><span>05</span>隔壁病房的朋友，今天想吃什么</h2><p>一年级时在屋顶上，我们听花帆自己讲过小时候住院的事。二年级的文化祭，隔壁病房里那个人自己走到我们面前来了。她笑说两百年没见了。花帆说，两年吧！等到花帆把她介绍给沙耶香，她还要先证明身份，我是货真价实的せっちゃん。花帆立刻吐槽，又没冒牌的！<span class=\"lineRef\">103 期 · 第 3 话 · Part 2 · L733-737</span><span class=\"lineRef\">104 期 · 第 7 话 · Part 8 · L128-145</span><span class=\"lineRef\">104 期 · 第 7 话 · Part 8 · L756-840</span></p><p>她叫花帆「花ちゃん」。说自己和花帆算是医院里的朋友，索性把称呼缩成了「院友」。念出来是「いんとも」。那时候，两个人常常什么都聊。花帆是她最要好的院友。<span class=\"lineRef\">104 期 · 第 7 话 · Part 8 · L840-904</span></p><p>那天早些时候，这位朋友请花帆带自己逛逛文化祭。花帆一口答应，今天一定要让せっちゃん的笑容开好多好多出来。多好呀。这一次站在旁边照顾人的终于轮到她了。<span class=\"lineRef\">104 期 · 第 7 话 · Part 8 · L215-257</span></p><p>不过，等逛完回来，花帆一看，自己得去店里帮忙了。</p><p>朋友说，没关系，我一个人随便走走也很好玩。我还挺在意隔壁那家卖馅蜜的店。</p><p>唔，竞争对手。花帆挣扎了一小会儿。那就没办法了。啊，要不顺便帮我看看那家店怎么样吧？隔壁的孩子是我们的后辈，我有点惦记她们做不做得来。还有还有，等会儿也要来吃我们家的可丽饼哦！<span class=\"lineRef\">104 期 · 第 7 话 · Part 8 · L915-993</span></p><div><div><div><small>活动记录 · せっちゃん　10400708 / L869</small><div>せっちゃん给两人的交情起了个名字</div></div></div><div><div><small>活动记录 · 花帆　10400708 / L962</small><div>请朋友顺便看看隔壁的店</div></div></div></div><p>花帆跑去忙了。她身上还挂着一半当姐姐的架势，连后辈的店都要替人操心。可想去吃馅蜜的人自己有主意。三两句话下来，一位好好被招待的客人，成了她可以拜托去探一下店的朋友。</p><p>再过一年，她讲到这段交情，会把话说得特别简单。住在医院好无聊。せっちゃん和护士来找我玩的时候很快乐。读书的时候也会入迷。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L1114-1145</span></p><p>我们容易把一间病房想得安安静静，把一个出不去的孩子想得孤孤单单。托这家馅蜜店的福，我现在还记得，她有个能接她玩笑、会替自己挑点心的好朋友。</p><h3>还有一位刚刚认识的后辈</h3><p>更早一点，吟子看着花帆为自己奔忙，也有过疑问。我们才刚认识。我不过是个后辈，前辈为什么肯为我做到这份上？</p><p>花帆的回答快得像早就准备好了。我是前辈呀！接着她说，自己做学园偶像，就是想让像吟子这样的孩子露出笑脸。<span class=\"lineRef\">104 期 · 第 1 话 · Part 18 · L661-702</span></p><blockquote><span>それがあたしにとっての、花咲くってことだから。</span><p>因为对我来说，那就是开花呀。</p><cite>花帆　<span class=\"lineRef\">104 期 · 第 1 话 · Part 18 · L695-702</span></cite></blockquote><div><div><div><small>活动记录 · 花帆　10400118 / L695</small><div>想让像你这样的孩子笑。花帆给出了当时的答案</div></div></div></div><p>两个人说话时，花帆给那句话加了个很小的范围。「あたしにとって」。对我来说。</p><p>她很痛快地答过一回。快毕业时，怎么还会连一首解释「开花」的歌都写不出来呢？</p></section>\n<section id=\"voices\" class=\"chapter\"><h2><span>06</span>花帆想看清的那一张脸</h2><div><figure><button></button><figcaption>百生吟子 · Bloom the smile, Bloom the dream!</figcaption></figure><figure><button></button><figcaption>徒町小铃 · Bloom the smile, Bloom the dream!</figcaption></figure><figure><button></button><figcaption>安养寺姬芽 · Bloom the smile, Bloom the dream!</figcaption></figure></div><p>把<a>《Bloom the smile, Bloom the dream!》</a>念出来，刚好可以分给两口气。前面是笑容，后面是梦想。听惯了连成一气的曲名，很容易忘记，真轮到九个人各说一句，大家想说的竟然没有一句一样。</p><p>姬芽想赢。小铃要使尽全力做好眼前的事。吟子念着金泽的传统。瑠璃乃觉得要是能赢，那该多有意思。沙耶香想回应大家的期待。慈说我们是第一！缀理说，我们是学园偶像。</p><p>轮到花帆，大家一起开花吧！轮到梢，去实现梦想吧！<span class=\"lineRef\">104 期 · 第 10 话 · Part 8 · L245-388</span></p><p>「珍惜此时此刻」，缀理先说了一遍，其余八人跟着念过一次。等大家各自许完愿，才轮到九个人一起说。再往下，剧本把歌名里的两截话各写在一行。<span class=\"lineRef\">104 期 · 第 10 话 · Part 8 · L164-245</span><span class=\"lineRef\">104 期 · 第 10 话 · Part 8 · L409-412</span></p><aside>上图选了同名卡组里的三位一年级生。作中这首歌是怎么凑起来的，还可对照 2024 年 6 月 20 日 With×MEETS 的日文引文整理。花帆谈到三位同级生合力做歌，也从三年级前辈手里接到不少关键词。这里据かにかまのナカマ的记录概述，未把这段文字当作配信录音。<sup><a>〔3〕</a></sup><sup><a>〔4〕</a></sup></aside><h3>有一回，连台下的人都看不清</h3><p>说起头一年在 Love Live! 上输了，花帆很不甘心。她往下讲，自己最悔的那一件事，是站在舞台上，竟然没看见来给她们加油的人的脸。</p><p>以前一直是因为开心才想演出。自从头一回看梢站在台上，那种心情就在她心里了。自己开心，周围的人也觉得开心，笑容跟着开出来。后来，为了赢，她却一心认定，这种时候哪里还容得下开心。<span class=\"lineRef\">104 期 · 第 10 话 · Part 5 · L1132-1191</span></p><p>到了二年级，去看瑞河的演出，那种不安又回来了。她怕莲之空一步步做到今天的事，忽然间全都白费。她说，怎么可能呢。那些事怎么会白费呢。<span class=\"lineRef\">104 期 · 第 10 话 · Part 5 · L1201-1215</span></p><p>同一个花帆，既怕眼前的一切白费，又已经能替过去那个站在台上的自己分辨，我到底在为什么难过。</p><p>九个人的口号里，想赢的话，有人替她大声说了。她自己分到的一小段时间，还可以惦记看看别人的脸。</p><p>等今年决赛曲都已经选好，她又有了个主意。上一通电话结束，花帆独自想了想，拿起手机找梢。要是事情都顺利的话，到时候，我们把我们的歌<a>《AURORA FLOWER》</a>改一改好不好？她试着形容，结巴了几次，想把大家的力量、心意都放上去，做得特别、特别有花的感觉！<span class=\"lineRef\">104 期 · 第 11 话 · Part 1 · L790</span><span class=\"lineRef\">104 期 · 第 11 话 · Part 7 · L492-574</span></p><p>她用的形容词是「フラワー」。电话那头的梢前辈，又得从这一个词里猜出多少意思呢？</p></section>\n<section id=\"scale\" class=\"chapter\"><h2><span>07</span>如果其中一个人偏要逞强呢</h2><p>到三年级，花帆回头跟大家算了一笔账。两年前，自己迷迷糊糊地说过，想和一百万人一起开演唱会。那时候觉得，能做到这个，就算大家一起开花了。现在她有点明白，埋头去找这样一个大舞台，方向就已经错了。</p><blockquote><span>ひとりひとりを花咲かせること。</span><p>要让每一个人，一个一个地开花。</p><cite>花帆把原先的愿望说得细了些　<span class=\"lineRef\">105 期 · 第 3 话 · Part 8 · L1382-1410</span></cite></blockquote><div><div><div><small>活动记录 · 花帆　10500308 / L1410</small><div>花帆把一百万人拆成一个一个人</div></div></div></div><p>沙耶香替她往下想。一个人笑了，圈子就再往外扩出去一点。<span class=\"lineRef\">105 期 · 第 3 话 · Part 8 · L1447</span></p><p>我初读时，把「一个一个」当成解决办法。再往下两节，第一个难题就站在花帆身边。这个人叫大泽瑠璃乃。</p><h3>她来讨一份会把自己累坏的工作</h3><p>瑠璃乃知道大家操心她。也知道有时自己一直拼到没电，反过来还要大家照看。早在一年级，花帆就说过，没电时的瑠璃乃也是瑠璃乃呀。花田里开着各式各样的花，所以才好看。<span class=\"lineRef\">103 期 · 第 9 话 · Part 6 · L1304</span></p><p>她被两个同伴帮了那么多次。现在，她有一件事非讲清楚不可。要紧的时候，她不想再因为自己太弱，什么都做不了。被嫌多管闲事也好，努力过了头耗光电也好，她想随时一头扎进朋友的麻烦事里。陪在身边已经不够了。她想当大家的英雄。<span class=\"lineRef\">105 期 · 第 3 话 · Part 10 · L1104-1158</span></p><p>沙耶香开始跟她谈条件。自己的事你自己照管。我提要求的时候，可就不替你顾虑这些了。瑠璃乃说，做好准备了。谢谢你，沙耶香。</p><p>花帆还在旁边呜呜地叫她的名字。</p><p>瑠璃乃只好替她点破。一直受照顾，我也不愿意呀。你对梢前辈，不也有过这样的心情吗？我只比你们晚三个月进来，我想和你们做平等的伙伴。<span class=\"lineRef\">105 期 · 第 3 话 · Part 10 · L1234-1335</span></p><div><div><div><small>活动记录 · 瑠璃乃　10500310 / L1311</small><div>瑠璃乃不愿意只当受照顾的那个人</div></div></div><div><div><small>活动记录 · 花帆　10500310 / L1340</small><div>花帆把这个愿望也叫作开花</div></div></div></div><p>花帆终于松口。对哦，那样才是瑠璃乃开花的样子啊！<span class=\"lineRef\">105 期 · 第 3 话 · Part 10 · L1340</span></p><p>说喜欢花田里各种各样的花，也包括那个想请你少照顾她一点的朋友吗？</p><p>那年，是瑠璃乃担心会给朋友添麻烦。这一次，换花帆学着让朋友来帮忙。好在瑠璃乃可以跑到她面前，讲到她明白为止。离得远些的人，只寄得来一封信。</p></section>\n<section id=\"plan\" class=\"chapter\"><div class=\"partLabel\">第三部　十三米八的背影</div><h2><span>08</span>仰着头看一个普通的女孩子</h2><p>有段时间，花帆的身高相当可观。</p><p>十三米八。</p><p>小铃目测的。去年参加 Love Live! 决赛前，她觉得那是一场绝对不许出错的演出。花帆陪她一起发愁，一起找答案。回想起来，那时候的前辈好高大，差不多有十三米八。花帆一听，哎呀，超过鼓门啦？<span class=\"lineRef\">105 期 · 第 11 话 · Part 5 · L445-472</span></p><p>小铃给这个数字算得这样精确，叫人很难不笑。可有一件事又实在让人替花帆犯愁。</p><p>她眼下最想让大家相信的，就是我跟你们差不多高。</p><h3>第二朵花差点忘了开</h3><p>收到邮件以后，花帆给自己的计划取名叫「トリプル・フラワー・大作戦」。暂且叫它三朵花大作战吧。上电视，让人看看自己今天开成了什么样子。做配信，跟大家一路往回看。最后开一场个人演唱会，拿出一首新歌，把三年里开花的滋味唱进去。<span class=\"lineRef\">105 期 · 第 11 话 · Part 3 · L1337-1383</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 6 · L263-295</span></p><p>她先请还在犯难的人看着自己的背影。我也是从这里出发的。你们一定也能做到。她把自己走过的路往回倒了一趟。先是后山那一朵洋牡丹，让她也想开花。然后是闪闪发亮的梢，让她更想开花。接下来，轮到我来做大家的洋牡丹啦！<span class=\"lineRef\">105 期 · 第 11 话 · Part 2 · L1416-1438</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 2 · L1743-1765</span></p><div><div><div><small>活动记录 · 花帆　10501103 / L1360</small><div>请那些还在犹豫的人，看着我的背影</div></div></div><div><div><small>活动记录 · 花帆　10501105 / L545</small><div>一心帮忙，倒把自己的计划忘了</div></div></div></div><p>偏偏这场回顾开到一半，广实那头出了事。满脑子惦记着运营联盟，给鱼店进货进多了。这下可怎么办？花帆把配信停下，又开起来帮她卖鱼。<span class=\"lineRef\">105 期 · 第 11 话 · Part 4 · L671-894</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 4 · L937-987</span></p><p>卖条鱼能有多热闹？瑠璃乃的英雄眼看要被打倒，花帆冲上来送了一盘煮好的鱼。瑠璃乃先说起鱼有什么营养，泉也一本正经地接着往下演。塞拉斯报上姓名，宣布结束曲是花帆刚才拜托她、她用十五分钟写出来的。歌名大意是，黑喉鱼，直到永远。<span class=\"lineRef\">105 期 · 第 11 话 · Part 5 · L83-260</span></p><p>大家七嘴八舌夸起花帆。小铃还提议出书，连书名都想好了。沙耶香想起，大雨差点搅黄校园开放日、学校限制通信，还有梢和缀理之间的事，多少次都靠花帆的点子和行动力才走了过来。<span class=\"lineRef\">105 期 · 第 11 话 · Part 5 · L307-429</span></p><p>到这里才有了那十三米八。</p><p>花帆听了一阵，忽然大叫。第二朵花！我明明得让第二朵花开起来的！我帮人帮得太入迷，给忘了！<span class=\"lineRef\">105 期 · 第 11 话 · Part 5 · L479-559</span></p><p>花帆还惦记着要不要重做一次配信。沙耶香和小铃却觉得，她刚才忙着替人解围的样子，不就正是想请大家看的那个背影吗？<span class=\"lineRef\">105 期 · 第 11 话 · Part 5 · L570-644</span></p><p>她口中那个「入迷」，日语是「夢中」。先替她记下来。再过两节，她就要费尽心思地去找这两个字了。</p></section>\n<section id=\"colour\" class=\"chapter\"><h2><span>09</span>一首歌该从三年里的哪一天写起</h2><p>花帆和吟子上了巴士。吟子原以为是去外面练习，越听越不对，这辆车究竟要开到哪里？花帆宣布，上山闭关！<span class=\"lineRef\">105 期 · 第 11 话 · Part 6 · L263-338</span></p><p>她想让听到这首歌的人，谁都忍不住向往。泉对花帆进步有多快心里有数。照平常的做法，赶一赶也许还行。可要把三年装进一首歌里，就得往自己心里潜。谁都需要时间。越深，越花时间。<span class=\"lineRef\">105 期 · 第 11 话 · Part 6 · L819-869</span></p><p>我倒觉得她的难处还有一样。她有太多很难正大光明写进一首集大成之作里的快活。</p><p>睡前跑去休息室找人说话。学习嘛，实在不太喜欢，跟朋友一起复习考试倒挺有意思。去金泽吃可丽饼，唱卡拉 OK。梢前辈家好大呀。吟子家也好宽敞，奶奶人又那么好。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L140-319</span></p><p>要从这里挑出一天，指给写信的女孩子看吗？你瞧，这一天，我开花了。</p><p>她挑不出来。</p><div><figure><button></button><figcaption>日野下花帆 · 今、過去、未来の三原色</figcaption></figure><figure><button></button><figcaption>日野下花帆 · 今、過去、未来の三原色</figcaption></figure></div><blockquote><span>花咲くって、『夢中になること』なんだ！</span><p>原来开花，就是迷上了一件事，整个人都投进去呀！</p><cite>花帆　<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L453-497</span></cite></blockquote><p>她忽然想到，说不定不用只选一件。画面接连翻回旧日子，卯辰山上的约定，大仓库里梢的一声「花帆さん」。原来舍不得丢掉的那些日子，全都可以带上。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L340-423</span>她追着梦想，入了迷，一路跑到这里。她要把这些心情全装进去。</p><p>开演以前，她主动打了个电话。妈妈，对不起，忽然想听听你的声音。</p><p>她先把自己的名字念了一遍。日野下花帆。妈妈替我取的这个名字，我喜欢哦。正因为叫花帆，我才会这样认真地去想「开花」是什么意思。现在终于想到了。所以，谢谢你。</p><p>妈妈说，我也喜欢，花帆的名字。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L549-589</span></p><p>小时候，窗户底下开得那么好的花，每一朵都像在催她快点长好。现在，电话那头的妈妈又提起女儿当初嫌弃学校在深山里的事。花帆一口咬定早就忘了，妈妈才说两句，她就忍不住反驳。你看，明明记得嘛。妈妈说，看你找到了自己的路，每天这么高兴，真好。一定遇到了很棒的人吧。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L586-640</span></p><p>到了台上，她才向观众承认，决定做新歌是前几天的事，时间完全不够用。可是，完成了哦。</p><p>她报出曲名。<a>《今、過去、未来の三原色》</a>。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L726-782</span></p><div><div><div><small>活动记录 · 花帆　10501107 / L485</small><div>她给自己的答案取了个名字</div></div></div><div><div><small>活动记录 · 花帆　10501107 / L940</small><div>个人演出末尾，又邀请了一次大家</div></div></div></div><h3>先别急着拿十一人的歌声替她答题</h3><p>第一次讲这件事，有一个人站在台上。她自己也说，今天是我的个人演唱会。后来翻到唱片，封面上印的同一行字，很容易让我们把后来听到的声音，全带回这一天。<sup><a>〔5〕</a></sup></p><p>把卡片翻过来听，梢问花帆，这是你做的曲子吧？花帆应得很快。嗯！装了好多好多心意！紧接着她又把吟子和帮过她的大家一股脑儿添了进去。梢说，光叠在一起，开得像花一样。吟子接了一句，真的发生了好多事呀，花帆前辈。花帆笑了一声。可是你看，现在笑着呢。那就好啦。</p><div><div><div><small>日野下花帆 · 特训 1　00:00–00:41</small><div>梢问起创作，吟子接过话，花帆说，瞧，现在笑着呢</div><a>1031539 · 今、過去、未来の三原色 ↗</a></div></div></div><aside>这段对谈是同名卡片的独立语音。它能告诉我们花帆怎样谈自己的创作。第 11 话第 7 节那一刻，现场站了几个人，仍看这一节自己的剧本。</aside><p>听过后来那个版本的人，比此刻的花帆多知道一件事。这首赶在开演以前完成、已经给出答案的歌，后面还要再写。</p></section>\n<section id=\"bouquet\" class=\"chapter\"><h2><span>10</span>你连这点心情也要拿走吗</h2><p>演出之后，两个人终于有空说话。花帆有个问题，比怎么在几天内写完一首歌还棘手。她想为别人做点事，这份心意千真万确。可要是一直追到第一个愿望，那个愿望是为了她自己。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L1109-1145</span></p><p>后山那朵洋牡丹开得那么漂亮，花帆说，它只为了自己。现在这几个字从她嘴里出来，一点也不轻快。</p><div><div><div><small>活动记录 · 花帆　10501107 / L1114</small><div>住院那会儿，花帆最先想起来的感觉</div></div></div><div><div><small>活动记录 · 花帆　10501107 / L1176</small><div>见到梦想没有着落的人</div></div></div><div><div><small>活动记录 · 花帆　10501107 / L1206</small><div>花帆把做过的事都算给了自己</div></div></div></div><p>住院的时候，想做什么也做不了。几年以后，一见到梦想够不着、不得不放弃的人，她就想起那时候的自己。这一段，她一连数了好几种人，念得很慢。念到最后，「那时候的」后面又停了一下，才接上「我」。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L1176-1206</span></p><p>泉说过，帮别人开花这件事本身，就是花帆自己的热情，自己的欲望。花帆当时是肯认的。嗯，我想做，所以我去做。眼下她却开始担心，假如唱完这场演出，心意仍旧没有传到，会不会就是因为给人看穿了这一点？嘴上说为了大家，其实是为了自己。<span class=\"lineRef\">105 期 · 第 11 话 · Part 6 · L1118-1147</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L1255-1294</span></p><h3>她拿瑠璃乃来作比较</h3><p>花帆特地讲起上个月的事。瑠璃乃为了写<a>《Echoes Beyond》</a>，一路去找小时候那个软弱的自己。她也伸出手，拉了一把过去的自己。说到这里，花帆连忙给瑠璃乃挑出一条和自己的区别。瑠璃乃本来就很温柔。是因为温柔才受了伤，才想变强。我跟她不一样。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L1220-1255</span></p><p>第十话第八节，天快黑了。瑠璃乃回到幼儿园，想起还不会唱歌的自己。说出曲名，配乐接进来。演出指示把瑠璃乃从画面里撤下，镜头移向教室，又转向滑梯。她的声音还留在那里。<span class=\"lineRef\">105 期 · 第 10 话 · Part 8 · L923-1039</span></p><p>下一节，瑠璃乃自己读到一则留言。有人说，这首歌救了我。<span class=\"lineRef\">105 期 · 第 10 话 · Part 9 · L183-224</span></p><div><figure><button></button><figcaption>大泽瑠璃乃 · Echoes Beyond</figcaption></figure><figure><button></button><figcaption>大泽瑠璃乃 · Echoes Beyond</figcaption></figure></div><p>后来，《花帆的音乐盒》讲到这首歌，花帆请人去留心开头、副歌前面的木吉他。一听见那个声音，就想起瑠璃乃拼命作曲的样子，觉得她那份温暖也在琴里。<sup><a>〔6〕</a></sup></p><div><div><div><small>花帆的音乐盒　18:18–18:45</small><div>她在哪里听见了瑠璃乃的木吉他</div><a>节目来源 ↗</a></div></div></div><p>说起别人时，她明明听得出来。一个人为救小时候的自己而写的歌，也能让另一个人觉得暖和。</p><p>吟子终于听不下去了。</p><p>「ぶってもいいですか？」能让我打你一下吗？<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L1299-1319</span></p><p>接着是很郑重的声明。你觉得是在为自己做的那些事，都帮到了别人。一个人难过，你也像自己难过一样，不伸手帮一把就坐不住。这样还要把所有的事都归到为了自己，未免太贪心了。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L1323-1338</span></p><blockquote><span>この気持ちは、花帆先輩にだって、ぜったいあげない。</span><p>这份心情，就算是花帆前辈来要，我也绝对不给。</p><cite>吟子说，那是她自己最珍贵、最珍贵的花束。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L1348-1382</span></cite></blockquote><div><div><div><small>活动记录 · 吟子　10501107 / L1302</small><div>吟子问了个吓人的问题</div></div></div><div><div><small>活动记录 · 吟子　10501107 / L1358</small><div>她为相处的两年作证</div></div></div><div><div><small>活动记录 · 吟子　10501107 / L1365</small><div>自己的花束，她谁也不给</div></div></div></div><p>一年多前，她还在问，前辈为什么肯为我做到这个地步。今天花帆终于交代，里面也有一点为了我自己的缘故。照说吟子拿到了她当年想问的答案。她为什么这么生气？</p><p>因为花帆顺手连她那一份也回答了。花帆决定自己是为了什么来帮她，可以。跟花帆一起过了两年，自己有没有因此得救，得让百生吟子自己说。</p><p>花帆道了谢，夸吟子的花真漂亮。</p><p>吟子想了想。嗯，大概是种出这朵花的花农，手艺好吧。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L1382-1414</span></p><p>这一天学会的事情，很快就要再用一回。得救了，由吟子自己说。没能得到勇气的人，难道就不能也由自己说吗？</p></section>\n<section id=\"glare\" class=\"chapter\"><h2><span>11</span>还会继续给你加油的</h2><p>广实把手机举给花帆看。花帆愣了一下，欸？</p><p>剧本留下一条演出说明。这里要让人感觉到一下子涌来大量消息。紧跟着，写着几行很短的话。<span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L691-779</span></p><div><small>手机画面的文案记录 · 节取三处</small><p>『花咲くって、あんなに大変なの？』</p><div>开花有那么辛苦吗？</div><p>『花帆ちゃんは、すごい』</p><div>花帆好厉害。</div><p>『これからも応援してます』</p><div>以后也会继续给你加油的。</div><small>剧本把这些句子留在带注释符号的消息行。顺序依文件，不能据此认定它们出自同一人，也不把它们当成三句有配音的台词。</small><span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L729</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L767-775</span></div><p>这三句里，我最舍不得轻轻带过的是最后一句。</p><p>以后也会继续给你加油的。</p><p>头一年，收到这种话，花帆会很高兴。她还写过一首歌，想谢谢给她加油的人。今天要是有人愿意继续坐在台下，却不打算再来参加筹备会，她能不能也好好收下这句加油呢？</p><p>我们不知道究竟是哪一位留下了这句话。能知道的只有，最近缺席会议的人变多了。小铃和姬芽去听大家说话，广实接到她们的消息，才请花帆来。小铃很难过，自己怎么说加油，怎么保证有我陪着你，对方都听不进去。还有些人住得远，想去见也去不了。<span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L796-887</span></p><h3>站在台下的人，收到的东西各不相同</h3><p>姬芽先说清自己站在哪一边。她看了花帆的演出，心里热乎乎的。广实也一样。对那些早就下了决心的人，花帆的办法确实管用。</p><p>花帆却从中听出了另一半。有人看了我，觉得那是自己伸手也够不着的东西。<span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L905-1017</span></p><div><div><div><small>活动记录 · 花帆　10501108 / L997</small><div>花帆想到，有人觉得自己永远够不着</div></div></div><div><div><small>活动记录 · 姫芽　10501108 / L1047</small><div>姬芽说，前辈有时太耀眼</div></div></div><div><div><small>活动记录 · 花帆　10501108 / L1345</small><div>花帆还是要把「大家」说一遍</div></div></div></div><p>姬芽去年五月也怕过。前辈的梦太大太有劲，卷着她一路往前跑，说不定什么都不用她做，连她自己的梦都一块儿实现了。那时她怕自己走得太省力。眼下，也有人看了同一个背影，觉得这辈子走不到。<span class=\"lineRef\">105 期 · 第 2 话 · Part 8 · L419-480</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L1034-1054</span></p><p>小铃抢着说，她靠花帆的梦得救过好多次，自己敢去找广实也是为这个。花帆前辈的梦早就成了徒町的梦了。姬芽说我也是啊。她跟花帆一次一次单独较量，才把梦想一起养得这样大。她可喜欢这个梦了。可是，也有人不这么想。<span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L1069-1127</span></p><p>谈这场演出，日文读者たこらいす说，自己大概会站到退后的那一边。小时候见到厉害的人，会觉得那是另一个世界的人，很少因此想成为对方。みずゆう却从花帆身上认出了另一件事，回头去看，也许自己早就已经开过花了。两篇读后感恰好可以放在一起读。<sup><a>〔7〕</a></sup><sup><a>〔8〕</a></sup></p><h3>「大家」少了一个人，还能不能这么叫</h3><p>广实说，想救所有人，恐怕本来就办不到。</p><p>花帆有许多话能接在后面。比如，我知道。比如，辛苦了。其实她刚才还在道歉，广实也在道歉，每个人都想把自己的那份过错先认下来。可她听完那句「全員」，只肯再说一遍，自己想让「大家」都开花。<span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L1148-1345</span></p><p>日文剧本特意给「みんな」套了引号。刚读到这里，我也觉得花帆实在太不肯放过自己了。可是那封邮件还在。要是现在改口说，能来的人已经够多了，那个鼓足勇气才发来消息的人，下回要到哪里去找她呢？</p><p>姬芽带小铃和广实走了。金泽站前剩下花帆一个人。她回过身，抬起头。</p><p>鼓门。</p><p>刚才小铃说，前辈你有十三米八。现在站在鼓门底下的人，要仰起头，才能看见它。<span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L1380-1381</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L1524-1525</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L1583-1595</span></p><p>剧本忽然叫我们又听了一遍那个刚到金泽的声音。商店好多！楼好高！我开花的人生，就从这里开始啦！</p><p>后面接着快毕业的她。中间明明还很顺利。要是最后那场演唱会把事情弄成了这样，难道我的答案错了吗？说到「大家」，她只重复了一遍，就哭得再也说不下去。<span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L1441-1470</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 8 · L1584-1758</span></p><p>前面我写，花帆和写信的人之间隔了一个梢前辈。这里得改一改了。</p><p>她们都抬头望过一个亮得晃眼的舞台。演出散了，花帆跟梢说了声再见。等她回到房间，独自一个人，最先想到的也是，前辈那么亮，再看看我自己……<span class=\"lineRef\">103 期 · 第 1 话 · Part 2 · L2215-2272</span></p><p>她后来是从哪里迈出下一步的呢？</p></section>\n<section id=\"step\" class=\"chapter\"><div class=\"partLabel\">第四部　不来的人</div><h2><span>12</span>还没上过台的花帆，已经帮过一个人</h2><p>镜头里还藏着三个熟人。</p><p>花帆把「开花就是入迷」唱给大家听的时候，しいな听懂了，跟着把那个答案说了一遍。えな对びわこ说，幸好来了。我们从花帆的个人演出里，清清楚楚听到了台下的声音。<span class=\"lineRef\">105 期 · 第 11 话 · Part 7 · L911-940</span></p><p>还记得她刚入学，打听莲之空有什么好玩的吗？就是这几个孩子，轮流告诉她，学习，写作业，自习。花帆当时听得心都要凉了。<span class=\"lineRef\">103 期 · 第 1 话 · Part 3 · L136-172</span></p><p>如今她又要走了。她说，びわこ，梢前辈，吟子，沙耶香，瑠璃乃……大家就算没有我，也一定……</p><p>びわこ没等她说完。<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L725-754</span></p><p><a>称呼篇写过那串名字里，为什么びわこ排在梢的前头。</a>这一次，想请大家听她说完「当时」。</p><p>刚入学时，觉得到了这所学校只好认命，我也一样。那时你跟我说，加油吧，一起开花吧。我能迈出第一步，是因为那时候有你。<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L768-783</span></p><p>她后来去报了合唱部。如今三个朋友约好考同一所大学，唯独她没考上。冬夜的屋顶上，她跟花帆说，就算去不了同一所学校，也可以另外组个社团呀。说起现在的事，她已经有办法了。她不能忍受的，是花帆连当年自己得到过的勇气也打算一起否定掉。<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L500-525</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L578-649</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L743-754</span></p><p>可为了给她这一点勇气，当时的花帆有过什么成绩呢？</p><p>她还没办过一场个人演唱会。没上过那档节目。没一个人填过一整首词。甚至，连「我要做学园偶像」都还没亲口告诉梢。</p><p>这一次，剧本给了我们一个很好的核对办法。把她想起来的那几句话，拿回一年级去找。</p><div><div><b>一年级 · 跟同学们说</b><p>あたしが花咲いて……</p><p>等我开了花……</p><span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1505-1566</span></div><div><b>三年级 · 被同学提醒</b><p>ううん、あたしだけじゃなくて！</p><p>不，不光是我！</p><span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L812-831</span></div></div><p>两边都有那次小小的改口。连后面那句「那样一定会更好玩」也回来了。再往后翻，才轮到花帆在音乐堂找到梢，说出自己要入部的决定。<span class=\"lineRef\">103 期 · 第 1 话 · Part 5 · L1649-1722</span></p><p>她想做大家的洋牡丹，想把花开到最漂亮的一天，才有资格转过身，招呼身后的人跟上。可是早在她还只顾着冲同学打包票，自己也不很清楚明天要怎么做的时候，身旁已经有人跟她一起往前走了。</p><h3>写完以后，才发现少写了开头</h3><p>花帆终于想清楚了。「夢中になること」这个答案，她还要。可是先要有一个人，走进一间陌生的部室，在报名表上留下名字，去试一件不知道自己做不做得好的事。后来才谈得上入迷。</p><p>她忽然说，我还得把迈出那一步的勇气也唱进去呀！<span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L868-885</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 9 · L1189-1225</span></p><div><div><div><small>活动记录 · 花帆　10501109 / L1220</small><div>她发觉自己还有一件事没有唱</div></div></div></div><p>难怪用三年写完的歌还会短一点。花帆漏掉的那一天，她连入部的第一句话，都还没来得及对梢说。</p></section>\n<section id=\"answer\" class=\"chapter\"><h2><span>13</span>我放弃。可是我绝不放弃</h2><p>花帆去找大家商量。她一直说想做一座让所有人开花的舞台，到了今天，才知道自己运气很好。认识了大家，一路有人支撑她、拉着她往前走。有件更要紧的事，眼下非说不可。说出口了，也许连那座舞台都做不成了。<span class=\"lineRef\">105 期 · 第 11 话 · Part 10 · L237-374</span></p><p>村野沙耶香叫住了她。</p><p>那是为了让你自己开花才许下的愿望吧？我们每一个人，都是把自己的心意放在这个梦上，一路走到这里来的。能做的都做过了，最后还是没能实现，那没办法。可你到了今天，要放弃这个梦吗？<span class=\"lineRef\">105 期 · 第 11 话 · Part 10 · L398-425</span></p><p>别急着替花帆辩解。换成你是沙耶香，接过那面旗子，也曾经替她举过很长一段路，现在她说要放下，你大概也想听清楚。</p><blockquote><span>あたしは夢を、諦めるよ。</span><p>我的梦想，我要放弃。</p><cite>花帆　<span class=\"lineRef\">105 期 · 第 11 话 · Part 10 · L439</span></cite></blockquote><p>中间隔着吟子的惊愕。</p><blockquote><span>でもーーぜったいに、諦めない。</span><p>可是，我绝对不会放弃。</p><cite>仍然是花帆　<span class=\"lineRef\">105 期 · 第 11 话 · Part 10 · L455-471</span></cite></blockquote><div><div><div><small>活动记录 · さやか　10501110 / L425</small><div>沙耶香想要一个正面回答</div></div></div><div><div><small>活动记录 · 花帆　10501110 / L439</small><div>花帆的第一句回答</div></div></div><div><div><small>活动记录 · 花帆　10501110 / L471</small><div>等她把第二句也说完</div></div></div><div><div><small>活动记录 · 花帆　10501110 / L542</small><div>这一刻做不到的事，往后还想做</div></div></div></div><p>还记得她上山以前，打算往新歌里写什么吗？</p><p>我在这三年里开了花。大家只要努力三年，也一定能开花。这是她上车时给吟子讲的意思。<span class=\"lineRef\">105 期 · 第 11 话 · Part 6 · L263-295</span></p><p>等她下了山，唱过歌，受了挫，哭了一场，来给朋友们解释自己这两句回答，用的时间还是三年。</p><blockquote><span>あたしは、この花を咲かせるまで……3年間も、かかっちゃった。</span><p>我让这朵花开起来……足足花了三年呢。</p><cite>花帆　<span class=\"lineRef\">105 期 · 第 11 话 · Part 10 · L508-542</span></cite></blockquote><p>读第二遍，最让我吃惊的就是这个「も」。以前的三年可以送给每个人当保证。现在她看着自己用掉的日子，才知道三年有多长。</p><p>也许有人上个月才看见她的演出，昨天才第一次想报名，今天刚敢来问一问。离三月的庆典，只剩几周。花帆自己走了三年的那条路，怎么能要人家赶在她毕业以前走完呢？</p><p>她肯放掉的是「今この瞬間」。这一刻。她还是想让全世界的人都笑起来。至于把这件事做到哪一天，她把原先定在自己毕业那个月的期限撤掉了。</p><h3>二月十九日，给没能参加的人</h3><p>在活动记录里，花帆把即将对外说的话拉了个长音。接下来，我们看见小铃、瑠璃乃、吟子的反应。花帆开口拜托大家，一起来帮我吧，我想把话送出去。<span class=\"lineRef\">105 期 · 第 11 话 · Part 10 · L601-835</span></p><p>要听她预备怎么跟那个一直不敢向前走的人说话，得先离开这间部室，去看 2026 年 2 月 19 日的 With×MEETS《伝えたいことがあるんだ！》。这场原定要闲聊。花帆借用了这段时间，伙伴也一个个通过事先录好的影像露面，讲各自的第一步。<sup><a>〔9〕</a></sup><sup><a>〔10〕</a></sup></p><p>照日文听写记录，花帆说到不妨把自己的梦想写出来。读到别人的梦，要是心里动了一下，也可以去跟那个人打个招呼。这是 STEP UP Flower 里，那棵要把大家写下的愿望连起来的树。</p><p>临到收尾，她又补了一句。要是听完这些，仍然没有勇气，仍然没有信心，最终没能参加 Bloom Garden Party，也别责怪自己。你的人生和我的人生，都还要过下去。<sup><a>〔9〕</a></sup></p><aside>这一场据日文听写和场次介绍转述。上面这段是中文概意。紧接着的活动记录证实了配信和参加情况，没有交代每一位来信者的去向。<span class=\"lineRef\">105 期 · 第 11 话 · Part 11 · L82-164</span></aside><p>我想把节目快结束时的这句叮嘱，寄给最初那位写信的人。见面时，吟子看出大家满脸的歉意。等到分别了，邮件里又真真切切地写着一句对不起。</p></section>\n<section id=\"tree\" class=\"chapter\"><h2><span>14</span>还差几个人，要不要等</h2><p>广实打来消息。看了花帆的 With×MEETS，有不少人新加入筹备的行列。也有好多人回来了。</p><blockquote><span>さすがに全員ってわけにはいかなかったみたい、だけど。</span><p>不过，好像到底还是没能全都回来。</p><cite>花帆　<span class=\"lineRef\">105 期 · 第 11 话 · Part 11 · L82-139</span></cite></blockquote><div><div><div><small>活动记录 · 花帆　10501111 / L139</small><div>有人回来了，花帆也把例外说了出来</div></div></div><div><div><small>活动记录 · さやか　10501111 / L197</small><div>沙耶香又问，相遇也算自己的力量吗</div></div></div></div><p>提起回来的人时声音还很亮。转到没能全部回来之前，听得见她换了口气。讲完了，没有人跑来告诉她，等一下，还有最后一个好消息。</p><p>沙耶香倒问起了另一个难题。说到能让自己的人生开花的只有自己，如果一个人因为遇见另一个人而开了花，那么这场相遇也算她自己的力量吗？<span class=\"lineRef\">105 期 · 第 11 话 · Part 11 · L159-201</span></p><p>我到现在还喜欢这个问题。妹妹们要是那天没来约她散步，花帆哪会知道山里有一株洋牡丹？可姐姐也真的跟着两个小的跑进山里了。</p><p>花帆想，那大概就是为什么要迈出去吧。去找相遇的机会，试各种事情，跑进自己向往的世界里。也许这次办的活动，能让谁跟谁先认识一下。<span class=\"lineRef\">105 期 · 第 11 话 · Part 11 · L246-410</span></p><p>沙耶香说，都这时候了还临时加办活动，真吓了一跳。瑠璃乃接得很快。花帆根本一点都没有放弃嘛！<span class=\"lineRef\">105 期 · 第 11 话 · Part 11 · L513-545</span></p><h3>三月，一位觉得道理讲得太多的读者</h3><p>写到这里，也该留个位置，给不大喜欢这一话的人。</p><p>かまぼっこ的读后感里有一层不满，我一直记得。看见一个人投入地做事，观众自己也许会想去试一试。可一旦人物把其中的道理整整齐齐讲出来，动人之处反而会少掉。这位读者认可花帆从病房里的往事讲起自己的动机，却对为什么要由泉先点出来有所保留。把愿望放到将来，这个结尾倒很合这位读者的心意。只是梦说得那么大，读来很难跟着花帆一起动心。<sup><a>〔11〕</a></sup></p><p>要是你也有这种感觉，我建议先回去看看那盘鱼。花帆忘了自己的宣传任务，为一间鱼店忙了半天。那一回她根本没想好「开花」的定义，我们早就知道她在做什么了。</p><p>我舍不得删掉这场配信的理由，却在她临收尾又多说的那一句。感动了的人可以自己去报名。觉得自己没用的人，未必能只凭看她忙进忙出，就知道没能来也不必向她道歉。那句话值得花帆亲口说一次。</p><h3>妈妈听见了一棵奇怪的树</h3><p>花帆向妈妈报告自己的新志愿。我在想呀，说不定我一直想当一棵树。野地里单独开着的一朵花也好，可大树有粗壮的树干，能托着许多人，枝上能开好多花。再说一棵树能开的花还是有限，跟许多同伴连在一起，就有一座更大的花园。</p><p>她要当一棵洋牡丹树。<span class=\"lineRef\">105 期 · 第 11 话 · Part 12 · L124-166</span></p><p>妈妈把女儿说的花名慢慢念了一遍，最后那个「树」字，像是刚刚才到了她眼前。真有这么一种树，简直像童话。上大学以后，花帆想学办大活动。还想接着做眼下的活动，另外再开些新的，能多一些让人开花的机会就好了。<span class=\"lineRef\">105 期 · 第 11 话 · Part 12 · L178-266</span></p><p>妈妈有点可惜。她还很期待看女儿上台呢。</p><p>花帆早想好了。我是一棵会唱歌、会跳舞的洋牡丹树！<span class=\"lineRef\">105 期 · 第 11 话 · Part 12 · L331-374</span></p><div><div><div><small>活动记录 · 花帆　10501112 / L166</small><div>花帆打算长成一棵树</div></div></div><div><div><small>活动记录 · 花帆母　10501112 / L178</small><div>妈妈重复了一次树的名字</div></div></div><div><div><small>活动记录 · 花帆　10501112 / L365</small><div>这棵树自己也要唱歌跳舞</div></div></div><div><div><small>活动记录 · 花帆　10501112 / L1195</small><div>舞台的名字里多了几个字</div></div></div></div><p>听到最后一段，请留心她在「总有一天一定」那里，特意把几个字念得很清楚。也别漏了这之前的那点私心。她说自己还有一天要盖购物中心。同伴们异口同声，你还在讲这个！？<span class=\"lineRef\">105 期 · 第 11 话 · Part 12 · L1110-1205</span></p><p>我很高兴，她连这个愿望也没舍得丢。</p></section>\n<section id=\"permission\" class=\"chapter\"><h2><span>15</span>瑠璃乃又替她多说了一点</h2><p>有两首全员曲，很容易在春天的热闹里混成一件事。</p><p>先有那首已经唱过的个人曲。花帆说，想把迈出第一步的心情也写进去，做出完整版。要是做成了，大家愿不愿意一块儿唱呢？她甚至有点心虚，怕自己学了瑠璃乃和沙耶香的做法。一开始各自的愿望很不一样，走到一起，却能一道为同一个梦着迷。既然这是自己找到的答案，比起一个人唱，当然想让大家一块儿来。<span class=\"lineRef\">105 期 · 第 11 话 · Part 12 · L812-957</span></p><p>讲到这里，大家已经听明白了。花帆拖了个尾音。还有……还有一条。</p><p>因为我想和大家一起唱！</p><p>小铃感叹，哇，好大的欲望。泉笑她是个叫人痛快的俗人。塞拉斯说，花花，我们一起唱吧！<span class=\"lineRef\">105 期 · 第 11 话 · Part 12 · L1001-1086</span></p><p>前些天，跟吟子说起那束花的时候，花帆还在发愁。追到最初，许多事都是为了自己，这样也可以吗？现在她把自己的那点私心说给了满屋子的人听。当场就有人答应了。</p><p>把这段话跟《今、過去、未来の三原色》的唱片放在一起，可以确认从个人演唱走到大家合唱的方向。至于那首歌究竟添改过哪一个字，哪一段旋律，眼下这些材料没有给出能逐句比对的两份底稿。<sup><a>〔5〕</a></sup></p><div><figure><button></button><figcaption>村野沙耶香 · 今、過去、未来の三原色</figcaption></figure><figure><button></button><figcaption>大泽瑠璃乃 · 今、過去、未来の三原色</figcaption></figure></div><p>再听一小段卡片对白。有人把大家的目光引向舞台前的光。花帆先说「我们」，顿了一下，接着连说两次「大家」。</p><div><div><div><small>日野下花帆 · 特训 2　00:26–00:47</small><div>再听一次花帆说的「大家」。她们面前，光一直铺到舞台</div><a>1031539 · 今、過去、未来の三原色 ↗</a></div></div></div><p>另有一首为庆典开幕准备的新曲。开场再加一场演出，是缀理提的。要再为全员写一首歌，是梢接着说的。后来由 Cerise Bouquet 牵头。梢听着花帆和吟子做歌，感慨她们这一年进步得不得了。花帆说，还有前辈留下来的笔记呀，作曲那部分写得特别细。<span class=\"lineRef\">105 期 · 第 12 话 · Part 2 · L1363-1447</span><span class=\"lineRef\">105 期 · 第 12 话 · Part 4 · L67-110</span><span class=\"lineRef\">105 期 · 第 12 话 · Part 5 · L84-212</span></p><p>馆内把这段创作经过连到<a>《ハナ咲けばユメ駆ける》</a>。剧本在这里还只叫它「新曲」。和<a>《光の中で花咲いて》</a>同张发行的电影插曲单曲，可以查到正式曲名和唱片上的演唱名义。<sup><a>〔12〕</a></sup></p><div><figure><button></button><figcaption>日野下花帆 · 光の中で花咲いて</figcaption></figure><figure><button></button><figcaption>日野下花帆 · 光の中で花咲いて</figcaption></figure></div><h3>最后一次点名</h3><p>三月，第四回看见樱花，花帆问，樱花呀，你看我现在开得漂亮吗？</p><p>这一次，她没等人家回答。那个答案，我自己最清楚。<span class=\"lineRef\">105 期 · 第 12 话 · Part 1 · L67-148</span></p><p>听《花帆的音乐盒》，她说一提起春天，脑子里最先出现的是<a>《謳歌爛漫》</a>。第一次唱的时候，樱花真的在飞，自己身上也正穿着樱花颜色的衣服。她讲到好好穿着那套衣服，还郑重其事地换了个说法，才自己笑起来。<sup><a>〔6〕</a></sup></p><div><div><div><small>花帆的音乐盒　03:00–03:22</small><div>初次演唱《謳歌爛漫》的春天，樱花和演出服恰好同色</div><a>节目来源 ↗</a></div></div></div><p>跟后辈们道别时，话说到历届毕业生的心意，花帆用了一回「背负」。她想想，嫌重。你们就把它们当成种子吧。</p><p>有些已经发芽开花。有些往后长成什么样，看你们的了。</p><blockquote><span>育ててもいいし、育てなくてもいい。新しく種を植えたって、いい。</span><p>可以养大它们，也可以不养。想种下新的种子，也好呀。</p><cite>花帆　<span class=\"lineRef\">105 期 · 第 12 话 · Part 13 · L614-721</span></cite></blockquote><p>听起来，这篇文章写到这里，似乎就可以回答题目了。可花帆这句话有个范围。她指的是学姐们留下来的种子。比如明年是不是还办这场庆典，吟子自己就很想办，而且已经开口约花帆回来了。<span class=\"lineRef\">105 期 · 第 12 话 · Part 13 · L540-563</span></p><p>还有一件事，花帆自己未必舍得明说。往后呢？想在新学年里快活地过日子，能不能连「开花」这个字眼也不用？</p><p>沙耶香说，在她看来，至少我们亲手养起来的这些，已经开出了很美的花。瑠璃乃也请大家继续好好享受做学园偶像，享受开花。接下去，她又补了一句。</p><blockquote><span>花咲くっていうのも、花帆ちゃんが言い出した言葉だからさ。それだって自由でいいんだよ。</span><p>说起来，「开花」也是花帆先这么说起来的嘛。就连这件事，你们也可以自己决定呀。</p><cite>瑠璃乃　<span class=\"lineRef\">105 期 · 第 12 话 · Part 13 · L779-824</span></cite></blockquote><div><div><div><small>活动记录 · 花帆　10501213 / L714</small><div>花帆说，也可以不接着养</div></div></div><div><div><small>活动记录 · 瑠璃乃　10501213 / L816</small><div>瑠璃乃把选择留给了后辈</div></div></div></div><p>我喜欢这句话由瑠璃乃来说。她曾经要费很大的劲，才让花帆听懂，自己也想做一个能叫朋友放心来麻烦的人。如今她替后辈多留了一点余地。就连花帆最心爱的那个词，也可以留在花帆这里。</p><p>再读一遍花帆想朝全世界喊的那句话。「みんな、花咲けるんだ、って！」大家都能开花。<span class=\"lineRef\">105 期 · 第 11 话 · Part 10 · L569-573</span></p><p>题目里那个「要」字，是我添上去的。</p><p>说话的人满心想着「你也能」。听的人望着十三米八那么高的她，心里想的却可能是，大家都能，怎么偏偏我做不到？花帆花了三年，终于能把开花的滋味讲给别人听。至于听完这话的人，何时出发，往哪儿走，愿不愿意把那一天叫作开花，她肯让人家自己慢慢想了。</p><h3>傍晚的巴士</h3><p>再看一眼那封邮件。</p><p>开头我说，花帆念到那个「我」字，很像在讲她自己。如今我想把那封信还回去。写信的人只说自己没体会过开花的感觉，很想知道。她没有说讨厌这个愿望，也没有答应下个月一定会来。我们读到的消息里，始终没有一份可以查到她名字的归队名单。</p><p>能不能不替她填上这一格呢？</p><p>三年前的早晨，剧本在巴士里安排了两个女孩子。一个刚刚离开家，信心十足地说，我要在这里开花。另一个连她叫什么都不知道。</p><p>快三年后的傍晚，坐在她身边的人换成了吟子。两个人去看过一位退出筹备的学园偶像，在回程的车上收到这封信。</p><p>剧本两次调入同一个车厢背景，编号都是 050。第二次，车窗单独换成了雪中的黄昏。<span class=\"lineRef\">103 期 · 第 1 话 · Part 1 · L50-110</span><span class=\"lineRef\">105 期 · 第 11 话 · Part 2 · L997-1070</span></p><p>我想象那个还在发愁的女孩子坐在过道对面。她说，我还不知道那是什么感觉。</p><p>这回，花帆有足够长的时间听她往下讲了。</p></section>\n<section id=\"trail\" class=\"chapter\"><div class=\"partLabel\">附录　两种读法</div><h2><span>16</span>把同一句话读两次</h2><h3>从窗外到电话那头</h3><div><a><small>103 期 · 春</small><strong>不大喜欢</strong><span>妈妈取的名字 →</span></a><a><small>105 期 · 二月</small><strong>我喜欢哦</strong><span>开演前的电话 →</span></a><a><small>又一通电话</small><strong>树？</strong><span>妈妈的回答 →</span></a></div><h3>留意三个容易混在一起的「我」</h3><p><a>读信的花帆</a>用了来信者的第一人称。<a>说为了自己的花帆</a>谈的是做事最初的动机。<a>独唱之后又来邀人的花帆</a>已经肯在自己写的歌里，给别人留出开口的地方。</p><h3>不在同一个现场的几个人</h3><p><a>公园里的手机消息</a>和<a>巴士上的私人邮件</a>，发件人没有一一对应的依据。<a>二月的 With×MEETS</a>有独立场次记录。花帆的音乐盒是另一次回顾。卡片语音各有卡号和解锁类别。文中把它们排在一起，为了听清同一个人怎样谈起这件事。</p><p>想追另一条线，可以接着读<a>花帆怎么把「我会每天给你发消息」改成一句请求</a>，或是<a>一张相片里最后装进了多少人的照片</a>。</p></section>\n<section id=\"sources\" class=\"chapter\">\n<h2><span>※</span>参考资料与图源</h2>\n<p>正文依《Link！Like！LoveLive！》日文活动记录写成。查来信的结尾，可以在 105 期第 11 话 Part 2 的 <code>story_main_10501102.txt</code> 找到。行号从文件第一行起算，包含演出指示。对照场景与卡面是本文的读法，卡图不代表当场的演出截图。</p>\n<p>原声索引含 43 条角色台词、3 段卡片语音和两段《花帆的音乐盒》。游戏声音依馆藏 R2606100 核对，单句之间的声音、音乐和转场略去。节目时间按馆藏版本标注。网页与离线分享版保留卡号、语音类别、节目时间和来源，不附音视频或剧本。</p>\n<p>二月十九日的 With×MEETS 据日文听写与场次介绍转述，未核听这期原声。相关唱片页可核对收录曲与演唱名义。人物如何写歌、为什么想唱，请循各段的活动记录回读。</p>\n<p>全篇 15 个图号取自游戏卡面。封面为日野下花帆［今、過去、未来の三原色］初始画面。点击可查图号与同曲卡片。<a>卡片编号表 ↗</a>。图像与节目权利归原权利人。</p>\n<p>书目按首次引用排序。日文读者的感想随文署名。点脚注到这里，再点条目后的「回正文」可回到刚才的位置。</p>\n<ol><li><a>莲之空官方网站 · Dream Believers 收录《水彩世界》，现实发行资料 ↗</a> <a>回正文</a></li><li><a>莲之空官方网站 · Special Thanks / 青とシャボン / ミルク，唱片与现实创作者 ↗</a> <a>回正文</a></li><li><a>かにかまのナカマ · 作品内歌曲设定整理，检索 2024/6/20《勝負だよ、さやかちゃん！》日文引文 ↗</a> <a>回正文</a></li><li><a>莲之空官方网站 · Bloom the smile, Bloom the dream! 唱片资料 ↗</a> <a>回正文</a></li><li><a>莲之空官方网站 · 今、過去、未来の三原色，发行版本与演唱名义 ↗</a> <a>回正文</a></li><li><a>花帆のミュージックボックス · SOUND ONLY，首唱的樱花与瑠璃乃的吉他。时间按馆藏版日语原声 ↗</a> <a>回正文</a></li><li><a>たこらいす · 一歩踏み出すWin-Winウインク，第 11 话读后感。作者如何看待别人耀眼的成绩 ↗</a> <a>回正文</a></li><li><a>みずゆう · 私もとっくに花咲いていたんだ，第 11 话读后感 ↗</a> <a>回正文</a></li><li><a>日文听写 · 2026.02.19《伝えたいことがあるんだ！》本篇，meguangel 发布。非官方逐字稿 ↗</a> <a>回正文</a></li><li><a>れんこん · 過去の活動（配信）紹介③ 105期編，按场次对照二月节目和成员发言背景 ↗</a> <a>回正文</a></li><li><a>かまぼっこ · すまん………【105期第11話】，对故事的说理方式提出异议的读者 ↗</a> <a>回正文</a></li><li><a>莲之空官方网站 · Bloom Garden Party 电影插曲单曲「ハナ咲けばユメ駆ける / 光の中で花咲いて」 ↗</a> <a>回正文</a></li></ol>\n</section>\n<footer><a>← 莲之空档案馆</a><a>让前辈再一次站上舞台</a><a>回到开头 ↑</a></footer>\n</article></div>\n</main>\n<dialog><div><strong>阅读目录</strong><button>关闭</button></div><nav><div>第一部 · 写信的那个人</div><a><span>01</span>写信的人</a><a><span>02</span>不喜欢的名字</a><a><span>03</span>入学的车票</a><div>第二部 · 替谁加油</div><a><span>04</span>让人替你加油</a><a><span>05</span>两家甜品店</a><a><span>06</span>九个人的口号</a><a><span>07</span>一百万个人</a><div>第三部 · 十三米八的背影</div><a><span>08</span>十三米八</a><a><span>09</span>一个也挑不出来</a><a><span>10</span>吟子的花束</a><a><span>11</span>花帆好厉害</a><div>第四部 · 不来的人</div><a><span>12</span>第一步以前</a><a><span>13</span>两句回答</a><a><span>14</span>没有回来的人</a><a><span>15</span>可以不养</a><div>附录 · 两种读法</div><a><span>16</span>回去找一找</a><a><span>※</span>参考资料与图源</a></nav><a>↑　返回开头</a></dialog>\n<dialog><div><button>←</button><strong></strong><button>→</button><button>关闭</button></div>\n<div><span></span><a>日文卡片资料 ↗</a><a>查看原图 ↗</a></div></dialog>\n{\"10315390\":{\"ids\":[\"10315390\"],\"title\":\"今、過去、未来の三原色\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315390.webp\",\"wiki\":\"index.html#gallery/s883\",\"song\":\"s883\"},\"10314010\":{\"ids\":[\"10314010\"],\"title\":\"水彩世界\",\"who\":\"日野下花帆\",\"file\":\"covers/card10314010.webp\",\"wiki\":\"index.html#gallery/s504\",\"song\":\"s504\"},\"10314011\":{\"ids\":[\"10314011\"],\"title\":\"水彩世界\",\"who\":\"日野下花帆\",\"file\":\"covers/card10314011.webp\",\"wiki\":\"index.html#gallery/s504\",\"song\":\"s504\"},\"10315160\":{\"ids\":[\"10315160\"],\"title\":\"Special Thanks\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315160.webp\",\"wiki\":\"index.html#gallery/s648\",\"song\":\"s648\"},\"10214160\":{\"ids\":[\"10214160\"],\"title\":\"Special Thanks\",\"who\":\"乙宗梢\",\"file\":\"covers/card10214160.webp\",\"wiki\":\"index.html#gallery/s648\",\"song\":\"s648\"},\"10415040\":{\"ids\":[\"10415040\"],\"title\":\"Bloom the smile, Bloom the dream!\",\"who\":\"百生吟子\",\"file\":\"covers/card10415040.webp\",\"wiki\":\"index.html#gallery/s672\",\"song\":\"s672\"},\"10425040\":{\"ids\":[\"10425040\"],\"title\":\"Bloom the smile, Bloom the dream!\",\"who\":\"徒町小铃\",\"file\":\"covers/card10425040.webp\",\"wiki\":\"index.html#gallery/s672\",\"song\":\"s672\"},\"10434010\":{\"ids\":[\"10434010\"],\"title\":\"Bloom the smile, Bloom the dream!\",\"who\":\"安养寺姬芽\",\"file\":\"covers/card10434010.webp\",\"wiki\":\"index.html#gallery/s672\",\"song\":\"s672\"},\"10315391\":{\"ids\":[\"10315391\"],\"title\":\"今、過去、未来の三原色\",\"who\":\"日野下花帆\",\"file\":\"covers/card10315391.webp\",\"wiki\":\"index.html#gallery/s883\",\"song\":\"s883\"},\"10335330\":{\"ids\":[\"10335330\"],\"title\":\"Echoes Beyond\",\"who\":\"大泽瑠璃乃\",\"file\":\"covers/card10335330.webp\",\"wiki\":\"index.html#gallery/s867\",\"song\":\"s867\"},\"10335331\":{\"ids\":[\"10335331\"],\"title\":\"Echoes Beyond\",\"who\":\"大泽瑠璃乃\",\"file\":\"covers/card10335331.webp\",\"wiki\":\"index.html#gallery/s867\",\"song\":\"s867\"},\"10325371\":{\"ids\":[\"10325371\"],\"title\":\"今、過去、未来の三原色\",\"who\":\"村野沙耶香\",\"file\":\"covers/card10325371.webp\",\"wiki\":\"index.html#gallery/s883\",\"song\":\"s883\"},\"10335361\":{\"ids\":[\"10335361\"],\"title\":\"今、過去、未来の三原色\",\"who\":\"大泽瑠璃乃\",\"file\":\"covers/card10335361.webp\",\"wiki\":\"index.html#gallery/s883\",\"song\":\"s883\"},\"19315020\":{\"ids\":[\"19315020\"],\"title\":\"光の中で花咲いて\",\"who\":\"日野下花帆\",\"file\":\"covers/card19315020.webp\",\"wiki\":\"index.html#gallery/s891\",\"song\":\"s891\"},\"19315021\":{\"ids\":[\"19315021\"],\"title\":\"光の中で花咲いて\",\"who\":\"日野下花帆\",\"file\":\"covers/card19315021.webp\",\"wiki\":\"index.html#gallery/s891\",\"song\":\"s891\"}}</script>\n\n</template>".replaceAll("assets/crest.png",crest))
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

function loadArchive(){
const editorialText={"guide": "\u003cp class=\"edLead\">第一次来，不妨先选一首你听过的歌。哪怕只记得半个曲名，或者只记得唱歌的人，也够了。\u003c/p>\n\u003ch2>借一把吉他，走进莲之空\u003c/h2>\n\u003cp>先从\u003ca href=\"#s504\">《水彩世界》\u003c/a>开始吧。花帆还自称经纪人时，梢曾抱着吉他，请她从头跳一遍。往后再听这首歌，除了舞台上的两个人，也许你还会想起那间屋子，想起有个人要试着跟上另一个人的琴声。\u003c/p>\n\u003cp>曲目页里有一栏叫「歌与故事」。读完短短几行，可以有两种走法。想看看她们后来怎样把歌带上舞台，就去\u003ca href=\"#show/202304161\">新生入部纪念 Fes×LIVE\u003c/a>，翻一翻那天的歌单。想多坐一会儿，听听拿吉他的那个人当时怎样称呼花帆，就读\u003ca href=\"#names#guitar\">《从日野下同学，到花帆》里的吉他那一节\u003c/a>。\u003c/p>\n\u003cp>还没有追完故事的话，先留在曲目页也很好。按返回键，就能回到刚刚翻过的地方。\u003c/p>\n\u003ch2>想从头读，或只跟着一个人走\u003c/h2>\n\u003cp>打开\u003ca href=\"#chronicle\">莲之空年表\u003c/a>，从三位前辈毕业、沙知独自留在部室的那个春天读起。点段末的小数字可以查出处。切到\u003ca href=\"#chronicle/records\">查年表\u003c/a>，选「花帆」，能一路看到她从经纪人走到部长。想找一场配信聊到哪首歌，展开该月的日期记录。比如「103 期 4 月度」的演出，实际开演在 \u003ca href=\"#chronicle/2023-05\">5 月 1 日\u003c/a>，按演出日去五月找就好。\u003c/p>\n\u003ch2>我只认得一两个人\u003c/h2>\n\u003cp>大厅的「人物与小队」有两个入口。想知道她唱过什么，点\u003ca href=\"#members\">查参唱\u003c/a>。想认识她，就点\u003ca href=\"#profiles\">读人物志\u003c/a>，挑一个眼熟的名字。每个人都有一段不涉及后续剧情的介绍和一张可以放大的立绘。往下翻才是人物志。每一期各自折起，读到哪年，就打开哪年。\u003c/p>\n\u003cp>103、104、105 期是故事里的学年。同一时期的舞台上，站着好几届学生。拿\u003ca href=\"#profile/Z\">乙宗梢\u003c/a>和\u003ca href=\"#profile/K\">日野下花帆\u003c/a>来说，梢是 102 期生，花帆是 103 期生。到 103 期的春天，两个人在学校相遇，花帆叫她前辈。\u003c/p>\n\u003cp>用电脑读长文时，把鼠标停在人名上半秒，会浮出一张名片。点名片可以去看她的故事，单击人名则只突出这一个人。喜欢安静一点的版面，可以在「人物色」里关掉悬浮名片。手机上从人物目录进去也一样。\u003c/p>\n\u003ch2>我在找那一次演出\u003c/h2>\n\u003cp>记得日期，去翻\u003ca href=\"#fes\">Fes×LIVE 歌单\u003c/a>。记得唱片封面，去\u003ca href=\"#music\">音乐馆\u003c/a>。只记得有人在配信里说过这首歌，去\u003ca href=\"#archive/wm\">WM 歌曲考古\u003c/a>。WM 是 With×MEETS 的简称，大家聊起排练和写歌的事，有时已经离演出那天很远了。\u003c/p>\n\u003cp>譬如打开\u003ca href=\"#musicbox/g204301\">《花帆的音乐盒》里的《Snow halation》\u003c/a>，看 08:15 到 08:48 这一段。花帆聊着冬天的歌，忽然想起莲之空翻唱它时，梢前辈笑得有多开心。想知道她们是哪天唱的，还得翻回歌单。所以馆里把花帆讲述的日期、舞台的日期和唱片的发行日分开记了。\u003c/p>\n\u003ch2>想读一篇长一点的\u003c/h2>\n\u003cp>想读两个人怎样慢慢熟起来，选\u003ca href=\"#names\">《从日野下同学，到花帆》\u003c/a>。好奇花帆为什么执着于「开花」，选\u003ca href=\"#bloom\">《所有人都要绽放吗？》\u003c/a>。等你已经认识那几位毕业的前辈，可以找个空闲的晚上，读\u003ca href=\"#oracle\">《让前辈再一次站上舞台》\u003c/a>。这三篇都会走到毕业的日子。\u003c/p>\n\u003ch2>进馆时可以先做的两件事\u003c/h2>\n\u003cp>按键盘上的 \u003ckbd>/\u003c/kbd>，或点\u003ca href=\"#find\">全馆搜索\u003c/a>，用曲名、人名或人物志里的一句话查找资料。选好分类后，可以加上空格和另一个词，接着在这一类里找。想重新查遍全馆，点「全部馆藏」就好。打开「隐藏剧透」后，搜索结果会收起摘录和配图，人物档案也会跟着这个设置走。点进长读、曲目和演出记录，仍然可能遇见后面的情节。\u003c/p>\n\u003cp>看见彩色的小标签，点一下可以查\u003ca href=\"#principles\">这段话的来历\u003c/a>。原声播放只在整理者的本机资料库提供，公开页和离线分享版保留了出处与定位，歌词请到标注的原站阅读。阅读进度和显示偏好留在当前浏览器，换设备后不会自动带过去。\u003c/p>\n\u003cp>要是你记得的那一幕跟这里写的不太一样，欢迎把它\u003ca href=\"#contact\">指给我看\u003c/a>。有时只是一句台词前面，漏看了一个人。\u003c/p>", "principles": "\u003cp class=\"edLead\">「她什么时候开始叫她花帆？」如果只查一个名字，答案可能来得很快。再问一句「当时她在叫谁，旁边还有谁，后来又改过几次口」，就得回到那天，从前一句开始听了。\u003c/p>\n\u003ch2>先把这句话放回现场\u003c/h2>\n\u003cp>整理活动记录，我先找日文演出脚本。把说话人、前后的应答和画面指示分开看。讨论称呼时留下敬称与假名，讨论语气时尽量回听日语原声。只有文字的地方，不凭省略号替她决定当时的表情和停顿。\u003c/p>\n\u003cp>譬如 105 期第 12 话 Part 12，花帆问吟子，以后能不能联系。第 714 行用的是「連絡」。写成「联系」，意思已经够了。电话、消息、每天一次，都是这个词没有交代的事。再往下读到第 928 行，吟子说「私からも」。这时才知道，她也愿意主动联系。\u003ca href=\"#names#equal\">回到这段对话\u003c/a>。\u003c/p>\n\u003cp>称呼也要看是谁在叫。103 期第 1 话 Part 3 第 1027 行，梢说花帆帮了大忙，简直像社团的「マネージャーさん」。到了 Part 4 第 272 行，梢已经用这个称呼拜托她听新曲了。这里译作「经纪人」。再看一遍\u003ca href=\"#names#guitar\">吉他与舞步\u003c/a>，留意一下，从「像」到直接叫出口，中间隔了多久。\u003c/p>\n\u003ch2>五种标记，分别说明什么\u003c/h2>\n\u003cp>标签说明身边这条资料的依据。点一枚标签可回到本篇。一段文字里如果既有可查的情节，又有读者的理解，就会同时出现几种标记。\u003c/p>\n\u003cdiv class=\"edKey\">\n\u003csection>\u003ch3 data-key=\"direct\">原作确认\u003c/h3>\u003cp>能回到日文剧本、核听过的原声、官方唱片或公告，找到明说的事实。例如角色报出的曲名、唱片列出的演唱名义。唱片页的标签指发行资料，中文俗称由爱好者整理。\u003c/p>\u003c/section>\n\u003csection>\u003ch3 data-key=\"support\">资料佐证\u003c/h3>\u003cp>有卡片、访谈、演出记录或别处的叙述可以相互对照。譬如卡片里她说起写歌的心情，能帮我们理解那一段，整首歌的分工还要另查。\u003c/p>\u003c/section>\n\u003csection>\u003ch3 data-key=\"secondary\">间接资料\u003c/h3>\u003cp>这条信息经由别人的听写、字幕、译文、笔记或读后感传来。注明是哪一位记录的，尽可能附上原节目和原文的入口。\u003c/p>\u003c/section>\n\u003csection>\u003ch3 data-key=\"analysis\">个人考据\u003c/h3>\u003cp>把两个场景并读、琢磨一个用词、解释某幅画面，都是阅读者的工作。引用别人的观点会署名。馆内作者自己的理解也应当留给读者反驳的余地。\u003c/p>\u003c/section>\n\u003csection>\u003ch3 data-key=\"pending\">尚待核实\u003c/h3>\u003cp>缺少关键原文，几种说法还对不上，或只能查到目前最早的一次记录。待核的是那件具体的事。一首歌的作曲者暂时不清楚，也不妨碍我们确认她在哪一天唱过它。\u003c/p>\u003c/section>\n\u003c/div>\n\u003ch2>同一首歌，可能要查三次\u003c/h2>\n\u003cp>查\u003ca href=\"#s648\">《Special Thanks》\u003c/a>，问唱片由谁作词，就看唱片署名。问故事里的谁第一次独自写完一整首词，就对照活动记录和卡片语音。问她为什么偏偏要亲口道谢，才轮到我们回到前面的故事，把那些给予她勇气的人一个个找回来。\u003c/p>\n\u003cp>\u003ca href=\"#archive/authors\">剧情词曲作者\u003c/a>中，提出主意、提供关键词、改编、为某段补写几句，与独立完成一首歌分开记。\u003ca href=\"#archive/first\">初披露\u003c/a>也要分场合。第一次公开曲名、第一次听见片段、第一次在舞台上唱、第一次收进唱片，各有各的日子。剧本调用配乐，只能确认那一刻响起了这段音乐。\u003c/p>\n\u003ch2>原文缺席的时候\u003c/h2>\n\u003cp>\u003ca href=\"#archive/books\">莲 Note\u003c/a> 的官方刊载页能查到题名、日期和分节。若正文需会员且尚未核读，日文读者的笔记和中文译文就各写各的来处。同一段转述被引用多次，仍然只有一个来源。\u003c/p>\n\u003cp>剧场版人物补记依据画面与中文字幕整理，附正片时间。日语对白对照单独列出，用两套日语识别结果互相校对，再回看画面。卡片页的「日语转写」也来自录音，自动识别仍可能听错名字。只有重新听过相应片段，才另标「原声核听」。遇到要判断日文原词、口气或省略的主语时，仍要回听对应日语。没有核听的句子，不能拿中文转述当成角色的日文原话。\u003c/p>\n\u003cp>馆里保留必要的短引和中文意译。日文剧本定位从文件第一行起算，演出指示也占行号。配信与剧场版时间按所列版本计算，若片头长短不同，可以用前后的对话和场景寻找。\u003c/p>\n\u003ch2>发现一处错误以后\u003c/h2>\n\u003cp>欢迎把页面、具体句子、你看到的出处一起\u003ca href=\"#contact\">寄给馆主\u003c/a>。核对时会先看原话和上下文，再回查引用它的曲目、人物志和长读。影响人物归属、时间或结论的更正，会在\u003ca href=\"#archive/log\">更新日志\u003c/a>里说明改了什么。对同一句话仍有不同理解，也可以让两种读法并排留下来。\u003c/p>", "thanks": "\u003ch2>从一声「花帆さん」说起\u003c/h2>\n\u003cp>梢第一次叫「花帆さん」，你记得是哪一天吗？\u003c/p>\n\u003cp>读到\u003ca href=\"https://note.com/seinaru_inu/n/ncf4eeba67dc5\" target=\"_blank\" rel=\"noopener noreferrer\">成成　戌写梢的文章\u003c/a>，我跟着作者，按称呼的变化重温了两个人相处的日子。再往前听，才发觉早在欢迎花帆入部时，梢就已经这样叫过她。等演出结束，又叫回了「日野下さん」。\u003c/p>\n\u003cp>第一次叫出口，和从此习惯这么叫，原来可以隔着一段日子。谢谢成成　戌。后来写\u003ca href=\"#names\">《从日野下同学，到花帆》\u003c/a>，这两个问题便一直摆在一起。\u003c/p>\n\n\u003ch2>谢谢把那一天留给我们的人\u003c/h2>\n\u003cp>先要谢谢写下故事的人、替角色说话和唱歌的人，也谢谢写词、作曲、编曲，画下每张卡面，把每场演出送到我们眼前的大家。有时为了核对一句话，来回听好几遍，最后舍不得按停的，倒是说话前那一小口气。\u003c/p>\n\u003cp>要查一首歌收在哪张唱片里，可以翻\u003ca href=\"https://www.lovelive-anime.jp/hasunosora/music/cd/\" target=\"_blank\" rel=\"noopener noreferrer\">莲之空官方唱片目录\u003c/a>。想知道那个月大家是怎么走到舞台上的，还可以读\u003ca href=\"https://note.com/lovelive_hasu\" target=\"_blank\" rel=\"noopener noreferrer\">官方《蓮ノート》\u003c/a>。谢谢编辑们把演出和当时的故事写在一起。迟来几年的读者，也可以从那个月开始追。\u003c/p>\n\n\u003ch2>从一次故障读到三贤士\u003c/h2>\n\u003cp>要讲\u003ca href=\"#oracle\">世界观长读\u003c/a>从哪儿读起，得特别谢谢\u003cem>异兽UglyBill\u003c/em>。三篇文章各有一处，值得把原图和文字放在一起慢慢看。\u003c/p>\n\u003cul>\n\u003cli>\u003ca href=\"https://www.bilibili.com/opus/1081641175128997893/\" target=\"_blank\" rel=\"noopener noreferrer\">《关于Link-Like System》\u003c/a>把系统故障、演出时的流量和《flowers*》里的画面放在一起，问我们跟她们的时间究竟怎样相连。\u003c/li>\n\u003cli>\u003ca href=\"https://www.bilibili.com/opus/1085965416922087427/\" target=\"_blank\" rel=\"noopener noreferrer\">《LLS与新DR假药的拓展阅读》\u003c/a>沿着《奥德赛》、赫尔墨斯和炼金术的线索，追问这些设计借用了哪些古老的故事。\u003c/li>\n\u003cli>\u003ca href=\"https://www.bilibili.com/opus/1209559169637548099/\" target=\"_blank\" rel=\"noopener noreferrer\">《东方三博士与Oracle Étude之终极》\u003c/a>把三位前辈的特性名和贤士带来的礼物逐一对读。由礼物再想到各人的愿望，是作者很有意思的一步联想。\u003c/li>\n\u003c/ul>\n\u003cp>回到日文讨论，\u003ca href=\"https://note.com/nofear_339/n/n85ad4c89fdc0\" target=\"_blank\" rel=\"noopener noreferrer\">門津\u003c/a>提醒我们想一想，读活动记录时看见的事，换到配信里，屏幕那一边的人又知道多少？\u003ca href=\"https://note.com/mute_orca3493/n/n016e65ccd68b\" target=\"_blank\" rel=\"noopener noreferrer\">サトツ\u003c/a>把手机里的应用想成了一台观测装置。\u003ca href=\"https://note.com/citrus_nacl/n/n960f2435f244\" target=\"_blank\" rel=\"noopener noreferrer\">ちーくゎーさー\u003c/a>把一条条公告排到一起，让人看见字句之间极小的变化。谢谢几位让我在看过满天的星星之后，还记得低头去看一个助词。\u003c/p>\n\n\u003ch2>有人记得那场配信\u003c/h2>\n\u003cp>谁写了这首歌？有时得找一张卡的特训语音，有时得找半年前的一场闲聊。谢谢\u003ca href=\"https://note.com/fine_marten430/n/nf561126af117\" target=\"_blank\" rel=\"noopener noreferrer\">かにかまのナカマ\u003c/a>逐曲标出这些散落的线索，也谢谢在 meguangel 账号下留下\u003ca href=\"https://note.com/meguangel/n/nf118f1284f6b\" target=\"_blank\" rel=\"noopener noreferrer\">二月十九日配信听写\u003c/a>的记录者。写\u003ca href=\"#bloom\">《所有人都要绽放吗？》\u003c/a>时，靠着这份笔记，才得以细读花帆临近收尾的那几句话。\u003c/p>\n\u003cp>整理\u003ca href=\"#archive/books\">莲 Note 小说\u003c/a>时，读过\u003ca href=\"https://note.com/padi_lisk/n/nc048235ad67b\" target=\"_blank\" rel=\"noopener noreferrer\">ぱの字\u003c/a>和\u003ca href=\"https://note.com/toqsan/n/ne9f49a125d0c\" target=\"_blank\" rel=\"noopener noreferrer\">toqsan\u003c/a>写给 101 期的感想，也参考了异兽UglyBill 的中文翻译。谢谢你们愿意把读到的故事讲给别人听。馆里未能核读的会员正文，仍按读后记和中译分别注明。\u003c/p>\n\n\u003ch2>谢谢愿意把歌单写完的人\u003c/h2>\n\u003cp>演出散场了，还有人记得补上安可里的清唱。谢谢\u003ca href=\"https://llwiki.org/mediawiki/index.php?title=Fes%C3%97LIVE&amp;variant=zh-hans\" target=\"_blank\" rel=\"noopener noreferrer\">LLWiki\u003c/a>和\u003ca href=\"https://wikiwiki.jp/viphasu2/Fes%C3%97LIVE\" target=\"_blank\" rel=\"noopener noreferrer\">日文 Fes×LIVE 歌单\u003c/a>的编写者，也谢谢\u003ca href=\"https://zh.moegirl.org.cn/zh-cn/莲之空女学院学园偶像俱乐部/音乐列表\" target=\"_blank\" rel=\"noopener noreferrer\">萌娘百科音乐列表\u003c/a>、LL-Fans 和\u003ca href=\"https://wikiwiki.jp/llll_wiki/%EF%BC%BBOracle%20%C3%89tude%EF%BC%BD%E4%B9%99%E5%AE%97%E6%A2%A2\" target=\"_blank\" rel=\"noopener noreferrer\">日文 4L Wiki\u003c/a>的维护者。我们沿着这些记录，核对过曲名、发行版本，也找回了梢的卡片页末尾那条关于三贤士的注记。\u003c/p>\n\u003cp>谢谢 vertesan 维护\u003ca href=\"https://github.com/vertesan/link-like-diff\" target=\"_blank\" rel=\"noopener noreferrer\">游戏数据变更记录\u003c/a>，方便我们按编号核对卡片。也谢谢 coolguy5530 和 Hasunosora Archive 的贡献者，馆里的场次日期和演出服资料都用到了他们整理的目录。\u003c/p>\n\n\u003ch2>还有读到这里的你\u003c/h2>\n\u003cp>这里是 Morphesius 的个人档案馆，ChatGPT 参与资料整理、文字编写与排版。上面提到的作者各有自己的见解。馆里的取舍、推断和疏漏，由我负责。\u003c/p>\n\u003cp>如果你恰好记得更早的一声称呼，或发现有谁的名字被漏掉了，欢迎\u003ca href=\"#contact\">写信给我\u003c/a>。告诉我那是哪一话、哪一场，或是你第一次读到它的地方。也许我们又会一起把故事往前翻几页。\u003c/p>"};
window.archiveSections={
  guide:{title:'档案馆导览',en:'A FIRST VISIT',aliases:['新手','怎么用','入馆']},
  principles:{title:'考据与编纂原则',en:'EDITORIAL NOTES',aliases:['可信度','信源','资料标记','引用']},
  thanks:{title:'特别鸣谢',en:'ACKNOWLEDGEMENTS',aliases:['感谢','参考资料','致谢']},
  contact:{title:'纠错与联系',en:'CORRESPONDENCE',aliases:['勘误','邮箱','权利人','撤图','版权','反馈','投稿']}
}
const curatorEmail='Morphesiusmito@Gmail.com'
const mailTopics=[
  ['指出一处错误','我想更正的文字','建议怎么改','可核对的出处、行号或时间'],
  ['补充一份资料','资料名称和原始链接','它与这条记录的关系','愿意公开的署名（选填）'],
  ['署名或移除请求','涉及的图片、文字或其他内容','与该内容的关系及原始出处','希望怎样处理（更正署名、替换或移除等）']
]
function mailLink([subject,...questions]){
  const body=['馆主你好，','','页面标题或网址','',...questions.flatMap(q=>[q,''])].join('\r\n')
  return '<a href="mailto:'+curatorEmail+'?subject='+encodeURIComponent('【莲之空档案馆】'+subject)+'&amp;body='+encodeURIComponent(body)+'">'+subject+' ↗</a>'
}
editorialText.contact=
  '<p class="edLead">记得一句话，记不清它在哪一集，也欢迎写信来。告诉我当时谁在场、她们在做什么，或许就能一起找到那一幕。</p>'+
  '<div class="edMail"><small>写给馆主　·　Morphesius</small><div><a href="mailto:'+curatorEmail+'">'+curatorEmail+'</a><button type="button" data-copy>复制邮箱</button></div><span role="status"></span></div>'+
  '<h2>这封信，想聊些什么？</h2><div class="edTopics">'+mailTopics.map(mailLink).join('')+'</div>'+
  '<p>点上面的链接会在你的邮件应用里打开草稿，由你检查后发送。如果没有打开，可以复制邮箱自行写信。本站不收集表单，也不会代你发送邮件。</p>'+
  '<h2>怎样让我找到你看到的那一处</h2>'+
  '<p>请附上页面标题和出错的短句。曲目可以写歌名和版本，活动记录写学年、话数和 Part，配信写节目日期和大致时间。若有日文原文的出处，请一并附上。<a href="#principles">看看我是怎样核对资料的</a>。</p>'+
  '<p>补充考据时，可以告诉我你希望怎样署名。来信内容、邮箱及私人信息未经同意不会作为署名或引文公开。请勿寄送完整付费正文、音视频、证件或账号资料。</p>'+
  '<h2>关于素材与署名</h2>'+
  '<p>莲之空档案馆是由爱好者整理的非官方资料站，与企划及其权利方没有隶属关系。插画、标识、封面、台词等的权利归相应权利人所有。馆内的出处标注只说明资料来自哪里，不代表相关素材已获转载许可。</p>'+
  '<p>如有遗漏署名或不宜展示的内容，请告知所在页面、涉及的具体素材、你与作品的关系和希望的处理方式。馆主会核对来信，必要时先暂停展示，再更正署名、替换或移除。<a href="#thanks">查阅特别鸣谢与参考出处</a>。</p>'
window.renderEditorial=function(page,kit,route){
  const entries=Object.entries(window.archiveSections),current=window.archiveSections[route]
  const links=entries.map(([key,item])=>'<a href="#'+key+'"'+(key===route?' aria-current="page"':'')+'>'+item.title+'</a>').join('')
  const [next,to]=entries[(entries.findIndex(([k])=>route===k)+1)%entries.length]
  page.innerHTML='<header><button data-back>← 返回</button><a class="edHome" href="#lobby"><i></i>莲之空档案馆</a><button data-search>全馆搜索</button></header>'+
    '<div class="edWrap"><nav aria-label="关于档案馆">'+links+'</nav><article><small>'+current.en+'</small><h1>'+current.title+'</h1>'+
    editorialText[route]+'</article><footer><a href="#lobby">回到大厅</a><a href="#'+next+'">'+to.title+' →</a></footer></div>'
  for(const h of page.querySelectorAll('[data-key]'))h.dataset.evidence=h.dataset.key
  page.onclick=async e=>{
    const a=e.target.closest('a[href^="#"]')
    if(a&&!e.metaKey&&!e.shiftKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();kit.open(a.hash.slice(1));return}
    if(e.target.closest('[data-back]'))return kit.back()
    if(e.target.closest('[data-search]'))return kit.search()
    if(!e.target.closest('[data-copy]'))return
    const msg=page.querySelector('[role=status]'),address=page.querySelector('.edMail a')
    try{await navigator.clipboard.writeText(curatorEmail);msg.textContent='邮箱已复制。'}
    catch{
      const range=document.createRange()
      range.selectNodeContents(address)
      const selection=getSelection()
      selection.removeAllRanges();selection.addRange(range)
      msg.textContent='已选中邮箱地址，请手动复制。'
    }
  }
}

;
window.profilePeople={"K":{"id":"K","cn":"日野下花帆","name":"日野下花帆","short":"花帆","file":"covers/member01.png","kana":"ひのした かほ","roman":"Hinoshita Kaho","unit":"スリーズブーケ","year":"103 期","cv":"楡井希実","birthday":"5 月 22 日","height":"155 cm","hobby":"唱卡拉 OK、读书","skill":"不挑食、泡红茶","favorite":"朋友、运动、编故事、动物视频、苹果、金泽汉顿饭","intro":"花帆爱读故事，也爱自己编。一听说有好玩的事，她就想一头扎进去。她盼着有一天，自己也能像花儿一样，开得漂漂亮亮。","source":"https://www.lovelive-anime.jp/hasunosora/movie/member/01/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/movie/shared/img/member/01_visual.webp?v250410","refs":["https://www.lovelive-anime.jp/hasunosora/music/25/"],"head":31.6,"color":"#f8b500","ink":"#8d5400","night":"#ffca58","portrait":"covers/portrait01.webp"},"S":{"id":"S","cn":"村野沙耶香","name":"村野さやか","short":"沙耶香","file":"covers/member02.png","kana":"むらの さやか","roman":"Murano Sayaka","unit":"DOLLCHESTRA","year":"103 期","cv":"野中ここな","birthday":"1 月 13 日","height":"157 cm","hobby":"做便当，研究市售便当和车站便当","skill":"订好计划，再一步步去做","favorite":"待在练习室、调味海苔、泡得浓些的茶","intro":"从小练花样滑冰的沙耶香，连车站卖的便当也会认真研究。她总放心不下身边的人，偶尔自己却会迷糊得叫人忍俊不禁。","source":"https://www.lovelive-anime.jp/hasunosora/movie/member/02/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/movie/shared/img/member/02_visual.webp?v250410","refs":["https://www.lovelive-anime.jp/hasunosora/music/25/"],"head":28.2,"color":"#5383c3","ink":"#295b9b","night":"#93bdff","portrait":"covers/portrait02.webp"},"Z":{"id":"Z","cn":"乙宗梢","name":"乙宗梢","short":"梢","file":"covers/member03.png","kana":"おとむね こずえ","roman":"Otomune Kozue","unit":"スリーズブーケ","year":"102 期","cv":"花宮初奈","birthday":"6 月 15 日","height":"167 cm","hobby":"观星、欣赏音乐、做茶点","skill":"古典芭蕾、力量训练、不轻言放弃","favorite":"学园偶像、红茶、汤豆腐","intro":"梢生在音乐世家，喜欢学园偶像，也爱观星、做茶点。若问她擅长什么，她把「不放弃」和古典芭蕾、力量训练写在了一起。","source":"https://www.lovelive-anime.jp/hasunosora/movie/member/03/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/movie/shared/img/member/03_visual.webp?v240413","refs":["https://www.lovelive-anime.jp/hasunosora/music/25/","https://www.lovelive-anime.jp/hasunosora/103-105/member/graduate.html"],"head":19.8,"color":"#68be8d","ink":"#206946","night":"#8cd9af","portrait":"covers/portrait03.webp"},"T":{"id":"T","cn":"夕雾缀理","name":"夕霧綴理","short":"缀理","file":"covers/member04.png","kana":"ゆうぎり つづり","roman":"Yugiri Tsuzuri","unit":"DOLLCHESTRA","year":"102 期","cv":"佐々木琴子","birthday":"11 月 17 日","height":"171 cm","hobby":"看会动的东西、听别人说话","skill":"入睡快，快得很自豪","favorite":"和大家一起玩的游戏、巧克力蛋糕、まねっこドーブツ、关东煮","intro":"缀理说话有自己的节奏，连用词也常叫人意想不到。台上人人夸她是天才，台下她喜欢听别人讲话，自己一个人又容易寂寞。","source":"https://www.lovelive-anime.jp/hasunosora/movie/member/04/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/movie/shared/img/member/04_visual.webp?v240413","refs":["https://www.lovelive-anime.jp/hasunosora/music/25/"],"head":18,"color":"#ba2636","ink":"#a52032","night":"#ff929c","portrait":"covers/portrait04.webp"},"R":{"id":"R","cn":"大泽瑠璃乃","name":"大沢瑠璃乃","short":"瑠璃乃","file":"covers/member05.png","kana":"おおさわ るりの","roman":"Osawa Rurino","unit":"みらくらぱーく！","year":"103 期","cv":"菅 叶和","birthday":"8 月 31 日","height":"151 cm","hobby":"钓鱼、唱卡拉 OK、去棒球打击场、直播","skill":"什么事都能玩得开心","favorite":"夜里的秋千、公园、攀爬架、珍珠粉圆、琥珀糖","intro":"钓鱼、唱歌、夜里荡秋千，瑠璃乃总有办法玩得开心。她很在意身边的人，照顾着大家的心情，自己的电量也会一点点见底。","source":"https://www.lovelive-anime.jp/hasunosora/movie/member/05/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/movie/shared/img/member/05_visual.webp?v250410","refs":["https://www.lovelive-anime.jp/hasunosora/music/25/"],"head":33.6,"color":"#e7609e","ink":"#a52067","night":"#ff99c9","portrait":"covers/portrait05.webp"},"M":{"id":"M","cn":"藤岛慈","name":"藤島慈","short":"慈","file":"covers/member06.png","kana":"ふじしま めぐみ","roman":"Fujishima Megumi","unit":"みらくらぱーく！","year":"102 期","cv":"月音こな","birthday":"12 月 20 日","height":"160 cm","hobby":"直播、剪辑","skill":"画女孩子、做饰品、作词","favorite":"成为焦点、化妆、直播、细豆沙馅最中饼、葱花金枪鱼泥","intro":"慈从小就在镜头前工作，知道自己有多可爱。为了让大家看得入迷，连不起眼的剪辑她也肯下足功夫。轮到功课就另当别论了。","source":"https://www.lovelive-anime.jp/hasunosora/movie/member/06/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/movie/shared/img/member/06_visual.webp?v240413","refs":["https://www.lovelive-anime.jp/hasunosora/music/25/"],"head":27.6,"color":"#c8c2c6","ink":"#655563","night":"#e4dbe2","portrait":"covers/portrait06.webp"},"G":{"id":"G","cn":"百生吟子","name":"百生吟子","short":"吟子","file":"covers/member07.png","kana":"ももせ ぎんこ","roman":"Momose Ginko","unit":"スリーズブーケ","year":"104 期","cv":"櫻井陽菜","birthday":"10 月 20 日","height":"162 cm","hobby":"穿和服、探访神社寺院和咖啡馆","skill":"加贺刺绣、日本舞踊","favorite":"传统文化、昭和歌谣、咖啡、和果子、稻荷寿司","intro":"吟子家在金泽经营加贺刺绣工坊。她会刺绣，也会跳日本舞。想跟她聊上几句，昭和老歌、和服和街角的咖啡馆都是好话头。","source":"https://www.lovelive-anime.jp/hasunosora/movie/member/07/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/movie/shared/img/member/07_visual.webp?v250410","refs":["https://www.lovelive-anime.jp/hasunosora/music/25/","https://www.lovelive-anime.jp/hasunosora/member/07/"],"head":22.6,"color":"#a2d7dd","ink":"#286575","night":"#a2d7dd","portrait":"covers/portrait07.webp"},"U":{"id":"U","cn":"徒町小铃","name":"徒町小鈴","short":"小铃","file":"covers/member08.png","kana":"かちまち こすず","roman":"Kachimachi Kosuzu","unit":"DOLLCHESTRA","year":"104 期","cv":"葉山風花","birthday":"2 月 28 日","height":"152 cm","hobby":"收集文具、挑战新事物","skill":"发现别人的长处","favorite":"文具、毛绒玩具、马口铁徽章、波子汽水糖","intro":"小铃很会发现别人的长处，说起自己却偶尔会没底气。失败了怎么办？给自己喊一声「ちぇすとー！」，再去试一回。","source":"https://www.lovelive-anime.jp/hasunosora/movie/member/08/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/movie/shared/img/member/08_visual.webp?v250410","refs":["https://www.lovelive-anime.jp/hasunosora/music/25/","https://www.lovelive-anime.jp/hasunosora/member/08/"],"head":39.5,"color":"#fad764","ink":"#7a5e00","night":"#ffe587","portrait":"covers/portrait08.webp"},"H":{"id":"H","cn":"安养寺姬芽","name":"安養寺姫芽","short":"姬芽","file":"covers/member09.png","kana":"あんようじ ひめ","roman":"Anyoji Hime","unit":"みらくらぱーく！","year":"104 期","cv":"来栖りん","birthday":"9 月 24 日","height":"160 cm","hobby":"玩游戏、向别人推荐游戏","skill":"游戏、视频直播、吃东西快","favorite":"游戏、みらくらぱーく！、又甜又可爱的东西","intro":"姬芽爱打游戏，也做直播。要论起有什么值得推荐给全世界，除了游戏，就是みらくらぱーく！遇到劲敌，她反倒想好好较量一场。","source":"https://www.lovelive-anime.jp/hasunosora/movie/member/09/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/movie/shared/img/member/09_visual.webp?v250410","refs":["https://www.lovelive-anime.jp/hasunosora/music/25/","https://www.lovelive-anime.jp/hasunosora/member/09/"],"head":17,"color":"#9d8de2","ink":"#6747a3","night":"#c5b3ff","portrait":"covers/portrait09.webp"},"C":{"id":"C","cn":"塞拉斯·柳田·利林菲尔德","name":"セラス 柳田 リリエンフェルト","short":"塞拉斯","file":"covers/member10.png","kana":"セラス やなぎだ リリエンフェルト","roman":"Ceras Yanagida Lilienfeld","unit":"Edel Note","unit106":"DOLLCHESTRA","year":"105 期","cv":"三宅美羽","birthday":"6 月 26 日","height":"153 cm","hobby":"看恐怖电影、拉小提琴","skill":"模仿、打发时间、作曲","favorite":"有人陪自己玩、学园偶像活动、芭菲、饺子、焦糖味的东西","intro":"塞拉斯爱撒娇，喜欢有人陪。她会拉小提琴，也爱看恐怖片。平时说话做事总有些出人意料，认真起来却一点也不含糊。","source":"https://www.lovelive-anime.jp/hasunosora/movie/member/10/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/movie/shared/img/member/10_visual.webp","refs":["https://www.lovelive-anime.jp/hasunosora/103-105/story/105th/","https://www.lovelive-anime.jp/hasunosora/music/cd/?p=01_5238","https://www.lovelive-anime.jp/hasunosora/member/10/"],"head":34.6,"color":"#f56455","ink":"#ae3c26","night":"#ff9e89","portrait":"covers/portrait10.webp"},"I":{"id":"I","cn":"桂城泉","name":"桂城泉","short":"泉","file":"covers/member11.png","kana":"かつらぎ いずみ","roman":"Katsuragi Izumi","unit":"Edel Note","unit106":"誰ソ彼ノ燐光","year":"105 期","cv":"進藤あまね","birthday":"12 月 1 日","height":"170 cm","hobby":"运动、观察人","skill":"各类运动，尤其是短跑","favorite":"各种活动、购物、戏剧、意大利菜、汉堡、牛肉饭","intro":"泉擅长短跑，也喜欢观察别人。许多事交到她手里都能做得很漂亮。至于究竟是什么能让自己心头一热，她还在找答案。","source":"https://www.lovelive-anime.jp/hasunosora/movie/member/11/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/movie/shared/img/member/11_visual.webp","refs":["https://www.lovelive-anime.jp/hasunosora/103-105/story/105th/","https://www.lovelive-anime.jp/hasunosora/music/cd/?p=01_5238","https://www.lovelive-anime.jp/hasunosora/member/11/"],"head":16.8,"color":"#1ebecd","ink":"#006870","night":"#62d4df","portrait":"covers/portrait11.webp"},"A":{"id":"A","cn":"锦上マイカ","name":"錦上マイカ","short":"マイカ","file":"covers/member12.png","kana":"きんじょう マイカ","roman":"Kinjo Maika","unit":"スリーズブーケ","year":"106 期","cv":"星宮じゅりあ","birthday":"8 月 19 日","height":"158 cm","hobby":"读书、看电影","skill":"吉他、长跑","favorite":"","intro":"マイカ会弹吉他，也擅长长跑。她说话直，认定的事很难叫她改口。即使不知该说些什么，看见别人犯难，她也肯伸手帮忙。","source":"https://www.lovelive-anime.jp/hasunosora/member/12/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/shared/img/member/12_visual.webp","refs":[],"head":19.3,"color":"#ff9900","ink":"#a44700","night":"#ffb26b","portrait":"covers/portrait12.webp"},"B":{"id":"B","cn":"令泽葵","name":"令沢葵","short":"葵","file":"covers/member13.png","kana":"れいさわ あおい","roman":"Reisawa Aoi","unit":"みらくらぱーく！","year":"106 期","cv":"朝陽花菜","birthday":"11 月 7 日","height":"152 cm","hobby":"弹钢琴、收集学园偶像的视频","skill":"说话快、跟谁都能交上朋友","favorite":"","intro":"一聊起莲之空的学园偶像，葵的语速就快得停不下来。她在前辈面前很会撒娇，也总记得回过头，替好友マイカ解围。","source":"https://www.lovelive-anime.jp/hasunosora/member/13/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/shared/img/member/13_visual.webp","refs":[],"head":23.8,"color":"#eefbc3","ink":"#596921","night":"#e3f6a6","portrait":"covers/portrait13.webp"},"N":{"id":"N","cn":"紫轮みおん","name":"紫輪みおん","short":"みおん","file":"covers/member14.png","kana":"しのわ みおん","roman":"Shinowa Mion","unit":"","year":"106 期","cv":"湯浅かなえ","birthday":"1 月 27 日","height":"156 cm","hobby":"给人惊喜、为此耐心做准备","skill":"魔术、华丽的演出设计","favorite":"","intro":"みおん最爱看魔术，也爱给别人惊喜。偶尔捉弄人挨了训，她连对方生气的反应都要仔细琢磨，好让下一次的惊喜更有趣。","source":"https://www.lovelive-anime.jp/hasunosora/member/14/","imageUrl":"https://www.lovelive-anime.jp/hasunosora/shared/img/member/14_visual.webp","refs":[],"head":17.2,"color":"#6461bf","ink":"#4541a5","night":"#adadff","portrait":"covers/portrait14.webp"}};
window.profileStories={"Z":{"title":"前辈也有第一天","lead":"梢说「我来教你」的时候，常常已经替你从头想到尾了。若有一天她也刚好学到这里，接下来那一步，该由谁先迈呢？","scenes":[{"term":103,"title":"把手机借给我一下","ja":"これは得意になる途中なの！","zh":"我正一步一步把它变成拿手好戏呢！","text":"花帆想学用配信软件。梢先问，可不可以让我泡壶茶？等她把手机借到手，讲解才开了个头，就只剩下一声拖长的「呃……」。缀理说了句大实话，梢有点不擅长对付机器。梢赶紧纠正她。\n\n「途中」，半道上。只要把时间往后挪一挪，今天的笨拙也可以说得这样神气。拌嘴的工夫，缀理已经替花帆注册好了。梢道了谢，清清嗓子，接着讲。后来她承认，自己匆匆定下演出日期，没顾上听花帆在怕什么。原来当个好前辈，她也才学到半道。","refs":["10300202:591-872","10300305:326-398"],"with":["K","T"],"locator":"10300202:771"},{"term":104,"title":"花帆替她补上的半句话","ja":"もちろん、怖かったわ。","zh":"当然，我也害怕过呀。","text":"吟子舍不得老东西变样，更怕一经自己的手，便糟蹋了别人传下来的心意。梢讲起乙宗家的音乐传统。照旧路走下去，哪会有今天的自己呢？她选了学园偶像。吟子听完，倒觉得这样堂堂正正的梢，果然跟自己不一样。\n\n幸好花帆也在。她把梢省去的犹豫、家里的反对，一件件补了回来。吟子这才问得出口，您不怕吗？梢答「もちろん」。她说得这样理所当然，仿佛害怕才是每回动身前都会有的事。听到这里，吟子终于有了和前辈一样的地方。","refs":["10400408:147-297","10400408:312-460","10400408:532-565"],"with":["G","K"],"locator":"10400408:445"},{"term":105,"title":"来借一点勇气","ja":"半分は、あなたたちに会えたら勇気をもらえると思って、やってきたのよ。","zh":"我这趟来，有一半是想着，见到你们就能得到一点勇气。","text":"梢也来交自己的心愿了。她和大学的朋友们一起看了 Starring Bloom 的转播，大家都想参加下一场。说起这事，梢还反省了一下，自己夸学妹是不是夸得太起劲了。\n\n等大家忙着看寄来的留言，她叫了声花帆。大学里的第一场大演出就在眼前，她有点害怕。「半分は」把这趟来意悄悄分成两半。刚才大家看见的是她手里带来的那一半。还有一半，得从这里带回去。花帆说起最近忙得不得了，每一天都好开心。这个回答，大概就够梢带在身边了。","refs":["10500912:574-669","10500912:1052-1183","10500912:1200-1276"],"with":["K"],"locator":"10500912:1142"}],"film":{"title":"说到一半，换了个词","text":"花帆回头时，梢已经把祝贺的话说出了口。可她停下来想了想，又郑重地向花帆道谢。\n\n只说恭喜，像是梢站在台下，看学妹终于办成了一件大事。可刚才在聚光灯下和花帆一起跳舞的，明明也有她自己。让已经毕业的人再回来当一次学园偶像，这份礼物，梢刚刚亲自收到了。\n\n下午被问起搭档，梢也说起花帆会输，会受挫，会泄气。可每次重新振作起来，花帆的笑容就更亮一些。唯独マイカ最想听的那个答案，为什么站在那么多人面前还能笑得这么好看，梢留给她自己去找。说起花帆是自己永远的搭档，她倒一点儿也没打算谦让。","with":["K","A","G"],"times":[["18:19","19:16"],["32:26","34:46"]],"reading":{"text":"改口说谢谢以后，梢把两个时节挨在了一起。花帆想让笑容「花咲く」，开出花来。梢紧接着说，她的努力终于「実を結んだ」，结了果。果实是什么呢？梢把手放在自己胸前，说她们终于也能回到这个舞台了。","source":"正片 18:19–18:46、33:51–34:11 · 日语对白由两套本机模型转写，对照画面摘读。","url":"","evidence":["support","analysis"]}}},"T":{"title":"一个人站着，算不算","lead":"缀理说起自己最喜欢的东西，有时会先说一句让人摸不着头脑的话。请多等她一会儿。她找下一个词的时候，还要看看你有没有在听。","scenes":[{"term":103,"title":"请你别生气，听我说","ja":"ボクはスクールアイドルになれない。","zh":"我当不成学园偶像。","text":"缀理请沙耶香先别生气，接着把「我会努力的」连说了两次。她要努力做的，是把一句话讲明白。站在台上受尽称赞，她依旧一个人。偏偏她心里最美的那门艺术，得由一群还不完美的人一起做成。\n\n沙耶香听完，干脆地答，没听懂。第一次看前辈独自表演，她才觉得自己兴许还能再努力一次，怎么能说那个人当不成学园偶像？缀理的「なれない」终于松了口，变成「なりたい」。从当不成，到我想当，中间站着当年台下那个看见她的人。","refs":["10300404:255-384","10300404:453-527","10300404:623-753"],"with":["S"],"locator":"10300404:318"},{"term":104,"title":"说完谢谢以后","ja":"この3年間でボクは、夢だったスクールアイドルになれたよ。","zh":"这三年里，我当上了做梦都想当的学园偶像哦。","text":"缀理终于亲口说了「なれた」。那个一直说自己当不成的人，如今用过去时说，愿望已经实现了。说到谢谢大家，她又把同一群人叫了两遍。先是「让我成为学园偶像的大家」，然后是「和我一起做学园偶像的大家」。\n\n换了个说法，舍不得的东西便清楚了。她最想要的已经得到，偏偏今后再也不能像今天这样，天天和这些人待在一处。缀理说，以后会靠自己好好努力。轮到沙耶香开口，深吸一口气，响亮地宣布，最想一直和你在一起的人，当然是我。","refs":["10400807:1316-1412","10400807:1543-1636"],"with":["S"],"locator":"10400807:1344"},{"term":105,"title":"关东煮店也有屋檐","ja":"かけがえのないものは、増えるばかりだよ。減ることなんてない。","zh":"无可替代的东西只会越来越多。不会少的。","text":"缀理讲起大学附近的关东煮店。她常去吃，碰上店里忙，顺手帮了忙，后来就在那里打工。沙耶香一听便懂了，难怪有一天起，前辈再也没来问她，一个人能做点什么简单的饭菜。\n\n缀理把大学和小店都叫作鸟笼。觉得寂寞的时候，可以去人家的屋檐下坐坐。小铃忍不住问，大学跟莲之空，您更……问到一半就收了回去。缀理接住了那个没问完的比较，答她「増えるばかり」。瞧，说起新认识的人，她连旧朋友咽下去的半句话也听得见。","refs":["10501203:618-756","10501203:1033-1113","10501203:1237-1300"],"with":["S","U"],"locator":"10501203:1281"}],"film":{"title":"等沙耶香回来再吃","text":"便当吃到一半，沙耶香被叫去疏导人群。缀理得等她回来，才许接着吃。监督这件大事的人选也有了，小铃自己举的手。\n\n要是只看摄影组拍到的画面，倒真容易以为这一桌最需要人照看的就是缀理。等沙耶香一走，先说出另外两个人哪里变了的，却也是缀理。沙耶香已经肯大方承认，自己就是想给她喂饭。曾经总要沙耶香撑一把的小铃，如今能接下交过来的事了。\n\n葵还想听她聊聊沙耶香。缀理说，那得讲好久。刚才连一顿午饭的工夫都没用完，她就已经讲到了两个人。","with":["S","U"],"times":[["22:41","25:35"],["27:36","28:10"]],"reading":{"text":"缀理说到两个后辈时，把「支える」说了两遍。支撑人的那个名字，先是沙耶香，后来换成了小铃。她让两个人在一句话里交换了一次位置。说这话的当口，小铃还留在原地。倒是沙耶香，已经可以放心地走了。","source":"正片 25:05–25:26 · 日语对白由两套本机模型转写，对照画面摘读。","url":"","evidence":["support","analysis"]}}},"M":{"title":"让我来演这一回","lead":"慈很会抢镜头。要猜她下一刻打算做什么，倒可以顺着她的视线，看看镜头旁边还站着谁。","scenes":[{"term":103,"title":"今天由你们独占我","ja":"めぐちゃんは等身大のまんまで、じゅうぶんかわいくて、かっこいいんだ、ってこと！","zh":"小慈做原原本本的自己，就已经够可爱、够帅气啦！","text":"同伴还没赶到，慈独自上了台。前排穿绿裙子的那位，你是不是想问我怎么这么可爱？没问？没关系，我来回答！逗得大家都举起手，她又暗自发愁，这么撑下去，能撑上几十分钟吗。\n\n她索性把事情从头讲了一遍。早上的视频太火，温泉旅馆订房的人一下子多了起来，伙伴们都在帮忙。她也讲了自己伤停一年，回来有多心急。开场夸自己可爱，收尾还是夸自己可爱。只是这回多了个「等身大」。台下的人已经听她把自己这一年来的着急也讲完了。","refs":["10301108:826-910","10301108:995-1093","10301108:1138-1239"],"with":["R"],"locator":"10301108:1226"},{"term":104,"title":"你毕业的第二天","ja":"あんたが卒業した翌日だって、笑顔で配信してやるからね！","zh":"就算是你毕业的第二天，我也照样笑着开配信给你看！","text":"慈想起小时候说好的事。等妈妈做出最漂亮的首饰，她要戴着它，让全世界为自己着迷。如今她觉得妈妈为了自己放下了梦想，便想，换我放下一回呢？梢听到这里，提起慈受伤那年。慈为了成全她们而松开的手，她至今还记着。\n\n慈气势汹汹地发誓，往后再难过也要笑着配信。偏偏挑了个「あんたが卒業した翌日」，你毕业的第二天。梢提醒她，到那时你自己也毕业了啊。同一天的离别，慈头一个想到的，竟是看着梢走。","refs":["10400908:92-114","10400908:529-617","10400908:782-817","10400908:936-978","10400908:1335-1436"],"with":["Z","T"],"locator":"10400908:1418"},{"term":105,"title":"偶尔也演一回公主","ja":"たまにはお姫様役も悪くないかな、なんて。","zh":"偶尔演回公主，好像也不坏嘛。说说而已啦。","text":"瑠璃乃看着新歌底下的留言，终于肯夸自己一句，我可真厉害。慈说，自己这一回光顾着被人救了。她给这个位置取了个漂亮的名字，公主。句尾还轻轻添了个「なんて」，像要把真心话往玩笑里藏一藏。\n\n姬芽偏来拆台。她讲起瑠璃乃受挫的那一夜，慈急得想把什么都替她做了，又怕重蹈覆辙，最后把追上去的事托给姬芽。慈在旁边先喊「姫芽ちゃん」，拦不住了，干脆扯开嗓子喊「姫芽ぇ！」\n\n公主可真不好演。她得忍住追出去的冲动，相信不在一起的这一年里，那两个人也已经有了自己的默契。","refs":["10501009:183-307","10501009:321-389","10501009:415-486"],"with":["R","H"],"locator":"10501009:307"}],"film":{"title":"问她怕不怕的那个人","text":"沙知一上台，专挑慈初次直播时那副老练架势来学。慈恨不得立刻把人从台上变没。管钟一响，脚下的机关还真开了。瑠璃乃跟着起哄，慈索性连解散小队这样的话都喊了出来。等瑠璃乃问她是不是真的，她又笑了。真舍得分开，自己还跑这么远回来见她做什么？\n\n散场以后，轮到一个不肯上台的孩子问她。灯那么亮，底下那么多双眼睛看着，难道不会怕吗？这次慈答得比刚才还快。怕呀。マイカ等着听她后来怎么克服的，慈却说，哪怕是现在，也还是会怕。\n\n她想起瑠璃乃朝自己伸手的样子。有这个人一起，想上台玩的心情就能比害怕多一点点。舞台上的慈能把人逗得笑成一片。留在幕布后面的这个回答，我倒很庆幸マイカ也听见了。","with":["R","H","A"],"times":[["34:47","37:30"],["39:09","41:05"]],"reading":{"text":"マイカ问起「克服」的时候，话里已经替慈设想好了一个结局。慈却说，到现在她也没能克服。听到最后，变了大小的是「楽しい」，是跟朋友一起站上去的那份快乐。听她这么说，倒觉得，哪怕下次上台前又害怕了，也不必怪自己退步。","source":"正片 40:07–40:56 · 日语对白由两套本机模型转写，对照画面摘读。","url":"","evidence":["support","analysis"]}}},"S":{"title":"沙耶香明天做什么","lead":"沙耶香很少会被「明天做什么」难住。冰场有练习，社团里有事，身边还有几个让人放心不下的朋友。要是明天恰巧空出来了呢？","scenes":[{"term":103,"title":"只剩一张特等席","ja":"ほかに、席はありません。","zh":"没有别的座位了。","text":"滑完一场，沙耶香拿起话筒，先郑重地替姐妹俩谢过观众。讲着讲着，听众只剩下一个。她问缀理，到底怎样任性才算正确？花滑也喜欢，学园偶像也喜欢，现在就请你出来，和我一起演！等缀理真来了，她倒小声嘀咕了一句，啊，原来真在呀。\n\n缀理只想好好看她发光。沙耶香便请她坐特等席。身旁，可以吗？「ほかに」后面这一停，像是认真清点了一遍。没有别的座位了。她要把那束从观众席投来的目光，连同它的主人，一起请到冰上来。","refs":["10300606:265-319","10300606:445-465","10300606:535-666","10300606:764-864","10300606:958-971"],"with":["T"],"locator":"10300606:864"},{"term":104,"title":"把所有人都算进去","ja":"すべての人の期待に応える、そういうわたしになります。","zh":"我要成为那样的我，能回应所有人的期待。","text":"梢邀沙耶香当下一任部长。沙耶香一直没给答复，心里已经有了个人选。要让大家看见梦想，领头的那个人得有个大大的梦。她去问了花帆。花帆接下了，顺势开出一个条件。既然你肯把自己办不到的事托给我，我办不到的事，也全都交给你，好不好？沙耶香反倒愣了一下。咦，可以这样吗？\n\n瑠璃乃在后头托着，花帆在前面领路，沙耶香想好了自己要站的地方。她先数了姐姐和缀理，话音稍停，再开口，变成「すべての人」。她答应朋友的事，转眼间成了对世上每一个人的许诺。","refs":["10401313:2016-2213","10401313:2327-2420","10401313:2453-2553"],"with":["K","R","T"],"locator":"10401313:2553"},{"term":105,"title":"明天不用叫小铃起床","ja":"それじゃあ……明日は何をしようかな。","zh":"那么……明天干点什么好呢？","text":"沙耶香曾对泉说，要是再没有人期待自己，她竟想不出继续滑冰、继续做学园偶像的理由。这样大的难题，后来落到了一份便当上。她照例盘算明早的事，忽然记起，便当说好交给小铃了。连叫人起床也省了。\n\n「何をしようかな」。明天还有那么多空白，她可以慢慢挑。偏在这时，小铃找上门来。即便那份努力从来没人要求过，她也想好好夸一夸前辈。沙耶香后来试着挑了一件自己想学的事，磨炼喜剧天分。小铃头一个跳起来反对。多好，明天终于有件事，可以由着自己喜欢，哪怕后辈不赞成。","refs":["10500706:516-594","10500709:273-280","10500709:404-547","10500709:858-991","10500709:1195-1301"],"with":["I","U"],"locator":"10500709:427"}],"film":{"title":"她特意折回来了一趟","text":"小铃接手广播，沙耶香出门去疏导人流。事情都安排好了，有人打趣她是不是趁机躲镜头，她偏又折了回来。\n\n隔了一年才有机会再给缀理喂饭。跑现场、登台演出，还有眼前这一盒便当，她哪样都舍不得放弃。这几句话，值得已经忙成这样的沙耶香专程回来讲一遍。缀理听了很高兴。这个总能列出一长串待办事项的人，终于也肯把自己的私心堂堂正正列进去。\n\n到了夜里，沙耶香还在担心，当学姐的自己够不够格做榜样。瑠璃乃倒记得很清楚。看见沙耶香比以前还要拼，自己怎么好意思掉队。","with":["T","U","R"],"times":[["22:41","25:33"],["1:00:15","1:01:03"]],"reading":{"text":"沙耶香连说几次「も」，把现场运营、演出、照顾缀理学姐一件件数过去。镜头里那张密密麻麻的表，恰好在她数到一半时出现。大概很难在表上找到给学姐喂饭的那一行。可是听沙耶香把三件事说得一样郑重，我又觉得，怎么会没有呢？","source":"正片 24:14–24:42 · 日语对白由两套本机模型转写，对照画面摘读。","url":"","evidence":["support","analysis"]}}},"G":{"title":"把旧衣料分给九个人","lead":"百生吟子会悄悄打量两个人站在一起的样子。她要知道衣服落在谁身上，和谁一起跳舞，才好决定下一针往哪儿走。","scenes":[{"term":104,"title":"还要再拆吗","ja":"この初代の伝統の衣装、もっとバラバラにしてもいいかな。","zh":"初代留下的这身演出服，我可以把它再拆散些吗？","text":"箱子还没打开，吟子已经在担心，自己才入部多久，哪有资格把手伸进初代的衣袖里。后来在金泽的博物馆里，她对着艺乐部的老照片，告诉花帆和梢，小时候在街坊家里听人聊往事有多开心。轮到自己伸手改动那些人珍惜的东西，她怕一碰就给弄脏了。\n\n所以我懂沙耶香听见「もっと」时那一惊。都这样了，还要再拆？吟子想用旧料子做九身新衣，连缀理和小铃并肩跳舞好不好看都想到了。她终于敢说，除了大家的心意，自己的那一份也想缝进去。","refs":["10400402:1571-1681","10400408:102-283","10400409:140-384"],"with":["K","Z","S","T","U"],"locator":"10400409:184"},{"term":105,"title":"忘了那场祭典的孩子","ja":"形を変えても、いつか名前を変えても、遺したいんだ。","zh":"哪怕换个样子，哪天连名字也换了，我还是想把它传下去。","text":"祖母提起十年前金泽全城帮忙办的一场祭典。吟子这才想起，自己就是从那时开始喜欢上金泽的传统。可她居然把那场祭典忘了。如今轮到她当执行委员长。大家忙了这么久才办起来的 Bloom Days，再过十年，会不会也没人记得？\n\n一年前花帆劝她换个样子留下来，用的是「残す」。这回剧本给吟子的同一个读音写了「遺す」。读到这里，我想到那个忘了祭典的小女孩。连最初的缘由都能忘掉，喜欢这座城的心情，倒一直跟着她长到了今天。","refs":["10500606:1293-1294","10500607:155-250","10500607:446-589","10400408:190-207","10500607:935-1031"],"with":["K"],"locator":"10500607:572"}],"film":{"title":"白天那句话，到晚上才说完","text":"看见花帆和梢在人群里互相簪花，吟子站得远远的。两位学姐有整整两年，自己跟梢只有一年。マイカ问，梢学姐会在乎差这一年吗？吟子也知道不会。她说，今天不太想留下太快乐的回忆。至于为什么，她没再往下讲。\n\n花帆跑来把她牵走了。梢听过她写的歌，花帆记得她为了这场庆典跑遍金泽。两朵花一左一右戴在头上，刚才还想躲开的吟子，正好站到了合影中间。\n\n直到后夜祭，花帆把下一年的俱乐部交给她，吟子才讲出白天那句话的缘由。她多想把今天过成一个普通得转头就能忘掉的日子。偏偏今天这么开心。以后每想起一次有多开心，就又要想起一次有多舍不得。\n\n学姐们也被她惹哭了。等乱成一团的圆阵终于安静下来，吟子抬起头，把大家的声音重新接在了一起。","with":["Z","K","A"],"times":[["29:52","32:25"],["1:06:53","1:09:59"]],"reading":{"text":"吟子把「平常」说了两遍。先想要「いつもの一日」，平平常常的一天，紧接着又埋怨「いつも通り」，怎么还是跟平常一样。花帆抱着器材四处跑，开幕差点赶不上，光是把这些麻烦事数一遍，就知道她舍不得的日子，原来天天都这么过。白天说不想留下太快乐的回忆，到这里才知道她得舍下多少个平常日子。","source":"正片 30:30–30:41、1:07:45–1:08:39 · 日语对白由两套本机模型转写，对照画面摘读。","url":"","evidence":["support","analysis"]}}},"U":{"title":"徒町的下一次","lead":"一紧张，徒町小铃会把自己的姓叫得格外响亮。哪怕是说自己要搞砸了，也常常说得像在举手报名。","scenes":[{"term":104,"title":"拍不完的电影","ja":"これは終わってない、失敗しただけ。","zh":"这事还没完呢，只是失败了一回。","text":"开拍前吟子有点紧张，小铃安慰她，放心，出错的会是徒町！那时还赶着要在雨前拍完。到了夜里十点多，沙耶香发着高烧向她道歉，小铃想起大家拍电影时那么高兴的脸，急得求缀理想想办法。\n\n缀理只问，失败了，下一步怎么办？小铃念着念着，给失败添了个「だけ」。听上去像是把事情说小了。可这句话前面她还在哭，怕电影就这么结束。能把失败说成一件已经发生过的事，她才有下一步可想。紧跟着她又说了一遍，大家一起做过的事，还没完。","refs":["10400506:194-312","10400507:100-288","10400507:602-724","10400507:778-885"],"with":["G","S","T"],"locator":"10400507:876"},{"term":105,"title":"把前辈的话接长一点","ja":"成功すれば、相手と分かち合える。","zh":"成功了，就能和对方一起分享呀。","text":"小铃怕自己再失败一次，又要伤了广实。沙耶香承认，替谁做点什么，总有可能把那个人也牵连进来。接着她问小铃，假如我能办到，你真心觉得，换我去做比较好吗？\n\n轮到小铃去找广实，她说，最喜欢的前辈讲过这样一句话。我翻回去找，沙耶香讲到失败时用的是「相手を」，会把对方卷进来。到了小铃嘴里，后面又长出半句「相手と」，和对方一起。她又添了一句，我们一起成功吧。广实说想当学园偶像，这回说要在背后推她一把的人，是小铃。","refs":["10500408:495-555","10500408:698-778","10500408:1447-1625"],"with":["S"],"locator":"10500408:1571"}],"film":{"title":"徒町来监督","text":"小铃说要拼上一生把今天的工作做好。姬芽靠着椅背，提醒她和吟子，先得让自己玩得开心。小铃立刻把玩得开心也算进了要拼上一生去做的事里。\n\n到了活动总部，摊位区堵住了，失物也送来了。沙耶香要去疏导人群，广播找人的事便交到小铃手上。小铃还给自己揽了件额外的差事。缀理得等沙耶香回来才许接着吃饭，这件事也由徒町监督。\n\n我喜欢看缀理在这时候说起她的变化。原来让前辈放心地走出门去，自己留下来把事情接住，也算得上是小铃的一次成功。","with":["S","T"],"times":[["15:20","16:14"],["23:55","25:35"]],"reading":{"text":"姬芽请两个人先享受今天，小铃听进去了。她把句尾的「頑張る」换成「楽しむ」，从努力变成享受，前面的「人生をかけて」却原封不动留着。姬芽还靠在椅背上，小铃已经站起来，笑眯眯地朝前挥了一拳。","source":"正片 15:30–15:50 · 日语对白由两套本机模型转写，对照画面摘读。","url":"","evidence":["support","analysis"]}}},"H":{"title":"对面得有个人","lead":"安养寺姬芽说起自己喜欢的游戏，尾音总会多绕一小圈。小心听着，说不定下一句，她已经把你也算进人数里了。","scenes":[{"term":104,"title":"做便当也算对战","ja":"……アタシが好きなものは、“対人戦”なんです。","zh":"……我喜欢的呀，是和人对战。","text":"打游戏时想着学园偶像，练习时惦记游戏。姬芽为了这两样喜欢犯难，到后来，竟能一口气向慈数出十样，连午睡和做便当也算进去了。等瑠璃乃再问她，喜欢的怎么又只剩一样了？她答，对战。\n\n要是只听「対人戦」最后那个「戦」，实在很难把便当算进去。听姬芽自己说一遍，吉他想跟人合奏，钓鱼想约人同去，便当也要做给谁吃。十样喜欢里，总有一个位置得留给另一个人。有时是屏幕那头的玩家，有时是眼前的慈和瑠璃乃。","refs":["10400602:552-632","10400605:997-1093","10400608:793-908"],"with":["M","R"],"locator":"10400608:817"},{"term":105,"title":"第一格，先看见对手","ja":"対人戦だったら、相手の人だって努力してるわけですから。","zh":"跟人对战的话，对面那个人也有在努力呀。","text":"花帆一枪也打不中，小铃连怎么倒下的都不知道。姬芽听得正满意。她要请两人接待来试玩的客人，先得让她们亲身体会，原来刚刚做不到的事，现在会了。她还做了张表，转动镜头让对手出现在视野里，就值得单列一格。\n\n讲到胜负，姬芽说了句「相手の人だって」。那个「也」字，连素未谋面的对手花在练习上的时间，都替人家算进去了。胜负总得有人输，快乐可不能也只分给一半的人。花帆听懂了，跟学跳舞一样，得一个动作一个动作地学。","refs":["10500203:229-405","10500203:463-551","10500203:567-632"],"with":["K","U"],"locator":"10500203:485"}],"film":{"title":"第二场还要靠你呀","text":"姬芽在才艺舞台上给了个满分。哪位参赛者这么厉害？台上的慈刚刚还在闹着要解散小队，转眼已经和瑠璃乃抱成一团。姬芽一边敲钟，自己也赶紧往两个人中间扑。\n\n幕布落下来，瑠璃乃直挺挺地倒了。姬芽立即喊人拿纸箱。等瑠璃乃缩进箱子，隔着纸板提起那个约定，说自己倒下的时候姬芽会扶住她，姬芽才愣了一下。\n\n留给她感动的时间实在不多。纸箱开始往外挪了，她得赶快把搭档追回来。今天还有第二场呀。","with":["R","M"],"times":[["36:30","37:30"],["37:31","39:08"]],"reading":{"text":"姬芽的两只手把这场戏讲得好明白。听见瑠璃乃说起那个约定，她把手握在胸前，四周一下子亮起了星星。等她喊出「まだ」，提醒学姐后面还有一场，星星又全没了。原来答应前辈要接住她，连把一个会自己走路的纸箱拦回来也算在内。","source":"正片 38:25–38:48 · 日语对白由两套本机模型转写，对照画面摘读。","url":"","evidence":["support","analysis"]}}},"C":{"title":"说一声「一起」","lead":"塞拉斯很会把自己的糗事讲出大事件的气势。故事讲到最要紧的地方，她又会忽然换回一句很短、很孩子气的请求。","scenes":[{"term":104,"title":"公主殿下的条件","ja":"……今度は一緒じゃないと、やだ。","zh":"……这次你不陪我，我就不干。","text":"七岁那年，电视台来采访想当小提琴家的塞拉斯。大人一围上来，她紧张得厉害，小提琴拉得一塌糊涂。更叫人难堪的是，后来大家看了电视，跟她说话都变得小心翼翼。如今又要接受采访，小铃出了个好主意，叫上吟子，要出丑就三个人一起出个大的！\n\n塞拉斯这才说，「一緒なら」，有人陪的话，我想我能行。等泉提醒她，文化祭当天记者还会来，话就变成了「一緒じゃないと」。这回她敢开条件了。泉连应两声好，末了还奉送一声，公主殿下。","refs":["10401104:125-256","10401104:277-474","10401104:909-994"],"with":["G","U","I"],"locator":"10401104:986"},{"term":105,"title":"给某个地方的某个人","ja":"どこかの誰かのための瑞蓮祭を、これからもわたしは、続けるよ。","zh":"为了不知在什么地方的某个人，我今后还会把瑞莲祭办下去。","text":"海莉替她把明年都想好了。把泉前辈也叫来，大家一起在瑞河做学园偶像。这样的邀请，塞拉斯等过多久呢？还是中学生时，她想赶在学校消失以前，以瑞河选手的身份去一次 Love Live！如今听见海莉说「一起」，她却谢过对方，决定留在莲之空。\n\n「どこかの誰か」，地方说不清，人也叫不上名字。可只要想到此刻也许正有个孩子在担心，明天社团还在不在，她就认得那孩子。轮到她拜托海莉了。瑞河交给你，真有了难处，无论我在世界哪里都会赶过来。","refs":["10401105:1550-1618","10500810:2123-2253","10500810:2275-2350","10500810:2446-2529"],"with":["I"],"locator":"10500810:2348"}],"film":{"title":"历史要从哪里写起","text":"开幕演出刚结束，塞拉斯已经替将来写这一天的人想好了，得专门配上插图。泉提醒她，能不能载入史册，还得看接下来表现得怎么样。塞拉斯却觉得，最了不起的事情已经发生了。她让泉看看身边。\n\n刚才一起登台的十一人里，有已经毕业的人，有转过学来的人，还有从前站在赛场另一头的人。对塞拉斯来说，光是这群人今天能站在一起，就值得好好画下来。\n\n等到医务室里，泉又逗她，连前搭档的称呼也用上了。塞拉斯这回不谈遥远的将来，只把日子圈得很小。至少今天，她们两个还在一起，还是 Edel Note。","with":["I","K"],"times":[["12:48","14:36"],["16:06","17:23"],["42:30","43:57"]],"reading":{"text":"我总觉得塞拉斯把最要紧的两个字留在了句尾。说过「今日は」，说过「まだ」，又说了小队的名字，她才在最后补上「私たち」，我们。镜头里，泉那只手还高高地举着，戏演得正起劲。再过几秒，她就握住了塞拉斯的手。","source":"正片 43:06–43:33 · 日语对白由两套本机模型转写，对照画面摘读。","url":"","evidence":["support","analysis"]}}},"I":{"title":"雨中的两次自我介绍","lead":"桂城泉很擅长把一场谈话变成戏剧。她递给对方一个好问题，自己往旁边一让。等你听得入迷，才发觉她自己的事还没说上几句。","scenes":[{"term":104,"title":"我也喜欢","ja":"私もね、好きなのさ。あなたのように夢を追いかけるひとが。","zh":"我呀，也喜欢。喜欢像你这样追着梦想跑的人。","text":"冬日傍晚，东京一所学校门前的雨一时半会儿停不了。那个从长野赶来的女孩子说，为了替瑞河招人，自己大概已经跑了三百所学校，一个人也还没请动。泉问，干吗这么拼？听完答案，就问，要不要我去你们学校？\n\n交换名字时，泉说「私も」，我也喜欢。塞拉斯喜欢的是瑞河的学园偶像部。泉把喜欢的对象留到句号后面，才让人听见，她喜欢的正是站在面前这个四处碰壁的人。至于泉自己想追什么梦，她把问题递了回去。塞拉斯，你肯为自己的梦押上什么？","refs":["10401101:92-250","10401101:265-377","10401101:383-503"],"with":["C"],"locator":"10401101:464"},{"term":105,"title":"隔着一场雨说完的话","ja":"あなたがくれた、私の夢だ。","zh":"是你送给我的，我的梦。","text":"春日的排练室里，从前一起演戏的前辈真替泉高兴，泉终于找到了只属于自己的梦。泉却说，已经不只属于我了。这个梦啊——\n\n画面一暗。剧本让塞拉斯重新出现，右手拿着伞。眼前是秋雨里的瑞河女子旧校门。泉叫了一声塞拉斯，这才把刚才那句话接完。「あなたがくれた」和「私の」挨得那么近。有人把梦送到她手里，她终于能认领它，说我想做学园偶像。\n\n后来她说，等到明年，想在莲之空试试做独自登台的学园偶像。她还请大家看着她。哪怕会接连绊倒，也想让当初她看着追梦的那些人，看看她拼命往前走的样子。","refs":["10500809:444-518","10500809:536-614","10500809:1638-1737","10500809:1815-1919"],"with":["C","S","K","R"],"locator":"10500809:601"}],"film":{"title":"说到最后，她也伸出了手","text":"教室里，マイカ把摄像机合上了。接下来她想替自己问一句，莲之空女学院学园偶像俱乐部到底是怎样的一群人？\n\n泉说起一群爱管闲事的好人。当年决赛一路比到加赛，在她看来，那些人明明只要袖手旁观就能赢，却偏要跑来管对手的事，帮塞拉斯把梦做完。泉自己也变了。从前一心要做完美的骑士，如今倒会跟公主撒娇了。\n\n听到这里，泉讲的都是莲之空为她们做过的事。说到如果真想改变，大家都会欢迎你，她朝マイカ伸出手来。等到这个镜头，我才发觉，眼前这位忙着替人形容莲之空的姑娘，已经亲自来管闲事了。","with":["C","A"],"times":[["43:03","43:57"],["44:03","46:20"]],"reading":{"text":"留意泉嘴里的「她们」。劝マイカ离远一点时，莲之空还是「彼女たち」。等她要说欢迎了，先把俱乐部的全称念过一遍，接着换成「私たち」，我们。教室的远景里，两个人离得那么远。下一眼，泉伸过来的手已经近在面前。","source":"正片 45:52–46:16 · 日语对白由两套本机模型转写，对照画面摘读。","url":"","evidence":["support","analysis"]}}},"R":{"title":"给名字留个位置","lead":"瑠璃乃有一块看不见的电池。遇上喜欢的人，想讲的笑话越多，电量掉得越快。听她替朋友起绰号，就知道她有多舍不得省这点电。","scenes":[{"term":103,"title":"问了两遍，才问到心里那件事","ja":"……ルリがいても、迷惑じゃ、ない？","zh":"……就算我也在，不会给你们……添麻烦吧？","text":"别人逗她开心一回，瑠璃乃总想照数还一回。还着还着，电池见底了，大家又得分神来照看她。这样一算，岂不是别人少开心了一点？\n\n她先问，我也能当学园偶像吗？沙耶香、缀理、梢轮流答了，她还得再问一回。前一句问自己做不做得到，后一句问「ルリがいても」，就算多我一个，你们还开心吗？花帆当即说，我想和瑠璃乃一起做学园偶像。她总算松了口气，道了谢，又蹦出一句英语，「あいむふぁいん、さんきゅー！」","refs":["10300904:941-1017","10300904:1042-1083","10300906:1141-1256","10300906:1277-1331"],"with":["K","S","T","Z"],"locator":"10300906:1293"},{"term":104,"title":"偶尔就好，偶尔！","ja":"ーーじゃあ、ひめっち！","zh":"那就叫你……小姬芽！","text":"瑠璃乃给姬芽下了战书。真打起游戏来，她又老实招供，尴尬，费电，输了还好不甘心。可姬芽在游戏里绝不放水，她也想拿出同样的认真，把原来怕伤和气没说的话说出来。她也有想做的事。全都做会很辛苦，还是想跟姬芽一起做。\n\n姬芽答应奉陪几十场、几百场，瑠璃乃慌忙喊，偶尔就好，偶尔！怕后辈又以为她在客气，一急，把「姫芽ちゃん」改成了「ひめっち」。她有点难为情地解释，这是当上伙伴的证明。姬芽给这个新称呼颁了个 MVP。","refs":["10400308:150-187","10400308:529-629","10400308:718-851","10400308:1553-1646","10400308:1670-1738"],"with":["H"],"locator":"10400308:1646"},{"term":105,"title":"你把谁给漏了","ja":"そこに、姫芽もいなくちゃだめだからね。","zh":"那里头，也一定得有你呀，姬芽。","text":"隔了一年，瑠璃乃忽然喊了声「姫芽」。可以这么叫你吗？这回是搭档的证明。姬芽惊得叫了一声，瑠璃乃赶紧试着把剪掉的尾巴接回去，「姫芽……っち？」\n\n临近毕业，姬芽立志要把瑠璃乃和慈两人的故事，变成莲之空永远的神话。瑠璃乃听完，先给她加油，才提醒她少算了一个人。留心这两声「も」。当年在花帆面前，「いても」问的是，即便我在场也没关系吗？现在「姫芽も」把搭档的名字也添了进去。姬芽想讲下去的那个故事，缺了讲故事的人可不行。","refs":["10500311:425-514","10500311:542-669","10501211:831-914","10501211:954-1032","10501211:1044-1166"],"with":["H","M","K"],"locator":"10501211:1139"}],"film":{"title":"把最后一首也数进去","text":"第一场才艺表演一结束，瑠璃乃刚庆祝完就倒下了。等人抬来纸箱，她躲在里面，倒还记得提醒姬芽，两个人有过约定，自己撑不住的时候，姬芽就来接住她。姬芽听得正感动，纸箱已经悄悄挪了起来。\n\n夜里三个人在天台上，望着还亮着灯的校园。说到终于走到这里了，最先把「结束」说出口的是瑠璃乃。过了几秒，也是她自己把话收了回去。还漏算了一首呢。\n\n到了樱树下，瑠璃乃又忙着叮嘱伙伴们，刚才的 Fes×LIVE 可别把电量用光啦。白天躲进纸箱里的人，晚上还惦记着替大家留一点电，好给一直在幕后忙碌的人也唱一首。","with":["H","K","S"],"times":[["37:31","39:08"],["1:03:43","1:04:04"],["1:06:20","1:06:34"]],"reading":{"text":"我很喜欢瑠璃乃把「終わり」改成「あと一曲」时的那几秒。她闭了一下眼睛，再睁开来。「还有一首」和「只剩一首」，数目是一样的。听她把「なっちゃった」接在后面，我忽然觉得，这两种心情她大概都有。","source":"正片 1:03:43–1:04:03 · 日语对白由两套本机模型转写，对照画面摘读。","url":"","evidence":["support","analysis"]}}},"K":{"title":"那本书还剩几页","lead":"花帆喜欢讲故事。听她说话的时候，我常常想，她会在什么地方舍得写下「完」这个字呢？","scenes":[{"term":103,"title":"一个字的岔路","ja":"今も本を読むのは好き。けど。","zh":"我现在也喜欢读书。可是。","text":"巴士还没到校，花帆就把自己介绍成了一本新故事的主人公。第一位听众沙耶香迟疑了一下，想问两个人从前有没有见过。连对方叫什么都还不知道，花帆就已经急着翻页了。\n\n到了夏天，瑠璃乃想一个人待着。花帆说我懂，我小时候也常一个人读书。她把「けど」单独留在句末。可是，只有书看的日子，我不想再过了呀。她以为翻过这一页，瑠璃乃想去的地方会跟自己一样。瑠璃乃轻轻接过她那个「嫌」字，说自己更怕的是给别人添麻烦。两个人刚刚用上同一个字，故事就分岔了。","refs":["10300101:27-98","10300905:99-179"],"with":["R","S"],"locator":"10300905:129"},{"term":104,"title":"越读越薄的那一边","ja":"読んでないページがどんどん減って、終わりに近づく。","zh":"没读的页数越来越少，离结尾就越来越近了。","text":"相册是她亲手做的，说起最后一页，她却用了「読んでない」。一不留神，做书的人成了舍不得把书读完的人。那种感觉，翻过一本喜欢的书就懂。右手捏着的纸越来越薄，读得越快，越想赶快停下来。\n\n这回在听的人是瑠璃乃。花帆说，自己想把前面的空隙都填一填，好多匀出几页白纸。结果从头读起，心里倒更痛了。又过了几天，她才想出了空白页的用处。跟前辈约好，等你们回到舞台的那一天，我们再拍一张。原来要留的那张照片，得等相册送出之后才能拍。","refs":["10401306:680-849","10401309:986-1043"],"with":["R","Z"],"locator":"10401306:759"},{"term":105,"title":"结尾多坐了一个人","ja":"あたしたちの物語は、バスに始まってバスに終わる！","zh":"我们的故事从巴士开始，就在巴士上收尾！","text":"毕业那天，花帆想出了一个首尾严丝合缝的结局。沙耶香听完就发现了漏洞。入学那天的巴士上，跟瑠璃乃有什么关系？\n\n花帆立即抗议，跟瑠璃乃也坐过车呀！瑠璃乃一听，难道是我跑掉，你们来追我的那回？那算什么感人的回忆啦！\n\n翻回第一话，花帆讲的是「あたしの新しい物語」，我的新故事。如今原句中间多了「たち」。为了把这个复数说圆，她得从另一个夏天把一趟车也记进来。更好玩的是，车都还没上，那位被她郑重写进结局的朋友，已经在大声抗议这个写法了。","refs":["10501213:1052-1128","10300101:27-98","10300905:147-211"],"with":["S","R"],"locator":"10501213:1075"}],"film":{"title":"她没能答应的那件事","text":"这一天，花帆派出去的差事实在不少。上山时有人肯帮忙扛音响，开幕以后干脆又请人家做一天摄影。她说什么人都可以参加，连刚见面的孩子也真的就这样走了进来。\n\n傍晚，轮到那个孩子向她讨一件事了。マイカ背着一个睡着的小女孩，问花帆，往后要是一直跟着学姐看，是不是也能想起该怎么笑。花帆很想陪她慢慢找。偏偏她能留在这所学校的时间，只剩下几个小时。\n\n花帆迟了好一会儿才说出自己今天毕业。她抱住マイカ，连孩子也一块儿搂了进去。还有俱乐部的大家呀，还有今天在这里的人呀。后来满校园跑着找这两位小摄影师的时候，吟子甚至没等她开口。我想，花帆说到「大家」的时候，心里大概就有这样一幅景象。","with":["A","G","B"],"times":[["08:18","10:39"],["20:33","21:55"],["48:21","51:32"],["56:36","58:24"]],"reading":{"text":"マイカ说了两次「見ていれば」，如果一直看着你。花帆想了一会儿，答话里也有一个「看」，只是换成了「見ていたい」，我想一直看下去。刚刚还追着花帆背影的孩子，原来也是花帆想一直看下去的人。说到想看她开花，镜头落到樱花枝头，开满了花的那一枝上，还挤着几颗花苞。","source":"正片 50:13–50:42 · 日语对白由两套本机模型转写，对照画面摘读。","url":"","evidence":["support","analysis"]}}},"A":{"title":"「还」字以后","lead":"マイカ说话很直。要听懂她的心思，有时候得等上一会儿，等她把句号后面那个词也说完。","scenes":[{"term":106,"title":"一次还没说完的入学感想","ja":"特になんにもないって。まだ……。","zh":"都说了，没什么特别的感觉。还没有……","text":"进校门时，她一个人把学校的全名念了一遍。今天起，这里就是我的学校了。好朋友飞奔过来，问她当上莲之空第 106 期学生的感想。偏偏这时候，她说没什么。\n\n「まだ」本来可以搁在句子前头。留到最后才说，葵就捡着了这点破绽。还没有，那就是有所期待喽？マイカ哼了一声。再问她要不要去看学园偶像俱乐部，她的回答却很快。去。去看看日野下花帆待过的地方。说到感想还拿不准，说到接下来要往哪里走，一个动词已经够了。","refs":["10501291:96-241","10501291:268-363"],"with":["B","K"],"note":"这段入学场景收在 105 期第 12 话的尾声，葵在对白中明说是 106 期。","locator":"10501291:205"}],"film":{"title":"把摄像机合上以后","text":"入学以前，锦上マイカ就到过一次莲之空。葵在巴士上举起手机，想替毕业相册里一张笑脸都没有的朋友补一张。マイカ侧过脸，嫌笑起来浪费表情肌。\n\n当上临时摄影师以后，她跟着葵跑了好些地方。先问缀理，花帆想走，后来为什么又回来了？再问梢，为什么花帆在那么多人面前也笑得出来？问到慈，终于问出了怕不怕。坐到泉面前，她索性把摄像机合上。这个问题是她自己想问的。\n\n傍晚，遇见一个走失的小女孩，マイカ却肯拿手指把自己的嘴角往上推，白费了好大一番力气。等孩子在她背上睡着了，她才对花帆讲起自己小时候也曾经站在舞台上，握着麦克风笑得很开心。后来有一阵实在太难过，只想把笑容暂时放一放。等想找回来时，连笑本身都变得可怕了。电影只让我们看了那束灯光下的背影。究竟发生过什么，她没有再往下讲。\n\n她想跟着花帆，看看能不能把笑容找回来。可是今天花帆就要毕业了。到了晚上，听说吟子她们为了找到自己和葵跑遍了校园，マイカ的嘴角轻轻动了一下。这回没有人举着手机请她笑一个。","with":["B","K","I","G"],"times":[["02:26","06:36"],["26:46","28:10"],["32:26","34:46"],["39:09","41:05"],["44:03","46:20"],["46:23","51:32"],["56:36","58:16"]],"reading":{"text":"マイカ开口用的是「捨てた」，说自己把笑容扔了。讲到当时的打算，却变成了「手放した」，只是想暂时松开手。花帆听完，把最先那个词还给她，连说两次「捨ててないよ」。原来在マイカ自己讲的故事里，早就留着一点想把笑容接回来的心思。","source":"正片 48:30–49:44 · 日语对白由两套本机模型转写，对照画面摘读。","url":"","evidence":["support","analysis"]}}},"B":{"title":"快嘴也听得见小声的话","lead":"葵说话有多快，认识她的人一听就知道。她听别人说话有多仔细，得等两个人聊上几句才知道。","scenes":[{"term":106,"title":"先替你高兴一会儿","ja":"ってことは期待はしてるんだ？","zh":"这么说，你还是有点期待的嘛？","text":"葵远远喊着マイカ的名字冲过来。是不是走迷了，早知道还是一起过来比较好吧，成为光荣的莲之空第 106 期学生有何感想？几个问题挤在一块儿。好友先回答了一个她压根没问的。葵，靠得太近啦。\n\n可マイカ说完没什么感觉，末了轻轻添的半句，葵听见了。她把「期待」拎出来，后面跟了个「は」。别的感想都可以暂且没有，期待总还是有一点的吧？她给朋友留的这点余地没维持多久。听见对方说要去看社团，她立刻又凑了上来。短短一场戏，朋友已经第二次嫌她近了。","refs":["10501291:131-241","10501291:268-363"],"with":["A"],"note":"按场景中说出的学年归入 106 期。原剧本位于 105 期第 12 话尾声。","locator":"10501291:223"}],"film":{"title":"两个人分一副耳机","text":"葵为了今天做了多少准备，听她在巴士上讲起莲之空的来历，就能猜到一半。另一半，等花帆想送她们晚上的票才知道。葵早就弄到了最前排的座位。\n\n白天拿到摄像机，她恨不得一口气把四支小队全讲给マイカ听。等朋友自己查起了 Edel Note 在哪里，葵却说还有别处想逛，把摄像机递过去，给两个人分开走找了个理由。\n\n好容易等到 Fes×LIVE 开场。坐在前排挥荧光棒的是刚才走失的小女孩和妈妈。葵和マイカ坐在场馆外面，一人戴着一边耳机，凑在一起看手机。朋友还在为让出两张票的事道歉，葵早就知道，她怎么可能看着那个孩子哭着回家呢。\n\n走到花门下，マイカ又停下来跟她说谢谢。葵这才听明白，原来谢的是自己把她带来了这里。最好的朋友也喜欢上了自己最喜欢的东西。听葵说起这件事的语气，我觉得她大概真会把今天算作一次大成功。","with":["A","K"],"times":[["02:26","06:36"],["20:33","21:55"],["41:05","41:50"],["52:24","55:58"]],"reading":{"text":"葵一句话里有三个「好き」。先是自己的所爱，再是自己喜欢的朋友，最后，这个朋友也喜欢上了自己所爱的东西。说这话时，她伸手把マイカ揽到身边。早晨在巴士上，她还举着手机追着拍。到了这里，两张脸自己就挨进了同一个画面。","source":"正片 55:08–55:55 · 日语对白由两套本机模型转写，对照画面摘读。","url":"","evidence":["support","analysis"]}}},"N":{"title":"掌声响起之前","lead":"要把一瞬间的惊喜变给别人看，得先花多久准备？みおん给自己填的兴趣栏里，恰好藏着半个答案。","scenes":[{"term":106,"title":"再来一次自我介绍","ja":"じゃ、改めて自己紹介！","zh":"那，就重新自我介绍一次！","text":"天才魔术师报完姓名，声称看她的背影就能记住她。接着，介绍自己的那个人忽然转过头。咦？只说这些还不够？\n\n我喜欢「改めて」。这短短一场独白，被她演成了两次见面。头一回她登台，要把所有人震住。第二回她听见了台下的疑问，于是肯多交代一点自己。最喜欢的是那些声势浩大的演出，因为那样最能让大家大吃一惊。\n\n官网的兴趣栏也有个挺妙的并列。前半说她喜欢惊喜，后半是「地道な準備」，一点一点、老老实实地准备。看完这段开场白，我倒很想知道，哪怕台下一个人还没来，她是不是已经把观众要插嘴的地方，也悄悄练习了很多遍。","refs":[],"with":[],"note":"本节读的是 106 期新成员亮相时的自我介绍。短引依日文听写，未独立核听；兴趣栏据官网。文中的观众是她在独白中设想的听众。","sources":[["106 期新成员亮相直播 · 官方","https://www.youtube.com/watch?v=DfOHPrvaCCs"],["自我介绍日文听写 · 4L Wiki","https://wikiwiki.jp/llll_wiki/%E8%93%AE%E3%83%8E%E7%A9%BA%E5%A5%B3%E5%AD%A6%E9%99%A2/%E7%B4%AB%E8%BC%AA%E3%81%BF%E3%81%8A%E3%82%93"],["兴趣栏 · 角色官网","https://www.lovelive-anime.jp/hasunosora/member/14/"]]}]}};
// Profiles live in the same history as the archive. Keep essay state by entry.
;(()=>{
  const roster=window.profilePeople, books=window.profileStories
  const order='ZTMKSRGUHCIABN'.split('')
  const reading={K:[['bloom','所有人都要绽放吗？'],['names','从日野下同学，到花帆']],Z:[['names','从日野下同学，到花帆'],['oracle','让前辈再一次站上舞台']],T:[['oracle','让前辈再一次站上舞台']],M:[['oracle','让前辈再一次站上舞台']],R:[['bloom#bouquet','瑠璃乃的木吉他']],G:[['names#pause','吟子的请求']],S:[['bloom#answer','沙耶香的追问']]}
  const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
  const url=(href,text)=>'<a href="'+e(href)+'" target="_blank" rel="noopener noreferrer">'+e(text)+' ↗</a>'
  const nav=(route,text)=>'<a href="#'+route+'">'+e(text)+'</a>'
  const tone=m=>'--tone:'+m.color+';--ink:'+m.ink+';--night:'+m.night+';--head:'+m.head
  const portrait=m=>'<img src="'+m.portrait+'" alt="'+e(m.cn)+'　官方立绘" decoding="async">'
  const unit=m=>m.unit||'小队未标明'
  function top(m){
    return '<div class="pfTop"><button data-pf="back">←　返回</button>'+
      '<a class="pfBrand" href="#lobby"><i></i>莲之空档案馆</a>'+
      '<nav>'+(m?nav('profiles','人物目录'):nav('members','成员与小队'))+
      '<button data-pf="search" aria-label="全馆搜索">搜索</button></nav></div>'
  }
  function directory(){
    return top()+'<div class="pfInner"><header class="pfTitle"><div><small>蓮ノ空　／　人物志</small><h1>人物档案</h1></div>'+
      '<p>从她说过的一句话，读她和身边的人。<br>初识不含剧透，成长篇按期展开。</p></header>'+
      '<div class="pfGrid">'+order.map(id=>{
        const m=roster[id]
        return '<a class="pfEntry" href="#profile/'+id+'" style="'+tone(m)+'"><span class="pfWindow">'+
          portrait(m)+'<small>'+m.year+'</small></span><span class="pfEntryText"><b>'+e(m.cn)+'</b><span>'+
          e(unit(m))+'</span><em>'+e(books[id].title)+'　→</em></span></a>'
      }).join('')+'</div><footer>人物资料与立绘取自莲之空官方成员页。小队按初登场时的资料列出。点进人物，可查日文出处。</footer></div>'
  }
  function label(ref){
    const [code,lines]=ref.split(':')
    return code.slice(0,3)+' 期 · '+(+code.slice(3,6))+' 话 · '+(code.endsWith('91')?'尾声':'Part '+(+code.slice(-2)))+'　L'+lines.replace('-','–')
  }
  function scene(c,m){
    const peers=c.with.map(k=>nav('profile/'+k,roster[k].cn+' →')).join('')
    const links=(c.sources||[]).map(([name,href])=>url(href,name)).join('')
    return '<div class="pfProse"><h3>'+e(c.title)+'</h3>'+
      '<blockquote><span lang="ja">'+e(c.ja)+'</span><p>'+e(c.zh)+'</p><cite>'+
      e(c.speaker||m.cn)+'　·　'+(c.locator?label(c.locator):'新成员自我介绍 · 日文听写')+'</cite></blockquote>'+
      window.evidenceTags([c.locator?'direct':'secondary','analysis'])+
      c.text.split(/\n+/).map(p=>'<p>'+e(p)+'</p>').join('')+
      (c.note?'<p class="pfNote">'+e(c.note)+'</p>':'')+
      (peers?'<div class="pfLinks"><b>同读</b>'+peers+'</div>':'')+
      '<div class="pfSources">'+(c.refs.length?'<b>日文活动记录</b>'+c.refs.map(r=>'<span title="story_main_'+e(r.split(':')[0])+'.txt">'+e(label(r))+'</span>').join(''):'<b>资料来源</b>'+links)+'</div></div>'
  }
  function filmNote(c){
    return '<div class="pfProse"><h3>'+e(c.title)+'</h3>'+
      window.evidenceTags(['secondary','analysis'])+'<small>情节据画面和中文字幕整理。下方单列日语对白对照。</small>'+
      c.text.split(/\n+/).map(p=>'<p>'+e(p)+'</p>').join('')+
      '<section class="pfNote"><b>日语对白对照</b>　'+window.evidenceTags(c.reading.evidence)+
      '<p>'+e(c.reading.text)+'</p><small>'+e(c.reading.source)+'</small></section>'+
      '<div class="pfLinks"><b>同读</b>'+c.with.map(k=>nav('profile/'+k,roster[k].cn+' →')).join('')+'</div>'+
      '<div class="pfSources"><b>剧场版《Bloom Garden Party》 · 正片时间</b>'+
      c.times.map(([a,b])=>'<span>'+e(a)+' – '+e(b)+'</span>').join('')+'</div></div>'
  }
  function portraitPage(m,shield){
    const story=books[m.id]
    const film=story.film?'<details class="pfFilm" data-term="film"><summary><b>剧场版</b><span>Bloom Garden Party</span></summary>'+
      (shield?'':filmNote(story.film))+'</details>':''
    const beforeEntry=story.scenes[0].term===106
    const facts=[['声优',m.cv],['生日',m.birthday],['身高',m.height],['兴趣',m.hobby],['特长',m.skill],['喜欢',m.favorite]]
    const readMore=(reading[m.id]||[]).map(([route,name])=>nav(route,name+' →')).join('')
    const reference=[url(m.source,'人物资料'),url(m.imageUrl,'立绘原图'),...m.refs.filter(h=>h!==m.source).map((h,i)=>url(h,h.includes('/member/')?'官方成员资料':h.includes('/story/')?'剧情介绍':'小队资料'))]
    return top(m)+'<div class="pfInner pfPerson"><div class="pfHero" style="'+tone(m)+'">'+
      '<button class="pfArt" type="button" data-pf="picture" aria-label="放大'+m.cn+'立绘">'+portrait(m)+'<span>查看立绘　⤢</span></button>'+
      '<div class="pfCard"><small>'+m.year+(m.unit106?'加入':'')+'　／　'+e(unit(m))+'</small>'+
      '<h1>'+e(m.cn)+'</h1><div class="pfKana">'+(m.name!==m.cn?'<span lang="ja">'+e(m.name)+'</span>　':'')+
      '<span lang="ja">'+e(m.kana)+'</span>　'+e(m.roman)+'</div><p class="pfIntro">'+e(m.intro)+'</p>'+
      '<dl>'+facts.filter(([,v])=>v).map(([n,v])=>'<div><dt>'+n+'</dt><dd>'+e(v)+'</dd></div>').join('')+'</dl>'+
      '<div class="pfLinks">'+nav('member/'+m.id,'演唱曲目与成员资料 →')+'</div></div></div>'+
      '<article class="pfEssay" style="'+tone(m)+'"><small>人物志　／　'+e(m.short)+'</small><h2>'+e(story.title)+'</h2>'+
      '<p class="pfLead">'+e(story.lead)+'</p><div class="pfTools"><span>按期展开阅读 · 含剧情</span>'+
      '<button data-pf="spoiler" role="switch" aria-checked="'+shield+'">隐藏剧透　'+(shield?'开':'关')+'</button></div>'+
      (beforeEntry?film:'')+
      story.scenes.map((c,i)=>'<details data-term="'+c.term+'"><summary><b>'+c.term+' 期</b><span>'+(shield?'展开本期故事':('第 '+['一','二','三','四'][i]+' 节'))+'</span></summary>'+
      (shield?'':scene(c,m))+'</details>').join('')+
      (beforeEntry?'':film)+
      (m.unit106?'<details class="pfLater"><summary><b>106 期</b><span>小队记录</span></summary><div class="pfProse"><p>'+e(m.cn)+'在 106 期官网列入 '+e(m.unit106)+'。上方名片依初登场时的资料保留 Edel Note。</p>'+url(m.refs.find(h=>h.includes('/member/')),'106 期官方资料')+'</div></details>':'')+
      (readMore?'<div class="pfLinks">'+readMore+'</div>':'')+
      '<footer><b>出处与阅读说明</b><p>基本资料与插图取自角色官网。'+(m.id==='N'?'人物自述据日文听写，详见本期出处。':'短引下附中文意译。各节末尾列出活动记录的期、话、分节与行号，行号从日文演出脚本的第一行算起。')+
      (film?'剧场版由画面和中文字幕转述，另附日语对白转写对照，时间从片头起算。':'')+
      '对话里的语气和人物心意是本文的阅读理解。</p><div class="pfSources">'+reference.join('')+'</div></footer></article></div>'+
      '<dialog class="pfZoom"><button data-pf="close" aria-label="关闭立绘">×</button>'+portrait(m)+'</dialog>'
  }
  window.renderProfiles=(page,kit,id)=>{
    const m=roster[id]
    const redraw=()=>{page.innerHTML=m?portraitPage(m,kit.shield()):directory()}
    redraw()
    page.onclick=ev=>{
      const action=ev.target.closest('[data-pf]')?.dataset.pf
      const a=ev.target.closest('a[href^="#"]')
      if(a&&!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey&&!ev.altKey){ev.preventDefault();kit.open(a.hash.slice(1));return}
      if(action==='back')kit.back()
      if(action==='search')kit.search()
      if(action==='picture')page.querySelector('dialog').showModal()
      if(action==='close'||ev.target.matches('dialog'))page.querySelector('dialog').close()
      if(action==='spoiler'){
        const y=ev.target.getBoundingClientRect().top
        kit.shield(!kit.shield())
        redraw()
        window.dispatchEvent(new Event('profile-fold'))
        const toggle=page.querySelector('[data-pf=spoiler]')
        page.scrollTop+=toggle.getBoundingClientRect().top-y
        toggle.focus({preventScroll:true})
      }
    }
    if(page._onFold)page.removeEventListener('toggle',page._onFold,true)
    page._onFold=ev=>{
      const d=ev.target
      if(!m||!d.matches('details[data-term]'))return
      window.dispatchEvent(new Event('profile-fold'))
      if(!kit.shield())return
      if(d.open&&!d.querySelector('.pfProse')){
        const book=books[id]
        d.insertAdjacentHTML('beforeend',d.dataset.term==='film'?filmNote(book.film):scene(book.scenes.find(ch=>ch.term===+d.dataset.term),m))
      }else if(!d.open)d.querySelector('.pfProse')?.remove()
    }
    page.addEventListener('toggle',page._onFold,true)
  }
})()


;
const lobbyLetter="致喜欢莲之空的你\n\n你好呀。\n\n最早，我在用 GPT 做另一个项目。为了下次查资料时少翻几遍，就顺手让它把和莲之空有关的东西整理了一份。后来攒得越来越多，我才把这份笔记单独拿出来，给它起了个挺像那么一回事的名字，叫「莲之空档案馆」。\n\n至于为什么又往里面塞了这么多东西，是因为今年12月天天大重置，我的 GPT 额度实在太多，用不完。想着要不要写点同人文，挖一下考据，研究下人物解读，今天想查一首歌是在哪一话出现的，明天又好奇，梢是从什么时候起，把「日野下同学」换成了「花帆」的。反正还有额度，那就再做一点吧。把我的文章和莲之空相关的数据和资料整理一下，好多页面就是这么临时起意做出来的。\n\n如果你是第一次来，可以先搜一首自己喜欢的歌，看看「歌与故事」。要是还没追完剧情，搜索里有个「隐藏剧透」开关。它能收起搜索结果里的摘录和配图，点进正文之后，还是可能会读到后面的故事。\n\n这里大部分的东西，当初都只打算留给自己看。写到喜欢的角色和她们之间的关系，难免有偏心，也有我一厢情愿的解读。你心里的她，也许和我写下来的很不一样。如果有些话说得不够周到，冒犯了你，还请多多包涵。\n\n关于资料和出处\n\n这是我以爱好者身份做的非官方档案馆，文中的解读只代表我个人的看法。资料主要来自《Link！Like！ラブライブ！》的活动记录和卡片语音、With×MEETS 配信、官方唱片资料与演出报道，也参考了其他爱好者的翻译、考据和整理。谢谢愿意把这些资料留下来、分享出来的每一个人。\n\n从查找和整理资料、撰写文字到制作网页，GPT 都参与了不少。即使标了出处，翻译、记述和推断也可能出错。想确认某句话的原意或某件事的经过，建议顺着标注回到原作和官方资料里看看。\n\n馆内引用的图片、文字等素材归各自的权利人所有。如果有引用不妥、署名遗漏或内容写错的地方，欢迎点信末的「纠错与联系」给我写信。\n\n要是你本来只想来查一个日期，逛着逛着，却忽然很想把某首歌再听一遍，我就很开心了。\n\n谢谢你翻到这里。能遇见同样喜欢莲之空的你，真好。\n\n2026/12/30\nMorphesius";
window.springArt={"10225010":"assets/10225010.webp","10235021":"assets/10235021.webp","10314011":"assets/10314011.webp","10314190":"assets/10314190.webp","10315010":"assets/10315010.webp","10315011":"assets/10315011.webp","10315081":"assets/10315081.webp","10315101":"assets/10315101.webp","10315230":"assets/10315230.webp","10514041":"assets/10514041.webp","crest":crest}
;
// 本机和公开页面共用。大厅只保留目录，打开长篇时才加载正文。
const activityReading=(()=>{
 const catalog=[{"id":"103001","art":"10315010","original":"第1話『花咲きたい！』","volume":"","label":"103 期 · 第 1 话","title":"巴士开到山里去了"},{"id":"103002","art":"10314010","original":"第2話『ダメダメ⇒世界一！？』","volume":"","label":"103 期 · 第 2 话","title":"世界第一，从明天算起吗"},{"id":"103003","art":"10215010","original":"第3話『雨と、風と、太陽と』","volume":"","label":"103 期 · 第 3 话","title":"雨、风，还有太阳"},{"id":"103004","art":"10224020","original":"第4話『わたしのスクールアイドル』","volume":"","label":"103 期 · 第 4 话","title":"台下有一个人知道"},{"id":"103005","art":"10324140","original":"第5話『顔を上げて』","volume":"","label":"103 期 · 第 5 话","title":"请抬起头来"},{"id":"103006","art":"10324110","original":"第6話『わがままon the ICE!!』","volume":"","label":"103 期 · 第 6 话","title":"冰上的特等席"},{"id":"103007","art":"10314190","original":"第7話『センパイとコウハイ』","volume":"","label":"103 期 · 第 7 话","title":"四个人就不算违约"},{"id":"103008","art":"10215240","original":"第8話『あの日のこころ、明日のこころ』","volume":"","label":"103 期 · 第 8 话","title":"她一直没说的那个理由"},{"id":"103009","art":"10334080","original":"第9話『ルリ・エスケープ』","volume":"","label":"103 期 · 第 9 话","title":"找一个不叫「新部员」的人"},{"id":"103010","art":"10335130","original":"第10話『ルリめぐ・ファンファーレ』","volume":"","label":"103 期 · 第 10 话","title":"鞋盒里藏着的路"},{"id":"103011","art":"10224180","original":"第11話『スクールアイドルクラブのために！（？）』","volume":"","label":"103 期 · 第 11 话","title":"温泉旅馆的一场平局"},{"id":"103012","art":"10325280","original":"第12話『期待はおもい！』","volume":"","label":"103 期 · 第 12 话","title":"为什么要站在这里"},{"id":"103013","art":"10214210","original":"第13話『追いついたよ』","volume":"","label":"103 期 · 第 13 话","title":"追上了哦"},{"id":"103014","art":"10325290","original":"第14話『Link！Like！』","volume":"","label":"103 期 · 第 14 话","title":"Link！Like！"},{"id":"103015","art":"10315260","original":"第15話『夢を信じる物語』","volume":"","label":"103 期 · 第 15 话","title":"相信梦想的故事"},{"id":"103016","art":"10314120","original":"第16話『Special Thanks』","volume":"","label":"103 期 · 第 16 话","title":"Special Thanks"},{"id":"103017","art":"10335240","original":"第17話『ルリ思う。』","volume":"","label":"103 期 · 第 17 话","title":"瑠璃所思"},{"id":"103018","art":"10314030","original":"第18話『いずれ会う四度目の桜』","volume":"","label":"103 期 · 第 18 话","title":"终将相逢的第四次樱花"},{"id":"104001","art":"10415020","original":"第1話『未来への歌』","volume":"","label":"104 期 · 第 1 话","title":"唱给明天的歌"},{"id":"104002","art":"10415160","original":"第2話『踊り続けよう、きみが見てる』","volume":"","label":"104 期 · 第 2 话","title":"只要你还看着，我就一直跳下去"},{"id":"104003","art":"10435020","original":"第3話『ゆえに、みらくらぱーく！あり』","volume":"","label":"104 期 · 第 3 话","title":"想和你一起玩的事"},{"id":"104004","art":"10415200","original":"第4話『昔もいまも、同じ空の下』","volume":"","label":"104 期 · 第 4 话","title":"同一片天空下"},{"id":"104005","art":"10425140","original":"第5話『不完全で、未完成』","volume":"","label":"104 期 · 第 5 话","title":"这部电影还有下集"},{"id":"104006","art":"10435080","original":"第6話『対よろ！！！』","volume":"","label":"104 期 · 第 6 话","title":"对战，请多指教！"},{"id":"104007","art":"10415190","original":"第7話『Link to the FRIENDS！』","volume":"","label":"104 期 · 第 7 话","title":"把后背交给你"},{"id":"104008","art":"10434020","original":"第8話『Not a marionette』","volume":"","label":"104 期 · 第 8 话","title":"春天以后，我还是我"},{"id":"104009","art":"10235150","original":"第9話『みらくる・ざ・ゆにばーす！』","volume":"","label":"104 期 · 第 9 话","title":"让全世界为你着迷"},{"id":"104010","art":"10515010","original":"第10話『Believe your love. Believe your live』","volume":"","label":"104 期 · 第 10 话","title":"相信你所爱的舞台"},{"id":"104011","art":"10434060","original":"第11話『夢を咲かせる物語』","volume":"","label":"104 期 · 第 11 话","title":"还有一个人想上台"},{"id":"104012","art":"10315360","original":"第12話『明日の君に花束を』","volume":"","label":"104 期 · 第 12 话","title":"明天再送你一束花"},{"id":"104013","art":"10315380","original":"第13話『いずれ会う約束の桜』","volume":"","label":"104 期 · 第 13 话","title":"相册里，留给下一次的那一页"},{"id":"105001","art":"10525060","original":"第1話『Brand New Stories!!』","volume":"","label":"105 期 · 第 1 话","title":"贴着「空房」的那扇门"},{"id":"105002","art":"10514040","original":"第2話『Dream Match！』","volume":"","label":"105 期 · 第 2 话","title":"下一局，去东京"},{"id":"105003","art":"10325210","original":"第3話『星に憧れて、花は舞う』","volume":"","label":"105 期 · 第 3 话","title":"那你要到哪里去呢"},{"id":"105004","art":"10425030","original":"第4話『太陽を目指した背中』","volume":"","label":"105 期 · 第 4 话","title":"有人望着徒町的背影"},{"id":"105005","art":"10514020","original":"第5話『眠れる海のお姫様！』","volume":"","label":"105 期 · 第 5 话","title":"泉的那一页"},{"id":"105006","art":"10435240","original":"第6話『未来への花』","volume":"","label":"105 期 · 第 6 话","title":"金泽城里的冒险者"},{"id":"105007","art":"10435140","original":"第7話『わがまま色の存在証明』","volume":"","label":"105 期 · 第 7 话","title":"今天，换我夸夸你"},{"id":"105008","art":"10444010","original":"第8話『今はまだ遥か幽かな光』","volume":"","label":"105 期 · 第 8 话","title":"瑞河来信"},{"id":"105009","art":"10515050","original":"第9話『ALL Link to YOU』","volume":"","label":"105 期 · 第 9 话","title":"没能笑着说再见"},{"id":"105010","art":"10335170","original":"第10話『ゆえに、ルリあり。』","volume":"","label":"105 期 · 第 10 话","title":"写给一个人的歌"},{"id":"105011","art":"10315390","original":"第11話『みんなで、花咲きたい！』","volume":"","label":"105 期 · 第 11 话","title":"等你迈出第一步"},{"id":"105012","art":"19315010","original":"第12話『ずっと花咲く僕らの桜』","volume":"","label":"105 期 · 第 12 话","title":"相册里空着的那一页"},{"id":"200001","art":"10325370","original":"『Water the flowers』","volume":"","label":"105 期 · 番外一","title":"浇灌花朵"},{"id":"200002","art":"10525050","original":"『Be Cera-fish』","volume":"","label":"105 期 · 番外二","title":"塞拉斯的心愿"},{"id":"105012e","art":"10415090","original":"第12話『ずっと花咲く僕らの桜』","volume":"","label":"105 期 · 第 12 话  /  尾声","title":"樱花盛开以后"},{"id":"102001","art":"10235230","original":"～Shades of Stars～","volume":"星光之影","label":"102 期 · 第 1 话","title":"三个问题学生"},{"id":"102002","art":"10224120","original":"～Shades of Stars～","volume":"星光之影","label":"102 期 · 第 2 话","title":"市场旁边的小舞台"},{"id":"102003","art":"10215080","original":"～Shades of Stars～","volume":"星光之影","label":"102 期 · 第 3 话","title":"就赌一场演出"},{"id":"102004","art":"10215050","original":"～Shades of Stars～","volume":"星光之影","label":"102 期 · 第 4 话","title":"舞台侧边的一声喊"},{"id":"102005","art":"10235180","original":"～Shades of Stars～","volume":"星光之影","label":"102 期 · 第 5 话","title":"屏幕那头有人答应"},{"id":"102006","art":"10215190","original":"～Shades of Stars～","volume":"星光之影","label":"102 期 · 第 6 话","title":"第五首歌留给谁"},{"id":"102007","art":"10225010","original":"～Shades of Stars～","volume":"星光之影","label":"102 期 · 第 7 话","title":"三个人的起跑线"},{"id":"102008","art":"10215260","original":"～Shades of Stars～","volume":"星光之影","label":"102 期 · 尾声","title":"谁给大三角起的名"}]
 function index(add){
   add({type:'长读',title:'莲之空活动记录',subtitle:'故事长篇 · 102 至 105 期 · 全 54 篇',aliases:['活动记录','活动纪录','活动记录长篇','活动纪录长篇','主线剧情','莲之空活动纪录'],file:'covers/card'+catalog[0].art+'.webp',route:'story',focus:{activity:'start'}})
   for(const c of catalog)add({type:'长读',title:c.title,subtitle:'活动记录 · '+c.label,aliases:[c.original,c.volume,c.label,'活动纪录'],file:'covers/card'+c.art+'.webp',route:'story',focus:{activity:c.id}})
 }
 function open(id){
   if(id==='start'||catalog.some(b=>b.id===id))location.assign('activity.html'+(id==='start'?'':'#'+id))
 }
 function mount(key,page){
   if(key==='lobby'){
     const nav=page.querySelector('.haMore nav')
     const link=document.createElement('button')
     link.type='button';link.className='activity-more';link.textContent='活动记录 · 故事长篇'
     link.append(nav.querySelector('svg').cloneNode(true))
     link.onclick=()=>{nav.closest('dialog').close();open('start')}
     nav.prepend(link)
   }
   if(key!=='story')return
   const strip=document.createElement('section')
   strip.className='activity-strip'
   strip.setAttribute('aria-label','莲之空活动记录长篇')
   strip.innerHTML=`<style>#journal .activity-strip{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:18px clamp(12px,2vw,35px);margin-top:6px;color:var(--jr-ink);border-bottom:1px solid var(--jr-rule);background:linear-gradient(105deg,#edece055,transparent 70%,#f4e6dc66)}
#journal .activity-id{display:flex;align-items:center;gap:16px}
#journal .activity-id svg{width:37px;color:var(--jr-rose)}
#journal .activity-id h2{font:700 clamp(20px,1.6vw,27px)/1.4 var(--jr-serif);letter-spacing:.09em}
#journal .activity-id p{font-size:13px;color:#61695e;line-height:1.75}
#journal .activity-volumes{display:flex;align-items:center;justify-content:center}
#journal .activity-strip a{color:inherit;text-decoration:none;white-space:nowrap}
#journal .activity-volumes a{padding:5px clamp(12px,2vw,42px);font:600 clamp(15px,1.2vw,19px)/1.4 var(--jr-serif);position:relative}
#journal .activity-volumes a+a:before{content:'';background:var(--jr-gold);position:absolute;left:-2px;top:calc(50% - 2px);width:4px;height:4px;transform:rotate(45deg)}
#journal .activity-volumes a:hover{color:var(--jr-rose);text-decoration:underline;text-underline-offset:5px}
#journal .activity-strip .activity-open{display:flex;align-items:center;gap:15px;padding:11px 21px;background:var(--jr-ink);border-radius:26px;color:var(--jr-paper);font-weight:600;letter-spacing:.07em}
#journal .activity-strip .activity-open:hover{background:var(--jr-rose)}
#journal .activity-open svg{width:28px}
#journal .activity-strip a:focus-visible{outline:3px solid #b77b48;outline-offset:3px}
@media(max-width:980px){
 #journal .activity-strip{display:grid;grid-template-columns:1fr auto;gap:10px 4px;padding:15px 4% 10px}
 #journal .activity-volumes{grid-area:2/1/3/-1;justify-content:space-evenly}
 #journal .activity-volumes a{text-align:center;flex:auto;padding:7px 4px;font-size:15px}
 #journal .activity-id{gap:10px}
 #journal .activity-id svg{width:27px}
 #journal .activity-strip .activity-open{font-size:14px;gap:7px;padding:10px 15px}
 #journal .activity-open svg{width:21px}
}
@media(max-width:540px){
 #journal .activity-id h2{letter-spacing:.04em;font-size:19px}
 #journal .activity-id p{font-size:12px}
 #journal .activity-id svg{display:none}
 #journal .activity-strip .activity-open{padding:10px 12px;font-size:13px}
 #journal .activity-volumes a{font-size:14px}
}
@media(max-width:355px){#journal .activity-open svg{display:none}}
</style>
   <div class="activity-id">
     <svg viewBox="0 0 36 34" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
       <path d="M18 9Q12 4 2 6v22q10-2 16 2 6-4 16-2V6q-10-2-16 3v21"/>
       <path d="M6 12q4-.5 8 1m-8 5q4-.5 8 1m8-6q4-1.5 8-1m-8 7q4-1.5 8-1" stroke-width="1.3"/>
     </svg>
     <div><h2>莲之空活动记录</h2><p>故事长篇　·　全 54 篇</p></div>
   </div>
   <div class="activity-volumes" aria-label="按学年阅读">
     <a href="activity.html#103001">103 期</a><a href="activity.html#104001">104 期</a>
     <a href="activity.html#105001">105 期</a><a href="activity.html#102001">102 期 · 前传</a>
   </div>
   <a class="activity-open" href="activity.html"><span>开始阅读</span><svg viewBox="0 0 29 12" fill="none" stroke="currentColor" aria-hidden="true"><path d="M0 7h27l-6-5"/></svg></a>`
   page.querySelector('.jr-head').after(strip)
   function sync(){
     try{
       const last=JSON.parse(localStorage.getItem('hasu-chronicle-book-1.last'))
       const c=catalog.find(c=>c.id===last?.id)
       strip.querySelector('.activity-open span').textContent=c?'继续阅读':'开始阅读'
       strip.querySelector('p').textContent=c?'上次读到 '+c.label:'故事长篇　·　全 54 篇'
     }catch{}
   }
   sync()
   window.addEventListener('pageshow',sync)
   window.addEventListener('storage',sync)
 }
 return {mount,index,open}
})()

;
window.mountLobby=function(root,kit){
  const {db,open,search}=kit, art=window.springArt
  const el=s=>root.querySelector(s)
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const lines={
    search:'M17.4 10.4a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 16l5 5',
    songs:'M8 18V5l12-2v13M8 9l12-2M8 17.8c0 3.5-6.7 4.5-6.2 1 .4-2.8 6.2-3.8 6.2-1ZM20 15.8c0 3.5-6.7 4.5-6.2 1 .4-2.8 6.2-3.8 6.2-1Z',
    history:'M3 5v5h5M3.2 9.5a9 9 0 1 1 .7 7M12 7v5l3 2',
    full:'M9 3H3v6M15 3h6v6M3 15v6h6M21 15v6h-6',
    book:'M12 6C9.5 4 6 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-4-1-7.5 0-10 2Zm0 0v15M5 8l4 1M5 12l4 1M15 9l4-1M15 13l4-1',
    people:'M11.7 8.2a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM1.5 20v-1c0-7 12.4-7 12.4 0v1M14.3 4.5a3.9 3.9 0 0 1 0 7.4M16.5 14.5c3.9 0 6 2.2 6 5.5',
    stage:'M2 4h20v16H2zM3 5c0 4 1 6 4 8l-4 2M21 5c0 4-1 6-4 8l4 2M7 20l-1-6M17 20l1-6M12 6l.9 2.6 2.6.9-2.6.9L12 13l-.9-2.6-2.6-.9 2.6-.9Z',
    picture:'M2 5h20v15H2zM2 17l6-6 5 5 3-3 6 6M17.2 9.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z',
    clock:'M21.2 12A9.2 9.2 0 1 1 2.8 12a9.2 9.2 0 0 1 18.4 0M12 6v6l4 2M12 2.8v1M12 20.2v1M2.8 12h1M20.2 12h1',
    pen:'M2 22l13-13M6 18c-1-5 1-9 5-12S19 2 22 2c0 3-1 6-3 9l-4 1 2 1C14 17 10 19 6 18Z',
    more:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',close:'M5 5l14 14M19 5 5 19',
    arrow:'M2 12h19l-6-6M21 12l-6 6'
  }
  const ico=k=>`<svg class="haIcon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round"><path d="${lines[k]}"/></svg>`
  const bloom=`<svg class="haBloom" aria-hidden="true" viewBox="-14 -14 28 28">${[0,72,144,216,288].map(a=>`<path transform="rotate(${a})" d="M0-1.4C-4-3.6-5.2-9.4-1.8-12.7L0-10.9 1.8-12.7C5.2-9.4 4-3.6 0-1.4" fill="currentColor"/>`).join('')}<circle r="1.5" fill="#c9954c"/></svg>`
  const lineArrow='<svg class="haLineArrow" viewBox="0 0 38 12" aria-hidden="true"><path d="M0 7H36L29 1" fill="none" stroke="currentColor" stroke-width="1.25"/></svg>'
  const pages=[
    ['fes','stage','Fes×LIVE',db.stats.fesShows+' 场演出'],
    ['gallery','picture','卡面与舞台',db.annual.cards.length+' 张卡面'],
    ['chronicle','clock','莲之空年表','故事连读 · 按月查阅'],
    ['oracle','book','世界观长读','第二版 · 21 章'],
    ['names','pen','人物长读','梢与花帆']
  ]
  const more=[['timeline','剧情时间轴'],['bloom','花帆篇 · 所有人都要绽放吗？'],['archive/cards','卡片故事'],['archive/first','初披露'],['versions','版本对照'],['memories','歌曲回忆'],['links/s648','歌曲关系'],['archive/books','莲 Note 小说'],['archive/wm','WM 歌曲考古'],['archive/bonds','人物关系'],['archive/authors','剧情词曲作者'],['archive/heritage','传统曲传承'],['musicbox/g204301','花帆的音乐盒'],['archive/log','更新日志']]
  const about=Object.entries(window.archiveSections).map(([id,p])=>[id,p.title])
  more.unshift(['letter','馆主来信'],...about)
  const heading=(name,en,control)=>`<div class="haTitle">${bloom}<h2>${name}</h2><small>${en}</small><i></i>${control}</div>`
  const gate=(key,id,title,en,desc)=>`<button class="haGate" data-go="${key}">
    <img src="${art[id]}" alt="" fetchpriority="high"><i class="haVeil"></i><i class="haTrim"></i>
    <span class="haGateCopy"><small>${en}</small><strong>${title}</strong><span>${desc}</span>${lineArrow}</span>
    <svg class="haGlimmer" viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" d="M58 4Q60 30 76 32Q60 34 58 60Q56 34 40 32Q56 30 58 4M27 54Q29 68 39 70Q29 72 27 86Q25 72 15 70Q25 68 27 54"/></svg>
  </button>`
  const albums=['d306','d317','d321','d367','d445','d473'].map(id=>db.releases.find(d=>d.id===id))
  const cards=['10314011','10315230','10235021','10514041'].map(key=>{
    const card=db.annual.cards.find(c=>c.card===key)
    const song=db.songs.find(s=>s.id===card.song)
    return {src:art[key],id:song.id,title:card.name,artist:song.versions[0].artist,date:song.release.replaceAll('-','.')}
  })
  const [title,...paragraphs]=lobbyLetter.split(/\n\s*\n/)
  const [sent,author]=paragraphs.pop().split('\n').map(esc)
  const envelope='<svg viewBox="0 0 26 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4"><rect x="1.8" y="2" width="22.4" height="16" rx="2"/><path d="m2.5 3 9.4 8a1.8 1.8 0 0 0 2.2 0l9.4-8M3 17l7-7m6 0 7 7"/></svg>'
  const ornament='<span class="ltOrnament"><i></i>'+bloom+'<i></i></span>'
  root.innerHTML=`
  <div class="haDesk">
    <header class="haTop"><div class="haWrap">
      <div class="haBrand"><i></i><div><h1>莲之空档案馆</h1><strong>HASUNOSORA ARCHIVE</strong></div></div>
      <button class="haSearch" aria-label="全馆搜索" title="全馆搜索（/）">${ico('search')}<span>全馆搜索　·　歌曲、故事、卡片…</span><kbd>/</kbd></button>
      <nav aria-label="快捷入口"><button data-go="songs">${ico('songs')}全部歌曲</button><button data-go="archive/log">${ico('history')}更新日志</button><b></b><button data-full title="全屏" aria-label="切换全屏">${ico('full')}</button></nav>
    </div></header>
    <div class="haWrap haContent">
      <section class="haSpot" aria-label="馆主来信与卡面拾光" aria-roledescription="轮播">
        <div class="haFeature">
          <button class="haPicture" tabindex="-1">
            <span class="ltCover" aria-hidden="true">
              <img alt="" fetchpriority="high" src="covers/card10315010.webp"><img alt="" fetchpriority="high" src="covers/card10415010.webp"><span></span>
            </span>
            ${cards.map((item,i)=>`<span class="haStill" data-card="${i}"><img class="haWash" src="${item.src}" alt="" decoding="async"><img class="haMain" alt="" src="${item.src}" fetchpriority="low"></span>`).join('')}
          </button>
          <div class="ltAddress">
            <div class="ltKicker">馆 主 来 信</div>
            <h2><button data-go="letter" aria-haspopup="dialog">${esc(title)}</button></h2>
            <button class="ltOpen" data-go="letter" aria-haspopup="dialog">${envelope} 拆开这封信 ${lineArrow}</button>
          </div>
          <div class="haInfo" hidden aria-live="off" aria-atomic="true">
            <time></time>
            <h2><button class="haWork"></button></h2>
            <div class="haArtist"></div>
            <div class="haActions">
              <button class="haSong">歌与故事 ${lineArrow}</button>
              <button class="haPhoto">${ico('picture')}查看卡面</button>
            </div>
          </div>
        </div>
        <div class="haTurn">
          <button class="haRun"></button>
          <button aria-label="上一幅">${ico('prev')}</button>
          <span></span>
          <button aria-label="下一幅">${ico('next')}</button>
        </div>
        <div class="haTimer" aria-hidden="true"><i></i></div>
      </section>
      <nav class="haGates" aria-label="两馆入口">
        ${gate('story','10314190','故事馆','STORIES','人物长读 · 剧情与世界观')}
        ${gate('music','10315081','音乐馆','MUSIC',db.stats.songs+' 首歌曲 · '+db.stats.releases+' 张唱片')}
      </nav>
      <section class="haIndex">
        ${heading('馆藏索引','INDEX',`<button class="haTextLink" data-go="more" aria-haspopup="dialog">${ico('more')}更多档案</button>`)}
        <div class="haTiles">
          <div class="haPeople" role="group" aria-labelledby="haPeopleTitle">
            <i>${ico('people')}</i>
            <div>
              <strong id="haPeopleTitle">人物与小队<em>${db.members.length}人</em></strong>
              <small>
                <button data-go="profiles" title="查看人物档案与成长经历">读人物志</button>
                <button data-go="members" title="按成员或小队查找演唱曲目">查参唱</button>
              </small>
            </div>
          </div>
          ${pages.map(([id,icon,title,desc])=>`<button data-go="${id}"><i>${ico(icon)}</i><span><strong>${title}</strong><small>${desc}</small></span></button>`).join('')}
        </div>
      </section>
      <div class="haBottom">
        <section class="haRecords">
          ${heading('唱片精选','RECORDS',`<button class="haTextLink" data-go="albums">全部唱片 ${lineArrow}</button>`)}
          <div class="haSleeves">${albums.map(a=>`<button data-go="album/${a.id}/0" title="${esc(a.title)}" aria-label="打开唱片《${esc(a.title)}》"><span class="haCase"><img src="${esc(a.editions[0].file)}" alt=""></span><strong>${esc(a.id==='d473'?a.nickname:a.title)}</strong><time>${a.date.replaceAll('-','.')}</time></button>`).join('')}</div>
        </section>
      </div>
      <nav class="haTail" aria-label="关于档案馆">${bloom}<div class="edFoot">${about.map(([id,name])=>'<button data-go="'+id+'">'+name+'</button>').join('')}</div></nav>
    </div>
    <dialog class="ltPaper" aria-labelledby="ltTitle">
      <div class="ltStationery">
        <header>
          <span class="ltSender">${envelope} 馆主来信</span>
          <button class="ltClose" aria-label="合上信件" title="合上信件" autofocus>${ico('close')}</button>
        </header>
        <div class="ltScroll" tabindex="0">
          <article>
            <div class="ltHead"><div class="ltSalute">A LETTER TO YOU</div><h2 id="ltTitle">${esc(title)}</h2>${ornament}</div>
            <div class="ltBody">${paragraphs.map(text=>text==='关于资料和出处'?`<h3>${esc(text)}</h3>`:`<p>${esc(text)}</p>`).join('')}</div>
            <div class="ltSign"><span><small>${sent}</small>\n${author}</span><i aria-hidden="true"></i></div>
            <div class="ltFinish"><button class="edWrite" data-go="contact">纠错与联系　↗</button>${ornament}<button class="ltBack">合上信件，回到大厅 ${lineArrow}</button></div>
          </article>
        </div>
      </div>
    </dialog>
    <dialog class="haMore" aria-label="更多档案">
      <header>${bloom}<h2>更多档案</h2><button aria-label="关闭">${ico('close')}</button></header>
      <nav>${more.map(([key,title])=>`<button data-go="${key}">${title}${ico('next')}</button>`).join('')}</nav>
    </dialog>
  </div>`
  const dialog=el('.haMore')
  const paper=el('.ltPaper'),address=el('.ltAddress')
  el('.ltClose').onclick=el('.ltBack').onclick=()=>paper.close()
  paper.onclick=e=>{if(e.target===paper)paper.close()}
  el('.haMore header button').onclick=()=>dialog.close()
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
  el('.haSearch').onclick=search
  root.addEventListener('click',e=>{
    const button=e.target.closest('[data-go]')
    if(!button)return
    const route=button.dataset.go
    if(route==='more')return dialog.showModal()
    if(dialog.open)dialog.close()
    if(paper.open)paper.close()
    if(route==='letter'){
      if(position!==0)show(0)
      paper.showModal()
      el('.ltScroll').scrollTop=0
      return
    }
    open(route)
  })
  // The progress line doubles as the carousel clock. Pausing preserves
  // elapsed time, including time spent in other rooms and background tabs.
  const spot=el('.haSpot'),info=el('.haInfo'),play=el('.haRun')
  const frames=[el('.ltCover'),...spot.querySelectorAll('.haStill')]
  const count=el('.haTurn span')
  const digits=n=>String(n).padStart(2,'0')
  const duration=8000
  let position=0,hover=false,keyFocus=false,inView=true,paused=false,clock
  const wantsMotion=()=>window.archiveMotion()
  function sync(){
    const wait=paused||hover||keyFocus||root.hidden||document.hidden||!inView||!!root.querySelector('dialog[open]')
    info.setAttribute('aria-live',wait?'polite':'off')
    if(wait)clock.pause()
    else if(clock.playState==='paused')clock.play()
  }
  function restart(){
    if(clock){clock.onfinish=null;clock.cancel()}
    // When effects are off, use a discrete once-per-second indicator.
    clock=el('.haTimer i').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],
      {duration,fill:'forwards',easing:wantsMotion()?'linear':'steps(8,end)'})
    clock.onfinish=()=>show(position+1)
    sync()
  }
  function show(index){
    position=(index+frames.length)%frames.length
    frames.forEach((frame,i)=>frame.classList.toggle('haCurrent',i===position))
    count.textContent=digits(position+1)+' / '+digits(frames.length)
    info.hidden=position===0
    address.hidden=position!==0
    if(position===0){
      spot.dataset.position='letter'
      spot.classList.remove('haLong')
      el('.haPicture').dataset.go='letter'
      el('.haPicture').setAttribute('aria-label','阅读馆主来信')
      restart()
      return
    }
    // Image cropping is keyed to the original, zero-based card order.
    const item=cards[position-1]
    spot.dataset.position=String(position-1)
    spot.classList.toggle('haLong',item.title.length>10)
    const date=el('.haInfo time')
    date.dateTime=item.date.replaceAll('.','-')
    date.textContent=item.date
    el('.haWork').textContent=item.title
    el('.haArtist').textContent=item.artist
    el('.haPicture').setAttribute('aria-label','查看《'+item.title+'》卡面')
    for(const sel of ['.haPicture','.haPhoto'])el(sel).dataset.go='gallery/'+item.id
    for(const sel of ['.haWork','.haSong'])el(sel).dataset.go=item.id
    if(wantsMotion())info.animate([{opacity:.22,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:400,easing:'ease-out'})
    restart()
  }
  function playback(){
    const label=paused?'继续轮播':'暂停轮播'
    play.title=label
    play.setAttribute('aria-label',label)
    play.innerHTML='<svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="'+(paused?'M5 2 16 9 5 16Z':'M4 3H7V15H4ZM11 3H14V15H11Z')+'"/></svg>'
  }
  play.onclick=()=>{paused=!paused;playback();sync()}
  el('.haTurn [aria-label="上一幅"]').onclick=()=>show(position-1)
  el('.haTurn [aria-label="下一幅"]').onclick=()=>show(position+1)
  spot.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;sync()}})
  spot.addEventListener('pointerleave',()=>{hover=false;sync()})
  spot.addEventListener('pointerdown',()=>{keyFocus=false;sync()})
  spot.addEventListener('focusin',e=>{keyFocus=e.target.matches(':focus-visible');sync()})
  spot.addEventListener('focusout',e=>{if(!spot.contains(e.relatedTarget)){keyFocus=false;sync()}})
  spot.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();keyFocus=true
      show(position+(e.key==='ArrowLeft'?-1:1))
    }
  })
  playback()
  show(position)
  document.addEventListener('visibilitychange',sync)
  window.addEventListener('spring-page',()=>{
    if(root.hidden){hover=false;keyFocus=false}
    sync()
  })
  window.addEventListener('archive-motion-change',restart)
  new MutationObserver(sync).observe(root,{subtree:true,attributes:true,attributeFilter:['open']})
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()},{root}).observe(spot)
}

;
window.mountJournal = function (root, kit) {
  const {db,img,open,search,logo}=kit
  const card=id=>img('covers/card'+id+'.webp')
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  const arrow='<svg aria-hidden="true" viewBox="0 0 32 14" width="32" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M0 8H30L23 1"/></svg>'
  const nav=[['oracle','世界观长读'],['names','人物长读'],['bloom','花帆篇'],['archive/books','莲 Note 小说'],['archive/cards','卡片故事'],['memories','歌曲回忆'],['chronicle','莲之空年表']]
  const icon=d=>'<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+d+'"/></svg>'
  const features=[
    ['s662','10314190','歌与故事','送给沙知的春天','缀理想起沙知走进部室的模样，提议送她一首新歌。梢作曲，慈填词，缀理编舞。琴房里，花帆坐在梢身边，陪她试起了这首曲子。','阅读歌曲故事'],
    ['s502','10225010','传统曲传承','唱不完的那首歌','只有四个人的时候，花帆就盼着凑齐三个小队，一起唱完整首歌。到了毕业季，梢、缀理和慈交出了一份新的歌词。','阅读歌曲故事'],
    ['oracle','10318031','世界观长读 · 第二版','再一次站上舞台','花帆留给前辈的相册，为什么还空着最后一页？从那份约定读起，循着十一位向导的足迹，走到毕业那天的合照。','阅读全文','Oracle Étude'],
    ['names','10314020','人物长读','从日野下同学，到花帆','梢已经叫惯了「花帆」，为什么在毕业前请她泡茶时，又喊了一声「花帆さん」？从两个人的初遇，读到吟子也坐进了这间部室。','阅读全文','乙宗梢与日野下花帆'],
    ['bloom','10315390','花帆篇','所有人都要绽放吗？','入学那年，花帆向同学们保证，一定会让大家都过得开心。三年后，听完她的歌，有人想再试一次，有人却往后退了一步。','阅读全文','日野下花帆']
  ]
  const recs=[
    ['本期精选',[
      ['s504','10314011','歌与故事','花帆和梢的第一支舞','水彩世界'],
      ['names','10314020','人物长读','从日野下同学，到花帆','乙宗梢与日野下花帆'],
      ['oracle','10318031','世界观长读','让前辈再一次站上舞台','花帆的约定与 Elysion'],
      ['s675','10415071','创作手记','吟子笔下的小水母','月夜見海月']
    ]],
    ['人物与歌',[
      ['bloom','10315390','花帆篇','所有人都要绽放吗？','日野下花帆'],
      ['s648','10315160','日野下花帆','第一次独自填词','Special Thanks'],
      ['s579','10214091','乙宗梢','写给七夕的旋律','眩耀夜行'],
      ['s705','10415091','百生吟子','把再见写成一首歌','ハナムスビ']
    ]],
    ['演出回顾',['202306291','202307311','202403281'].map(id=>{
      const f=db.shows.find(item=>item.id===id)
      return ['show/'+id,f.poster,'Fes×LIVE',f.label,f.date]
    })]
  ]
  const button=([id,name])=>'<button type="button" data-read="'+id+'">'+name+'</button>'
  root.innerHTML='<div class="jr-wrap">'+
    '<div class="jr-head"><div class="jr-mast"><button type="button" class="jr-brand" data-read="lobby" aria-label="莲之空档案馆，返回大厅"><img alt="" src="'+esc(logo)+'"><span><strong>莲之空档案馆</strong><small>HASUNOSORA ARCHIVE</small></span></button><span class="jr-name">故事馆</span></div>'+
    '<nav aria-label="故事馆栏目">'+nav.map(button).join('')+'</nav>'+
    '<div class="jr-tools"><button type="button" data-read="lobby">'+icon('M10 5L3 12L10 19M3 12H21')+'回大厅</button>'+
    '<button type="button" data-read="music" data-cross>'+icon('M9 16.5V5L20 3V14.5M9 16.5a3.2 2.8 0 1 1-6.4 0a3.2 2.8 0 1 1 6.4 0M20 14.5a3.2 2.8 0 1 1-6.4 0a3.2 2.8 0 1 1 6.4 0')+'音乐馆</button>'+
    '<button type="button" class="jr-search" aria-label="搜索档案">'+icon('M18 10.5a7.5 7.5 0 1 1-15 0a7.5 7.5 0 1 1 15 0M16 16L22 22')+'<span>搜索</span></button>'+
    '<button type="button" data-full>'+icon('M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15')+'<span>全屏</span></button></div></div>'+
    '<div class="jr-feature" role="region" aria-label="封面专题">'+
      '<button class="jr-photo" type="button"></button>'+
      '<div class="jr-copy"><div class="jr-body" aria-live="polite"></div>'+
      '<div class="jr-flip"><div class="jr-pages">'+features.map((_,i)=>'<button type="button" data-folio="'+i+'" aria-label="专题 '+(i+1)+'">0'+(i+1)+'</button>').join('')+'</div>'+
      '<div class="jr-arrows"><button type="button" aria-label="上一篇" data-step="-1">'+arrow+'</button><button type="button" aria-label="下一篇" data-step="1">'+arrow+'</button></div></div></div>'+
    '</div>'+
    '<div class="jr-subhead"><h2>馆藏选读</h2><div class="jr-tabs" role="group" aria-label="选读分类">'+
      recs.map(([title],i)=>'<button type="button" data-recommend="'+i+'">'+title+'</button>').join('')+'</div></div>'+
    '<div class="jr-stories" aria-live="polite"></div>'+
    '<div class="jr-bottom"><span>专题索引</span>'+[['archive/bonds','人物关系'],['archive/heritage','传统曲传承'],['archive/authors','剧情词曲作者'],['links/s648','歌曲关系'],['archive/wm','WM 歌曲考古'],['archive/first','初披露'],['archive/log','更新日志']].map(button).join('')+'</div>'+
    '</div>'
  const q=selector=>root.querySelector(selector)
  let current=0
  function show(i) {
    current=(i+features.length)%features.length
    const [route,image,group,title,summary,cta,caption]=features[current]
    const work=db.songs.find(s=>s.id===route)
    const n='0'+(current+1)
    q('.jr-photo').dataset.read=route
    q('.jr-photo').setAttribute('aria-label',title)
    q('.jr-photo').innerHTML='<img src="'+esc(card(image))+'" alt=""><span><i></i> '+esc(work?.title||caption)+'</span>'
    q('.jr-body').innerHTML='<div class="jr-kicker"><em>Feature '+n+'</em><i></i>'+group+'</div>'+
      '<h1>'+title+'</h1><p>'+summary+'</p><button type="button" data-read="'+route+'" class="jr-cta">'+cta+arrow+'</button>'
    root.querySelectorAll('[data-folio]').forEach((b,j)=>b.setAttribute('aria-pressed',j===current))
  }
  function select(i) {
    root.querySelectorAll('[data-recommend]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
    q('.jr-stories').classList.toggle('jr-four',recs[i][1].length===4)
    q('.jr-stories').innerHTML=recs[i][1].map(([route,image,group,title,caption])=>
      '<button type="button" class="jr-story" data-read="'+route+'">'+
      '<span class="jr-art"><img src="'+esc(image.startsWith('covers/')?img(image):card(image))+'" alt=""></span>'+
      '<span class="jr-note">'+group+'<i></i>'+esc(caption)+'</span><strong>'+esc(title)+arrow+'</strong></button>').join('')
  }
  show(0)
  select(0)
  root.addEventListener('click',event=>{
    const target=event.target.closest('button')
    if(!target)return
    const {read,step,folio,recommend}=target.dataset
    if(read)open(read)
    else if(step)show(current+Number(step))
    else if(folio!==undefined)show(Number(folio))
    else if(recommend!==undefined)select(Number(recommend))
    else if(target.classList.contains('jr-search'))search()
  })
}

;
window.mountShelf = function mountShelf(root,kit) {
  const {db,open,img,logo,search}=kit
  const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const norm=t=>String(t).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
  const symbols={
    disc:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M6 12a6 6 0 0 1 6-6m6 6a6 6 0 0 1-6 6',
    note:'M9 17V5l12-3v13M9 9l12-3M9 17a3.5 3 0 1 1-7 0a3.5 3 0 1 1 7 0M21 15a3.5 3 0 1 1-7 0a3.5 3 0 1 1 7 0',
    members:'M12 7a4 4 0 1 1-8 0a4 4 0 0 1 8 0M1 21a7 7 0 0 1 14 0M16 3a4 4 0 0 1 0 8M17 14q5 1 5 7',
    mic:'M14 3a3.5 3.5 0 0 0-7 0v8a3.5 3.5 0 1 0 7 0V3M4 10v1a6.5 6.5 0 0 0 13 0v-1M10.5 18v4m-4 0h8M20 1v5m-2.5-2.5h5',
    photo:'M3 3h18v18H3zM3 17l5-5 4 4 3-3 6 6M16.5 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
    compare:'M3 7h18l-5-5M21 17H3l5 5',
    heart:'M12 21 4 13C-3 6 7-1 12 6c5-7 15 0 8 7Z',
    link:'M9 8 6 11M5 15 15 18M17 16l-4-8M8 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0M1 13a3 3 0 1 0 6 0a3 3 0 1 0-6 0M15 19a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
    clock:'M21 12a9 9 0 1 1-9-9a9 9 0 0 1 9 9M12 7v5l4 2',
    archive:'M2 4h20v5H2zM4 9v12h16V9M10 13h4',
    book:'M2 4q5-1 10 2q5-3 10-2v15q-5-1-10 2q-5-3-10-2ZM12 6v15',
    search:'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15l6 6',
    arrow:'M2 12h19l-6-6m6 6-6 6',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',
    grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    list:'M3 5h2M3 12h2M3 19h2M9 5h12M9 12h12M9 19h12',
    sort:'M7 3v17l-4-4M12 5h10M12 11h7M12 17h4',menu:'M2 5h20M2 12h20M2 19h20',close:'M5 5l14 14M5 19 19 5',
    star:'M12 1q0 11 11 11-11 0-11 11 0-11-11-11Q12 12 12 1Z',
    home:'M2 11L12 3L22 11M5 9V21H10V15H14V21H19V9',
    full:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15'
  }
  const icon=k=>'<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[k]+'"/></svg>'
  const sections=[
    ['音乐馆',[['disc','唱片书架','home'],['note','全部歌曲','songs'],['compare','版本对照','versions'],['link','歌曲关系','links']]],
    ['成员与演出',[['members','成员与小队','members'],['mic','Fes×LIVE 演出','fes'],['photo','卡面与舞台','gallery']]],
    ['故事与档案',[['heart','歌曲回忆','memories'],['clock','剧情时间轴','timeline'],['archive','卡片故事','archive/cards'],['book','世界观长读','oracle'],['book','人物长读','names'],['book','花帆篇','bloom']]]
  ]
  const groups=[['企划唱片',c=>c!=='原曲参考'],['专辑',c=>c.includes('专辑')],['单曲',c=>c.includes('单曲')],['合发',c=>c.includes('合发')],['其他',c=>['跨企划','数字发行','电影音乐'].includes(c)],['原曲参考',c=>c==='原曲参考']]
  const songs=new Map(db.songs.map(s=>[s.id,s]))
  const members=new Map(db.members.map(m=>[m.name,m]))
  // Group names and collection tags shared by several songs are not song titles.
  const aliasCount=new Map()
  for(const s of db.songs)for(const a of s.aliases)aliasCount.set(a,(aliasCount.get(a)||0)+1)
  function performance(r,t,song){
    // Digital collections may have no release link. Require an exact title
    // and artist match before naming the performers on such tracks.
    const versions=song.versions.filter(v=>norm(v.artist)===norm(t.artist))
    const v=versions.find(v=>v.releases.some(rel=>'d'+rel.id===r.id))||
      versions.find(v=>norm(song.title+v.label)===norm(t.title))
    if(!v?.singers.length)return t.artist
    if(v.singers.length===1)return (members.get(v.singers[0])?.cn||v.singers[0])+'独唱'
    if(v.singers.length<=3)return v.singers.map(n=>members.get(n)?.short||n).join('、')
    if(!v.formation?.includes('期'))return t.artist
    if(!/^\d+期$/.test(v.formation))return v.formation
    return (t.title.includes(v.formation)?'':v.formation+' · ')+v.singers.length+' 人合唱'
  }
  const records=db.releases.map(r=>{
    const tracks=r.tracks.map(t=>{
      const s=songs.get(t.id)
      const titles=[t.title,s.title,s.reading,s.english,...s.aliases.filter(a=>aliasCount.get(a)===1)].filter(Boolean).map(norm)
      return {t,titles,artist:performance(r,t,s)}
    })
    const text=norm([r.title,r.nickname,r.series,r.category,...r.aliases,...r.editions.map(e=>e.edition),
      ...r.tracks.concat(r.extraTracks||[]).flatMap(t=>[t.artist,t.title]),...tracks.flatMap(({t,titles})=>[...titles,...songs.get(t.id).aliases])].join(' '))
    return {r,text,tracks}
  })
  const years=[...new Set(db.releases.map(r=>r.date.slice(0,4)).filter(Boolean))].sort()
  const featured=[['d317','10315081','#142448','34%'],['d321','10315101','#2c5860','42%'],['d349','10314190','#593f3c','42%'],['d306','10315011','#683d55','44%']]
  root.innerHTML=`
    <div class="rs-desk">
     <button class="rs-shade" aria-label="收起菜单" data-do="shut"></button>
     <aside class="rs-rail">
      <div class="rs-logo"><button class="rs-brand" aria-label="莲之空档案馆，返回大厅" data-go="lobby"><img alt="" src="${esc(logo)}"><span>莲之空档案馆<small>HASUNOSORA ARCHIVE</small></span></button><button class="rs-shut" aria-label="关闭导航" data-do="shut">${icon('close')}</button></div>
      <div class="rs-junction"><button data-go="lobby">${icon('home')}回大厅</button><button data-go="story">${icon('book')}故事馆</button></div>
      <nav aria-label="档案馆导航">${sections.map(([label,items])=>`<div class="rs-group"><div>${label}</div>${items.map(([key,title,route])=>`<button data-go="${route}" ${route==='home'?'aria-current="page"':''}>${icon(key)}${title}</button>`).join('')}</div>`).join('')}</nav>
      <button class="rs-all" data-do="finder">${icon('search')}全馆搜索</button>
     </aside>
     <div class="rs-body">
      <div class="rs-inner">
       <div class="rs-head">
        <button class="rs-menu" data-do="menu" aria-label="打开导航" aria-expanded="false">${icon('menu')}</button>
        <h1>唱片书架</h1><span>DISCOGRAPHY</span>
        <label class="rs-find">${icon('search')}<input type="search" placeholder="搜唱片、歌名或组合" aria-label="搜索唱片、歌名或组合" autocomplete="off"></label>
        <button data-full class="rs-full" aria-label="切换全屏">${icon('full')}<span>全屏</span></button>
       </div>
       <div class="rs-feature" aria-label="精选唱片">
        <div class="rs-spot" aria-live="polite"></div>
        <div class="rs-control"><button aria-label="上一张精选" data-do="prev">${icon('prev')}</button><span></span><button aria-label="下一张精选" data-do="next">${icon('next')}</button></div>
       </div>
       <div class="rs-filters">
        <div class="rs-cats" role="group" aria-label="发行类别">${groups.map(([label],i)=>`<button data-filter="${i}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>
        <div class="rs-tools">
         <span class="rs-count" aria-live="polite"></span>
         <select class="rs-year" aria-label="发行年份"><option value="">全部年份</option>${years.map(y=>'<option>'+y+'</option>').join('')}</select>
         <label class="rs-sort">${icon('sort')}<select aria-label="排列顺序"><option value="first">发行正序</option><option value="last">发行倒序</option><option value="name">按名称</option></select></label>
         <button data-view="grid" aria-label="封面视图" aria-pressed="true">${icon('grid')}</button>
         <button data-view="list" aria-label="列表视图" aria-pressed="false">${icon('list')}</button>
        </div>
       </div>
       <div class="rs-grid"></div>
       <section class="rs-refs" hidden>
        <h2></h2><div class="rs-grid"></div>
       </section>
      </div>
     </div>
    </div>`
  const get=k=>root.querySelector('.rs-'+k)
  const query=get('find').querySelector('input'),sort=get('sort').querySelector('select'),year=get('year')
  let focus=0,category=0
  function feature(){
    const [key,pic,tint,pos]=featured[focus]
    const r=db.releases.find(r=>r.id===key)
    get('feature').style.setProperty('--rs-tone',tint)
    get('spot').innerHTML=`<button data-go="album/${r.id}/0" aria-label="打开精选唱片《${esc(r.title)}》">
     <img class="rs-art" src="${esc(img('covers/card'+pic+'.webp'))}" alt="" style="object-position:center ${pos}">
     <span class="rs-record"><i></i><img src="${esc(img(r.editions[0].file))}" alt=""></span>
     <span class="rs-meta">
      <span class="rs-lead">${icon('star')}馆藏精选</span>
      <strong>${esc(r.title)}</strong>
      <span class="rs-sub">${esc(r.nickname)}　·　${r.date.replaceAll('-','.')}</span>
      <span class="rs-jump">查看唱片${icon('arrow')}</span>
     </span></button>`
    get('control').querySelector('span').textContent='0'+(focus+1)+' / 0'+featured.length
  }
  function album({r,tracks},terms){
    const hits=tracks.map(({titles})=>terms.filter(word=>titles.some(title=>title.includes(word))).length)
    const best=Math.max(0,...hits)
    const matches=tracks.filter((_,i)=>best&&hits[i]===best)
    const cover=`
      <button class="rs-album" data-go="album/${r.id}/0" title="${esc(r.title)}">
       <span class="rs-cover"><img loading="lazy" alt="" src="${esc(img(r.editions[0].file))}">${r.editions.length>1?'<span>'+r.editions.length+' 版</span>':''}</span>
       <span class="rs-name">${esc(r.title)}</span><span class="rs-label">${esc(r.nickname)}</span>
       <span class="rs-date">${r.date.replaceAll('-','.')||'原曲参考'}</span>
      </button>`
    if(!matches.length)return cover
    return `<div class="rs-match">${cover}<div class="rs-tracks">${matches.map(({t,artist})=>`
      <button class="rs-track" data-go="${esc(t.id)}" title="${esc(t.title)}">
       <span class="rs-num">${esc(t.no)}</span><span><strong>${esc(t.title.replace(/\s*[（(](\d+期)\s*Ver\.[）)]/i,' · $1版'))}</strong><small>${esc(artist)}</small></span>${icon('next')}
      </button>`).join('')}</div></div>`
  }
  function render(){
    const terms=query.value.trim().split(/\s+/).map(norm).filter(Boolean)
    year.disabled=groups[category][0]==='原曲参考'
    const found=records.filter(({r,text})=>terms.every(t=>(t==='一专'||t==='1专')?r.id==='d321':text.includes(t)))
    if(sort.value==='last')found.sort((a,b)=>b.r.date.localeCompare(a.r.date))
    if(sort.value==='name')found.sort((a,b)=>a.r.title.localeCompare(b.r.title,'ja'))
    const rows=found.filter(({r})=>groups[category][1](r.category)&&(year.disabled||r.date.startsWith(year.value)))
    const refs=terms.length&&!year.disabled?found.filter(({r})=>r.category==='原曲参考'):[]
    const separate=refs.length>0&&category===0&&!year.value
    get('count').textContent=(rows.length+(separate?refs.length:0))+' 张'
    get('feature').hidden=!!query.value.trim()||!!category||!!year.value
    root.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.filter)===category))
    const renderAlbums=list=>list.map(item=>album(item,terms)).join('')
    const label='原曲参考 · '+refs.length+' 张'
    const empty=refs.length?`<button data-do="references">查看${label} →</button>`:'<button data-do="reset">清除筛选</button>'
    get('grid').innerHTML=rows.length||separate?renderAlbums(rows):'<div class="rs-none">没有符合条件的唱片。'+empty+'</div>'
    get('grid').hidden=!rows.length&&separate
    const extra=get('refs')
    extra.hidden=!separate
    extra.querySelector('h2').textContent=label
    extra.querySelector('.rs-grid').innerHTML=separate?renderAlbums(refs):''
  }
  function menu(on){
    get('desk').classList.toggle('rs-open',on)
    get('menu').setAttribute('aria-expanded',on)
    if(on)get('shut').focus()
  }
  query.addEventListener('input',render)
  sort.addEventListener('change',render)
  year.addEventListener('change',render)
  root.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&get('desk').classList.contains('rs-open')){e.preventDefault();menu(false);get('menu').focus()}
  })
  root.addEventListener('click',e=>{
    const btn=e.target.closest('button')
    if(!btn)return
    const {go,do:action,view,filter}=btn.dataset
    if(action==='menu')return menu(true)
    if(action==='shut'){menu(false);get('menu').focus();return}
    if(go||action==='finder')menu(false)
    if(action==='finder')return search()
    if(action==='references'){
      category=groups.findIndex(([name])=>name==='原曲参考')
      render();query.focus()
      return
    }
    if(go&&go!=='home')return open(go)
    if(go==='home'||action==='reset'){
      category=0;query.value='';year.value='';sort.value='first';render();get('body').scrollTop=0
    }
    if(action==='prev'||action==='next'){
      focus=(focus+featured.length+(action==='prev'?-1:1))%featured.length
      feature()
    }
    if(filter!==undefined){category=+filter;render()}
    if(view){
      root.querySelectorAll('.rs-grid').forEach(grid=>grid.classList.toggle('rs-list',view==='list'))
      root.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view))
    }
  })
  feature();render()
}

;
window.renderAlbum = function renderAlbum(root,kit,releaseId,editionIndex){
  const record=kit.db.releases.find(r=>r.id===releaseId)
  const escape=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const symbols={
    back:'M21 12H3l7-7m-7 7 7 7',forward:'M4 12h16l-6-6m6 6-6 6',
    zoom:'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6',
    disc:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M6 12a6 6 0 0 1 6-6m6 6a6 6 0 0 1-6 6',
    close:'M5 5l14 14M5 19 19 5',arrow:'M9 5l7 7-7 7'
  }
  const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[k]+'"/></svg>'
  const bar=`<div class="album-top">
    <button data-album-action="back">${icon('back')}返回</button>
    <button data-album-action="music"><img src="${escape(kit.logo)}" alt="">音乐馆</button>
    <span>／　唱片书架</span>
    ${record?'<button data-album-action="original">完整档案 ↗</button>':''}
   </div>`
  root.querySelector('dialog[open]')?.close()
  root.innerHTML=bar
  root.querySelector('[data-album-action="back"]').onclick=()=>kit.back()
  root.querySelector('[data-album-action="music"]').onclick=()=>kit.open('music')
  if(!record){
    root.insertAdjacentHTML('beforeend','<div class="album-layout"><p>没找到这张唱片，请从音乐馆重新选择。</p></div>')
    return
  }
  const editions=record.editions
  const selected=editions[Number(editionIndex)]?Number(editionIndex):0
  const pic=editions[selected]
  const art=escape(kit.img(pic.file))
  const title=escape(record.title)
  const heading=title.replace(/(Memories～)/g,'<span style="white-space:nowrap">$1</span>')
  const ref=record.category==='原曲参考'
  const sources=[]
  const addSource=(url,label)=>{if(/^https:\/\//.test(url||''))sources.push('<a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+' ↗</a>')}
  addSource(pic.source,ref?'原唱专辑资料':'发行资料')
  if(record.catalogSource)addSource(record.catalogSource,record.catalogNumber+' · 发行目录')
  const official=pic.source?.startsWith('https://www.lovelive-anime.jp/hasunosora/')
  const basis=sources.length?'<div class="album-sources">'+window.evidenceTags([official?'direct':'support'])+sources.join('　')+'</div>':''
  const albumUrl=i=>'album/'+record.id+'/'+i
  const tracks=record.tracks.concat(record.extraTracks||[]).sort((a,b)=>a.no.localeCompare(b.no,'en',{numeric:true}))
  const discs=[...new Set(tracks.map(t=>t.no.split('-').length===2?t.no.split('-')[0]:''))]
  const extras=tracks.some(t=>!t.id)
  const total=ref?'本馆收录 '+tracks.length+' 首':record.tracks.length===tracks.length?tracks.length+' 首':record.tracks.length+' 首作品 · '+tracks.length+' 轨'
  const date=record.date?(record.date>kit.db.stats.asOf?'预定发行　':'')+record.date.replaceAll('-','.'):''
  const note=ref?'只列出本馆收录的翻唱原曲，点歌名可查看莲之空的翻唱记录。':''
  const artworkLabel=title+' · '+escape(pic.edition)
  const edm=editions.length>1?'<div class="album-editions" role="group" aria-label="选择封面版本">'+editions.map((ed,i)=>`
      <button data-edition="${i}" aria-pressed="${selected===i}"><img alt="" src="${escape(kit.img(ed.file))}"><span>${escape(ed.edition)}</span></button>`).join('')+'</div>':''
  let lastDisc=''
  const rows=tracks.map(track=>{
    const parts=track.no.split('-')
    const no=parts.pop()
    const current=parts[0]||''
    const divider=lastDisc===current?'':`<div class="album-divider">${icon('disc')}DISC ${escape(current)}</div>`
    lastDisc=current
    const content=`
      <span class="album-num">${escape(no)}</span>
      <span class="album-text"><span class="album-name" lang="ja">${escape(track.title)}</span>${track.artist?'<span class="album-artist" lang="ja">'+escape(track.artist)+'</span>':''}</span>
      ${track.kind?'<span class="album-kind">'+escape(track.kind)+'</span>':''}`
    return divider+(track.id?
       `<button class="album-row" data-song="${escape(track.id)}">${content}${icon('arrow')}</button>`:
       `<div class="album-row album-extra">${content}</div>`)
  }).join('')
  root.insertAdjacentHTML('beforeend',`
    <div class="album-layout">
      <div class="album-art">
        <button class="album-sleeve" aria-label="放大封面　${artworkLabel}">
          <span class="album-vinyl" aria-hidden="true"></span>
          <img src="${art}" alt="${artworkLabel}">
          <span class="album-lens">${icon('zoom')}</span>
        </button>
        ${edm}
      </div>
      <div class="album-info">
        <div class="album-meta"><b>${escape(record.category)}</b>${date?'<span>'+escape(date)+'</span>':''}${discs.length>1?'<span>'+discs.length+' 碟</span>':''}</div>
        <h1 lang="ja">${heading}</h1>
        ${!ref?'<div class="album-nickname">'+escape(record.nickname)+'</div>':''}
        <div class="album-series" lang="ja">${escape(record.series)}</div>
      ${basis}
      </div>
      <div class="album-tracks">
        <div class="album-heading"><h2>${ref?'关联原曲':'收录曲目'}</h2><span>${total}</span>
          ${extras?'<label><input type="checkbox">仅看歌曲</label>':''}
        </div>
        ${note?'<p class="album-note">'+note+'</p>':''}
        <div class="album-rows">${rows}</div>
      </div>
    </div>
    <dialog class="album-viewer" aria-label="唱片封面大图">
      <div><strong>${artworkLabel}</strong><button aria-label="关闭大图">${icon('close')}</button></div>
      <img alt="${artworkLabel}" src="${art}">
    </dialog>`)
  root.querySelector('[data-album-action="original"]').onclick=()=>kit.original(albumUrl(selected))
  const viewer=root.querySelector('.album-viewer')
  const close=()=>viewer.close()
  root.querySelector('.album-sleeve').onclick=()=>viewer.showModal()
  viewer.querySelector('button').onclick=close
  viewer.onclick=e=>{if(e.target===viewer)close()}
  for(const btn of root.querySelectorAll('[data-edition]')){
    btn.onclick=()=>{
      const i=Number(btn.dataset.edition)
      if(selected!==i){
        kit.replace(albumUrl(i))
        root.querySelector('[data-edition="'+i+'"]')?.focus({preventScroll:true})
        if(window.archiveMotion())
          root.querySelector('.album-sleeve>img')?.animate([{opacity:.4},{opacity:1}],{duration:240})
      }
    }
  }
  const checkbox=root.querySelector('.album-heading input')
  if(checkbox)checkbox.onchange=()=>root.querySelector('.album-rows').classList.toggle('album-songs-only',checkbox.checked)
  root.querySelector('.album-rows').onclick=e=>{
    const song=e.target.closest('[data-song]')
    if(song)kit.open(song.dataset.song)
  }
}

;
window.renderSong=function(root,kit,songId){
  'use strict'
  const {db,img}=kit
  const s=db.songs.find(x=>x.id===songId)
  if(!s){kit.original(songId);return}
  const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  const icon=d=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"><path d="'+d+'"/></svg>'
  const arrow=icon('M3 12H21M14 5L21 12L14 19')
  const back=icon('M21 12H3M10 5L3 12L10 19')
  const lens=icon('M17.5 10a7.5 7.5 0 1 1-15 0a7.5 7.5 0 1 1 15 0M16 16l6 6')
  const button=(route,body,cls='')=>'<button type="button" class="'+cls+'" data-sg="'+esc(route)+'">'+body+'</button>'
  const discs=s.discIds.map(id=>db.releases.find(r=>r.id===id))
  const lead=discs[0], orig=lead.category==='原曲参考', heading=orig?'原曲唱片':'收录唱片'
  const artists=s.versions[0]?.artist||s.game[0]?.singers.join('、')||s.withmeets?.[0]?.members.join('、')
  const shortNames=s.versions[0]?.singers||[]
  const artistNote=orig?(s.game.length?'游戏翻唱':'配信点唱'):(shortNames.length<=4&&shortNames.join('、')!==artists?shortNames.join('、'):'')
  const credits=[['作词',s.lyricists],['作曲',s.composers],['编曲',s.arrangers],['原唱',s.originalArtist?[s.originalArtist]:[]]]
  const cards=db.annual.cards.filter(x=>x.song===s.id)
  const voices=db.archive.cards.filter(c=>c.song===s.id||c.stories.some(x=>x.song===s.id)).length
  const episodes=db.archive.wm.filter(r=>r.song===s.id)
  const readings=(voices?button('archive/cards/'+s.id,'卡片故事 <span>'+voices+' 张</span>'+arrow,'sg-more'):'')+
    (episodes.length?button('archive/wm/'+s.id,'WM 歌曲考古 <span>'+episodes.length+' 场</span>'+arrow,'sg-more'):'')
  const stage=db.annual.stage.filter(x=>x.song===s.id)
  // Keep the journal's selected artwork when opening a feature.
  const main={s662:'10314190',s502:'10225010',s504:'10314011',s675:'10415071',s648:'10315160',s579:'10214091',s705:'10415091'}[s.id]
  const first=cards.find(x=>x.card===main)||cards[0]
  const images=[first,...stage,...cards.filter(x=>x!==first)].filter(Boolean)
  const gallery='gallery/'+s.id, album=r=>'album/'+r.id+'/0'
  const record=(r,alt)=>'<span class="sg-disc"><i></i><img alt="'+esc(alt)+'" src="'+esc(img(r.editions[0].file))+'"></span>'
  const related=db.annual.edges.some(x=>[x.a,x.b].includes(s.id))
  const counters=[cards.length&&cards.length+' 张卡面',stage.length&&stage.length+' 张舞台照'].filter(Boolean).join(' · ')
  const pad=n=>String(n).padStart(2,'0')
  const section=(title,sub)=>'<h2>'+title+'<em>'+sub+'</em></h2>'
  const showList=discs.map(r=>{
    const no=r.tracks.filter(t=>t.id===s.id).map(t=>t.no).join(' / ')
    const label=[r.date,r.nickname||r.category,no?'曲序 '+no:''].filter(Boolean).join('　')
    return button(album(r),record(r,'')+'<span><strong>'+esc(r.title)+'</strong><small>'+esc(label)+'</small></span>'+arrow,'sg-release')
  }).join('')
  const links=new Map()
  const add=(label,url)=>{if(/^https?:\/\//i.test(url)&&!links.has(url))links.set(url,label)}
  for(const item of s.story?.citations||[])add(item.label,item.url)
  for(const item of s.withmeets||[])add('配信记录 · '+item.date,item.source)
  add('曲目资料',s.source)
  add('萌娘百科',s.moe?.url)
  add(orig?'原曲收录':'唱片出处',lead.editions[0].source)
  if(lead.catalogSource)add('发行目录 · '+lead.catalogNumber,lead.catalogSource)
  const refs=new Map()
  for(const ref of s.story?.refs||[]){
    if(!refs.has(ref.label))refs.set(ref.label,[])
    refs.get(ref.label).push(ref.line)
  }
  const sources=Array.from(refs,([label,lines])=>'<li>'+esc(label)+' <span>第 '+esc(lines.join('、'))+' 行</span></li>').join('')
  const outbound=Array.from(links,([url,label])=>'<a href="'+esc(url)+'" target="_blank" rel="noreferrer">'+esc(label)+' ↗</a>').join('')
  const notes=s.story?.text?'<p>'+esc(s.story.text)+'</p>':
    s.game.map(g=>'<p>'+esc(g.term)+' 期游戏版由'+esc(g.singers.join('、'))+'演唱。'+(g.center?'中心成员为'+esc(g.center)+'。':'')+'</p>').join('')+
    (s.withmeets||[]).map(w=>'<p>'+esc(w.date)+' 的 With×MEETS《'+esc(w.name)+'》中，'+esc(w.members.join('、'))+esc(w.mode)+'了这首歌。</p>').join('')
  root.innerHTML='<div class="sg-sheet">'+
    '<div class="sg-bar">'+button('back',back+'返回','sg-back')+
      button('lobby','<img alt="" src="'+esc(kit.logo)+'"><b>莲之空档案馆<small>HASUNOSORA ARCHIVE</small></b>','sg-logo')+
      '<nav aria-label="分馆">'+button('story','故事馆')+button('music','音乐馆')+'</nav>'+
      button('search',lens+'<span>搜索</span>','sg-find')+'</div>'+
    '<div class="sg-top"><div class="sg-plate">'+
      (images.length?button(gallery,'','sg-image'):button(album(lead),record(lead,lead.title),'sg-image sg-still'))+
      '<div class="sg-caption">'+(images.length?'<span aria-live="polite"></span>':'<span>'+esc(heading+' · '+lead.title)+'</span>')+
      (images.length>1?'<div>'+button('prev',back+'<span>上一张</span>','sg-round')+'<em></em>'+button('next',arrow+'<span>下一张</span>','sg-round')+'</div>':'')+'</div></div>'+
      '<div class="sg-meta"><div class="sg-kicker"><em>Song Archive</em><i></i>'+esc(s.kind)+(s.release?'　'+(s.upcoming?'预定 ':'')+esc(s.release.replaceAll('-','.')):'')+'</div>'+
      '<h1 lang="ja" class="'+(s.title.length>18?'sg-long':'')+'">'+esc(s.title)+'</h1>'+
      '<div class="sg-artist">'+esc(artists)+(artistNote?'<small>'+esc(artistNote)+'</small>':'')+'</div>'+
      '<dl>'+credits.filter(([,v])=>v?.length).map(([label,v])=>'<dt>'+label+'</dt><dd>'+esc(v.join('、'))+'</dd>').join('')+'</dl>'+
      '<div class="sg-actions">'+button('original','查看完整档案'+arrow,'sg-primary')+(related?button('links/'+s.id,'歌曲关系 ↗'):'')+'</div></div></div>'+
    '<div class="sg-lower"><div class="sg-prose">'+(s.story?.text?section('歌与故事',esc(s.story.type)):section('翻唱记录','Cover'))+archiveEvidence.html('song',s)+notes+
       (s.id==='s806'?'<p>花帆卡 1031532 与吟子卡 1041517 的特训 1 都点出了曲名。105 期第 5 话 Part 6 第 532 行另说到第一次独自写词，却没有说是哪首。</p>':'')+
       (s.story?.addendum?'<h3>企划与舞台补记</h3>'+window.evidenceTags(s.story.addendum.evidence)+'<p>'+esc(s.story.addendum.text)+'</p>':'')+
       '<div class="sg-study">'+readings+(images.length?button(gallery,'卡面与舞台 <span>'+counters+'</span>'+arrow,'sg-more'):'')+'</div>'+
       '<details><summary>资料出处 <span>'+esc(refs.size+links.size)+'</span></summary>'+(sources?'<ul>'+sources+'</ul>':'')+'<div>'+outbound+'</div></details></div>'+
       '<div class="sg-albums">'+section(heading,orig?'Original':'Discography')+showList+'</div></div>'+
    '<div class="sg-end">'+button('back',back+'返回')+button('original','完整歌曲档案 '+arrow)+'</div></div>'
  let position=0
  function paint(){
    const pic=images[position]
    const caption=pic.card?'同名卡面 · '+pic.member+'　'+pic.card:'舞台 · '+db.shows.find(f=>f.id===pic.show)?.label
    const photo=root.querySelector('.sg-image')
    photo.innerHTML='<img alt="'+esc(caption)+'" src="'+esc(img(pic.file))+'">'
    photo.setAttribute('aria-label',caption+'，查看图集')
    root.querySelector('.sg-caption>span').textContent=caption
    if(images.length>1)root.querySelector('.sg-caption em').textContent=pad(position+1)+' / '+pad(images.length)
  }
  if(images.length)paint()
  root.onclick=e=>{
    const target=e.target.closest('[data-sg]')
    if(!target)return
    const key=target.dataset.sg
    if(key==='back')kit.back()
    else if(key==='search')kit.search()
    else if(key==='original')kit.original(s.id)
    else if(key==='prev'||key==='next'){
      position=(position+(key==='prev'?-1:1)+images.length)%images.length
      paint()
    }else kit.open(key)
  }
  root.scrollTop=0
}

;
window.mountCatalog=function(root,kit){
 const {db,open,img}=kit
 const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const normalize=s=>String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
 const records=new Map(db.releases.map(r=>[r.id,r]))
 const works=db.songs.map(s=>{
   const list=s.discIds.map(id=>records.get(id))
   const artist=s.versions[0]?.artist||s.game[0]?.singers?.join('、')||s.withmeets?.[0]?.members?.join('、')||s.kind
   const terms=[s.title,s.english,s.aliases,s.reading,s.originalArtist,artist,s.versions.map(v=>[v.artist,v.singers]),s.game.map(v=>v.singers),list.map(r=>[r.title,r.nickname,r.aliases])].flat(Infinity).filter(Boolean).map(normalize)
   return {s,terms,artist,cover:img(list[0].editions[0].file)}
 })
 const filters=[['全部',()=>true],['花帆参与',s=>s.kaho],['有剧情线索',s=>s.story&&s.story.type!=='发行资料'],['Fes×LIVE',s=>s.fesIds.length],['花帆的音乐盒',s=>s.musicBox],['翻唱',s=>!s.versions.length]]
 root.innerHTML='<div class="cl-wrap"><div class="cl-nav"><button data-cl="back">←　返回</button><button data-cl="lobby">大厅</button><button data-cl="story">故事馆</button><button data-cl="music">音乐馆</button></div>'+
 '<div class="cl-heading"><div><div>SONG INDEX</div><h1>全部歌曲</h1></div><input type="search" placeholder="搜歌名、成员或专辑" aria-label="查找歌曲" autocomplete="off"></div>'+
 '<div class="cl-bar"><div>'+filters.map(([label],i)=>'<button data-cat="'+i+'">'+label+'</button>').join('')+'</div><div><span aria-live="polite"></span><select aria-label="排序"><option value="old">发行正序</option><option value="new">发行倒序</option><option value="kana">按读音</option></select></div></div>'+
 '<div class="cl-results"></div></div>'
 const q=s=>root.querySelector(s)
 let category=0
 function render(){
   const tokens=q('input').value.trim().split(/\s+/).map(normalize)
   const selected=works.filter(({s,terms})=>filters[category][1](s)&&tokens.every(t=>/^(1专|一专)$/.test(t)?s.discIds.includes('d321'):terms.some(v=>v.includes(t))))
   const order=q('select').value
   selected.sort(({s:a},{s:b})=>order==='kana'?(a.reading||a.title).localeCompare(b.reading||b.title,'ja'):(!a.release)-(!b.release)||(a.release||'').localeCompare(b.release||'')*(order==='new'?-1:1))
   root.querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.cat)===category)))
   q('.cl-bar span').textContent=selected.length+' 首'
   q('.cl-results').innerHTML=selected.map(({s,artist,cover})=>'<button data-cl="'+esc(s.id)+'"><img loading="lazy" alt="" src="'+esc(cover)+'"><span><strong>'+esc(s.title)+'</strong><small>'+esc(artist)+'</small></span><time>'+esc(s.release?.slice(0,4)||'')+'</time><i>⟶</i></button>').join('')||'<p>没有找到歌曲。<button data-cl="reset">清除筛选</button></p>'
 }
 root.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const {cat,cl}=b.dataset
  if(cat!==undefined){category=Number(cat);render()}
  else if(cl==='reset'){q('input').value='';category=0;render()}
  else if(cl==='back')kit.back()
  else if(cl)open(cl)
 }
 q('input').oninput=render
 q('select').onchange=render
 render()
}

;
;(() => {
  'use strict'
  // Keep one record per visible article, even when it mentions several songs.
  window.indexRecords = function (db, add) {
    const {archive:a, annual, memories, songs} = db
    const byId = list => new Map(list.map(x => [x.id, x]))
    const works = byId(songs), members = byId(db.members), releases = byId(db.releases), shows = byId(db.shows)
    const unique = values => [...new Set(values.flat(Infinity).filter(Boolean))]
    const text = (...parts) => parts.flat(Infinity).filter(Boolean).join('　')
    const label = (...parts) => parts.filter(Boolean).join(' · ')
    const title = id => works.get(id)?.title
    const names = ids => unique([...ids].map(id => a.labels[id])).join('、')
    const people = ids => [...(ids || '')].map(id => [members.get(id)?.cn, members.get(id)?.name, a.labels[id]])
    const aliases = id => {
      const s = works.get(id)
      return s && [s.title, s.moe?.title, s.reading, s.english]
    }
    const covers = new Map(songs.map(s => {
      const disc = releases.get(s.discIds[0])
      const n = disc?.tracks.find(t => t.id === s.id)?.preferredEdition || 0
      return [s.id, disc?.editions[n]?.file]
    }))
    const clock = n => Math.floor(n/60) + ':' + String(Math.floor(n%60)).padStart(2,'0')
    const stamp = row => Number.isFinite(row.start) ? clock(row.start) + '–' + clock(row.end) : ''
    function put(type, heading, subtitle, body, keys, route, focus, file, notes) {
      add({type, title:heading, subtitle, body, aliases:unique(keys), file, route, focus, notes})
    }
    const position = (list, row) => list.filter(other => other.song === row.song).indexOf(row)
    for (const m of memories) {
      put('回忆', label(title(m.song), m.kind), label('歌曲回忆', names(m.people), m.date),
        text(m.text, m.level, m.basis, m.position, stamp(m)), [aliases(m.song), people(m.people)],
        'memories/song/' + m.song, {record:'memory', index:position(memories,m)}, covers.get(m.song))
    }

    function article(tab, id, heading, subtitle, body, keys, index = 0, file = covers.get(id), notes) {
      put(tab === 'cards' ? '卡片' : '专题', heading, subtitle, body, [aliases(id), keys],
        'archive/' + tab + (id ? '/' + id : ''), {record:'arc', index}, file, notes)
    }
    const pictures = new Map()
    for (const photo of annual.cards) {
      const key = photo.card.slice(0,7)
      if (!pictures.has(key)) pictures.set(key, [])
      pictures.get(key).push(photo)
    }
    for (const c of a.cards) {
      const images = pictures.get(c.id)
      const story = c.stories.map(x => text(x.stage, x.basis, x.song !== c.song && title(x.song), x.text))
      article('cards', c.id, label(title(c.song), names(c.people)), label('卡片语音与故事', c.rarity, c.id),
        text(story.length ? story : c.noVoice, images.map(x => x.card)),
        [c.id, people(c.people), aliases(c.song), c.stories.map(x => aliases(x.song)),
          images.map(x => [x.card, x.name, x.member])], 0, images[0].file)
    }
    for (const r of a.books) {
      const id = r.songs[0]
      const list = id ? a.books.filter(b => b.songs.includes(id)) : a.books
      article('books', id, r.title, label('莲 Note 小说', r.writer+(r.bylineVerified?'':'（署名待核）'), r.date), text(r.text, r.jp, names(r.people),
        r.level, r.songs.map(title)), [r.jp, '莲Note', r.writer, people(r.people), r.songs.map(aliases)], list.indexOf(r))
    }
    for (const r of a.heritage) {
      const versions = works.get(r.song).game.map(g => text(g.term + '期', g.singers))
      article('heritage', r.song, title(r.song), label('传统曲传承', r.level),
        text(r.origin, r.text, r.after, versions), [r.origin], position(a.heritage,r))
    }
    for (const r of a.bonds) {
      article('bonds', r.song, label(names(r.people), title(r.song)), label('人物关系', r.kind),
        text(r.text, r.proof), [people(r.people)], position(a.bonds,r))
    }
    for (const r of a.wm) {
      const notes = r.notes.map(n => text(n.mode, stamp(n), n.text, n.basis))
      article('wm', r.song, label(title(r.song), r.title), label('WM 歌曲考古', r.date),
        text(notes, r.checks?.map(c=>[c.label,c.text]), '当期：' + names(r.people)), ['With×MEETS', '配信', r.box && '花帆的音乐盒', people(r.people)],
        position(a.wm,r))
    }
    for (const s of songs) {
      if (s.kind === '莲之空') {
        const roles = a.credits[s.id] || []
        const labels = roles.map(r => r.role + ' · ' + names(r.people))
        article('authors', s.id, s.title, '剧情词曲作者',
          text(labels.length ? [labels, s.story?.text] : '剧中词曲待核',
            '唱片作词', s.lyricists.join('、') || '待核', '唱片作曲', s.composers.join('、') || '待核'),
          [roles.map(r => people(r.people)), s.lyricists, s.composers], 0, covers.get(s.id),
          {credits:[['剧中分工',labels.join('、') || '待核'],['唱片作词',s.lyricists.join('、') || '待核'],
            ['唱片作曲',s.composers.join('、') || '待核']],passage:labels.length?s.story?.text:''})
      }
      const dates = a.first[s.id]
      const state = dates.some(e => e.show || e.mode.includes('活动') || e.mode.startsWith('WM '))
        ? '有演出或配信记录' : '舞台首演待核'
      article('first', s.id, s.title, label('初披露', state),
        text(dates.map(e => text(e.date, e.mode, e.title)), !dates.some(e => !['发行','预定发行'].includes(e.mode)) &&
          '暂未确认莲之空的初披露日期。'), ['首演', dates.map(e => e.show)])
    }
    a.log.trim().split(/\r?\n\r?\n/).forEach((section,index) => {
      const [heading, ...lines] = section.split(/\r?\n/)
      put('专题', heading, '更新日志', text(lines), [], 'archive/log', {record:'log', index})
    })

    for (const e of annual.edges) {
      const adjacent = annual.edges.filter(x => x.a === e.a || x.b === e.a)
      const show = shows.get(e.show)
      put('歌曲关系', title(e.a) + ' × ' + title(e.b), label('歌曲关系', e.kind, e.level),
        text(e.text, show?.date, show?.label), [aliases(e.a), aliases(e.b)],
        'links/' + e.a, {record:'edge', index:adjacent.indexOf(e)}, covers.get(e.b))
    }
    for (const m of annual.months) {
      const [year, month] = m.key.split('-')
      const date = year + '年' + Number(month) + '月'
      const term = m.key === '2023-03' ? '出道序章' : m.term + '期'
      const route = 'timeline/' + m.key
      const focus = (record,index) => ({record, index, month:m.key})
      // Album, show and memory details have their own routes. Summarize them once per month.
      put('时间轴', date, label('剧情音乐时间轴', term),
        text(m.chapters.map(c => c.title), m.discs.map(id => releases.get(id).title),
          m.shows.map(id => [shows.get(id).date,shows.get(id).label]), m.mem.map(i => title(memories[i].song)),
          m.readings.map(r => [r.kind, r.songs.map(title)]), m.wm.length && 'With×MEETS 目录 · ' + m.wm.length + ' 场'),
        [m.key], route, focus('month',0))
      m.chapters.forEach((c,i) => {
        put('时间轴', c.title, label('活动记录', term, date), text(c.caption, c.code, c.hits.map(h => [title(h.song), h.refs])),
          [m.key, c.code, c.title.replace('話','话'), c.hits.map(h => aliases(h.song))],
          route, focus('chapter',i), covers.get(c.hits[0]?.song))
      })
      m.wm.forEach((w,i) => {
        const target = w.tracks.length ? {...focus('dated',i), match:w.name} : focus('schedule',i)
        const body = w.tracks.length ? text(w.tracks.map(t => [t.mode,title(t.song)]))
          : label(term, '当月配信目录', '游戏场次目录仅核实日期和标题。')
        put('时间轴', w.name, label('With×MEETS', w.date), body,
          ['配信', 'WM', w.tracks.map(t => aliases(t.song))], route, target, covers.get(w.tracks[0]?.song))
      })
      m.readings.forEach((r,i) => {
        put('时间轴', r.songs.map(title).join('、'), label('剧情时间轴', r.kind, r.date),
          text(r.text, r.refs.map(x => x.label)), r.songs.map(aliases), route,
          {...focus('dated',i), match:r.text}, covers.get(r.songs[0]))
      })
    }
    annual.interludes.forEach((r,index) => {
      const month = annual.months[0].key
      put('时间轴', title(r.song), '未定月的间章与外传', text(r.refs), [aliases(r.song)],
        'timeline/' + month, {record:'interlude', index, month}, covers.get(r.song))
    })
  }
})()

;
(() => {
  'use strict';
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  let last;
  let shelf;

  // Resolve the label lazily, even when filtering has replaced the grid.
  function prepare(event) {
    if (!window.archiveMotion() || (event.type === 'pointerover' && !pointer.matches)) return;
    const item = event.target.closest('.rs-grid:not(.rs-list) .rs-album');
    if (!item || item.classList.contains('rs-pressed')) return;
    const cover = item.querySelector('.rs-cover img');
    if (!cover?.src) return;
    item.style.setProperty('--rs-label', 'url(' + JSON.stringify(cover.src) + ')');
    item.classList.add('rs-pressed');
  }

  function changeSleeve(old, current) {
    const sleeve = current.image.parentElement;
    const overlay = document.createElement('span');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.className = 'album-turning';
    overlay.append(old.image.cloneNode(false));
    sleeve.querySelector('.album-turning')?.remove();
    sleeve.append(overlay);
    const side = current.edition > old.edition ? 1 : -1;
    const tilt = degrees => 'perspective(1250px) rotateY(' + side * degrees + 'deg)';
    overlay.style.transformOrigin = side === 1 ? 'left center' : 'right center';
    const turn = overlay.animate([
      {transform:tilt(0), opacity:1},
      {transform:tilt(52), opacity:1, offset:.62},
      {transform:tilt(82), opacity:0}
    ], {duration:395, easing:'cubic-bezier(.4,0,.19,1)'});
    const clean = () => overlay.remove();
    turn.finished.then(clean, clean);
    current.image.animate([
      {transform:'translateX(' + side * 2 + '%) scale(.976)'},
      {transform:'translateX(0) scale(1)'}
    ], {duration:460, easing:'cubic-bezier(.2,.65,.16,1)'});
  }

  window.addEventListener('spring-page', ({detail:{key,route}}) => {
    if (key === 'music' && !shelf) {
      shelf = document.getElementById('shelf');
      shelf?.addEventListener('pointerover', prepare);
      shelf?.addEventListener('focusin', prepare);
    }
    const old = last;
    last = null;
    if (key !== 'album') return;
    const [,id,edition] = route.split('/');
    const image = document.querySelector('#album .album-sleeve > img');
    if (!image) return;
    last = {id, edition:Number(edition || 0), image};
    if (old?.id === id && old.edition !== last.edition && window.archiveMotion() && image.animate) {
      changeSleeve(old, last);
    }
  });
})();

;
;(()=>{
'use strict'
// A chapter and a calendar entry use the same script references and permanent link.
window.createChronicleReader=function(page,{kit,rows,parts,esc,route,opts,citation,related,jump}){
 const book=page.querySelector('.ycBook')
 const byId=new Map(rows.map(s=>[s.id,s]))
 const allIds=parts.flatMap(part=>part.sections.flatMap(s=>s[3]))
 const number=n=>n==='尾声'?n:'第'+n+'章'
 const title=(part,hidden)=>hidden?part.term:part.title
 const targetFor=id=>'yc-prose-'+id
 const containing=id=>parts.findIndex(p=>p.sections.some(s=>s[3].includes(id)))
 let shield=false,active=-1,scheduled=false
 function section([id,date,name,ids],i){
   const head=i?'<h3><small>'+esc(date)+'</small>'+esc(name)+'</h3>':''
   return '<section class="ycSection" id="yc-sec-'+id+'">'+head+ids.map(id=>{
     const row=byId.get(id),note=allIds.indexOf(id)+1
     const paras=(row.reading||row.text).split(/\n+/).filter(Boolean)
     const btn='<button class="ycMarkRef" data-cite="'+id+'" aria-label="第 '+note+' 处注释，查看出处与相关人物" aria-expanded="false" aria-controls="yc-note-'+id+'">'+note+'</button>'
     return '<div class="ycPassage" id="'+targetFor(id)+'">'+paras.map((p,j)=>
       '<p>'+esc(p)+(j===paras.length-1?btn:'')+'</p>').join('')+
       '<aside hidden class="ycFootnote" id="yc-note-'+id+'"></aside></div>'
   }).join('')+'</section>'
 }
 function chapter(i){
   const part=parts[i]
   return '<div class="ycNarrative"><header><div>'+esc(number(part.number))+'　 /　'+esc(part.term)+'</div><h2>'+esc(part.title)+'</h2></header>'+
     part.sections.map(section).join('')+'</div>'
 }
 function showNote(b){
   const id=b.dataset.cite,note=book.querySelector('#yc-note-'+id),row=byId.get(id)
   if(note.hidden&&!note.firstChild){
     note.innerHTML='<strong>'+esc(row.title)+'</strong><span class="ycWhen">'+esc(row.when)+'</span>'+
       (row.note?'<p class="ycAside">'+esc(row.note)+'</p>':'')+related(row)+
       '<div class="ycFollow">'+route('chronicle/'+id,'查看年表条目 →')+'</div>'
     note.querySelector('details').open=true
   }
   note.hidden=!note.hidden
   b.setAttribute('aria-expanded',String(!note.hidden))
   if(!note.hidden&&b.getBoundingClientRect().bottom>innerHeight-140)b.scrollIntoView({block:'center'})
 }
 function expose(index){
   const group=book.querySelector('#yc-ch-'+index)
   if(!group.querySelector('.ycNarrative'))group.insertAdjacentHTML('beforeend',chapter(index))
 }
 function scrollToPart(key){
   if(key==='top'){page.scrollTop=0;return}
   const node=book.querySelector('#yc-'+key)
   if(!node)return
   node.scrollIntoView({block:'start',behavior:'instant'})
   node.setAttribute('tabindex','-1')
   node.focus({preventScroll:true})
 }
 function highlight(){
   scheduled=false
   if(page.hidden||book.hidden)return
   const entries=[...book.querySelectorAll('.ycChapter')]
   let ix=0
   for(let i=0;i<entries.length;i++)if(entries[i].getBoundingClientRect().top<Math.min(260,innerHeight*.4))ix=i
   if(page.scrollTop+page.clientHeight>=page.scrollHeight-10)ix=parts.length-1
   if(ix===active)return
   active=ix
   book.querySelectorAll('.ycToc button').forEach((b,i)=>b.setAttribute('aria-current',i===ix?'location':'false'))
 }
 page.addEventListener('scroll',()=>{
   if(!scheduled&&!book.hidden){scheduled=true;requestAnimationFrame(highlight)}
 },{passive:true})
 book.addEventListener('click',e=>{
   const b=e.target.closest('button')
   if(!b)return
   if(b.dataset.cite)showNote(b)
   if(b.dataset.part!==undefined)scrollToPart('ch-'+b.dataset.part)
 })
 book.addEventListener('toggle',e=>{
   const d=e.target
   if(d.open&&d.dataset.volume!==undefined&&book.contains(d))expose(Number(d.dataset.volume))
 },true)
 function draw(protect,focus,returning,top){
   shield=protect
   const hidden=shield
   const nth=containing(focus)
   const heading=(p,i)=>'<button data-part="'+i+'"><small>'+esc(number(p.number))+'</small>'+esc(title(p,hidden))+'</button>'
   const content=parts.map((p,i)=>{
     const attr=' class="ycChapter" id="yc-ch-'+i+'"'
     if(hidden)return '<details'+attr+' data-volume="'+i+'"><summary>'+esc(number(p.number))+'　·　'+esc(p.term)+'<span>展开本章</span></summary></details>'
     return '<article'+attr+'>'+chapter(i)+'</article>'
   }).join('')
   book.innerHTML='<nav class="ycToc" aria-label="故事目录"><h2>目　录</h2>'+parts.map(heading).join('')+
     '<p>点段末数字，查日文出处、人物与歌曲。</p>'+route('chronicle/records','查阅完整年表 →')+'</nav>'+
     '<div class="ycProse">'+content+'<footer>＊　＊　＊<p>故事依日文活动记录重述。三月的两篇间章与剧场版按情节穿插，篇章顺序仅供连读。各段出处见段末小注。</p>'+
     route('chronicle/records','按日期查演出、配信与唱片 →')+'</footer></div>'
   jump.innerHTML=opts([['','跳到章节'],['top','回到开头'],...parts.flatMap((p,i)=>[
      ['ch-'+i,number(p.number)+' · '+title(p,hidden)],
      ...hidden?[]:p.sections.slice(1).map(s=>['sec-'+s[0],'　'+s[2]])
   ])])
   active=-1
   if(returning)page.scrollTop=top
   else if(nth>=0)scrollToPart(shield?'ch-'+nth:'prose-'+focus)
   else page.scrollTop=0
   highlight()
 }
 function protect(){
   const old=active
   const start=page.scrollTop<book.offsetTop-70
   const next=kit.shield(!shield)
   draw(next,'',false,0)
   if(!start&&old>=0)scrollToPart('ch-'+old)
 }
 return {draw,protect,scrollToPart}
}
})()

;
;(()=>{
'use strict'
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))
const unique=xs=>[...new Set(xs.filter(Boolean))]
const route=(id,label,css='')=>'<a class="'+css+'" href="#'+esc(id)+'">'+esc(label)+'</a>'
const external=(url,name)=>/^https?:\/\//.test(url||'')?'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(name)+' ↗</a>':''
const normal=v=>String(v).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'').replace(/[蓮澤沢綴霧島姫鈴錦學錄樂櫻]/g,c=>'莲泽泽缀雾岛姬铃锦学录乐樱'['蓮澤沢綴霧島姫鈴錦學錄樂櫻'.indexOf(c)])
const opts=(pairs)=>pairs.map(([id,label])=>'<option value="'+esc(id)+'">'+esc(label)+'</option>').join('')
const count=(rows,k)=>rows.filter(r=>r.group===k).length
const dateLabel=k=>k==='101'?'交接之际':k==='102-late'?'学年后段':k.slice(0,4)+' 年 '+Number(k.slice(-2))+' 月'
const termLabel={'101':'沙知的第一年','102':'三个人的名字','103':'从新生到同伴','104':'九个人的春天','105':'留给下一届','106':'又到校门前'}
const periods=['101','102','103','104','105','106']
const groups={story:'故事',live:'演出',wm:'配信',disc:'唱片',more:'补记'}
function library(db){
 const {annual,archive,musicBoxEpisode:box}=db, c=annual.chronicle
 const map=rows=>new Map(rows.map(o=>[o.id,o]))
 const songs=map(db.songs),members=map(db.members),shows=map(db.shows),discs=map(db.releases)
 const title=k=>songs.get(k)?.title||k
 const names=ids=>[...ids].flatMap(id=>[members.get(id)?.cn,members.get(id)?.name,archive.labels[id]])
 const aliases=ids=>ids.flatMap(id=>[title(id),songs.get(id)?.english,songs.get(id)?.aliases,songs.get(id)?.reading])
 const items=[]
 function put(month,term,group,o,extra){
   const tags=[month,term+'期',groups[group],o.title,o.when,o.kind,o.text,o.note,o.date,names(o.people),aliases(o.songs),extra].flat(Infinity).filter(Boolean)
   items.push({...o,group,month,term:String(term),find:normal(tags.join(' '))})
 }
 for(const row of c.scenes){
   const m=row.month,year=m==='101'?101:m==='102-late'?102:Number(m.slice(0,4))-1920-(Number(m.slice(-2))<4)
   put(m,year,'story',row,row.refs.flatMap(r=>[r,c.labels[r.slice(0,8)]]))
 }
 for(const m of annual.months){
   for(const id of m.shows){
     const f=shows.get(id)
     put(m.key,m.term,'live',{date:f.date,title:f.name,kind:f.type,people:c.live[id]||'',songs:unique(f.tracks.map(t=>t.id)),show:f},
       [f.label,f.venue,f.tracks.map(t=>t.title)])
   }
   for(const id of m.discs){
     const d=discs.get(id)
     put(m.key,m.term,'disc',{date:d.date,title:d.title,kind:'发行',people:c.credits[id]||'',songs:unique(d.tracks.map(t=>t.id)),disc:d},
       [d.nickname,d.category,d.aliases,d.tracks.map(t=>t.title)])
   }
   for(const w of m.wm){
     const notes=archive.wm.filter(r=>r.date===w.date&&r.title.trim()===w.name&&!r.box)
     put(m.key,m.term,'wm',{date:w.date,title:w.name,kind:'With×MEETS',people:w.people,
       songs:unique([...w.tracks.map(t=>t.song),...notes.map(n=>n.song)]),notes,tracks:w.tracks},
       ['WM',notes.map(n=>n.notes.map(p=>[p.mode,p.text])),w.tracks.map(t=>t.mode)])
   }
   for(const r of m.readings){
     put(m.key,m.term,'more',{date:r.date,title:r.kind,kind:'补记',people:'',songs:r.songs,reading:r},[r.text,r.refs.map(n=>n.label)])
   }
   if(m.key===box.date.slice(0,7)){
     const notes=archive.wm.filter(r=>r.box)
     put(m.key,m.term,'wm',{date:box.date,title:box.title,kind:box.series,box,people:'K',songs:notes.map(n=>n.song),notes,tracks:[]},
       ['WM',box.name,notes.map(n=>n.notes.map(p=>p.text))])
   }
 }
 const keys=['101','2022-04','2022-05','2022-06','102-late',...annual.months.map(m=>m.key)]
 items.sort((a,b)=>keys.indexOf(a.month)-keys.indexOf(b.month)||(a.date||'').localeCompare(b.date||''))
 return {items,keys,c,title,songs,members}
}
function mount(page,kit){
 const {db}=kit,{items,keys,c,title,songs,members}=library(db)
 const $=s=>page.querySelector(s),all=s=>Array.from(page.querySelectorAll(s))
 const episodes={103:'103rd',104:'104th',105:'105th'}
 const official=v=>'https://www.lovelive-anime.jp/hasunosora/103-105/story/'+episodes[v]+'/'
 const names=ids=>[...ids].map(id=>members.has(id)?route('profile/'+id,db.archive.labels[id],'ycPerson'):'<span>'+esc(db.archive.labels[id])+'</span>').join('')
 const songsOf=(ids,mode)=>ids.filter(k=>songs.has(k)).map(k=>route(mode+k,title(k),'ycSong')).join('')
 const level=window.evidenceTags
 const kinds=unique(items.filter(i=>i.group==='story').map(i=>i.kind))
 const people=unique(items.flatMap(i=>[...i.people]))
 const options=[...db.members.filter(m=>people.includes(m.id)).map(m=>[m.id,m.cn]),...people.filter(k=>!members.has(k)).map(k=>[k,db.archive.labels[k]])]
 let term='',target='',shield=kit.shield(),rowsByMonth=new Map(),reading=false
 page.innerHTML='<header class="ycBar"><div><button type="button" data-y="back">← 返回</button>'+route('lobby','莲之空档案馆','ycBrand')+
   '<span></span><button type="button" data-y="swap">查年表</button><select id="ycJump"  aria-label="年表快速定位"></select>'+route('timeline','剧情时间轴','ycOld')+'<button type="button" data-y="search" aria-label="全馆搜索"><span>全馆</span>搜索</button><button type="button" data-y="shield" role="switch"></button></div></header>'+
   '<div class="ycWrap"><header class="ycIntro"><div class="ycMark">HASUNOSORA　/　CHRONICLE</div><h1>莲之空年表</h1>'+
   '<p class="ycSummary">从沙知独守的部室，读到新生报到的校门口。<br>选一个名字，看看这个人在哪些故事里出现。</p>'+
   '<p class="ycMeta">整理　Morphesius · ChatGPT　 /　 收录至 '+esc(db.stats.asOf)+'</p></header>'+
   '<div class="ycBook" hidden></div><details class="ycGuide"><summary>日期和出处怎么看？</summary><div><p>学年从四月到次年三月。103 至 105 期的 '+c.chapters+' 话按日文活动记录目录归月。同月内依剧情排，排在一起的事未必发生在同一天。早年回忆和两部特别篇另作说明。106 期从最终话尾声起笔，后续以有日期的公开资料为主。</p>'+
   '<p>点「读故事」可以从头连读，也能从年表条目跳回正文。每则故事可展开日文出处，数字是剧本编号和行号。可信度标记说明正文的依据。相关歌曲包括配乐和延伸对读，实际登台曲目请看歌单。</p>'+
   '<p>演出按开演日，配信按播出日，唱片按发行日。配信中的回忆归在讲述当天。比如「103 期 4 月度」在 '+route('chronicle/2023-05','5 月 1 日')+' 举办。游戏目录里的 With×MEETS 和后来的声音节目分列。</p>'+
   '<p>人物筛选依据故事涉及的人物、场次名单和唱片中可核对的演唱者。没有个人名单的资料会略过。配信名单只说明出席。只想按月查歌，也可以打开'+route('timeline','原有剧情时间轴')+'。 '+route('principles','编纂原则')+'</p></div></details>'+
   '<section class="ycTools" aria-label="筛选年表"><nav aria-label="按学年筛选">'+[['','通览'],...periods.map(n=>[n,n+' 期'])].map(([id,txt])=>'<button data-term="'+id+'">'+txt+'</button>').join('')+'</nav>'+
   '<div class="ycFilters"><input id="ycQuery" type="search" aria-label="在年表中搜索" placeholder="搜歌名、人物、日期或剧本编号" autocomplete="off"><select id="ycWho" aria-label="按人物筛选">'+opts([['','全部人物'],...options])+'</select>'+
   '<select id="ycType" aria-label="按记录类别筛选">'+opts([['','全部记录'],['story','只读故事'],['live','Fes 演出'],['wm','配信'],['disc','唱片发行'],['more','广播与补记']])+'<optgroup label="故事主题">'+opts(kinds.map(k=>[k,k]))+'</optgroup></select>'+
   '<button data-y="reset">重置</button></div>'+
   '<div class="ycCount"><span aria-live="polite"></span><button data-y="kaho">只看花帆</button></div></section>'+
   '<div class="ycLayout"><aside class="ycRail" aria-label="跳到月份"></aside><div class="ycList"></div></div>'+
   '<footer class="ycFoot">'+route('guide','档案馆导览')+route('timeline','剧情时间轴')+route('contact','补充与纠错')+'<button data-y="top">回到页首 ↑</button></footer></div>'
 const jump=$('#ycJump'),q=$('#ycQuery'),who=$('#ycWho'),type=$('#ycType'),rail=$('.ycRail'),list=$('.ycList')
 function citation(row){
   const codes=unique(row.refs.map(r=>r.slice(0,8)))
   const sources=codes.map(id=>{
     const spans=row.refs.filter(r=>r.startsWith(id+':')).map(r=>r.slice(9).replace(/^(\d+)-\1$/,'$1').replace('-','–'))
     return '<li>'+esc(c.labels[id])+'<small>日文剧本 '+id+'　行 '+esc(spans.join('、'))+'</small></li>'
   })
   const urls=unique(codes.map(id=>id.slice(0,3)).filter(t=>episodes[t])).map(t=>external(official(t),t+' 期官网导读'))
   for(const [name,url] of row.sources||[])urls.push(external(url,name))
   return '<details class="ycRefs"><summary>日文出处 · '+(row.refs.length+(row.sources?.length||0))+'</summary><div>'+
     (sources.length?'<ul>'+sources.join('')+'</ul>':'')+urls.join(' ')+'</div></details>'
 }
 function scene(r,reveal=false){
   const code=r.refs[0]?.slice(0,6)
   const chapter=r.side?'特别篇':r.month==='2026-04'?'尾声':r.term==='101'||r.month==='102-late'?'后来回忆':r.term==='102'?'春季篇':'第 '+Number(code.slice(3))+' 话'
   const banner='<div class="ycKicker"><span>'+chapter+'</span><span>'+esc(r.kind)+'</span>'+esc(r.when)+'</div>'
   const body=()=>banner+'<h3>'+route('chronicle/'+r.id,r.title)+'</h3>'+r.text.split(/\n+/).map(p=>'<p>'+esc(p)+'</p>').join('')+
     (r.note?'<p class="ycAside">'+esc(r.note)+'</p>':'')+related(r)+route('chronicle/read-'+r.id,'从这里接着读 →','ycReadLink')
   if(reveal)return body()
   return '<article class="ycScene" id="yc-'+r.id+'">'+(shield?'<details class="ycHidden" data-reveal="'+r.id+'"><summary>'+chapter+'　·　展开这则故事</summary></details>':body())+'</article>'
 }
 function related(r){
   return '<div class="ycLinks">'+names(r.people)+'</div>'+
     (r.songs.length?'<div class="ycLinks"><small>相关歌曲</small>'+songsOf(r.songs,'')+'</div>':'')+
     '<div class="ycCheck">'+level(r.caution?['direct','pending']:r.film?['direct','support']:['direct'])+citation(r)+'</div>'
 }
 const prose=window.createChronicleReader(page,{kit,rows:c.scenes,parts:c.reading,esc,route,opts,related,jump})
 function noteRow(r){
   const n=r.notes[0]
   return '<div class="ycQuote">'+route((r.box?'musicbox/':'archive/wm/')+r.song,title(r.song)+' ↗')+' '+window.archiveEvidence.html('wm',n)+
     '<p>'+esc(n.text)+'</p><small>'+external(n.url,n.basis||'记录来源')+'</small></div>'
 }
 function dated(r){
   let label=esc(r.title),info='',source='',pic=''
   if(r.disc){
     const d=r.disc
     label=route('album/'+d.id+'/0',d.title+' →')
     pic='<img alt="" loading="lazy" src="'+esc(d.editions[0].file)+'">'
     info=esc(d.nickname||d.category)+'　·　'+d.tracks.length+' 轨'
     source=external(d.editions[0].source,'发行资料')
   }else if(r.show){
     const f=r.show
     label=route('show/'+f.id,f.name+' →')
     info=esc(f.venue)+'　·　'+f.tracks.length+' 首<div class="ycLinks">'+names(r.people)+'</div>'
     source=external(f.source,'歌单来源')+(c.castSources[f.id]?'　'+external(c.castSources[f.id],'出演名单'):'')
   }else if(r.reading){
     const w=r.reading
     info=esc(w.text)+'<div class="ycLinks">'+songsOf(r.songs,'')+'</div>'
     source=w.refs.map(x=>external(x.url,x.label)).filter(Boolean).join('　')
   }else if(r.box){
     label=route('musicbox/g204301',r.box.name+' · '+r.songs.length+' 首 →')
     info='花帆回忆起翻唱《Snow halation》时梢的笑容。这里记的是她讲起这件事的日子。<div class="ycLinks">'+songsOf(r.songs,'musicbox/')+'</div>'
     source=external(r.box.url,'SOUND ONLY 原节目')
   }else{
     info='<div class="ycLinks">'+names(r.people)+'</div>'
     if(r.tracks.length)info+='<div class="ycLinks"><small>'+esc(unique(r.tracks.map(t=>t.mode)).join('、'))+'</small>'+songsOf(unique(r.tracks.map(t=>t.song)),'')+'</div>'
     if(r.notes.length)info+='<details class="ycNotes"><summary>歌曲谈话 · '+r.notes.length+' 首</summary>'+r.notes.map(noteRow).join('')+'</details>'
     source='游戏配信目录'+unique(r.tracks.map(t=>t.source)).map(url=>'　'+external(url,'曲目出处')).join('')
   }
   const evidence=r.reading?(r.title==='特典发行'?['direct']:['secondary']):r.show?['support']:r.tracks?.length?['direct','secondary']:['direct']
   return '<article class="ycDate"><time datetime="'+r.date+'">'+r.date.slice(5).replace('-',' / ')+'</time><div><small>'+esc(r.kind)+'</small><h4>'+label+'</h4><div>'+info+'</div><div class="ycSource">'+level(evidence)+' '+source+'</div></div>'+pic+'</article>'
 }
 function renderMonth(key,rows){
   const scenes=rows.filter(r=>r.group==='story'),dates=rows.filter(r=>r.date)
   const totals=Object.entries(groups).slice(1).map(([g,name])=>count(dates,g)?name+' '+count(dates,g):'').filter(Boolean)
   let aside=false
   const story=scenes.map(s=>{
     const line=(!aside&&s.side)?'<p class="ycSide">同月别篇　·　两则间章与剧场版另列，顺序不代表发生先后。</p>':''
     if(s.side)aside=true
     return line+scene(s)
   }).join('')
   const expanded=!shield&&(!scenes.length||!!q.value.trim()||!!who.value)
   return '<section class="ycMonth" id="yc-'+key+'"><div class="ycHead"><h2>'+route('chronicle/'+key,dateLabel(key))+'</h2>'+
     (key>='2023-03'?route('timeline/'+key,'本月时间轴 ↗'):'')+'</div>'+story+
     (dates.length?'<details class="ycDates" data-month="'+key+'"'+(expanded?' open':'')+'><summary>'+totals.join('　·　')+'<small>按日查看</small></summary>'+
       (expanded?dateBody(dates):'')+'</details>':'')+'</section>'
 }
 function dateBody(rows){return '<div class="ycDateBody">'+rows.filter(r=>r.date).map(dated).join('')+'</div>'}
 function updateShield(){
   const toggler=$('[data-y=shield]')
   toggler.textContent='隐藏剧透　'+(shield?'开':'关')
   toggler.setAttribute('aria-checked',String(shield))
 }
 function redraw(){
   updateShield()
   all('[data-term]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.term===term)))
   $('[data-y=kaho]').textContent=who.value==='K'?'取消花帆筛选':'只看花帆'
   const words=q.value.trim().split(/\s+/).map(normal).filter(Boolean)
   const view=items.filter(i=>(!term||term===i.term)&&(!who.value||i.people.includes(who.value))&&
     (!type.value||i.group===type.value||i.group==='story'&&i.kind===type.value)&&words.every(w=>i.find.includes(w)))
   const n=count(view,'story')
   $('.ycCount span').textContent=n+' 则故事　·　'+(view.length-n)+' 条日期记录'+(shield?'　·　已折叠':'')
   const years=unique(view.map(i=>i.term))
   rowsByMonth=new Map()
   for(const r of view){
     if(!rowsByMonth.has(r.month))rowsByMonth.set(r.month,[])
     rowsByMonth.get(r.month).push(r)
   }
   let nav='',content=''
   for(const yr of years){
     const months=[...rowsByMonth].filter(([,rows])=>rows[0].term===yr)
     nav+='<div><b>'+yr+' 期</b><div>'+months.map(([key])=>'<button data-jump="'+key+'" aria-label="'+dateLabel(key)+'">'+(key.length===7?Number(key.slice(-2))+'月':key==='101'?'前史':'后段')+'</button>').join('')+'</div></div>'
     content+='<div class="ycYear"><strong>'+yr+'<small> 期</small></strong><span>'+esc(termLabel[yr])+'</span></div>'+months.map(([key,rows])=>renderMonth(key,rows)).join('')
   }
   jump.innerHTML=opts([['','跳到月份'],['top','回到筛选'],...[...rowsByMonth].map(([key,rows])=>[key,rows[0].term+' 期 / '+dateLabel(key)])])
   rail.innerHTML=nav
   rail.hidden=!years.length
   list.innerHTML=content||'<p class="ycNone">没有符合这些条件的记录。<button data-y="reset">查看完整年表</button></p>'
   if(target)$('#yc-'+target)?.classList.add('ycFocus')
 }
 function moveTo(id){
   const node=$('#yc-'+id)
   if(!node)return
   $('.ycFocus')?.classList.remove('ycFocus')
   node.classList.add('ycFocus')
   node.scrollIntoView({block:'start',behavior:'instant'})
   node.setAttribute('tabindex','-1')
   node.focus({preventScroll:true})
 }
 function clear(){
   q.value=who.value=type.value=term=target=''
 }
 function refresh(){
   target=''
   redraw()
   if($('.ycTools').getBoundingClientRect().top<$('.ycBar').getBoundingClientRect().bottom)$('.ycTools').scrollIntoView({block:'start'})
 }
 jump.onchange=()=>{
   if(reading&&jump.value)prose.scrollToPart(jump.value)
   else if(jump.value==='top')$('.ycTools').scrollIntoView({block:'start'})
   else if(jump.value)moveTo(jump.value)
   jump.value=''
 }
 q.oninput=refresh
 who.onchange=type.onchange=refresh
 page.addEventListener('toggle',e=>{
   const d=e.target
   if(d.tagName!=='DETAILS'||!d.open||!page.contains(d)||d.childElementCount>1)return
   if(d.dataset.month)d.insertAdjacentHTML('beforeend',dateBody(rowsByMonth.get(d.dataset.month)))
   if(d.dataset.reveal)d.insertAdjacentHTML('beforeend',scene(c.scenes.find(s=>s.id===d.dataset.reveal),true))
 },true)
 page.addEventListener('click',e=>{
   const a=e.target.closest('a[href^="#"]')
   if(a&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
     e.preventDefault()
     const r=a.hash.slice(1)
     if(r.startsWith('chronicle/')&&location.hash===a.hash&&$('#yc-'+r.slice(10)))moveTo(r.slice(10))
     else if(location.hash===a.hash){clear();redraw();moveTo(r.slice(10))}
     else kit.open(r)
     return
   }
   const b=e.target.closest('button')
   if(!b)return
   if(b.dataset.term!==undefined){term=b.dataset.term;refresh();return}
   if(b.dataset.jump){moveTo(b.dataset.jump);return}
   switch(b.dataset.y){
     case 'swap':kit.open(reading?'chronicle/records':'chronicle');break
     case 'back':kit.back();break
     case 'search':kit.search();break
     case 'shield':{
       if(reading){prose.protect();shield=kit.shield();updateShield();break}
       const anchor=all('.ycHead,.ycScene,.ycDates').find(n=>n.getBoundingClientRect().bottom>66)
       const prev=anchor?.getBoundingClientRect().top
       const monthId=anchor?.closest('.ycMonth')?.id
       shield=kit.shield(!kit.shield())
       redraw()
       if(anchor){
         const next=anchor.classList.contains('ycHead')?$('#'+monthId+' .ycHead'):anchor.id?$('#'+anchor.id):$('[data-month="'+anchor.dataset.month+'"]')
         if(next)page.scrollTop+=next.getBoundingClientRect().top-prev
       }
       break
     }
     case 'kaho':who.value=who.value==='K'?'':'K';refresh();break
     case 'reset':clear();refresh();break
     case 'top':page.scrollTop=0;break
   }
 })
 return (key,backwards,scroll)=>{
   const changed=shield!==kit.shield()
   shield=kit.shield()
   if(backwards&&!changed&&page.dataset.key===key){page.scrollTop=scroll;return}
   reading=!key||key.startsWith('read-')
   page.classList.toggle('ycReading',reading)
   $('.ycBook').hidden=!reading
   $('[data-y=swap]').textContent=reading?'查年表':'读故事'
   jump.setAttribute('aria-label',reading?'按章节跳转':'年表快速定位')
   page.dataset.key=key
   if(reading){
     updateShield()
     prose.draw(shield,key.slice(5),backwards,scroll)
     return
   }
   $('.ycBook').replaceChildren()
   if(!backwards)clear()
   target=keys.includes(key)||c.scenes.some(s=>s.id===key)?key:''
   redraw()
   if(target&&!backwards){
     const group=$('#yc-'+target+' .ycDates')
     if(group&&!shield)group.open=true
     moveTo(target)
   }
   else page.scrollTop=backwards?scroll:0
 }
}
window.renderChronicle=(page,kit,route,backwards,scrollTop)=>{
 if(!page.showYearbook)page.showYearbook=mount(page,kit)
 page.showYearbook(route.split('/')[1]||'',backwards,scrollTop)
}
})()

;
(()=>{
'use strict'
const $=id=>document.getElementById(id), db=window.archiveCatalog, art=window.springArt
const motion=window.archiveMotion
const img=path=>art[/^covers\/card(\d+)\.webp$/.exec(path)?.[1]]||path
document.documentElement.style.setProperty('--crest','url('+JSON.stringify(art.crest)+')')
const mounted=new Set()
let selected='lobby'
const finder=$('searchDesk'),reader=$('reader'),directory=$('directory')
const groups=[
 ['成员与演出',[['profiles','人物档案 · 成长经历'],['members','成员与小队 · 参唱记录'],['fes','Fes×LIVE 演出'],['gallery','卡面与舞台'],['archive/first','初披露'],['versions','版本对照'],['songs','全部歌曲']]],
 ['歌与故事',[['chronicle','莲之空年表'],['timeline','剧情时间轴'],['memories','歌曲回忆'],['links/s648','歌曲关系'],['archive/cards','卡片故事'],['archive/books','莲 Note 小说'],['oracle','世界观长读'],['names','人物长读'],['bloom','花帆篇']]],
 ['馆藏专题',[['musicbox/g204301','花帆的音乐盒'],['archive/wm','WM 歌曲考古'],['archive/bonds','人物关系'],['archive/authors','剧情词曲作者'],['archive/heritage','传统曲传承'],['archive/log','更新日志']]],
 ['关于档案馆',Object.entries(window.archiveSections).map(([id,p])=>[id,p.title])]
]
const titles=Object.fromEntries(groups.flatMap(g=>g[1]))
Object.assign(titles,{member:'成员档案',unit:'组合档案',show:'演出歌单',links:'歌曲关系',moment:'花帆的音乐盒',musicbox:'花帆的音乐盒',full:'完整档案',track:'曲目档案'})
function roomInfo(route){
 const [first,second]=route.split(/[/#]/)
 const name=first==='archive'?first+'/'+second:first
 const book=Object.hasOwn(springBooks,first)
 const kind=book?first:['full','track','musicbox','moment'].includes(first)?'records':'details'
 const inner=first==='full'?route.slice(5):route
 return {kind,inner,book,name,label:titles[name]}
}
$('dirLinks').innerHTML=groups.map(([title,items])=>'<section><h3>'+title+'</h3>'+items.map(([target,label])=>'<button data-room="'+target+'">'+label+'</button>').join('')+'</section>').join('')
const frames=new Map(),origin=window.origin==='null'?'*':window.origin
let visibleFrame=null
let theme=new URLSearchParams(location.search).get('theme')==='dark'?'dark':'light'
document.documentElement.classList.toggle('dark',theme==='dark')
function setTheme(value){
 theme=value
 document.documentElement.classList.toggle('dark',theme==='dark')
 for(const frame of frames.values())frame.contentWindow?.postMessage({songTheme:value},origin)
}
function tell(frame,spring,value){frame?.contentWindow?.postMessage({spring,value},origin)}
function hideFrame(){
 if(!visibleFrame)return
 delete visibleFrame.pendingHit
 tell(visibleFrame,'hide')
 visibleFrame.hidden=true
 visibleFrame=null
}
function showFrame(route){
 const {kind,inner,book,name,label}=roomInfo(route)
 let frame=frames.get(kind)
 if(visibleFrame!==frame)hideFrame()
 if(!frame){
   frame=document.createElement('iframe')
   const view=book?kind:'details'
   frame.src='index.html?view='+view+(book&&theme==='light'?'':'&theme='+theme)+(book?inner.slice(kind.length):'#'+inner)
   frames.set(kind,frame)
   $('docPane').append(frame)
 }
 visibleFrame=frame
 frame.title=label
 frame.hidden=false
 reader.classList.toggle('night',frame.dataset.night==='true')
 if(frame.dataset.ready)tell(frame,'show',inner)
 for(const button of directory.querySelectorAll('[data-room]')){
   const key=({member:'members',unit:'members',show:'fes',moment:'musicbox'})[name]||name
   button.setAttribute('aria-current',roomInfo(button.dataset.room).name===key?'page':'false')
 }
 return label
}
window.addEventListener('message',e=>{
 if(e.origin!==window.origin||!e.source)return
 if(e.source===parent&&parent!==window&&['light','dark'].includes(e.data?.songTheme)){
   setTheme(e.data.songTheme)
   return
 }
 const frame=[...frames.values()].find(f=>f.contentWindow===e.source)
 if(!frame)return
 const {spring,value}=e.data||{}
 if(spring==='night'&&typeof value==='boolean'){
   frame.dataset.night=String(value)
   if(frame===visibleFrame)reader.classList.toggle('night',value)
   return
 }
 if(spring==='ready'){
   frame.dataset.ready='true'
   if(frame===visibleFrame)tell(frame,'show',roomInfo(currentRoute).inner)
   else tell(frame,'hide')
   if(frame===visibleFrame&&frame.pendingHit){
     tell(frame,'locate',frame.pendingHit)
     delete frame.pendingHit
   }
   return
 }
 if(frame!==visibleFrame||typeof value!=='string')return
 if(spring==='open')open(value)
 if(spring==='action'){
   if(value==='back'&&!document.fullscreenElement)back()
   if(value==='find')search()
   if(value==='full')toggleScreen()
 }
 if(spring==='replace'){
   const route=works.has(value)||value.startsWith('album/')?'full/'+value:value
   if(resolve(route)!=='reader'||roomInfo(route).kind!==roomInfo(currentRoute).kind)return
   currentRoute=route
   history.replaceState({view:route,level},'','#'+route)
   document.title=roomInfo(route).label+' · 莲之空档案馆'
 }
})
function original(route){open('full/'+route)}
$('roomBack').onclick=back
$('roomMenu').onclick=()=>directory.showModal()
$('roomSearch').onclick=search
for(const button of document.querySelectorAll('[data-room]'))button.onclick=()=>{
 if(directory.open)directory.close()
 open(button.dataset.room)
}
directory.onclick=e=>{if(e.target===directory)directory.close()}
for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>b.closest('dialog').close()
const discs=new Map(db.releases.map(d=>[d.id,d]))
// The search view shares the main router and the reader message channel.
const bookSources = Object.keys(springBooks).map(id=>[id,$('layout-'+id).content])
const searchTypes=['歌曲','专辑','成员与组合','剧情','回忆','音乐盒','卡片','长读','演出','时间轴','图鉴','专题','歌曲关系','歌词画面']
const variants = Object.fromEntries(Array.from('蓮綴霧澤沢島鈴養姫錦輪學園專輯話聲樂圖譜愛櫻會憶錄發與場關係間體').map((c,i)=>[c,'莲缀雾泽泽岛铃养姬锦轮学园专辑话声乐图谱爱樱会忆录发与场关系间体'[i]]))
const fold = value=>String(value??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'').replace(/[蓮綴霧澤沢島鈴養姫錦輪學園專輯話聲樂圖譜愛櫻會憶錄發與場關係間體]/g,c=>variants[c])
const listStrings = (...rows)=>[...new Set(rows.flat(Infinity).filter(x=>typeof x==='number'||typeof x==='string'&&x.trim()).map(x=>String(x).trim()))]
const joinText = (...items)=>listStrings(items).join('　')
const joinMeta = (...items)=>listStrings(items).join(' · ')
let indexRows
function buildIndex(){
 if(indexRows)return indexRows
 const rows=[]
 function add({type,title,subtitle,body,aliases,file,route,focus,personId,personType,notes}){
   if(!title||!resolve(route))throw new Error('无效的检索条目 '+type+' '+title+' '+route)
   const name=fold(title),meta=fold(subtitle),keys=[...new Set(listStrings(aliases).map(fold).filter(Boolean))]
   const text=String(body||'').trim(),full=text.split('\n').map(fold).join('\n')
   rows.push({type,title,subtitle,body:text,aliases:keys,file,route,focus,personId,personType,notes,name,meta,full,
     all:[name,meta,...keys,full,fold(type)].join('\n')})
 }
 for(const [route,p] of Object.entries(window.archiveSections)){
   const fragment=document.createElement('div')
   fragment.innerHTML=editorialText[route]
   add({type:'专题',title:p.title,subtitle:'关于档案馆',body:fragment.textContent,aliases:p.aliases,route})
 }
 const casts=new Map(db.members.map(m=>[m.name,m.cn]))
 const roster=people=>listStrings(people).map(name=>casts.get(name)||name)
 const stage=new Map(db.shows.map(x=>[x.id,x]))
 const units=[
 ['cb','Cerise Bouquet',['スリーズブーケ']],['dc','DOLLCHESTRA',['DOLLCHESTRA']],
 ['mc','Mira-Cra Park!',['みらくらぱーく！']],['en','Edel Note',['Edel Note']],
 ['twilight','誰ソ彼ノ燐光',['誰ソ彼ノ燐光']],['club','全团名义',['蓮ノ空女学院スクールアイドルクラブ','全体曲']],
 ['gelato','かほめぐ♡じぇらーと',['かほめぐ♡じぇらーと']],['holiday','蓮ノ休日',['蓮ノ休日']],
 ['ruri','るりのとゆかいなつづりたち',['るりのとゆかいなつづりたち']],
 ['prince','PRINCEε>ε>',['PRINCEε>ε>']],['rurito','Ruri&To',['Ruri&To']],
 ['joint','三小队联合名义',['スリーズブーケ＆DOLLCHESTRA＆みらくらぱーく！']]
]
 const unitAliases=new Map(units.flatMap(([id,title,names])=>names.map(n=>[n,[id,title]])))
 const photoFor=s=>db.annual.cards.find(c=>c.song===s.id)?.file
 function coverFor(s){
   const d=discs.get(s.discIds[0])
   const n=d?.tracks.find(t=>t.id===s.id)?.preferredEdition||0
   return d?.editions[n]?.file||photoFor(s)
 }
 for(const m of db.members){
   const brief=window.profilePeople[m.id], story=window.profileStories[m.id]
   const person={type:'成员与组合',personId:m.id,file:m.file,route:'profile/'+m.id}
   const names=[m.cn,m.name,m.short,brief.kana,brief.roman]
   add({...person,personType:'bio',title:m.cn+' · 人物志',subtitle:joinMeta('人物档案',brief.year,story.title),
     body:joinText(brief.intro,story.lead,brief.hobby,brief.skill),aliases:[names,brief.cv,brief.unit,searchIntroductions[m.id]],
     notes:{bio:brief,lead:story.lead}})
   if(story.film){
     const castNames=listStrings(names,m.id==='A'?['锦上舞香','舞香']:[])
     const filmTerms=['电影','剧场版','Bloom Garden Party']
     add({...person,personType:'film',title:m.cn+' · 剧场版',subtitle:'人物档案 · Bloom Garden Party',
       body:story.film.title+'\n'+story.film.text+'\n'+story.film.reading.text+'\n'+story.film.reading.source,
       aliases:[castNames,filmTerms,castNames.map(n=>filmTerms.map(t=>[n+t,t+n]))],focus:{profileFilm:true}})
   }
   for(const c of story.scenes){
     const term=c.term+' 期'
     add({...person,personType:'scene',title:joinMeta(m.cn,term),subtitle:joinMeta('人物志',term,c.title),
       body:listStrings(c.ja,c.zh,c.text,c.note).join('\n'),aliases:names,focus:{profileTerm:String(c.term)}})
   }
   const memberUnits=units.filter(([,title,names])=>db.songs.some(s=>[...s.versions,...s.game].some(v=>names.includes(v.artist||v.group)&&v.singers.includes(m.name))))
   add({...person,personType:'songs',title:m.cn,subtitle:joinMeta('成员档案',m.cn!==m.name&&m.name),body:memberUnits.map(u=>u[1]).join('、'),
     aliases:[names,m.gameId],route:'member/'+m.id})
 }
 for(const [id,title,names] of units){
   const tracks=db.songs.filter(s=>[...s.versions,...s.game].some(v=>names.includes(v.artist||v.group)))
   const people=roster(tracks.flatMap(s=>[...s.versions,...s.game].filter(v=>names.includes(v.artist||v.group)).map(v=>v.singers)))
   add({type:'成员与组合',title,subtitle:joinMeta('组合档案',names[0]!==title&&names[0]),body:people.join('、'),
     aliases:[id,names],file:tracks.length&&coverFor(tracks[0]),route:'unit/'+id})
 }
 for(const d of db.releases){
   const tracks=[...d.tracks,...(d.extraTracks||[])]
   add({type:'专辑',title:d.title,subtitle:joinMeta(d.nickname||d.category,d.date),
     body:joinText(tracks.map(x=>x.title),d.series,d.editions.map(e=>e.edition)),aliases:[d.nickname,d.aliases,d.category,d.id,tracks.map(t=>t.artist)],
     file:d.editions[0].file,route:'album/'+d.id+'/0',notes:{tracks}})
 }
 for(const s of db.songs){
   const versions=[...s.versions,...s.game],artists=versions.map(v=>v.artist||v.group)
   const members=versions.map(v=>v.singers)
   const aliases=[s.english,s.reading,s.moe?.title,s.aliases,s.id,s.game.map(v=>v.gameId),artists.map(n=>unitAliases.get(n))]
   const file=coverFor(s),m=s.musicBox
   const credits=[[versions.length>1?'各版参唱':'演唱',roster(members).join('、')],['作词',s.lyricists?.join('、')],
     ['作曲',s.composers?.join('、')],['编曲',s.arrangers?.join('、')],['原唱',s.originalArtist]]
   const stream=s.withmeets?.map(v=>[v.name,v.mode,v.date,v.members])
   add({type:'歌曲',title:s.title,subtitle:joinMeta(artists.find(Boolean)||s.kind,s.release),
     body:joinText(credits[0][1],credits.slice(1,4).map(([k,v])=>v?k+'　'+v:''),s.originalArtist,stream),
     notes:{credits,stream:stream?.map(([name,mode,date,people])=>joinMeta(name,mode,date,roster(people).join('、')))},
     aliases:[aliases,members,artists,versions.map(v=>[v.label,v.formation]),s.discIds.map(id=>discs.get(id)?.nickname),m?.check],file,route:s.id})
   if(s.story?.text||s.story?.refs?.length){
     add({type:'剧情',title:s.title,subtitle:joinMeta('歌与故事',s.story.type),
       body:joinText(s.story.text,s.story.addendum?.text,s.story.refs?.map(r=>[r.label,r.excerpt])),aliases:[aliases,s.story.refs?.map(r=>r.script)],
       file:photoFor(s)||file,route:'full/'+s.id,focus:{story:true},notes:{story:s.story}})
   }
   if(m){
     add({type:'音乐盒',title:s.title,subtitle:joinMeta('花帆的音乐盒','第 '+m.order+' 首',m.theme),
       body:listStrings(m.parts.map(p=>joinText(p.kind,p.text)),m.check,m.basis).join('\n'),aliases,route:'musicbox/'+s.id,file,focus:{box:true}})
   }
   if(s.lyrics?.some(v=>v.items?.length)){
     add({type:'歌词画面',title:s.title,subtitle:'歌词画面 · 本地索引',
       body:joinText(s.lyrics.map(v=>v.items?.map(item=>item[1]))),aliases:[s.lyrics.map(v=>v.gameId),s.reading,s.english],
       file,route:'full/'+s.id,focus:{lyrics:true}})
   }
 }
 for(const f of db.shows){
   add({type:'演出',title:f.label,subtitle:joinMeta(f.type,f.date,f.venue),
     body:joinText(f.tracks.map(t=>t.title),f.name,f.notes,f.tracks.map(t=>t.artist)),
     aliases:[f.id,f.date,f.name,f.term+'期'],file:f.poster,route:'show/'+f.id,focus:{show:true}})
 }
 for(const p of db.annual.cards){
   const song=works.get(p.song)
   add({type:'图鉴',title:joinMeta(p.name,p.member),subtitle:joinMeta('卡面',p.card),
     body:joinMeta(song?.title,p.member),aliases:[p.card,song?.english],file:p.file,route:'gallery/'+p.song,focus:{photo:p.file}})
 }
 for(const p of db.annual.stage){
   const f=stage.get(p.show),s=works.get(p.song)
   add({type:'图鉴',title:s.title,subtitle:joinMeta('舞台图',f.label,f.date),body:joinText(f.name,'图 '+p.figure),
     aliases:[f.id,s.english],file:p.file,route:'gallery/'+p.show,focus:{photo:p.file}})
 }
 for(const [id,sets] of Object.entries(db.annual.wardrobe)){
   const f=stage.get(id)
   sets.forEach((set,i)=>set.people.forEach((p,j)=>add({type:'图鉴',title:joinMeta(p.member,set.label),
     subtitle:joinMeta('演出服装',f.label,f.date),body:joinMeta(f.name,p.model),aliases:[id,p.model],file:p.front,
     route:'gallery/'+id,focus:{suit:id+'/'+i+'/'+j}})))
 }
 window.indexRecords(db,add)
 activityReading.index(add)
 add({type:'时间轴',title:'莲之空年表',subtitle:'101 至 106 期 · 故事与日期',aliases:['编年史','年鉴','年表','年谱','莲之空历史'],route:'chronicle'})
 for(const item of db.annual.chronicle.scenes){
   const when=item.month==='101'?'101 期':item.month==='102-late'?'102 期后段':item.month
   const year=item.month.length===7?(Number(item.month.slice(0,4))-1920-(Number(item.month.slice(5))<4))+'期':''
   add({type:'时间轴',title:item.title,subtitle:joinMeta('莲之空年表',when),
     aliases:[item.kind,item.when,year,item.refs,...item.songs.map(k=>works.get(k).title),
       ...[...item.people].map(k=>[db.archive.labels[k],window.profilePeople[k]?.cn]),item.refs.map(r=>db.annual.chronicle.labels[r.slice(0,8)])],
     body:joinText(item.text,item.reading,item.note),route:'chronicle/'+item.id})
 }
 const bookIndex={
   oracle:['世界观长读 · 第二版','covers/card10318031.webp'],
   names:['人物长读','covers/card10314020.webp'],
   bloom:['花帆篇','covers/card10315390.webp']
 }
 for(const [key,doc] of bookSources){
   const title=doc.querySelector('h1').textContent.trim()
   const [group,file]=bookIndex[key]
   const chapters=[...doc.querySelectorAll('.chapter[id]')]
   const lead=[...doc.querySelectorAll('p,li,blockquote')].filter(p=>!p.closest('.chapter,nav,aside,footer')).map(p=>p.textContent)
   add({type:'长读',title,subtitle:group,body:listStrings(lead).join('\n'),aliases:[key],route:key,file})
   for(const section of chapters){
     const heading=section.querySelector('h2')?.textContent.trim()||title
     // The inert chapter is separate from the reader. Keep references searchable
     // without letting them run into the start of the following paragraph.
     const copy=section.cloneNode(true)
     copy.querySelectorAll('h2,.partLabel').forEach(node=>node.remove())
     const refs=[...copy.querySelectorAll('.lineRef')].map(node=>{
       const content=node.textContent
       node.remove()
       return content
     })
     for(const block of copy.querySelectorAll('p,h3,h4,li,tr,figure,div,dt,dd,blockquote,br,summary'))block.after('\n')
     for(const link of copy.querySelectorAll('.songtrail > a,.songtrail > span'))link.after('　')
     const paragraphs=listStrings(copy.textContent.split(/\n+/),refs)
     add({type:'长读',title:heading.replace(/^(\d\d)\s*/,'$1　'),subtitle:joinMeta(group,title),
       body:paragraphs.join('\n'),
       aliases:[key],route:key+'#'+section.id,focus:{book:section.id},file})
   }
 }
 indexRows=rows
 return rows
}
function matchIndex(query){
 const words=[...new Set(query.trim().split(/\s+/).map(fold).filter(Boolean))]
 if(!words.length)return {words,hits:[]}
 const phrase=words.join(''),matches=[]
 const weight={'歌曲':64,'专辑':57,'成员与组合':56,'长读':32,'剧情':40,'音乐盒':45,'卡片':36,'回忆':30,'演出':37}
 for(const x of buildIndex()){
   if(!words.every(w=>x.all.includes(w)))continue
   const titleMatch=x.name.includes(phrase)
   // An exact name points to the member's main entry before individual years.
   const tier=x.name===phrase?10:x.aliases.includes(phrase)?(x.personType==='scene'?3:9):x.name.startsWith(phrase)?8:titleMatch?7:
     x.full.includes(phrase)&&phrase.length>=5?6:x.meta.includes(phrase)?5:x.full.includes(phrase)?4:3
   const focusBonus=x.type==='卡片'&&x.aliases.includes(phrase)&&/^\d{7,8}$/.test(phrase)?75:
     x.type==='专辑'&&x.aliases.includes(phrase)?25:0
   const score=tier*100+(weight[x.type]||10)+focusBonus+Math.min(20,words.filter(w=>x.name.includes(w)).length*8)
   matches.push({x,score})
 }
 matches.sort((a,b)=>b.score-a.score)
 return {words,hits:matches.map(m=>m.x)}
}

;
// Short, spoiler-free introductions for the finder. The full profile and
// its first-person essay remain in the archive and in the search index.
const searchIntroductions={
 K:'花帆爱读故事，也喜欢自己编故事。遇到有趣的事，她总想试一试。她盼着有一天，自己也能像花儿一样绽放。',
 S:'沙耶香从小练习花样滑冰。她总放心不下身边的人，自己却偶尔会犯迷糊。',
 Z:'梢生在音乐世家，喜欢学园偶像。说起喜欢的味道，她会选红茶和汤豆腐。',
 T:'缀理说话有自己的节奏，用词常常出人意料。台上人人夸她是天才，台下独处时她也会寂寞。',
 R:'瑠璃乃喜欢夜里荡秋千。她总惦记着大家的心情，有时照顾着照顾着，自己的电量就见了底。',
 M:'慈从小就在镜头前工作，知道自己有多可爱。为了让大家看得入迷，再小的细节她也肯下功夫。',
 G:'吟子家在金泽经营加贺刺绣工坊。想跟她聊上几句，可以从昭和老歌或和果子说起。',
 U:'小铃有时对自己没什么把握。遇到挫折，她会给自己喊一声「ちぇすとー！」，再去试一回。',
 H:'姬芽想把みらくらぱーく！推荐给全世界。遇上实力强劲的对手，她反倒更想好好较量一场。',
 C:'塞拉斯爱撒娇，喜欢有人陪。她平时说话做事常常出人意料，认真起来却一点也不含糊。',
 I:'许多事交到泉手里都能做得很漂亮。至于什么能让自己心头一热，她还在找答案。',
 A:'マイカ说话直，认定的事很难叫她改口。看见别人犯难，就算不知道该说什么，她也肯伸手帮忙。',
 B:'葵一聊起莲之空的学园偶像就停不下来。她在前辈面前很会撒娇，也总记得替好友マイカ解围。',
 N:'みおん偶尔捉弄人挨了训，还会仔细琢磨对方生气时的反应，好让下一次的惊喜更有趣。'
}

// Choose one passage or a few labelled fields, never the concatenated index.
function resultNotes(item,size,expanded){
 const {bio,lead,tracks,credits,stream,story}=item.notes
 const snippet=html=>'<span class="fd-snippet">'+html+'</span>'
 const score=text=>{
   const value=fold(text)
   return queryState.words.reduce((n,w)=>n+(value.includes(w)?w.length:0),0)
 }
 const best=list=>list.reduce((a,b)=>score(b)>score(a)?b:a,'')
 const fields=(rows,render=highlight)=>'<dl class="fd-facts">'+rows.filter(([,v])=>v).map(([key,value])=>
   '<dt>'+escapeText(key)+'</dt><dd>'+render(value)+'</dd>').join('')+'</dl>'
 if(bio){
   const intro=searchIntroductions[item.personId]||bio.intro
   if(!expanded){
     const match=best([intro,bio.intro,bio.hobby,bio.skill,lead])
     return snippet(match?highlight(match,size):escapeText(intro))
   }
   const render=item.actions?escapeText:highlight
   return '<p class="fd-intro">'+render(intro)+'</p>'+fields([['兴趣',bio.hobby],['特长',bio.skill]],render)
 }
 if(tracks){
   const ordered=tracks.slice().sort((a,b)=>a.no.localeCompare(b.no,'en',{numeric:true}))
   const hits=item.name===queryState.words.join('')?[]:ordered.filter(t=>score(t.title))
   const list=(hits.length?hits:ordered).slice(0,3)
   if(!expanded)return snippet(list.map(t=>highlight(t.title,32)).join('　·　'))
   return '<div class="fd-tracks"><b>'+(hits.length?'匹配曲目':'收录曲目')+'</b><small>共 '+tracks.length+' 轨</small><ol>'+
     list.map(t=>'<li><span>'+escapeText(t.no)+'</span><div>'+highlight(t.title)+'</div></li>').join('')+'</ol></div>'
 }
 if(credits){
   const rows=credits.filter(([,v])=>v)
   if(item.notes.passage&&score(item.notes.passage))rows.splice(1,0,['剧情',item.notes.passage])
   const program=stream&&(best(stream)||(!credits[0][1]&&stream[0]))
   if(program)rows.push(['配信',program])
   if(!rows.length)return ''
   if(expanded)return fields(rows)
   const [label,value]=rows.find(([,v])=>score(v))||rows[0]
   return snippet(escapeText(label)+'　'+highlight(value,size))
 }
 if(story){
   const paragraphs=[story.text,story.addendum?.text].filter(Boolean)
   const passage=best(paragraphs)
   const ref=story.refs?.find(r=>score(r.excerpt)||score(r.label))
   const quote=!passage&&ref?.excerpt
   const text=passage||quote||paragraphs[0]||ref?.label
   if(!text)return ''
   const source=expanded&&quote&&ref.label?'<small class="fd-source">'+escapeText(ref.label)+'</small>':''
   return snippet(highlight(text,size))+source
 }
 return ''
}

;
const term=$('term'),filters=$('fdFilters'),hitList=$('fdHits'),preview=$('fdPreview'),shield=$('fdShield')
const previewImage=path=>path?img(path):''
let hiddenText=false,activeType='',queryState={words:[],hits:[]},showing=[],cursor=-1,rendered=0,loadedDesk=false
let hoverTimer=0,lastQuery='',composing=false
try{hiddenText=localStorage.getItem('hasu-archive.hideSpoilers')==='1'}catch{}
const escapeText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
// Match against the folded string, then map each range back to the actual punctuation and spelling.
function highlight(value,limit=0){
 const plain=String(value??'')
 if(!plain)return ''
 let flat='',idx=[],original=0
 for(const ch of plain){
   const f=fold(ch)
   for(let n=0;n<f.length;n++)idx.push(original)
   flat+=f
   original+=ch.length
 }
 idx.push(original)
 const ranges=[]
 for(const word of queryState.words){
   let i=0
   while((i=flat.indexOf(word,i))!==-1){
     const start=idx[i],end=idx[i+word.length-1]
     ranges.push([start,end+(plain.codePointAt(end)>65535?2:1)])
     i+=word.length
   }
 }
 ranges.sort((a,b)=>a[0]-b[0]||b[1]-a[1])
 const center=ranges[0]?.[0]||0
 const left=limit?Math.max(0,Math.min(plain.length-limit,center-Math.floor(limit*.28))):0
 const right=limit?Math.min(plain.length,Math.max(left+limit,ranges[0]?.[1]||0)):plain.length
 let html=left?'…':'',pos=left
 for(const [a,b] of ranges){
   if(a>=right)break
   if(b<=pos)continue
   html+=escapeText(plain.slice(pos,Math.max(pos,a)))+'<mark>'+escapeText(plain.slice(Math.max(pos,a),b))+'</mark>'
   pos=b
 }
 return html+escapeText(plain.slice(pos,right))+(right<plain.length?'…':'')
}
function imageTag(item,large=false){
 const tag=large?'fd-plate':'fd-thumb'
 const hide=hiddenText||!item.file
 return '<span class="'+tag+(hide?' fd-glyph':'')+'">'+(hide?'<i></i>':'<img '+(large?'':'loading="lazy" ')+'alt="" src="'+escapeText(item.file)+'">')+'</span>'
}
function excerpt(item,size,expanded=false){
 if(hiddenText)return ''
 if(item.notes)return resultNotes(item,size,expanded)
 if(!item.body)return ''
 const match=queryState.words.some(w=>item.full.includes(w))
 if(!match&&['长读','歌词画面'].includes(item.type))return ''
 let body=item.body
 if(item.type==='卡片')body=body.replace(/(?:　\d{8})+$/,'')
 if(body.includes('\n')){
   let best=-1
   for(const paragraph of body.split('\n')){
     const flat=fold(paragraph)
     const score=queryState.words.reduce((sum,w)=>sum+(flat.includes(w)?w.length+1:0),0)
     if(score>best){best=score;body=paragraph}
   }
 }
 return '<span class="fd-snippet">'+highlight(body,size)+'</span>'
}
function displayHitTitle(row){
 if(hiddenText&&row.focus?.activity)return '莲之空活动记录'
 return hiddenText&&row.route.startsWith('chronicle/')?'年表故事 · 点开阅读':row.title
}
function hitSubtitle(row){
 return hiddenText&&row.personType==='scene'?'人物志 · 按期阅读':row.subtitle
}
// Only collapse a direct name lookup. A quote, a year or a film query must
// still take the reader to that particular passage.
function groupPerson(state){
 const phrase=state.words.join('')
 if(!phrase)return state
 const m=db.members.find(m=>{
   const p=window.profilePeople[m.id]
   return [m.name,m.cn,m.short,p.kana,p.roman,...(m.id==='A'?['锦上舞香','舞香']:[])].some(n=>fold(n)===phrase)
 })
 if(!m)return state
 const p=window.profilePeople[m.id]
 const actions=Object.fromEntries(buildIndex().filter(x=>x.personId===m.id&&x.personType!=='scene').map(x=>[x.personType,x]))
 // Match the unique works counted by the member page's 全部演唱 tab.
 const count=db.songs.filter(s=>[...s.versions,...s.game].some(v=>v.singers.includes(m.name))||
   s.withmeets?.some(v=>v.mode==='点唱'&&v.members.includes(m.name))).length
 const card={...actions.bio,title:m.cn,subtitle:joinMeta(p.year,p.unit),actions,count}
 return {...state,hits:[card,...state.hits.filter(x=>x.personId!==m.id)]}
}
function personHTML(row,i){
 const action=(key,label,hint)=>'<button type="button" data-person-action="'+key+'"><b>'+label+'</b><small>'+escapeText(hint)+'</small><span aria-hidden="true">→</span></button>'
 return '<div class="fd-result fd-person" data-person="'+row.personId+'" data-hit="'+i+'" role="group" aria-label="'+escapeText(row.title)+'">'+
   '<div class="fd-identity">'+imageTag(row)+'<div><strong>'+highlight(row.title)+'</strong><span>'+escapeText(row.subtitle)+'</span></div></div>'+
   '<div class="fd-actions">'+action('bio','读人物志',window.profileStories[row.personId].title)+
   action('songs','查演唱曲目',row.count?row.count+' 首':'暂无收录')+
   (row.actions.film?action('film','看剧场版补记','含剧透'):'')+'</div></div>'
}
function rowHTML(row,i){
 if(row.actions)return personHTML(row,i)
 return '<button class="fd-result" data-hit="'+i+'">'+imageTag(row)+'<span class="fd-content"><span class="fd-caption"><em>'+row.type+'</em>'+highlight(hitSubtitle(row))+'</span><strong>'+highlight(displayHitTitle(row))+'</strong>'+excerpt(row,65)+'</span><span class="fd-arrow">→</span></button>'
}
let lastAction=''
function focusHit(i){
 const row=hitList.children[i]
 if(!row)return
 const target=row.querySelector('[data-person-action="'+lastAction+'"]')||row.querySelector('button')||row
 target.focus({preventScroll:true})
}
function selectHit(i,scroll=false){
 clearTimeout(hoverTimer)
 const item=showing[i]
 if(!item||i>=rendered)return
 hitList.children[cursor]?.removeAttribute('aria-current')
 cursor=i
 const row=hitList.children[cursor]
 row.setAttribute('aria-current','true')
 if(scroll)row.scrollIntoView({block:'nearest',behavior:'instant'})
 preview.hidden=false
 const cover=hiddenText?'':imageTag(item,true)
 preview.scrollTop=0
 const bio=item.notes?.bio
 const meta=bio?joinMeta(bio.year,bio.unit):hitSubtitle(item)
 preview.innerHTML=cover+'<div class="fd-note"><div class="fd-en">'+(bio?'人物档案':item.type)+'</div><h3>'+highlight(bio?bio.cn:displayHitTitle(item))+'</h3><small>'+highlight(meta)+'</small>'+excerpt(item,innerHeight<820?103:150,true)+
   '<button class="fd-open">'+(bio?'读人物志':'打开档案')+'　→</button></div>'
 if(motion())preview.querySelector('.fd-note').animate([{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:205,easing:'ease-out'})
}
function visitHit(item,action=''){
 if(!item)return
 clearTimeout(hoverTimer)
 lastAction=action
 if(action)item=item.actions[action]
 if(item.focus?.activity)return activityReading.open(item.focus.activity)
 open(item.route)
 const section=item.focus?.profileFilm?'film':item.focus?.profileTerm
 if(section){
   const chapter=$('profiles').querySelector('details[data-term="'+section+'"]')
   if(!chapter)return
   if(!hiddenText)chapter.open=true
   chapter.scrollIntoView({block:'start',behavior:'instant'})
   chapter.querySelector('summary').focus({preventScroll:true})
   return
 }
 if(item.focus&&visibleFrame){
   const payload={focus:item.focus,words:term.value.trim().split(/\s+/).filter(Boolean)}
   if(visibleFrame.dataset.ready)tell(visibleFrame,'locate',payload)
   else visibleFrame.pendingHit=payload
 }
}
function moreRows(amount=30){
 const end=Math.min(showing.length,rendered+amount)
 hitList.insertAdjacentHTML('beforeend',showing.slice(rendered,end).map((r,i)=>rowHTML(r,i+rendered)).join(''))
 rendered=end
 $('fdMore').hidden=rendered>=showing.length
}
function renderResults(keep=false){
 clearTimeout(hoverTimer)
 const hits=queryState.hits
 showing=activeType?hits.filter(x=>x.type===activeType):hits
 const old=keep?cursor:0,limit=keep?rendered:30
 const counts=new Map()
 for(const x of hits)counts.set(x.type,(counts.get(x.type)||0)+1)
 filters.innerHTML=['',...searchTypes.filter(t=>counts.has(t)||t===activeType)].map(t=>'<button data-type="'+t+'" aria-pressed="'+(t===activeType)+'">'+(t||'全部馆藏')+'<span>'+(t?counts.get(t)||0:hits.length)+'</span></button>').join('')
 $('fdCount').textContent=(activeType||'全部')+' · '+showing.length.toLocaleString('zh-CN')+' 条结果'
 cursor=-1;rendered=0
 hitList.replaceChildren()
 moreRows(limit)
 if(showing.length){
   selectHit(Math.max(0,Math.min(showing.length-1,old)))
 }else{
   preview.hidden=true
   preview.replaceChildren()
   const help=activeType?'<b>「'+activeType+'」里没有找到匹配项</b><button data-type="">改搜全馆'+(hits.length?' · '+hits.length+' 条结果':'')+'</button>':
     '<b>没有找到相关档案</b><span>试着减少几个字，或用空格分开人名和歌名。</span>'
   hitList.innerHTML='<div class="fd-empty"><i></i>'+help+'</div>'
 }
 if(!keep){
   finder.scrollTop=0
   lastAction=''
   filters.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
 }
}
function runQuery(){
 const text=term.value.trim()
 $('fdClear').hidden=!term.value
 if(text===lastQuery)return
 lastQuery=text
 finder.classList.toggle('fd-busy',!!text)
 $('fdResults').hidden=!text
 $('fdIdle').hidden=!!text
 finder.scrollTop=0
 if(text){
   queryState=groupPerson(matchIndex(text))
   renderResults()
 }else{
   activeType=''
   clearTimeout(hoverTimer)
   hitList.replaceChildren()
   preview.replaceChildren()
   cursor=-1;showing=[];rendered=0
 }
}
function toggleSpoiler(save){
 shield.setAttribute('aria-checked',String(hiddenText))
 if(save){
   try{localStorage.setItem('hasu-archive.hideSpoilers',hiddenText?'1':'0')}catch{}
   if(lastQuery)renderResults(true)
 }
}
function presentSearch(backwards){
 if(!loadedDesk){
   loadedDesk=true
   toggleSpoiler(false)
   finder.querySelector('.fd-landscape').style.backgroundImage='url("'+previewImage('covers/card10315010.webp')+'")'
   for(const image of finder.querySelectorAll('img[data-cover],img[data-picture]')){
     image.src=image.dataset.picture||previewImage('covers/card'+image.dataset.cover+'.webp')
   }
   // Build after the opening frame, also safe when the first keystroke gets here earlier.
   if(window.requestIdleCallback)requestIdleCallback(buildIndex,{timeout:800})
   else setTimeout(buildIndex,100)
 }
 requestAnimationFrame(()=>{
   if(finder.hidden)return
   if(backwards&&cursor>=0)focusHit(cursor)
   else{term.focus({preventScroll:true});term.select()}
 })
}
function search(){
 if(currentRoute==='find'){term.focus();term.select()}
 else open('find')
}
$('fdBack').onclick=back
shield.onclick=()=>{hiddenText=!hiddenText;toggleSpoiler(true)}
$('fdClear').onclick=()=>{term.value='';runQuery();term.focus()}
$('fdMore').onclick=()=>{const n=rendered;moreRows();hitList.children[n]?.focus({preventScroll:true})}
term.addEventListener('compositionstart',()=>composing=true)
term.addEventListener('compositionend',()=>{composing=false;runQuery()})
term.addEventListener('input',e=>{if(!composing&&!e.isComposing)runQuery()})
$('fdForm').onsubmit=e=>{
 e.preventDefault()
 if(composing)return
 runQuery()
 if(showing.length){selectHit(0,true);focusHit(0)}
 else term.focus()
}
finder.addEventListener('click',e=>{
 const button=e.target.closest('button')
 if(!button)return
 const {go,query,type,personAction}=button.dataset
 const hit=button.closest('[data-hit]')?.dataset.hit
 if(go)open(go)
 if(query){term.value=query;runQuery();term.focus({preventScroll:true})}
 if(type!==undefined){activeType=type;renderResults();filters.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})}
 if(hit!==undefined){selectHit(Number(hit));visitHit(showing[Number(hit)],personAction)}
 if(button.classList.contains('fd-open'))visitHit(showing[cursor])
})
hitList.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return
 const b=e.target.closest('[data-hit]')
 if(!b||Number(b.dataset.hit)===cursor){clearTimeout(hoverTimer);return}
 clearTimeout(hoverTimer)
 hoverTimer=setTimeout(()=>{if(b.isConnected)selectHit(Number(b.dataset.hit))},85)
})
hitList.addEventListener('pointerleave',()=>clearTimeout(hoverTimer))
hitList.addEventListener('focusin',e=>{
 const b=e.target.closest('[data-hit]')
 if(b&&Number(b.dataset.hit)!==cursor)selectHit(Number(b.dataset.hit))
})
finder.addEventListener('keydown',e=>{
 if(composing||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='Escape'&&!document.fullscreenElement){e.preventDefault();back();return}
 if(e.target!==term&&!e.target.closest('[data-hit]'))return
 if(!showing.length)return
 if(e.key==='Enter'&&e.target===term){e.preventDefault();visitHit(showing[cursor]);return}
 if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return
 e.preventDefault()
 const next=Math.max(0,Math.min(showing.length-1,cursor+(e.key==='ArrowDown'?1:-1)))
 if(next>=rendered)moreRows()
 selectHit(next,true)
 if(e.target!==term)focusHit(next)
})
window.addEventListener('spring-page',({detail:{key}})=>{
 if(key!=='album'&&key!=='songs')return
 const bar=document.querySelector(key==='album'?'#album .album-top':'#catalog .cl-nav')
 if(!bar||bar.querySelector('.fd-shortcut'))return
 const b=document.createElement('button')
 b.type='button';b.className='fd-shortcut';b.title='全馆搜索（/）';b.setAttribute('aria-label','全馆搜索')
 b.innerHTML='<svg viewBox="0 0 24 24"><circle cx="10.25" cy="10.25" r="7.5"/><path d="m16 16 5 5"/></svg><span>全馆搜索</span>'
 b.onclick=search
 bar.append(b)
})

const viewName={chronicle:'莲之空年表',profiles:'人物档案',find:'全馆搜索',lobby:'大厅',story:'故事馆',music:'音乐馆',songs:'全部歌曲',song:'歌曲详情',album:'专辑详情'}
const views={chronicle:$('chronicle'),editorial:$('editorial'),profiles:$('profiles'),find:finder,lobby:$('lobby'),story:$('journal'),music:$('shelf'),songs:$('catalog'),song:$('song'),album:$('album')}
views.reader=reader
const works=new Map(db.songs.map(s=>[s.id,s]))
const positions=new Map()
let currentRoute='',level=0
const kit={db,img,open,original,search,logo:art.crest,back,replace:route=>go(route,true),shield:next=>{
  if(typeof next==='boolean'){hiddenText=next;toggleSpoiler(true)}
  return hiddenText
}}
window.openArchiveProfile=route=>open(route)
const profileState=new Map()
function resolve(route){
 if(Object.hasOwn(window.archiveSections,route))return 'editorial'
 if(route==='chronicle'||route.startsWith('chronicle/'))return 'chronicle'
 if(route==='profiles'||(/^profile\/[A-Z]$/.test(route)&&Object.hasOwn(window.profilePeople,route.slice(8))))return 'profiles'
 if(['find','lobby','story','music','songs'].includes(route))return route
 if(works.has(route))return 'song'
 if(route.startsWith('album/')&&discs.has(route.split('/')[1]))return 'album'
 if(/^[a-zA-Z0-9_#/-]+$/.test(route)&&Object.hasOwn(titles,roomInfo(route).name)){
   if(route.startsWith('full/')&&!works.has(route.slice(5))&&!(route.startsWith('full/album/')&&discs.has(route.split('/')[2])))return null
   return 'reader'
 }
 return null
}
function open(route){
 if(route==='albums')route='music'
 go(route)
}
function go(route,replace=false){
 if(!resolve(route)||currentRoute===route)return
 const state={view:route,level:level+(replace?0:1)}
 history[replace?'replaceState':'pushState'](state,'','#'+route)
 display(route,state.level,replace)
}
function back(){
 if(level>0)history.back()
 else go(selected==='album'||selected==='songs'?'music':'lobby',true)
}
function updateScreen(){
 for(const s of document.querySelectorAll('[data-full] span'))s.textContent=document.fullscreenElement?'退出全屏':'全屏'
}
function display(route,newLevel,replacing=false){
 const key=resolve(route)||'lobby',page=views[key],previous=views[selected]
 if(directory.open)directory.close()
 if(key!=='reader')hideFrame()
 previous.querySelectorAll('dialog[open]').forEach(d=>d.close())
 if(selected==='profiles'&&currentRoute){
   profileState.set(level+':'+currentRoute,{terms:[...previous.querySelectorAll('details[open][data-term]')].map(d=>d.dataset.term),shield:hiddenText})
 }
 const wasInDetail=selected==='chronicle'||selected==='song'||selected==='album'||selected==='profiles'||selected==='editorial'
 if(currentRoute&&wasInDetail)positions.set(level+':'+currentRoute,previous.scrollTop)
 const backwards=newLevel<level
 const scrollTop=backwards||replacing?positions.get(newLevel+':'+route)||0:0
 if(previous!==page)previous.hidden=true
 selected=key;currentRoute=route;level=newLevel
 $('pages').hidden=false
 page.hidden=false
 let label=viewName[key]
 if(key==='find')presentSearch(backwards)
 else if(key==='chronicle'){
   window.renderChronicle(page,kit,route,backwards,scrollTop)
 }
 else if(key==='editorial'){
   label=window.archiveSections[route].title
   window.renderEditorial(page,kit,route)
   page.scrollTop=scrollTop
 }
 else if(key==='profiles'){
   const id=route.split('/')[1]
   window.renderProfiles(page,kit,id)
   if(id)label=window.profilePeople[id].cn+' · 人物档案'
   const state=profileState.get(level+':'+route)
   if(backwards&&state&&state.shield===hiddenText&&!hiddenText){
     for(const d of page.querySelectorAll('details[data-term]'))if(state.terms.includes(d.dataset.term))d.open=true
   }
   page.scrollTop=scrollTop
 }
 else if(key==='reader')label=showFrame(route)
 else if(key==='song'||key==='album'){
   if(page.dataset.route!==route){
     if(key==='song')window.renderSong(page,kit,route)
     else{
       const [,id,n]=route.split('/')
       window.renderAlbum(page,kit,id,Number(n)||0)
     }
     page.dataset.route=route
   }
   label=key==='song'?works.get(route).title:discs.get(route.split('/')[1]).title
   page.scrollTop=scrollTop
 }else if(!mounted.has(key)){
   const mount={lobby:window.mountLobby,story:window.mountJournal,music:window.mountShelf,songs:window.mountCatalog}[key]
   mount(page,kit)
   activityReading.mount(key,page)
   mounted.add(key)
 }
 window.dispatchEvent(new CustomEvent('spring-page',{detail:{key,route,backwards}}))
 updateScreen()
 document.title=label+' · 莲之空档案馆'
 if(page!==previous&&motion()){
   page.animate([{opacity:.12,transform:'translateY(7px)'},{opacity:1,transform:'none'}],
     {duration:backwards?245:400,easing:'cubic-bezier(.17,.76,.23,1)'})
 }
 if(previous!==page){
   page.setAttribute('tabindex','-1')
   page.focus({preventScroll:true})
 }
}
async function toggleScreen(){
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{alert('请按 F11 切换浏览器全屏。')}
}
document.addEventListener('click',e=>{if(e.target.closest('[data-full]'))toggleScreen()})
document.addEventListener('fullscreenchange',updateScreen)
document.addEventListener('click',e=>{
 const link=e.target.closest('a.evTag')
 if(link&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey&&!e.defaultPrevented){
   e.preventDefault();open(link.hash.slice(1))
 }
})
function locationRoute(){
 const route=location.hash.slice(1)
 if(route==='albums')return 'music'
 return resolve(route)?route:'lobby'
}
function sync(){
 const route=locationRoute()
 if(route!==currentRoute)display(route,history.state?.view===route?history.state.level:0)
}
window.addEventListener('popstate',sync)
window.addEventListener('hashchange',sync)
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing||e.defaultPrevented||document.querySelector('dialog[open]')||e.target.matches('input,textarea,select,[contenteditable]'))return
 if(e.key.toLowerCase()==='f'){e.preventDefault();toggleScreen();return}
 if(e.key==='/'){e.preventDefault();search()}
 if(e.key==='Escape'&&!document.fullscreenElement&&!document.querySelector('#shelf:not([hidden]) .rs-open')){
   if(['song','album','songs','reader','find','profiles','editorial','chronicle'].includes(selected))back()
   else if(selected!=='lobby')open('lobby')
 }
})
if('scrollRestoration' in history)history.scrollRestoration='manual'
sync()
})()

}
}