document.getElementById("skin42").textContent="*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{margin:0;width:100%;height:100%;overflow:hidden;overscroll-behavior:none;font-family:Arial,\"Microsoft YaHei\",\"PingFang SC\",sans-serif}html{--bg:#fff;--ink:#000;--acc:#2454ff;--fine:color-mix(in srgb,var(--ink) 18%,var(--bg));--muted:color-mix(in srgb,var(--ink) 60%,var(--bg));--pad:clamp(24px,4.25vw,100px);--top:clamp(20px,4.8vh,70px);--bar:clamp(42px,3.38vw,66px);--bottom:clamp(22px,4.92vh,80px);color:var(--ink);background:var(--bg);font-synthesis:weight}\nhtml.dark{--bg:#080808;--ink:#fff;--acc:#94acff;color-scheme:dark}\nbody{user-select:none}button{font:inherit;cursor:pointer;border:0;color:inherit;padding:0;background:none;outline-offset:5px;touch-action:manipulation;transition:background .23s,color .23s,transform .32s cubic-bezier(.18,.87,.21,1)}button:focus-visible,input:focus-visible,#frame:focus-visible{outline:2px solid var(--acc)}button:active{transform:scale(.96)}button svg{width:54%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;display:block;margin:auto}[hidden]{display:none!important}#sr{position:absolute;clip-path:inset(100%);height:1px;width:1px;overflow:hidden}\n#stage,#expression,#labels,#targets,#veil,#homeType{position:absolute;inset:0;width:100%;height:100%}#stage{touch-action:none;overflow:hidden}#labels,#expression,#homeType,#targets{pointer-events:none}#expression{z-index:6}#labels canvas{display:block;width:100%;height:100%}#targets button,#face{position:absolute;pointer-events:auto;touch-action:none;transform-origin:center;border-radius:8%;z-index:4}#targets button{transition:none}#targets[inert] button{pointer-events:none}#face{cursor:grab;z-index:3}#face:active{cursor:grabbing}#homeType{white-space:nowrap;font-weight:600;letter-spacing:-.074em;line-height:.87}\n#homeType span{display:block;position:absolute;transform-origin:50% 50%;will-change:transform}#knock,#choose{position:absolute;left:50%;bottom:var(--bottom);display:flex;align-items:center;gap:14px;white-space:nowrap;font-weight:650;font-size:clamp(14px,1.14vw,22px);letter-spacing:-.045em;transform:translateX(-50%);height:var(--bar);justify-content:center}#knock b{font-size:1.5em;line-height:1;font-weight:400;animation:down 1.8s cubic-bezier(.5,0,.2,1) infinite}#knock i{width:15px;height:23px;border:1.75px solid;border-radius:99px;display:grid;justify-items:center;align-items:start;padding-top:4px}#knock i:before{content:\"\";width:2.4px;height:5px;border-radius:3px;background:currentColor;animation:down 1.8s infinite}#knock:hover{color:var(--acc)}@keyframes down{0%,100%{transform:translateY(-1px)}50%{transform:translateY(4px)}}#choose{pointer-events:none;opacity:0;font-size:13px}#choose span{font:500 .82em Arial;letter-spacing:.04em;color:var(--muted)}#choose strong{font-weight:550}\n#mast{position:fixed;top:var(--top);left:var(--pad);right:var(--pad);height:var(--bar);z-index:8;display:flex;align-items:center;pointer-events:none}#mast button{pointer-events:auto}#brand{display:flex;align-items:baseline;gap:12px;line-height:1;white-space:nowrap}#brand strong{font-size:clamp(21px,1.92vw,42px);font-weight:850;letter-spacing:-.075em}#brand span{font-weight:700;letter-spacing:-.073em;font-size:clamp(19px,1.88vw,41px)}#brand:hover,#up:hover{color:var(--acc)}#up{font-size:15px;font-weight:600;display:none;align-items:center;gap:.53em}#up span{font:400 27px/1 Arial}body.inside #brand{display:none}body.inside #up{display:flex}#ctrl{display:flex;align-items:center;gap:8px;margin-left:auto}#ctrl>button{height:var(--bar);width:var(--bar);border-radius:60px;display:grid;place-items:center;background:color-mix(in srgb,var(--ink) 6.4%,var(--bg))}#ctrl>button:hover{background:var(--acc);color:var(--bg);transform:translateY(-2px)}#ctrl #index{display:flex;justify-content:center;gap:.7em;background:var(--ink);color:var(--bg);font-weight:650;font-size:clamp(12px,1vw,19px);width:calc(var(--bar)*2.59);letter-spacing:-.032em;overflow:hidden}\n#ctrl #index:hover{background:var(--acc)}#index b{display:flex;flex-direction:column;gap:4px;width:1.03em}#index i{width:100%;height:1.6px;background:currentColor;transition:transform .34s}body.index #index i:first-child{transform:translateY(2.8px) rotate(45deg)}body.index #index i:last-child{transform:translateY(-2.8px) rotate(-45deg)}\n#veil{z-index:11;pointer-events:all;background:var(--ink)}#room{position:absolute;inset:calc(var(--top) + var(--bar) + 5vh) var(--pad) var(--bottom);display:grid;grid-template-columns:26fr 69fr;column-gap:3.1vw;grid-template-rows:minmax(0,1fr) auto;row-gap:3vh;overflow:visible}\n#titles{display:flex;flex-direction:column;align-items:stretch;justify-content:center;min-width:0;position:relative}\n.issue{display:flex;gap:14px;align-items:center;font:550 clamp(11px,1vw,16px) Arial;letter-spacing:-.018em;margin-bottom:clamp(20px,5.2vh,66px)}.issue span{font:500 .82em Consolas,monospace;color:var(--muted)}.issue strong{font-weight:600}\n#works{display:flex;flex-direction:column;align-items:stretch;gap:1.85vh}#works button{display:block;text-align:left;position:relative;white-space:nowrap;letter-spacing:-.082em;font-weight:700;color:var(--muted);font-size:clamp(19px,min(2.43vw,4.8vh),65px);line-height:1.23;transition:font-size .52s cubic-bezier(.21,.84,.22,1),color .3s,transform .42s}\n#works button:hover{color:var(--acc);transform:translateX(5px)}\n#works button.on{font-size:min(6.49vw,11vh);letter-spacing:-.095em;color:var(--ink)}\n#works button[data-long].on{font-size:min(5.15vw,8.55vh)}\n#room[data-room=\"games\"] #works button:last-child{font-family:\"STKaiti\",\"KaiTi\",\"Songti SC\",SimSun,serif;letter-spacing:-.096em}\n#room[data-room=\"space\"] #works{gap:min(1.6vh,16px)}#room[data-room=\"space\"] #works button{font-size:clamp(18px,min(1.57vw,3.29vh),39px);font-weight:500;letter-spacing:-.05em}\n#room[data-room=\"space\"] #works button.on{font-size:min(3.38vw,6.1vh);font-weight:750}\n#room[data-room=\"mv\"] #works button{letter-spacing:-.081em;font-size:min(2.89vw,5vh)}\n#room[data-room=\"mv\"] #works button.on{font-size:min(6.63vw,11vh)}#room[data-room=\"mv\"] #works button[data-long].on{font-size:min(4.94vw,8vh)}\n#sub{margin-top:clamp(20px,4.5vh,62px);font-weight:490;font-size:clamp(12px,1.05vw,22px);color:var(--muted);letter-spacing:-.02em}#mix{display:none}#room[data-room=\"mv\"] #mix{display:block;height:clamp(32px,8vh,90px);width:93%;margin-top:3.44vh}#bars{width:100%;height:100%}\n#board{min-width:0;min-height:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:1.53vh;position:relative}\n#frame{max-width:100%;min-height:0;max-height:100%;position:relative;overflow:hidden;isolation:isolate;touch-action:none;outline-offset:4px;border-radius:clamp(7px,1vw,21px);width:100%;flex-shrink:0}\n#layers,#layers>*:not(.handle),.still>img,.still>div,.still>div>img{position:absolute;inset:0;width:100%;height:100%;display:block;border:none;object-fit:contain}#layers{overflow:hidden}#layers .show{animation:rise .52s cubic-bezier(.2,.7,.14,1) both;transform-origin:50% 57%}@keyframes rise{0%{opacity:0;transform:translateY(9px) scale(.975)}100%{opacity:1;transform:none}}\n#frame:fullscreen,#frame.max{border-radius:0;width:100vw!important;height:100dvh!important;max-width:none;max-height:none;position:fixed;inset:0;background:#000;z-index:12}body.max #room{position:static}body.max #transport{position:fixed;bottom:8px;left:4vw;width:92vw!important;z-index:15;color:white;filter:drop-shadow(0 1px 3px #0008)}body.max #seek{background:#fff4}\n#busy{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:55px;font-weight:bold;letter-spacing:.05em;z-index:-1}#notice{position:absolute;inset:auto 0 9%;color:white;font-size:14px;text-shadow:0 1px 6px #0009;text-align:center;pointer-events:none}#expand{position:absolute;top:13px;right:13px;width:38px;height:38px;background:rgba(0,0,0,.52);border-radius:30px;color:white;z-index:4;opacity:.71}#expand:hover{opacity:1}\n.still{cursor:ew-resize}.still .handle{position:absolute;width:2px;top:0;height:100%;background:#fff;box-shadow:0 0 5px #0003;transform:translateX(-1px)}\n.still .handle:after{content:'↔';display:grid;place-items:center;color:black;background:white;border-radius:24px;width:44px;height:44px;font:22px Arial;position:absolute;top:50%;transform:translate(-50%,-50%);box-shadow:0 3px 15px #0002}\n#layers .still .label{font-weight:560;position:absolute;bottom:4%;color:white;background:#10101099;padding:6px 12px;border-radius:22px;font-size:13px;font-style:normal}#transport{height:25px;flex:none;display:flex;gap:14px;align-items:center;font:13px/1 Consolas,monospace;letter-spacing:-.025em;min-width:0}\n#transport svg{width:16px}#transport button{font:18px Arial;height:28px;min-width:24px}#transport #next{font-size:24px}#seek{appearance:none;cursor:pointer;background:var(--fine);margin:0;flex:1;height:4px;min-width:20px;padding:0;border-radius:4px}#seek::-webkit-slider-thumb{appearance:none;width:11px;height:11px;border-radius:20px;background:var(--ink)}\n#rail{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:13px;padding-top:2.05vh;border-top:1px solid var(--fine)}\n#steps{display:flex;gap:7px;flex-wrap:wrap;max-width:85%}#steps button{font-size:clamp(12px,1.05vw,19px);height:clamp(35px,3.23vw,59px);padding:0 1.28em;white-space:nowrap;border-radius:80px;border:1px solid var(--fine);font-weight:550}\n#steps button.selected{background:var(--ink);color:var(--bg);border-color:var(--ink)}#steps button:hover{color:var(--bg);background:var(--acc);border-color:var(--acc)}#hint{font-size:clamp(12px,.966vw,18px);color:var(--muted);text-align:right;max-width:29%}\n@media(max-aspect-ratio:1/1),(max-width:680px){\nhtml{--pad:5vw;--top:max(17px,env(safe-area-inset-top));--bottom:max(22px,env(safe-area-inset-bottom));--bar:clamp(32px,8.7vw,48px)}#ctrl{gap:5px}#brand strong{font-size:18px}#brand span{display:none}#ctrl #index{width:calc(var(--bar)*2.28);font-size:11px;gap:5px}#homeType{font-size:24vw}\n#room{inset:calc(var(--top) + var(--bar) + 3.1dvh) var(--pad) var(--bottom);grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;row-gap:2.11dvh}\n#titles{display:block}.issue{font-size:12px;margin:0 0 1.2dvh;gap:9px}#works,#room[data-room=\"space\"] #works{flex-direction:row;align-items:baseline;gap:4.4vw;overflow:auto;scrollbar-width:none;padding:3px 1px 5px}\n#room #titles #works button{font-size:clamp(15px,4.52vw,35px);letter-spacing:-.061em}\n#room #titles #works button.on{font-size:min(8.85vw,5.39dvh);letter-spacing:-.084em}\n#room[data-room=\"mv\"] #titles #works button{font-size:clamp(14px,4.29vw,32px)}\n#room[data-room=\"mv\"] #titles #works button.on{font-size:min(7.81vw,5.5dvh)}\n#room[data-room=\"space\"] #titles #works{flex-wrap:wrap;gap:3px 4.5vw}\n#room[data-room=\"space\"] #titles #works button{font-size:clamp(14px,3.89vw,30px)}#room[data-room=\"space\"] #titles #works button.on{font-size:clamp(18px,5.24vw,38px);letter-spacing:-.04em}\n#sub{font-size:12px;margin-top:1.33dvh}#room[data-room=\"mv\"] #mix{width:30vw;position:absolute;bottom:0;right:0;margin:0;height:21px}\n#rail{align-items:flex-start;flex-direction:column;gap:1.33dvh;padding-top:1.79dvh}#steps{max-width:100%;width:100%;gap:5px}#steps button{height:clamp(30px,4.3dvh,48px);padding:0 .85em;font-size:clamp(12px,3.2vw,18px)}\n#hint{text-align:left;max-width:100%;font-size:12px}#expand{width:31px;height:31px;top:9px;right:9px}\n#transport{font-size:11px;gap:9px;min-width:72vw}#knock{font-size:13px}#knock i{display:none}\n}\n@media(max-height:560px) and (min-aspect-ratio:1/1){html{--bar:32px;--top:12px;--bottom:13px}#room{row-gap:1.56vh;inset:calc(var(--top) + 39px) var(--pad) var(--bottom)}#steps button{height:29px;padding:0 .8em}#board{gap:6px}#titles .issue,#sub{margin:6px 0}#rail{padding-top:7px}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important}}\n#expression{z-index:16}#spot{position:fixed;left:0;top:0;z-index:17;touch-action:manipulation;border-radius:45%;pointer-events:auto}#shutter{position:fixed;inset:0;background:white;z-index:21;pointer-events:none}\n#loft{position:absolute;inset:0;background:#fff;overflow:hidden;color:#101010}\n#floor13{width:100%;height:100%;position:absolute;inset:0;display:block;touch-action:none;cursor:grab;outline:none}#floor13:active{cursor:grabbing}\n#atelier{position:absolute;left:var(--pad);top:calc(var(--top) + var(--bar) + 2.35vh);pointer-events:none}\n#atelier span{font:600 11px/1.4 Arial;color:#6a6a70;letter-spacing:.063em}#atelier h2{margin:3px 0;font:700 clamp(25px,2.62vw,54px)/1.18 Arial,\"Microsoft YaHei\";letter-spacing:-.067em}\n#guideBack{position:absolute;top:calc(var(--top) + var(--bar) + 12vh);left:var(--pad);border-radius:90px;font-weight:600;font-size:14px;color:#184af6}\n#details13{display:flex;flex-direction:column;align-items:center;gap:12px;position:absolute;bottom:3.25vh;left:3%;width:94%;pointer-events:none}\n#studioTip{color:#59595c;font-size:13px;letter-spacing:.004em;text-align:center}\n#devices,#toolbelt{display:flex;align-items:center;justify-content:center;gap:5px;flex-wrap:wrap;pointer-events:auto}\n#devices:empty,#toolbelt:empty{display:none}\n#devices button,#toolbelt button,#toolbelt label{height:clamp(36px,3.1vw,55px);display:flex;align-items:center;gap:9px;justify-content:center;padding:0 1.14em;font-weight:550;font-size:clamp(13px,1vw,18px);letter-spacing:-.025em;border-radius:80px;background:#f4f4f5;white-space:nowrap}\n#devices svg{width:20px;stroke:currentColor;fill:none}\n#toolbelt label{background:transparent}\n#toolbelt .key,#toolbelt .original{background:#141414;color:white}\n#toolbelt .key{background:#1747ef}\n#toolbelt .forward{font-size:22px;padding:0 .69em}\n#toolbelt .pigment:before{content:'';display:block;width:15px;height:15px;border-radius:18px;background:var(--pig);border:1px solid #0002}\n#devices button:hover,#devices button.hover,#toolbelt button.selected,#toolbelt button:hover{background:#141414;color:#fff;transform:translateY(-3px)}\n#toolbelt .original:hover,#toolbelt .key:hover{background:#2453ff}\n#dial13{accent-color:#1b46fc;width:clamp(104px,14vw,255px);cursor:ew-resize}\nbody[data-scene=loft]{--ink:black;--bg:white;--acc:#194bff;--muted:#595959;color-scheme:light}\nbody[data-scene=loft] #switch svg{display:none}body[data-scene=loft] #switch:after{content:'⤾';font-size:21px}\nbody.immersed #works button:not(.on){display:none}\nbody.immersed #room #titles #works .on{font-size:min(4.1vw,6.48vh)}\nbody.immersed #room{animation:inPaper .6s ease both}@keyframes inPaper{from{opacity:0;clip-path:inset(14% 14% round 24px)}to{opacity:1;clip-path:inset(-4px)}}\nbody.max #room{animation:none}\n@media(max-aspect-ratio:1/1),(max-width:680px){\n #atelier{top:calc(var(--top) + var(--bar) + 1.83vh)}#atelier h2{font-size:clamp(19px,5.33vw,33px);margin:0}#atelier span{display:none}#guideBack{left:auto;top:calc(var(--top) + var(--bar) + 2.48vh);right:5vw}\n #details13{bottom:max(2.21vh,env(safe-area-inset-bottom));gap:9px}#studioTip{font-size:12px}#devices{display:grid;grid-template-columns:repeat(3,1fr);width:min(94vw,512px)}#devices button,#toolbelt button,#toolbelt label{padding:0 .87em;height:33px;font-size:12px;gap:6px}#devices button{background:#f7f7f7}#devices svg{width:16px}\n #toolbelt label{width:100%;height:27px}#dial13{width:53vw}#toolbelt .forward{font-size:17px}\n body.immersed #room #titles #works .on{font-size:min(7vw,36px)}\n}\n@media(max-height:580px) and (min-aspect-ratio:1/1){#devices button,#toolbelt button,#toolbelt label{font-size:11px;padding:0 .8em;height:30px}#studioTip{font-size:11px}#details13{gap:4px}#atelier h2{font-size:18px}#atelier span{display:none}#devices svg{display:none}#guideBack{top:25vh}}\n\n#scenery,#extras{display:none}\n#backdrop{position:fixed;inset:0;z-index:10}\nbody.showcase{--ink:#fff;--bg:#101216;--muted:#eee;--fine:#ffffff46;--acc:#6db3ff;background:var(--scene,#111);color:var(--ink);--top:clamp(16px,3.51vh,46px);--bar:clamp(34px,3.18vw,55px);--pad:4vw}\nbody.showcase #ctrl>button:not(#index){background:#0006;color:#fff;backdrop-filter:blur(12px)}\nbody.showcase #switch{display:none}\nbody.showcase:not(.max) #room{position:fixed;inset:0;display:block;isolation:isolate;perspective:1600px;--row:clamp(36px,5.45vh,61px)}\nbody.showcase #room #titles{display:contents}\nbody.showcase #room #titles :is(.issue,#sub){display:none}\nbody.showcase #room #titles #works{min-width:20vw;position:absolute;z-index:6;top:var(--top);left:50%;transform:translateX(-50%);display:flex;align-items:center;flex-flow:row nowrap;gap:1.91vw;height:var(--bar);margin:auto;overflow:visible}\nbody.showcase #room #titles #works button,body.showcase #room #titles #works button.on{font:560 clamp(13px,1.11vw,21px)/1 Arial,\"Microsoft YaHei\";letter-spacing:-.018em;color:var(--ink);padding:10px 4px;opacity:.62;transition:opacity .33s,transform .32s}\nbody.showcase #room #titles #works button.on,body.showcase #room #titles #works button:hover{opacity:1;transform:translateY(-1px)}\nbody.showcase #room #titles #works button:after{position:absolute;bottom:1px;left:4px;right:4px;height:2px;content:\"\";background:currentColor;transform:scaleX(0);transform-origin:0 50%;transition:transform .39s ease}\nbody.showcase #room #titles #works button.on:after{transform:scaleX(1)}\nbody.showcase:not(.max) #board{display:flex;position:absolute;inset:14% 6% 20% 28%;gap:0;z-index:2;min-width:0;min-height:0;transform-style:preserve-3d}\nbody.showcase #board #frame{border-radius:0}body.showcase #layers .show{animation:expose .75s cubic-bezier(.22,.72,.12,1) both}\n@keyframes expose{from{opacity:.38;transform:scale(1.062)}to{opacity:1;transform:none}}\nbody.showcase #room #rail{position:absolute;bottom:3.9%;left:var(--pad);right:var(--pad);display:flex;flex-direction:row;align-items:center;justify-content:space-between;z-index:4;padding:0;gap:10px;border:0}\nbody.showcase #room #steps{display:flex;gap:10px;align-items:center;max-width:75%;flex-wrap:nowrap}\nbody.showcase #room #steps button{height:var(--row);border-color:var(--fine);font-size:clamp(12px,1.08vw,20px);font-weight:550;min-width:0;position:relative}\nbody.showcase #room #hint{font-size:clamp(12px,.94vw,16px);opacity:.85;color:var(--ink)}\nbody.showcase #room #transport{height:32px;transform:translateY(8px);gap:16px;font-size:13px}\nbody.showcase #room #seek{height:3px}\nbody.showcase #board #expand{border:1px solid #ffffff80;opacity:.82}\nbody.showcase #extras{display:block;position:absolute;z-index:5}\nbody.showcase #scenery{display:block;position:absolute;inset:0;overflow:hidden;pointer-events:none}\n#headline,#chapter,#sides{position:absolute}\n#headline{left:var(--pad);font-weight:790;line-height:.94;letter-spacing:-.079em;transform-origin:0% 50%;animation:headIn 1.1s both}\n@keyframes headIn{from{clip-path:inset(0 100% 0 0);translate:4vw 0}to{clip-path:inset(-60%);translate:0 0}}\n#chapter{font-size:clamp(12px,1vw,19px);left:var(--pad);font-weight:550;letter-spacing:.065em}\n#wind{position:absolute;inset:0;width:100%;height:100%}\nbody.showcase #mix{display:none}\nbody.showcase.max #scenery,body.showcase.max #works,body.showcase.max #extras,body.showcase.max #mix{display:none!important}\nbody.showcase.max #board{transform:none!important}\nbody.showcase.max #transport{transform:none!important}\nbody.showcase.max #layers .show{animation:none}\nbody.showcase.max #expression{z-index:16}\nbody.showcase[data-scene=atlas]{--scene:#76bddf}\nbody[data-scene=atlas]:not(.max) #room #board{inset:0;z-index:0}\nbody[data-scene=atlas]:not(.max) #room #frame{width:100%!important;height:100%!important}\nbody[data-scene=atlas]:not(.max) video{object-fit:cover!important}\nbody[data-scene=atlas] #room #scenery{z-index:1;background:linear-gradient(180deg,#10282f55,transparent 23%),linear-gradient(0deg,#101f29a8,transparent 33%),linear-gradient(90deg,#1634434d,transparent 48%)}\nbody[data-scene=atlas] #headline{top:35%;display:flex;flex-flow:column;gap:2.53vh;text-shadow:0 7px 23px #0d293330}\nbody[data-scene=atlas] #headline strong{font:900 min(10.5vw,16.5vh)/1.07 \"Microsoft YaHei\";letter-spacing:-.103em}\nbody[data-scene=atlas] #headline small{font:600 clamp(16px,1.78vw,44px)/1 Arial;letter-spacing:.4em;padding-left:.55vw}\nbody[data-scene=atlas] #chapter{top:65%;display:flex;gap:12px;align-items:center}\nbody[data-scene=atlas] #chapter i{display:inline-block;font:normal 28px/1 Arial;transform:rotate(var(--deg));transition:transform .48s ease}\nbody[data-scene=atlas].worldcam #headline{display:none}\nbody[data-scene=atlas].worldcam #chapter{top:auto;bottom:14.5%}\nbody[data-scene=atlas]:not(.max) #board #expand{top:17%;right:var(--pad)}\nbody[data-scene=atlas]:not(.max) #room #transport{position:absolute;left:var(--pad);bottom:calc(11vh + 20px);width:92vw!important;z-index:4;transform:none;text-shadow:0 1px 6px #0007}\nbody[data-scene=atlas] #steps button:not(:last-child),body[data-scene=atlas] #steps button{background:#12232b55;border:none;backdrop-filter:blur(12px);transition:scale .4s}\nbody[data-scene=atlas] #steps button.selected,body[data-scene=atlas] #room #steps button:hover,body[data-scene=atlas] #room #steps button:last-child{background:#fff;color:#0c1c20}\nbody[data-scene=atlas]:not(.worldcam) #room #steps button:not(:last-child){height:min(6.63vh,5.2vw);border-radius:9px;overflow:hidden;padding:0;width:clamp(74px,7.3vw,182px);isolation:isolate;color:white;font-size:clamp(12px,.991vw,18px);text-shadow:0 2px 7px #0008}\nbody[data-scene=atlas]:not(.worldcam) #room #steps button:not(:last-child):before{content:'';background:linear-gradient(#08142233,#08172180),var(--cover) center/cover;position:absolute;inset:0;z-index:-1;transition:scale .5s}\nbody[data-scene=atlas]:not(.worldcam) #room #steps button.selected{outline:2px solid white;outline-offset:2px}\nbody[data-scene=atlas] #steps button:hover:before{scale:1.21}\nbody[data-scene=atlas] #room #steps button:last-child{margin-left:9px}\nbody[data-scene=duel]{--scene:#10111a;--acc:#204cff}\nbody[data-scene=duel] #headline{top:30%;font-size:min(10vw,17.9vh);font-style:italic;transform:skewY(-7deg);letter-spacing:-.101em}\nbody[data-scene=duel] #headline span{display:inline-block;font:900 .4em/1 Arial;vertical-align:top;color:#406aff}\nbody[data-scene=duel] #chapter{top:72%;color:#7291ff}\nbody[data-scene=duel] #sides{width:23%;height:147%;right:6%;top:-15%;transform:skewX(-18deg);display:flex;gap:1.1vw}\nbody[data-scene=duel] #sides div{flex:1;background:#193fff}body[data-scene=duel] #sides div:first-child{flex:3}\nbody[data-scene=duel]:not(.max) #board{inset:15% 7% 26% 30%;transform:rotateY(var(--rack,-3deg)) rotateZ(-1.4deg);transition:transform .4s ease}\nbody[data-scene=duel]:not(.max) #frame{box-shadow:0 38px 62px #03051a99,0 0 0 1px #ffffff45,8px 8px 0 #2232a5}\nbody[data-scene=duel] #extras{bottom:10%;left:var(--pad)}\nbody[data-scene=duel] #extras button{padding:1em 2.1em;border:1px solid #ffffff66;font-size:14px;transform:skew(-9deg);touch-action:none}\nbody[data-scene=duel] #extras button.held{background:#1a4aff}\nbody[data-scene=duel] #room #rail{left:30%;bottom:3%;right:4%}\nbody[data-scene=duel] #room #hint{display:none}\nbody[data-scene=duel] #room #steps{max-width:100%;width:100%;perspective:880px;gap:1.45vw}\nbody[data-scene=duel] #room #steps button{height:clamp(62px,10.66vh,139px);text-align:left;flex:1;overflow:hidden;border-radius:4px;isolation:isolate;transform:rotateX(10deg) skew(-7deg);font-size:clamp(13px,1.26vw,23px);padding:1.7em 0 0 .88em;transition:transform .46s cubic-bezier(.21,.78,.16,1)}\nbody[data-scene=duel] #room #steps button:before{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#070714da,#060b2541),var(--cover) center/cover;z-index:-1}\nbody[data-scene=duel] #room #steps button:after{content:attr(data-digit);position:absolute;top:11%;left:9%;font:italic 790 .72em Arial;color:#fff;letter-spacing:.05em}\nbody[data-scene=duel] #room #steps button:is(:hover,.selected){transform:translateY(-1.21vh) rotateX(-3deg) skew(-6deg);background:#1616ed;color:white;outline:2px solid white;outline-offset:3px}\nbody[data-scene=ink]{--scene:#f2ede3;--ink:#231f1b;--bg:#f3eee6;--acc:#b33622;--fine:#25170f38}\nbody[data-scene=ink] #headline{top:32%;left:7.6%;font:800 min(9.6vw,16.8vh)/1.02 STKaiti,KaiTi,SimSun,serif;display:flex;flex-direction:column;transform:rotate(-6deg)}\nbody[data-scene=ink] #headline span:nth-child(2){transform:translate(.29em,-.076em)}\nbody[data-scene=ink] #headline small{position:absolute;right:-.48em;top:1.06em;font:600 .149em KaiTi;writing-mode:vertical-rl;color:#fff;background:#ae2a1e;border-radius:.12em;padding:.22em}\nbody[data-scene=ink] #chapter{left:7.3%;top:73.7%;color:#914731;font-family:KaiTi,serif}\nbody[data-scene=ink] #scenery{z-index:3}\nbody[data-scene=ink]:not(.max) #board{inset:15% 12.8% 20% 23.33%}\nbody[data-scene=ink] #extras{right:2.4%;top:42%}\n#crosspad{display:grid;grid-template-columns:repeat(3,1fr);align-items:center;gap:4px}\n#crosspad button{font:600 clamp(15px,1.42vw,23px) STKaiti,KaiTi,serif;border-radius:99px;border:1px solid #231f1b38;width:clamp(29px,3.1vw,55px);aspect-ratio:1}\n#crosspad button:first-child{grid-column:2;grid-row:1}\n#crosspad button:not(:first-child):not(:last-child){grid-row:2}\n#crosspad button:last-child{grid-column:2;grid-row:3}\n#crosspad button:is(:hover,:nth-child(3)){background:#ae2a1e;color:white}\nbody[data-scene=ink] #steps button{border-radius:2px;font-family:KaiTi,serif}\nbody[data-scene=ink].fighting #steps button{padding:0 1em}\nbody[data-scene=ink] #room #rail{left:7%;right:6%}\n\nbody[data-scene=sorry]{--scene:#110e10;--accent:#ff4739}\nbody[data-scene=sorry] #headline{font:900 min(21.6vw,31vh)/.844 Arial;top:50%;transform:translateY(-50%) scaleY(var(--amp,1));left:-1%;width:101%;display:flex;justify-content:space-between;align-items:center;color:#ee3426;letter-spacing:-.105em}\nbody[data-scene=sorry] #headline b{display:block;transform:scaleX(.862);font-weight:1000}\nbody[data-scene=sorry] #headline b:first-child{transform:scaleX(.89);transform-origin:0}\nbody[data-scene=sorry] #headline b:last-child{transform-origin:right}\nbody[data-scene=sorry] #chapter{top:21%;left:8%;display:flex;gap:24px;align-items:center;font-size:clamp(16px,2vw,36px);font-weight:720;letter-spacing:.15em}\nbody[data-scene=sorry] #chapter em{font:normal 14px/1 Arial;letter-spacing:.09em;border:1px solid #fff9;padding:7px 14px;border-radius:60px}\nbody[data-scene=sorry] #sides{top:20%;right:8%;font:600 20px/1 Arial;display:flex;gap:16px;align-items:center;transform:rotate(-5deg);padding:13px 18px;background:#fff7e6;color:#191114;clip-path:polygon(0% 0%,100% 0%,100% 46%,97% 50%,100% 54%,100% 100%,0 100%,0 55%,3% 50%,0 45%)}\nbody[data-scene=sorry] #sides span{color:#df211e;font-size:32px}\nbody[data-scene=sorry] #sides b{font:600 21px Consolas,monospace;letter-spacing:.05em}\nbody[data-scene=sorry] #sides i{font-size:12px;border-left:1px dashed;padding-left:12px}\nbody[data-scene=sorry]:not(.max) #board{inset:11.5% 24% 17.5% 24%}\nbody[data-scene=sorry]:not(.max) #frame{border:3px solid #100e10;box-shadow:0 0 0 1px #f6ecde36,0 20px 96px #000c}\nbody[data-scene=sorry] #extras{right:11%;bottom:26%}\nbody[data-scene=sorry] .ticket{border-bottom:2px dashed #ff5244;padding:8px 19px;letter-spacing:.12em;font-weight:650;font-size:19px}\nbody[data-scene=sorry] #room #mix{display:block;position:absolute;top:70%;left:7.7%;width:19%;height:8vh;margin:0}\nbody[data-scene=sorry] #room #steps button{border-radius:1px}\nbody[data-scene=sorry] #room #steps button.selected{background:#eb4032;color:#fff}\nbody[data-scene=why]{--scene:#201931;--ink:#fff9e7;--acc:#944eff}\nbody[data-scene=why] #headline{font-size:min(12vw,19vh);left:4%;top:36%;transform:rotate(-11deg) scale(var(--amp,1));color:#dac5ff}\nbody[data-scene=why] #headline b{display:block;line-height:.826;color:#ff6486;font-size:1.4em;transform:translateX(40%) rotate(23deg);font-family:Georgia,serif}\nbody[data-scene=why] #chapter{top:22%;transform:rotate(-6deg);padding:13px 32px;left:7%;border-radius:20px 20px 20px 1px;color:#24142c;background:#ffe8c6}\nbody[data-scene=why] #sides{left:39%;right:10%;top:20%;bottom:23%;perspective:900px}\nbody[data-scene=why] #sides div{position:absolute;inset:0;background:center/cover;border:8px solid #d28af1;border-radius:18px;opacity:.82;transform:rotate(-9deg) rotateY(var(--tilt,0deg)) scale(.92);transition:transform .32s}\nbody[data-scene=why] #sides div+div{transform:rotate(7deg) rotateY(var(--tilt,0deg)) translateX(5%);border-color:#f85b8f;filter:brightness(.5)}\nbody[data-scene=why] #sides.reverse div+div{transform:rotate(-11deg) scale(1.08)}\nbody[data-scene=why]:not(.max) #board{inset:16% 8% 19% 36%}\nbody[data-scene=why]:not(.max) #frame{border:5px solid #ffe9f3;border-radius:15px;box-shadow:0 18px 55px #15071a62}\nbody[data-scene=why] #extras{left:7%;bottom:22%}\nbody[data-scene=why] .flip{background:#fa618a;color:#210b2b;font-weight:bold;border-radius:60px;font-size:clamp(16px,1.4vw,26px);padding:.88em 1.6em;transform:rotate(3deg)}\nbody[data-scene=why] .flip:hover{transform:rotate(-4deg) scale(1.04)}\nbody[data-scene=why] #room #mix{display:block;position:absolute;top:32%;left:7.5%;width:15%;height:4vh;margin:0}\nbody[data-scene=air]{--scene:#11171e;--ink:#faf6f1;--acc:#be4747}\nbody[data-scene=air] #headline{top:29%;font:400 min(7vw,11.6vh)/1.04 Georgia,\"Times New Roman\",serif;letter-spacing:-.061em}\nbody[data-scene=air] #headline i{font-size:1.68em;font-weight:400;line-height:.92}\nbody[data-scene=air] #chapter{top:65%;color:#a4a8af;letter-spacing:.31em;font-size:12px}\nbody[data-scene=air]:not(.max) #board{inset:14.5% 4% 19% 25.6%}\nbody[data-scene=air] #extras{left:4%;top:74%}\nbody[data-scene=air] .rain{padding:8px 0;border-bottom:1px solid;font-size:15px;letter-spacing:.18em;touch-action:none}\nbody[data-scene=air] #room #mix{display:block;position:absolute;left:4%;top:65.7%;width:16%;height:4vh}\nbody[data-scene=air] #room #rail #steps button{border:none;border-radius:1px;background:transparent}\nbody[data-scene=air] #room #steps button.selected{color:#fff;border-bottom:1px solid #fff!important}\n@media(max-aspect-ratio:1/1),(max-width:680px) and (min-height:520px){\n body.showcase{--pad:5vw;--top:max(15px,env(safe-area-inset-top));--bar:clamp(31px,8vw,48px)}\n body.showcase #room #titles #works{height:34px;top:calc(var(--top) + var(--bar) + 1.3dvh);gap:5vw;justify-content:center}\n body.showcase #room #titles #works button,body.showcase #room #titles #works button.on{font-size:clamp(13px,3.7vw,23px);line-height:1.2}\n body.showcase #room #rail{left:4vw;right:4vw;bottom:max(2.8dvh,env(safe-area-inset-bottom));flex-direction:column;gap:12px}\n body.showcase #room #rail #steps{width:100%;max-width:none;justify-content:center;flex-wrap:wrap;gap:7px}\n body.showcase #room #rail #steps button{font-size:12px;height:34px;padding:0 14px}\n body.showcase #room #rail #hint{font-size:12px;text-align:center;opacity:.89}\n body.showcase #room #scenery #headline{letter-spacing:-.066em}\n body.showcase #room #transport{min-width:75vw;gap:8px;font-size:11px;transform:translateY(10px)}\n body.showcase #room #mix{display:none}\n body[data-scene=atlas] #room #headline{top:19%;gap:7px}\n body[data-scene=atlas] #room #headline strong{font-size:17.7vw}\n body[data-scene=atlas] #room #headline small{font-size:3.64vw}\n body[data-scene=atlas] #room #chapter{top:18.7%;left:auto;right:6%;font-size:12px;gap:6px}\n body[data-scene=atlas] #room #chapter i{font-size:21px}\n body[data-scene=atlas]:not(.max) #room #board #expand{top:24vh;right:5vw}\n body[data-scene=atlas]:not(.max) #room #board #transport{bottom:calc(6dvh + 100px);width:90vw!important}\n body[data-scene=atlas]:not(.max) #room #board video{object-fit:contain!important;background:#92d9ed}\n body[data-scene=atlas]:not(.max) #room #board #layers{background:#92d9ed}\n body[data-scene=atlas] #room #scenery{background:linear-gradient(#03406d99,transparent 32%,transparent 67%,#001f42b3)}\n body[data-scene=atlas]:not(.worldcam) #room #rail #steps button:not(:last-child){width:20.6vw;height:36px}\n body[data-scene=atlas] #room #rail #steps button:last-child{margin:0;width:38vw}\n body[data-scene=atlas] #room #rail #steps{gap:9px}\n body[data-scene=duel]:not(.max) #room #board{inset:30% 5% 33% 5%}\n body[data-scene=duel] #room #headline{top:19%;font-size:min(8.8vw,6.84dvh);transform:skewX(-7deg);left:6%}\n body[data-scene=duel] #headline br{display:none}\n body[data-scene=duel] #room #chapter{top:26%;left:7%;font-size:10px}\n body[data-scene=duel] #room #extras{left:65%;bottom:auto;top:20%;right:auto}\n body[data-scene=duel] #extras .hold{font-size:12px;background:#14161e;padding:.79em 1.4em}\n body[data-scene=duel] #room #rail #steps{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:94%}\n body[data-scene=duel] #room #rail #steps button{flex:initial;width:100%;height:min(8.1dvh,15vw);font-size:13px;padding:14px 15px 0}\n body[data-scene=duel] #room #rail #steps button:is(.selected,:hover){transform:translateY(-2px) skew(-6deg)}\n body[data-scene=duel] #room #rail{bottom:5.4%}\n body[data-scene=ink]:not(.max) #room #board{inset:25% 4% 37% 4%}\n body[data-scene=ink] #room #scenery #headline{top:18.5%;left:6%;font-size:min(12vw,7.6vh);flex-flow:row}\n body[data-scene=ink] #room #scenery #headline span{transform:none}\n body[data-scene=ink] #room #scenery #headline small{font-size:10px;right:-1.8em;top:1em}\n body[data-scene=ink] #room #chapter{left:auto;right:6%;top:21.3%}\n body[data-scene=ink] #room #extras{top:66%;left:50%;transform:translateX(-50%);right:auto}\n body[data-scene=ink] #crosspad{display:flex;justify-content:center;gap:3vw}\n body[data-scene=ink] #crosspad button{width:clamp(36px,10vw,55px)}\n body[data-scene=ink].fighting #room #rail #steps button{padding:0 9px}\n body[data-scene=sorry]:not(.max) #room #board{inset:21% 0% 24%}\n body[data-scene=sorry] #room #headline{font-size:min(37vw,20vh);width:150%;left:-17%;transform:rotate(-90deg) translateY(10%);display:none}\n body[data-scene=sorry] #room #chapter{top:15.5%;left:6%;font-size:14px}\n body[data-scene=sorry] #room #chapter em{display:none}\n body[data-scene=sorry] #room #sides{top:15%;right:5%;font-size:10px;padding:4px 10px;gap:9px}\n body[data-scene=sorry] #room #sides b,body[data-scene=sorry] #room #sides span{font-size:13px}\n body[data-scene=sorry] #room #sides i{font-size:9px}\n body[data-scene=sorry] #room #extras{bottom:14%;right:50%;transform:translateX(50%)}\n body[data-scene=sorry] .ticket{padding:4px 14px;font-size:14px}\n body[data-scene=sorry] #room #scenery:before{content:\"SORRY\";position:absolute;font:1000 16vw/.9 Arial;letter-spacing:-.08em;left:1%;top:25%;writing-mode:vertical-rl;color:#ba342a;opacity:.83}\n body[data-scene=why] #room #headline{top:21%;left:9%;font-size:13vw}\n body[data-scene=why] #room #headline b{display:inline-block;font-size:1.2em;transform:rotate(18deg)}\n body[data-scene=why] #room #chapter{display:none}\n body[data-scene=why] #room #sides{top:34%;left:12%;right:12%;bottom:37%}\n body[data-scene=why]:not(.max) #room #board{inset:29% 7% 31%}\n body[data-scene=why] #room #extras{top:76.8%;left:50%;transform:translateX(-50%);bottom:auto}\n body[data-scene=why] .flip{font-size:14px}\n body[data-scene=air]:not(.max) #room #board{inset:31% 3% 31%}\n body[data-scene=air] #room #headline{font-size:min(12.6vw,7.83vh);top:18%;left:7%}\n body[data-scene=air] #room #headline br{display:none}\n body[data-scene=air] #room #headline i{font-size:1.27em;margin-left:.24em}\n body[data-scene=air] #room #chapter{top:28.6%;left:8%}\n body[data-scene=air] #room #extras{top:73%;left:50%;transform:translateX(-50%)}\n}\n@media(max-height:580px) and (min-aspect-ratio:1/1){\n body.showcase{--top:8px;--bar:29px;--pad:3vw}\n body.showcase #room #transport{height:18px;transform:none;gap:6px;font-size:10px}\n body.showcase #room #rail{bottom:2%;padding:0}\n body.showcase #room #rail #steps{gap:6px}\n body.showcase #room #rail #steps button{font-size:11px;height:26px;padding:0 .86em}\n body.showcase #room #rail #hint{display:none}\n body[data-scene=duel] #room #rail #steps button{height:46px;padding-top:1.29em}\n body[data-scene=atlas]:not(.max) #room #transport{bottom:13.5vh}\n body[data-scene=ink] #room #extras{right:1.75%}\n body[data-scene=ink] #room #chapter{font-size:10px}\n body[data-scene=sorry] #room #chapter em{display:none}\n body[data-scene=why] #room #chapter{top:18%;font-size:11px;padding:5px 18px}\n body[data-scene=air] #room #chapter{font-size:10px}\n}\n\nbody[data-scene=atlas] #headline strong{letter-spacing:-.054em}\nbody[data-scene=duel] #headline{letter-spacing:-.057em}\nbody[data-scene=atlas]:not(.max) #room #board{z-index:auto}\nbody[data-scene=atlas] #room #scenery{z-index:1}\nbody[data-scene=atlas] #room #titles #works{text-shadow:0 2px 5px #082c4255}\nbody[data-scene=duel] #room #extras .hold{transform:none}\nbody[data-scene=duel] #room #extras .hold:active{background:#113bf1}\nbody.showcase #room #titles #works{justify-content:center}\n\n.print13{position:absolute;left:4.1%;top:40%;display:flex;flex-direction:column;gap:9px;align-items:start;z-index:3;width:min(18vw,285px);background:#fff;color:#171717;box-shadow:0 18px 44px #151e3f22,0 1px 6px #10192518;padding:10px;rotate:-8deg;transform-origin:50% 50%;animation:paperShoot .69s cubic-bezier(.24,.82,.19,1) backwards;transition:rotate .48s,left .5s,top .5s,width .5s,translate .5s}\n.print13.latest{rotate:5deg;left:5%;top:57%;z-index:4}.print13 canvas{width:100%;height:auto}.print13 span{font-size:clamp(10px,.83vw,16px);padding:5px}\n.print13:hover{rotate:0deg;z-index:5}.print13.zoomed{top:50%;left:50%;translate:-50% -50%;rotate:0deg;z-index:9;width:min(82vw,101vh,900px)}\n@keyframes paperShoot{0%{transform:translate(35vw,-6vh) scale(.17);opacity:0}64%{opacity:1}}\n@media(max-aspect-ratio:1/1){.print13,.print13.latest{top:62%;width:33vw;left:12%;padding:5px;gap:2px}.print13.latest{left:53%}.print13 span{padding:1px;font-size:9px}.print13.zoomed{top:48%;width:86vw;left:50%}}\nbody[data-scene=atlas]:not(.max) #board{transform-style:flat}\nbody[data-scene=atlas] #room #transport{pointer-events:auto}\nbody.showcase[data-scene=sorry] #room #scenery #headline{left:1.5%;width:96%;font-size:min(20vw,29vh)}\nbody[data-scene=why] #room #scenery #headline{font-size:min(11.7vw,17.6vh)}\nbody[data-scene=why] #room #transport{background:#160d2aaa;padding:0 10px;border-radius:30px}\nbody.showcase.max #room #transport{color:white}\nbody.showcase.max #seek::-webkit-slider-thumb{background:white}\n\n/* White studio — three mobile sculptures and a second set of tools. */\n#deck14{position:absolute;right:var(--pad);top:calc(var(--top) + var(--bar) + 4vh);font-size:14px;font-weight:600;letter-spacing:.03em;padding:9px 17px;border-radius:30px;border:1px solid #dedee1;background:#fff}\n#deck14:hover{background:#151515;color:#fff;border-color:#111}\n#captions14{position:absolute;inset:0;pointer-events:none}\n#captions14 button{left:18.7%;top:76.7%;position:absolute;display:flex;align-items:center;justify-content:center;gap:.57em;font-size:clamp(18px,min(1.72vw,3.1vh),38px);letter-spacing:-.045em;line-height:1.08;white-space:nowrap;padding:.82em .36em;pointer-events:auto;transform:translate(-50%,-50%);animation:liftIn14 .85s cubic-bezier(.24,.72,.1,1) both;--tone:#14675d}\n#captions14 button:nth-child(2){left:50%;--tone:#ce1023;animation-delay:.076s}\n#captions14 button:nth-child(3){left:81.3%;--tone:#1350de;animation-delay:.152s}\n#captions14 button b{font-weight:670}\n#captions14 small{font:600 .46em/1.2 Arial;font-variant-numeric:tabular-nums;letter-spacing:.018em;align-self:flex-start;margin-top:.22em;color:#767679}\n#captions14 em{font:400 .79em Arial;transition:transform .49s cubic-bezier(.1,.9,.27,1);margin-left:-.28em}\n#captions14 button span{position:absolute;top:calc(50% + 1.6em);font-size:.514em;color:#62636a;letter-spacing:.02em;font-weight:500;opacity:0;transform:translateY(6px);transition:transform .44s,opacity .3s}\n#captions14 button:is(.hover,:hover,:focus-visible){color:var(--tone)}\n#captions14 button:is(.hover,:hover,:focus-visible) em{transform:translate(3px,-3px) scale(1.21)}\n#captions14 button:is(.hover,:hover,:focus-visible) span{opacity:1;transform:none}\n#loft:not(.near,.table14) #details13{bottom:6.6vh}\n#loft:not(.near,.table14) #studioTip{letter-spacing:.07em;color:#6e6f73}\n#loft.near #toolbelt,#loft.table14 #devices{animation:showTool14 .5s .1s cubic-bezier(.22,.6,.14,1) both}\n#toolbelt #read14{width:3.3em;font-size:.88em;color:#595962;font-variant-numeric:tabular-nums}\n#loft[data-exhibit=\"6\"] #dial13{accent-color:#cd1932}\n#loft[data-exhibit=\"0\"] #dial13{accent-color:#20665f}\n#loft[data-exhibit=\"6\"] #toolbelt .original:hover{background:#ce1331}\n#loft[data-exhibit=\"0\"] #toolbelt .original:hover{background:#176963}\n@keyframes liftIn14{0%{opacity:0;translate:0 24px}to{opacity:1;translate:none}}\n@keyframes showTool14{0%{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}\n@media(max-aspect-ratio:93/100){\n #deck14{top:calc(var(--top) + var(--bar) + 1.48vh);padding:6px 12px;font-size:12px}\n #captions14 button{font-size:clamp(16px,4.45vw,25px);top:27%;left:72%}\n #captions14 button:nth-child(2){left:28%;top:50%}\n #captions14 button:nth-child(3){left:71%;top:71%}\n #captions14 button span{opacity:1;transform:none;top:calc(50% + 1.6em);font-size:.616em}\n #loft:not(.near,.table14) #details13{bottom:6.1vh}\n #loft.table14 #devices{display:flex;flex-wrap:wrap}\n}\n@media(max-height:525px) and (min-aspect-ratio:1/1){\n #deck14{top:19vh;font-size:11px;padding:4px 10px}#captions14 button{font-size:15px}\n #captions14 button span{display:none}#loft:not(.near,.table14) #details13{bottom:4.7vh}\n}\n@media(prefers-reduced-motion:reduce){#captions14 button,#loft.near #toolbelt,#loft.table14 #devices{animation:none}}\n\n#loft::after,#loft::before{content:\"\";position:absolute;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity .42s}\n#loft::before{background:linear-gradient(0deg,white 4%,#ffffffed 9%,#fff0 22%),radial-gradient(ellipse 25% 35% at 0% 8%,white 0%,#ffffffed 53%,#fff0 100%)}\n#loft::after{background:linear-gradient(180deg,#fff 0%,#fffffff0 6%,#fff0 17%);opacity:0}\n#loft.macro14::before,#loft.macro14::after{opacity:1}\n#loft #atelier,#guideBack,#details13{z-index:2}\n#loft.macro14 #toolbelt{background:rgba(255,255,255,.93);border-radius:30px}\n#loft.near #studioTip{padding:3px 10px;border-radius:40px;background:#ffffffca}\n@media(max-width:740px){#loft #toolbelt{max-width:96vw}#loft.near #toolbelt button{padding:0 .81em}}\n\n.flight14{display:block;position:fixed;inset:0;z-index:9;width:100%;height:100%;pointer-events:none}\n#register14{position:relative;margin-top:clamp(20px,5vh,65px);width:min(16.77vw,260px);height:clamp(22px,5vh,60px)}\n#register14 canvas{width:100%;height:auto}\n#register14 strong{position:absolute;bottom:98%;font:500 min(1.42vw,26px)/.9 Arial;letter-spacing:-.054em;left:0}\n#room[data-art=\"6\"] #register14 strong{color:#cd1332}\n#room[data-art=\"7\"] #register14 strong{font:600 11px/1.2 Arial;letter-spacing:.03em}\n#room[data-art=\"6\"] #frame:not(.max){border-radius:2px}\n#room[data-art=\"6\"] #steps .selected{background:#bc0b22;color:white}\n#room[data-art=\"0\"] #steps .selected{background:#1b6459;color:white}\n#room[data-art=\"7\"] #steps .selected{background:#1947ec;color:white}\n@media (max-width:790px),(max-aspect-ratio:93/100),(max-height:570px){#register14{display:none}}\n\n#room[data-art=\"6\"] #frame:not(.max) #expand{top:calc(50% - 19px);right:12px;opacity:.63;transition:opacity .3s}\n@media (hover:hover) and (pointer:fine){\n #room[data-art=\"6\"] #frame:not(.max):not(:hover,:focus-within) #expand{opacity:0}\n #room[data-art=\"6\"] #frame:not(.max) #expand:hover{opacity:1}\n}\n\n\nbody.tour15{--paper15:#15191e;--ink:#fbf9ef;--key15:#ffd830;background:var(--paper15)!important;color:var(--ink);color-scheme:dark}\nbody.tour15[data-play=\"0\"]{--paper15:#92cfe2;--ink:#fff;--key15:#fff0a7}\nbody.tour15[data-play=\"1\"]{--paper15:#101522;--ink:#fff;--key15:#ff8127}\nbody.tour15[data-play=\"2\"]{--paper15:#f3eddc;--ink:#2a201d;--key15:#a32b1a;color-scheme:light}\nbody.tour15[data-play=\"3\"]{--paper15:#b20919;--ink:#fff8dc;--key15:#ffde88}\nbody.tour15[data-play=\"4\"]{--paper15:#f4dfdf;--ink:#301126;--key15:#cc204a;color-scheme:light;transition:background .65s,color .65s}\nbody.tour15.tinted15[data-play=\"4\"]{--paper15:#230f25;--ink:#fff1fb;--key15:#ff6382}\nbody.tour15[data-play=\"5\"]{--paper15:#130f14;--ink:#f6f2e9;--key15:#e9acb7}\nbody.tour15 #room{visibility:hidden;opacity:0;pointer-events:none}\nbody.tour15 #mast,body.tour15 #up{color:var(--ink)}\nbody.tour15 #switch svg{display:none}\nbody.tour15 #switch:after{content:\"⤾\";font-size:21px}\nbody.tour15 #index{background:var(--ink);color:var(--paper15)}\nbody.tour15[data-play=\"0\"] #index{color:#111}\nbody.tour15 #sound,body.tour15 #switch{background:color-mix(in srgb,var(--ink) 11%,transparent);color:var(--ink)}\n#gallery15{position:absolute;inset:0;z-index:2;color:var(--ink);overflow:hidden;touch-action:none;isolation:isolate;font-weight:550;--fs15:clamp(13px,1.02vw,19px)}\n#stage15,#globe15,#weather15,#field15,#field15 iframe,#vellum15,#pins15{position:absolute;inset:0;display:block;width:100%;height:100%;border:0;outline:0;touch-action:none}\n#stage15{cursor:grab}#stage15:active{cursor:grabbing}\n#globe15{background:#90c8d8;cursor:grab}\n#field15{filter:saturate(1.18) contrast(1.082);background:#8fccd8}\n#field15 iframe,#weather15,#vellum15,#pins15{pointer-events:none}\n#globe15:after{position:absolute;content:\"\";inset:0;pointer-events:none;background:linear-gradient(180deg,#081e2987,transparent 24%,transparent 63%,#09242aba),linear-gradient(90deg,#0c262c78,transparent 43%);z-index:0}\n#pins15{z-index:1}\n.pin15{position:absolute;top:0;left:0;background:#0c212bb8;color:#fff;border-radius:35px;padding:7px 14px;pointer-events:auto;font-size:13px;border:1px solid #fff5;backdrop-filter:blur(12px)}\n.pin15:after{content:\"\";position:absolute;top:100%;height:17px;left:50%;width:1px;background:#fff}\n.pin15:hover{background:#fff;color:#0c2022}\n#works15{position:absolute;top:var(--top);left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:2.17vw;height:var(--bar);white-space:nowrap;font-size:var(--fs15);z-index:4;pointer-events:auto}\n#works15 button{position:relative;padding:8px 0;opacity:.666;font-weight:600}\n#works15 button:after{content:\"\";position:absolute;bottom:-2px;left:0;right:0;background:currentColor;height:2px;transform:scaleX(0);transition:transform .42s;transform-origin:left}\n#works15 button.chosen15,#works15 button:hover{opacity:1}\n#works15 button.chosen15:after,#works15 button:hover:after{transform:scaleX(1)}\n#sign15{position:absolute;left:var(--pad);top:45%;translate:0 -50%;pointer-events:none;display:flex;flex-direction:column;align-items:flex-start;white-space:nowrap;z-index:1}\n#sign15 small{font:600 clamp(10px,.79vw,15px)/1.12 Arial;letter-spacing:.23em;margin:0 0 1.1em .38em}\n#sign15 h1{font:800 min(9.8vw,16.7vh)/.92 Arial,\"Microsoft YaHei\";letter-spacing:-.091em;margin:0}\n#sign15 em{font-style:normal;margin:2.42vh 0 0 .34em;font-size:var(--fs15);letter-spacing:.087em}\n[data-play=\"0\"] #sign15 h1{font-weight:800;font-size:min(13.52vw,21vh);letter-spacing:-.097em;text-shadow:0 4px 36px #042d3b21}\n[data-play=\"0\"] #sign15 small{font-size:clamp(11px,1.25vw,24px);letter-spacing:.48em}\n[data-play=\"1\"] #sign15 h1{font-size:min(9vw,14.84vh);line-height:.993;transform:skewY(-6deg)}\n[data-play=\"1\"] #sign15 em{color:var(--key15);margin-top:3.63vh}\n[data-play=\"2\"] #sign15 h1{font-family:STXingkai,KaiTi,serif;writing-mode:vertical-rl;letter-spacing:-.18em;font-size:min(10.2vw,15.62vh);line-height:1.12}\n[data-play=\"2\"] #sign15 small{order:2;background:#b62b21;color:#fff;padding:.5em;margin:14px 0 0 .6em;font:600 14px KaiTi}\n[data-play=\"2\"] #sign15 em{display:none}\n[data-play=\"3\"] #sign15 h1{font-size:min(8.54vw,13vh);letter-spacing:-.098em;transform:skewY(-7deg) scaleX(.813);transform-origin:left}\n[data-play=\"3\"] #sign15 em{margin-top:3.74vh}\n[data-play=\"4\"] #sign15 h1{transform:rotate(-8deg) skew(-9deg);font-size:min(8.3vw,13.49vh)}\n[data-play=\"4\"] #sign15 h1 span{display:block;position:absolute;color:var(--key15);font-size:.78em;right:-.48em;top:.62em;rotate:23deg}\n[data-play=\"5\"] #sign15 h1{font:400 min(7.06vw,11.4vh)/.794 Georgia,serif;letter-spacing:-.083em}\n[data-play=\"5\"] #sign15 h1 i{font-size:1.619em}\n#actions15{position:absolute;top:70.6%;left:var(--pad);display:flex;gap:6px;white-space:nowrap;z-index:3}\n#actions15 button,#rail15 button,#film15{border-radius:30px;height:clamp(34px,2.86vw,53px);padding:0 1.28em;font:600 var(--fs15)/1.02 Arial,\"Microsoft YaHei\";white-space:nowrap}\n#actions15 button{border:1px solid color-mix(in srgb,var(--ink) 39%,transparent);font-size:clamp(12px,.91vw,18px)}\n#actions15 .key15,#actions15 button:hover,#rail15 button.sel,#rail15 button:hover{background:var(--ink);color:var(--paper15)}\n#actions15 button:active,#rail15 button:active{scale:.96}\n#deck15{position:absolute;bottom:var(--bottom);left:var(--pad);right:var(--pad);display:flex;align-items:center;justify-content:space-between;gap:2.3vw}\n#rail15{display:flex;position:relative;gap:3px;max-width:100%;min-width:0;overflow:auto;scrollbar-width:none;touch-action:pan-x}\n#rail15 button{padding:0 1.05em;flex:none;font-size:clamp(12px,.934vw,18px)}\n[data-play=\"0\"] #rail15 button.sel,[data-play=\"0\"] #actions15 button:hover,[data-play=\"0\"] #rail15 button:hover{color:#112e32}\n#film15{padding:0;display:flex;gap:.53em;align-items:center}\n#film15 span{display:inline-grid;place-items:center;border-radius:50%;font-size:1.2em;border:1px solid;width:2.1em;height:2.1em;transition:transform .433s}\n#film15:hover span{background:var(--ink);color:var(--paper15);transform:rotate(45deg)}\n#time15{position:absolute;top:83.5%;left:var(--pad);display:flex;align-items:center;gap:12px;width:22vw;font:500 clamp(11px,.818vw,17px)/1.25 Arial;font-variant-numeric:tabular-nums}\n#time15 input{appearance:none;flex:auto;min-width:35px;height:24px;cursor:ew-resize;background:linear-gradient(90deg,currentColor var(--q),color-mix(in srgb,currentColor 30%,transparent) 0) center/100% 1px no-repeat;border:0}\n#time15 input::-webkit-slider-thumb{appearance:none;width:9px;height:9px;border-radius:50%;background:currentColor}\n#play15{font-size:15px;min-width:23px;height:26px}\n.mask15{position:fixed;inset:-3%;z-index:10;display:flex;overflow:hidden;pointer-events:auto}\n.mask15 i{flex:1;background:#172331;margin:-1px}\n.mask15.cut0 i{background:#9bcfdc}.mask15.cut1,.mask15.cut2,.mask15.cut3{flex-direction:column}\n.mask15.cut1 i{background:#ff7525}.mask15.cut2 i{background:#dfd5b6}.mask15.cut3 i{background:#bb0d18}.mask15.cut4 i{background:#ea977e}.mask15.cut5 i{background:#380a13}\n@media(max-aspect-ratio:1/1),(max-width:740px){\n #gallery15{--fs15:13px}\n #works15{top:calc(var(--top) + var(--bar) + .85vh);gap:8.6vw;height:36px;font-size:13px}\n #sign15{top:20.2%;translate:none;flex-direction:row;align-items:center;gap:3.93vw}\n #gallery15 #sign15 h1{writing-mode:horizontal-tb;font-size:clamp(30px,8.85vw,67px);letter-spacing:-.078em;transform:none;line-height:1}\n #sign15 h1 br,#sign15 small,#sign15 h1 span{display:none}\n #gallery15 #sign15 h1 i{font-size:1em;margin-left:.25em}#gallery15 #sign15 em{margin:5px 0 0;font-size:11px;letter-spacing:.036em}\n #actions15{top:73%;left:50%;translate:-50% 0;gap:7px}\n #actions15 button{font-size:12px;height:33px;padding:0 1em}\n #time15{width:auto;top:79%;right:var(--pad)}\n #deck15{bottom:max(3.3vh,env(safe-area-inset-bottom));gap:9px;flex-direction:column;align-items:center}\n #rail15{max-width:100%;width:max-content}\n #rail15 button{font-size:12px;padding:0 .97em;height:31px}\n #film15{font-size:12px;height:26px}\n #film15 span{font-size:15px;border:none;width:1em;height:1em}\n #actions15,#deck15,#time15{z-index:3}\n [data-play=\"0\"] #sign15{top:25.5%;flex-direction:column;gap:4px;align-items:flex-start}\n body[data-play=\"0\"] #gallery15 #sign15 h1{font-size:17vw}\n [data-play=\"0\"] #globe15:after{background:linear-gradient(#09242aaa,transparent 37%,transparent 59%,#061926dd)}\n [data-play=\"0\"] #actions15{top:78%}\n [data-play=\"1\"] #actions15,[data-play=\"2\"] #actions15{top:76%}\n #pins15 .pin15{font-size:10px;padding:5px 10px}\n}\n@media(max-height:700px) and (max-aspect-ratio:1/1){#gallery15 #actions15{top:69%}#time15{top:76%}#deck15{bottom:2vh;gap:3px}#gallery15 #sign15{top:21%}}\n@media(max-height:552px) and (min-aspect-ratio:1/1){\n #gallery15{--fs15:11px}#gallery15 #works15{top:var(--top);height:var(--bar);gap:2vw}#gallery15 #sign15{top:39%;translate:0 -50%;flex-direction:column;align-items:flex-start}\n #gallery15 #actions15{top:66%;left:var(--pad);translate:none}\n #actions15 button,#rail15 button,#film15{font-size:11px;padding:0 .85em;height:28px}\n #time15{width:23%;top:77%;right:auto}#deck15{bottom:2.3vh;flex-direction:row}#rail15{max-width:78%}\n}\n\nbody[data-scene=air] #chapter{color:#ffe2db}body[data-scene=air]{--scene:#160f13}body[data-scene=why] #sides div:nth-child(3){transform:rotate(11deg) scale(.95);z-index:-1}\n\nbody.tour15 #ctrl #index{color:var(--paper15);background:var(--ink)}body.tour15 #ctrl #index:hover{color:var(--ink);background:var(--paper15)}\nbody.tour15[data-play=\"0\"] #ctrl #index{color:#17292b}body.tour15[data-play=\"0\"] #ctrl #index:hover{background:#ddfafa}\nbody.tour15[data-play=\"2\"] #ctrl #sound,body.tour15[data-play=\"4\"]:not(.tinted15) #ctrl #sound{color:var(--ink);background:#1f101314}\nbody.tour15 #works15 button:focus-visible{outline:2px solid currentColor}\nbody.tour15[data-play=\"5\"] #sign15 i{color:#ffeae1}\n\n\n/* Scenes stay monochrome across each cue. Only the lighting and the paper tint change. */\nbody.tour15 {transition:background-color .77s cubic-bezier(.33,.1,.31,.99),color .46s}\nbody.tour15[data-mood=\"steel\"]{--paper15:#182b40}\nbody.tour15[data-mood=\"flare\"]{--paper15:#280f18}\nbody.tour15[data-mood=\"snow\"]{--paper15:#e4edee;--ink:#102333}\nbody.tour15[data-mood=\"paper\"]{--paper15:#faf9f1}\nbody.tour15[data-mood=\"wings\"]{--paper15:#300912}\nbody.tour15[data-mood=\"gold\"]{--paper15:#6d2217}\nbody.tour15[data-mood=\"velvet\"]{--paper15:#880311}\nbody.tour15[data-mood=\"sketch\"]{--paper15:#f3efea;--ink:#211823}\nbody.tour15[data-mood=\"rose\"]{--paper15:#f1ced5}\nbody.tour15[data-mood=\"midnight\"]{--paper15:#19101b;--ink:#fff2f7;--key15:#ff5478}\nbody.tour15[data-mood=\"wine\"]{--paper15:#301322;--ink:#ffeff4;--key15:#ff7390}\nbody.tour15[data-mood=\"heart\"]{--paper15:#5d1732;--ink:#fff1f3;--key15:#ff8494}\nbody.tour15.tinted15[data-mood=\"cold\"]{--paper15:#102334}\nbody.tour15.tinted15[data-mood=\"glass\"]{--paper15:#300e29}\nbody.tour15[data-mood=\"crush\"]{--paper15:#310913}\nbody.tour15[data-mood=\"news\"]{--paper15:#282125}\nbody.tour15[data-mood=\"exit\"]{--paper15:#202836}\nbody.tour15[data-mood=\"dawn\"]{--paper15:#e5edec;--ink:#231e23;--key15:#991424}\nbody.tour15[data-mood=\"dawn\"] #sign15 i{color:#992031}\nbody.tour15[data-mood=\"dawn\"] #ctrl #sound{color:#181519;background:#1815191a}\n#cue15{pointer-events:none;position:absolute;z-index:5;opacity:0;left:0;top:0;color:var(--paper15);background:var(--ink);font:600 12px/1.2 \"Microsoft YaHei\",sans-serif;white-space:nowrap;border-radius:33px;padding:.75em 1em;transition:opacity .18s}\n#cue15.hinting15{opacity:.94}\n@media(prefers-reduced-motion:reduce){body.tour15{transition:none}}\n\nbody.tour15 #spot{touch-action:none;cursor:grab}body.tour15 #spot:active{cursor:grabbing}\nbody.tour15 #sign15{transition:opacity .66s ease,scale .87s cubic-bezier(.28,.68,.21,1);transform-origin:left center}\nbody.tour15 #actions15,body.tour15 #deck15,body.tour15 #mast,body.tour15 #up,body.tour15 #time15,body.tour15 #works15{transition:opacity .31s ease}\nbody.tour15.street15 #sign15{scale:.73;opacity:.9}\nbody.tour15.quiet15 #sign15{scale:.83;opacity:.68}\nbody.tour15.quiet15[data-play=\"0\"] #sign15{scale:.61;opacity:.58}\nbody.tour15.quiet15 :is(#actions15,#deck15,#mast,#up,#time15,#works15){opacity:.42;transition-duration:1.08s}\nbody.tour15.quiet15 :is(#actions15,#deck15,#mast,#up,#time15,#works15):is(:hover,:focus-within){opacity:1;transition-duration:.15s}\nbody.tour15 #day15.sun15{color:#182539;background:#ffe783}\n\n@media (max-aspect-ratio:1/1),(max-width:740px){\n body.tour15[data-play=\"4\"] #gallery15 #sign15 h1 span{display:inline;position:static;font-size:1em}\n body.tour15[data-play=\"4\"] #gallery15 #sign15 em{margin-left:2px}\n #gallery15 #rail15{touch-action:pan-x;overscroll-behavior:contain}\n body.tour15 #gallery15 #sign15{pointer-events:none}\n #gallery15 #sign15 h1{overflow:visible}\n #gallery15 #cue15{font-size:10px}\n}\n\n#gallery15 #time15 input{color:var(--ink)}\n#gallery15 #actions15 button{border-width:1px;border-color:color-mix(in srgb,var(--ink) 25%,transparent);font-weight:550;transition:background .26s,color .25s,border-color .32s,scale .26s}\n#works15 button:not(.chosen15){font-weight:500}\n@media(min-width:1000px){\n #gallery15 #actions15{gap:9px}\n #gallery15 #actions15 button{height:clamp(36px,2.72vw,48px)}\n #gallery15 #sign15 em{letter-spacing:.054em;font-weight:490}\n}\n\n#face{width:100px;height:100px;left:0;top:0;transform-origin:0 0;transition:none}\n#expression{inset:0 auto auto 0;will-change:transform}\n.world18,.seed18{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none;display:block}\n.seed18{object-fit:cover;z-index:1;background:#669571}\nbody[data-play=\"0\"] #actions15{flex-wrap:wrap}\n@media(min-aspect-ratio:1/1){body[data-play=\"0\"] #actions15{max-width:45vw}}\n@media(max-aspect-ratio:1/1){body[data-play=\"0\"] #actions15{gap:5px;width:97vw;justify-content:center}body[data-play=\"0\"] #actions15 button{font-size:clamp(10px,3vw,13px);padding-inline:2.65vw}}\n\n#choose{pointer-events:auto;bottom:max(13px,3.25vh);z-index:5;letter-spacing:.01em;font-size:13px;gap:10px}\n#choose:disabled{pointer-events:none}\n#choose b{font-size:21px;line-height:1;font-weight:400}\n#choose span{font:600 11px/1 Arial;color:inherit}\n#choose strong{font-weight:530}\n#choose:not(:disabled) b{animation:down 2.2s infinite}\n#choose:hover{color:var(--acc)}\n#labels{will-change:transform;transform-origin:50% 42%}\nbody.ar18 #mast{--ink:#080808;--bg:#fff;--fine:#e9e9e9;color:#080808}\nbody.ar18 #mast #index:hover{background:#3d3d3d}\nbody.ar18 #brand:hover{color:#444}\n@media(prefers-reduced-motion:reduce){#choose b{animation:none!important}}\n#meter19{position:fixed;top:50%;right:clamp(15px,1.56vw,48px);width:52px;height:154px;margin-top:-77px;opacity:0;pointer-events:none;z-index:19;color:white;mix-blend-mode:difference;mask-image:linear-gradient(transparent,black 39%,black 61%,transparent);perspective:300px}\n#meter19 span{position:absolute;right:21px;top:calc(50% - 6px);font:600 10px/12px Consolas,monospace;letter-spacing:.086em}\n#meter19 div{position:absolute;right:0;top:50%;display:flex;flex-direction:column;align-items:end;gap:10px}\n#meter19 i{height:1px;width:6px;background:currentColor;opacity:.52;transition:width .23s,opacity .21s}\n#meter19 i.at19{width:15px;opacity:1}\n#listen19{position:fixed;z-index:19;right:calc(var(--pad) + var(--bar)*2 + 60px);top:calc(var(--bar) + var(--top) + 11px);font:500 11px/1.4 \"Microsoft YaHei\",sans-serif;mix-blend-mode:difference;color:white;pointer-events:none}\n@media(max-width:660px){\n #meter19{right:8px}#meter19 span{display:none}#meter19 i.at19{width:11px}\n #listen19{right:calc(var(--pad) + 112px)}\n}\nhtml{--bg:#e9e9eb;--ink:#111113;--acc:#9f170f}\nhtml.dark{--bg:#101012;--acc:#fc8579}\n#silver22,#env22,#env22 canvas,#etch22{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n#silver22{overflow:hidden;isolation:isolate;background:#e5e5e7;transition:background .56s}\n#silver22.invert22{background:#151516}\n#env22.fallback22{background:radial-gradient(ellipse 14% 38% at 37% 77%,#32323d86,transparent),radial-gradient(ellipse 27% 43% at 63% 22%,#5a5a607c,#fff4,transparent);animation:v22 10s ease infinite alternate}\n@keyframes v22{to{transform:scale(1.2) rotate(17deg)}}\nbody.index{--ink:#f7f7f7;--bg:#131313;--acc:#fff;color:var(--ink);--muted:#aaa}\nhtml.dark body.index{--ink:#151515;--bg:#eee;--acc:#111;color:var(--ink);--muted:#464646}\nbody:not(.inside) #ctrl>button{border-radius:3px;border:1px solid color-mix(in srgb,var(--ink) 24%,transparent);backdrop-filter:blur(13px);background:color-mix(in srgb,var(--bg) 41%,transparent)}\nbody:not(.inside) #ctrl>button:hover,body:not(.inside) #ctrl #index{background:var(--ink);color:var(--bg)}\nbody:not(.inside) #ctrl #index{letter-spacing:.045em;font:600 clamp(11px,.92vw,20px) Consolas,monospace}\nbody:not(.inside) #ctrl #index:hover{background:var(--acc)}\n#homeType{font-weight:500;letter-spacing:-.093em}\n#brand span{letter-spacing:-.05em;font-weight:500}\nbody.tour15 #gallery15:before{content:'';position:absolute;inset:0;pointer-events:none;z-index:1;background:linear-gradient(#17171b22,transparent 19%,transparent 79%,#17171b1f);backdrop-filter:blur(15px) saturate(.54);mask-image:linear-gradient(#000,transparent 17%,transparent 79%,#000)}\nbody.tour15 #works15,body.inside #room #titles #works{backdrop-filter:blur(14px) saturate(.53);background:color-mix(in srgb,var(--paper15,#fff) 25%,transparent);padding:0 18px;border:1px solid #fff2}\nbody.tour15 #gallery15 :is(#actions15,#works15,#time15,#deck15,#sign15){z-index:4}\nbody.tour15 #actions15 button{backdrop-filter:blur(18px) saturate(.72)}\n@media(prefers-reduced-motion:reduce){#env22.fallback22{animation:none}}\n\nbody.index #choose span{color:var(--bg);background:var(--ink)}\n\nbody.tour15 #gallery15:before{backdrop-filter:blur(29px) saturate(.36);mask-image:linear-gradient(#000,transparent 21%,transparent 77%,#000)}\n#loft:not(.macro14)::before{opacity:.86;inset:0;backdrop-filter:blur(21px) saturate(.58);mask-image:linear-gradient(black 2%,transparent 22%,transparent 77%,black 98%),linear-gradient(90deg,black 0%,transparent 6%,transparent 94%,black);background:linear-gradient(115deg,#ececf089,#f7f7f943,#e4e4ea7d)}\n#loft #atelier span{font-family:Consolas,monospace;color:#93160e}\n#loft #captions14,#loft #deck14,#loft #guideBack{z-index:3}\n#loft #toolbelt,#loft #captions14 button{backdrop-filter:blur(10px) saturate(.6)}\n#loft #captions14 button span{display:none}\n#veil{backdrop-filter:blur(23px) grayscale(.86)}\nbody:not(.inside) #brand,body:not(.inside) #homeType{transition:color .38s}\nbody:not(.inside) #choose,body:not(.inside) #knock{text-shadow:0 0 9px var(--bg)}\nbody.tour15 #gallery15 #works15{border-radius:0;letter-spacing:.01em}\nbody.tour15 #gallery15 #works15 button:after{background:var(--ink)}\n\n\n/* Keep the artwork, exits and direct controls visible. Instructions live in the guides. */\n#knock span,#choose strong,#cue15,#studioTip,#listen19,#brand span{position:absolute!important;clip-path:inset(50%);height:1px!important;width:1px!important;overflow:hidden;white-space:nowrap;pointer-events:none}\n#knock,#choose{min-width:74px;min-height:38px}\nbody.index #choose span{font-size:12px;background:transparent;color:currentColor;padding:0}\n\nbody.tour15 #sign15 small{letter-spacing:.15em}\nbody.tour15 #cue15,body.inside #hint:not(.alert23){visibility:hidden}\nbody:not(.inside) #ctrl #index span{position:absolute;clip:rect(0,0,0,0)}\nbody:not(.inside) #ctrl #index{width:var(--bar);height:var(--bar)}\n\nbody.inside:not(.max) #silver22{z-index:3;opacity:.31;mask-image:linear-gradient(black 0%,#0008 8%,transparent 22%,transparent 77%,#0008 93%,black),linear-gradient(90deg,#000b,transparent 9%,transparent 90%,#0009);mix-blend-mode:luminosity}\nbody.inside[data-scene=\"loft\"] #silver22{opacity:.55;mix-blend-mode:multiply}\nbody.inside.max #silver22{visibility:hidden}\nbody.inside #room #notice{visibility:visible}\n\n@media(max-width:760px),(max-aspect-ratio:1/1){\n  body:not(.inside) #mast{width:calc(100vw - var(--pad)*2);right:auto;justify-content:space-between}\n  body:not(.inside) #mast #ctrl{position:absolute;right:0;top:0;width:max-content;margin:0;transform:none}\n  body:not(.inside) #mast #brand{min-width:0}\n}\n\n/* The title is measured in the resize event. Never tween the inherited font-size. */\n#homeType,#homeType span{transition-property:color!important}\n@media(prefers-reduced-motion:reduce){#homeType,#homeType span{transition:none!important}}\n@media(max-height:520px) and (orientation:landscape){\n html{--top:clamp(10px,3.9vh,20px);--bottom:clamp(10px,4vh,21px)}\n body:not(.inside) #mast{--bar:clamp(31px,8.8vh,38px)}\n body:not(.inside) #brand strong{font-size:clamp(15px,4.9vh,21px)}\n}\n#choose[data-fetch42]:after{content:attr(data-fetch42);position:absolute;left:50%;bottom:102%;transform:translateX(-50%);font:600 10px/1.2 monospace;letter-spacing:.08em;color:var(--ink)}\n\n\nbody.depth24 #meter19,body.depth24 #silver22,body.depth24 #spot,body.depth24 #stage,#lab24[hidden],#lab24 [hidden]{display:none!important}\nbody.depth24 #mast,body.pocket24,#lab24{--paper24:#ebebed;--coal24:#141417;--ruby24:#98170d;--ink:var(--coal24);--bg:var(--paper24);--acc:var(--ruby24);color:var(--coal24)}\nbody.depth24.night24 #mast,body.pocket24.night24,#lab24.ink24{--paper24:#141416;--coal24:#f3f3f3;--ruby24:#ff6b53}\n#lab24{position:fixed;inset:0;isolation:isolate;z-index:5;overflow:hidden;background:var(--paper24);touch-action:none;outline:none;animation:none}\n#lab24 button{touch-action:manipulation;font:600 clamp(13px,.94vw,19px) Arial,\"PingFang SC\",\"Microsoft YaHei\",sans-serif}\n#lab24 svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6}\n#glass24{position:absolute;inset:0;width:100%;height:100%;cursor:crosshair;outline:0;display:block;touch-action:none}\n#lab24:after{content:\"\";position:absolute;inset:0;pointer-events:none;background:linear-gradient(var(--paper24),transparent 23%,transparent 77%,var(--paper24));opacity:.89;z-index:0}\n#guide24,#probe24,#labtitle24,#plane24,#modes24,#dock24,#toast24{z-index:1}\n#guide24,#probe24,#labtitle24{pointer-events:none;position:absolute}\n#guide24{inset:22% 11.4% 22%;opacity:.71}\n#guide24 i{position:absolute;width:12px;height:12px;border:solid var(--ruby24);border-width:1px 0 0 1px}\n#guide24 i:nth-child(2){right:0;transform:rotate(90deg)}\n#guide24 i:nth-child(3){bottom:0;transform:rotate(-90deg)}\n#guide24 i:nth-child(4){right:0;bottom:0;transform:rotate(180deg)}\n#probe24{left:0;top:0;color:var(--ruby24);will-change:transform}\n#probe24 i{position:absolute;left:-6px;top:-6px;height:12px;width:12px;border:1px solid}\n#probe24 i:before{content:\"\";display:block;position:absolute;inset:3.5px;background:currentColor}\n#probe24 span{position:absolute;bottom:31px;left:44px;border-bottom:1px solid;min-width:32px;text-align:right;font:600 11px/1.42 Consolas,monospace;letter-spacing:.05em}\n#probe24 span:before{content:\"\";position:absolute;top:100%;right:100%;width:45px;height:1px;background:currentColor;transform-origin:right;transform:rotate(-34deg)}\n#probe24.left24 span{right:44px;left:auto;text-align:left}\n#probe24.left24 span:before{left:100%;right:auto;transform-origin:left;transform:rotate(34deg)}\n#labtitle24{left:var(--pad);top:calc(22% - 3px);font:600 11px/1.17 Consolas,monospace;letter-spacing:.145em}\n#labtitle24 b{display:block}\n#labtitle24 i{display:block;width:5px;height:5px;background:var(--ruby24);margin-top:9px}\n#modes24,#plane24,#dock24{position:absolute;display:flex;align-items:center}\n#modes24{top:var(--top);height:var(--bar);gap:clamp(22px,2.42vw,44px);left:50%;transform:translateX(-50%)}\n#modes24 button{position:relative;opacity:.59;height:100%;padding:0 5px;letter-spacing:.07em;transition:color .28s,opacity .31s}\n#modes24 button[aria-pressed=true],#modes24 button:hover{opacity:1;color:var(--ruby24)}\n#modes24 button:before{content:\"\";position:absolute;width:5px;height:5px;background:currentColor;left:-8px;top:calc(50% - 2px);transform:scale(0);transition:transform .28s}\n#modes24 button[aria-pressed=true]:before{transform:scale(1)}\n#dock24{bottom:var(--bottom);height:var(--bar);left:50%;gap:7px;transform:translateX(-50%);white-space:nowrap}\n#dock24 button,#negative24{display:flex;align-items:center;justify-content:center;height:var(--bar);width:var(--bar);border-radius:3px;background:color-mix(in srgb,var(--paper24) 61%,transparent);color:var(--coal24);border:1px solid color-mix(in srgb,currentColor 30%,transparent);transition:color .21s,background .21s}\n#dock24 button[aria-pressed=true],#negative24:hover,#dock24 button:hover{background:var(--coal24);color:var(--paper24)}\n#dock24 button:disabled{opacity:.29;cursor:wait}\n#plane24{bottom:var(--bottom);left:var(--pad);height:var(--bar);gap:8px;color:var(--ruby24);font:500 14px/1 Consolas,monospace}\n#plane24 output{font:300 clamp(32px,3.4vw,71px)/1 'Segoe UI Light','Helvetica Neue',Arial,sans-serif;letter-spacing:-.052em;font-variant-numeric:tabular-nums}\n#toast24{position:absolute;bottom:calc(var(--bottom) + var(--bar) + 18px);left:50%;transform:translateX(-50%);white-space:nowrap;font-size:13px;color:var(--ruby24);background:var(--paper24);padding:.51em .88em;border:1px solid}\n@keyframes pulse24{to{opacity:.13}}\n@keyframes open24{from{opacity:0;transform:scale(1.047)}to{opacity:1;transform:none}}\nbody.pocket24{margin:0;overflow:hidden;user-select:none;--top:max(env(safe-area-inset-top),4.8vh);--pad:4.25vw;--bar:clamp(42px,3.38vw,66px);--bottom:max(env(safe-area-inset-bottom),4.92vh);font:14px Arial,\"Microsoft YaHei\",sans-serif;background:var(--paper24)}\n.pocket24 *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n.pocket24 button{border:0;background:none;color:inherit;cursor:pointer;padding:0}\n#mini24{position:absolute;left:var(--pad);right:var(--pad);top:var(--top);height:var(--bar);display:flex;align-items:center;justify-content:space-between;z-index:9;pointer-events:none;font-size:clamp(18px,1.92vw,42px)}\n#mini24 em{font:500 .74em Arial;letter-spacing:-.04em;margin-left:5px}\n#negative24{pointer-events:auto}\n#negative24 span{display:block;height:18px;width:18px;border:1.5px solid;border-radius:50%;background:linear-gradient(90deg,currentColor 0 50%,transparent 50%)}\n#miniEyes24{position:absolute;pointer-events:none;top:0;left:0;z-index:8;will-change:transform}\n#miniEyes24 i{position:absolute;left:-18px;top:-20px;width:13px;height:40px;background:currentColor;border-radius:53%}\n#miniEyes24 i+i{left:5px}\n@media(max-width:900px),(orientation:portrait){\n #lab24{--bar:42px;--bottom:max(25px,env(safe-area-inset-bottom))}\n #modes24{top:calc(var(--top) + var(--bar) + 6px);gap:21px}\n #guide24{inset:26% 7% 25%}\n #guide24 i{width:9px;height:9px}\n #labtitle24{left:7%;top:calc(26% + 21px);font-size:10px}\n #dock24{left:var(--pad);transform:none;gap:5px}\n #plane24{bottom:calc(var(--bottom) + 60px);gap:5px}\n #probe24 span{font-size:10px}\n #toast24{bottom:calc(var(--bottom) + 112px);max-width:95vw}\n body.pocket24{--top:max(17px,env(safe-area-inset-top));--pad:5vw;--bar:39px}\n #lab24 #dock24{left:50%;transform:translateX(-50%)}\n #mini24 em{font-size:13px}\n}\n@media(max-width:370px){\n #lab24{--bar:38px}\n}\n@media(max-height:560px) and (orientation:landscape){\n #lab24{--bar:34px;--bottom:16px}\n #modes24{top:calc(var(--top) + 36px);height:32px}\n #guide24{inset:29% 8% 24%}\n #labtitle24{top:29%}\n #dock24{left:50%;transform:translateX(-50%)}\n #plane24{bottom:var(--bottom)}\n}\n@media(prefers-reduced-motion:reduce){#lab24{animation:none}#lab24 *{animation:none!important;transition:none!important}}\n\n@media(min-width:901px){#probe24 i{width:16px;height:16px;left:-8px;top:-8px}#probe24 i:before{inset:5px}}\n@media(max-width:900px),(orientation:portrait){#lab24:after{background:linear-gradient(var(--paper24) 0%,color-mix(in srgb,var(--paper24) 89%,transparent) 13%,transparent 28%,transparent 69%,var(--paper24) 97%)}}\n\n@media(max-height:560px) and (orientation:landscape){\n #labtitle24{top:34%;left:var(--pad)}\n #guide24{inset:32% 12% 25%}\n #lab24 #plane24 output{font-size:26px}\n}\n@media(max-height:560px) and (min-width:755px) and (orientation:landscape){\n #modes24{top:var(--top);height:36px;gap:17px}\n}\n@media(max-height:560px) and (max-width:754px) and (orientation:landscape){\n #lab24{--bar:32px}\n #guide24{inset:33% 14% 27%}\n #modes24{top:calc(var(--top) + 44px)}\n #lab24 #dock24{gap:3px}\n}\n@media(max-width:550px) and (orientation:landscape){\n #lab24 #plane24{bottom:calc(var(--bottom) + 39px)}\n}\n@media(max-width:340px){\n #lab24 #dock24{gap:3px}\n}\n\n#marks25,#lab24 #links25{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n#lab24 #links25{fill:none;stroke:#1524cf;stroke-width:1.28;stroke-linejoin:bevel}\n#lab24.ink24 #links25{stroke:#708dff}\n#marks25 i{position:absolute;top:0;left:0;width:15px;height:15px;display:block;margin:-7px 0 0 -7px;border:2px solid currentColor;color:#ac0407;box-sizing:border-box}\n#marks25 i[hidden]{display:none}\n#marks25 i:after{content:\"\";position:absolute;inset:3px;background:currentColor}\n#marks25 i b{position:absolute;left:18px;top:1px;font:700 11px/1 Consolas,monospace}\n#marks25 i:nth-child(odd) b{left:auto;right:18px}\n#lab24.ink24 #marks25 i{color:#fc3930}\n#lab24 #glass24{cursor:grab}#lab24 #glass24:active{cursor:grabbing}\n#lab24 #guide24{opacity:.35}\n#lab24:after{opacity:.85}\n#lab24 #probe24{color:var(--coal24)}\n#lab24 #probe24 span{font-size:11px}\n@media(orientation:portrait),(max-width:700px){\n #marks25 i{width:11px;height:11px;margin:-5px 0 0 -5px;border-width:1px}\n #marks25 i b{font-size:9px;left:12px;top:0}\n #marks25 i:nth-child(odd) b{right:12px}\n #lab24 #links25{stroke-width:1}\n}\n\n#lab24 #links25{stroke:#142cef;stroke-width:1.68px}\n#lab24:after{background:linear-gradient(to bottom,var(--paper24) 0%,color-mix(in srgb,var(--paper24) 80%,transparent) 9%,transparent 26%,transparent 79%,var(--paper24) 99%)}\n#marks25 i{color:#bb0708;filter:drop-shadow(0 0 1px #ffffff85)}\n#marks25 i b{font-weight:900;font-size:12px}\n#lab24.ink24 #marks25 i{filter:drop-shadow(0 0 2px #080808ca)}\n@media(orientation:portrait),(max-width:700px){#lab24 #links25{stroke-width:1.2px}#marks25 i b{font-size:10px}#lab24:after{background:linear-gradient(var(--paper24) 1%,color-mix(in srgb,var(--paper24) 94%,transparent) 13%,transparent 30%,transparent 70%,var(--paper24) 98%)}}\n\n#focus27{position:absolute;right:var(--pad);bottom:var(--bottom);z-index:2;height:var(--bar);display:flex;align-items:center;gap:5px}\n#focus27 button{color:inherit;background:none;border:0;cursor:pointer;font:300 22px/1 Arial;width:33px;height:var(--bar)}\n#focus27 button:hover{color:var(--ruby24)}\n#range27{appearance:none;cursor:ew-resize;width:clamp(71px,7.7vw,160px);margin:0;height:31px;background:linear-gradient(currentColor,currentColor) left center / 100% 1px no-repeat;color:inherit;touch-action:none}\n#range27::-webkit-slider-thumb{appearance:none;border:1px solid var(--ruby24);height:11px;width:11px;background:var(--ruby24);transform:rotate(45deg)}\n#range27::-moz-range-thumb{background:var(--ruby24);border:none;border-radius:0;transform:rotate(45deg);height:11px;width:11px}\n@media(max-width:900px),(orientation:portrait){#focus27{bottom:calc(var(--bottom) + 60px);gap:0}#focus27 button{font-size:19px;width:30px}#range27{width:clamp(37px,16vw,91px)}}\n@media(max-height:560px) and (orientation:landscape){#focus27{bottom:var(--bottom)}#range27{width:55px}}\n@media(max-height:560px) and (max-width:645px) and (orientation:landscape){#focus27,#plane24{bottom:calc(var(--bottom) + 36px)}}\n\n#lab24 #links25{stroke:#1228de;stroke-width:1.8;stroke-linecap:square}\n#lab24 #marks25 i{color:#b00008}\n#lab24.ink24 #marks25 i{color:#ff4036}\n#lab24.ink24 #links25{stroke:#8296ff}\n#lab24 #marks25 b{font-weight:700}\n@media(min-width:901px){#lab24 #marks25 i{height:18px;width:18px;border-width:2.45px;margin:-9px}#lab24 #marks25 i b{left:21px;top:1px;font-size:13px}#lab24 #marks25 i:nth-child(odd) b{left:auto;right:21px}}\n\n#lab24 #links25{stroke-width:2.15}\n@media(max-width:740px){#lab24 #links25{stroke-width:1.2}}\n\n@media (max-width:710px),(max-height:540px){#lab24 #labtitle24{display:none}}\n\n#lab24 #source24{background:none;border:0;color:currentColor;font:500 17px Arial,sans-serif;position:absolute;cursor:pointer;right:calc(var(--pad) - 10px);top:calc(50% - 18px);width:38px;height:38px;opacity:.65;padding:0;z-index:2;transition:opacity .2s}\n#lab24 #source24:hover,#lab24 #source24:focus-visible{opacity:1;color:var(--ruby24)}\n#license24{max-width:min(440px,87vw);padding:32px;color:var(--ink);background:var(--paper24);border:1px solid #82828772;font:400 15px/1.67 'Segoe UI','Microsoft YaHei',sans-serif;margin:auto}\n#license24 strong{font:700 16px Consolas,monospace}\n#license24 a{text-decoration:underline;color:var(--ruby24);text-underline-offset:3px}\n#license24 p{margin:1em 0 0}\n#license24::backdrop{background:#17191c54;backdrop-filter:blur(13px)}\n#license24 form{float:right}\n#lab24 #license24 button{cursor:pointer;width:36px;height:36px;padding:0;margin:-8px -8px 0 0;border:1px solid #84858a77;font-size:19px;color:inherit;background:none}\n@media(max-width:740px){#lab24 #source24{top:calc(21% - 18px)}}\n\n\n/* The passage reuses one GL surface for the fractures, iris and gallery. */\n#sights36,#scene36{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:2}\n#sights36{pointer-events:none;z-index:3}\n#pass36[hidden],#pass36 [hidden]{display:none!important}\n#pass36{position:fixed;inset:0;overflow:hidden;z-index:6;touch-action:none;user-select:none;color:#17171a;--accent36:#9b150b;background:transparent center / min(78vw,83vh) auto no-repeat}\n.night24 #pass36{color:#f1f1f4;--accent36:#ff6354}\n#pass36 button{font-family:inherit;cursor:pointer;border:0;color:inherit;background:none;padding:0}\n#pass36 button:hover,#pass36 button:focus-visible{color:var(--accent36)}\nbody.depth24.flying36 #stage,body.depth24.flying36 #silver22{display:block!important;pointer-events:none}\nbody.flying36 #lab24,body.flying36 #sights36{pointer-events:none}\nbody.flying36 #sights36{opacity:0}\nbody.iris36 #lab24{z-index:7;pointer-events:none;transform-origin:50% 50%;will-change:transform,opacity}\nbody.iris36 #lab24>*:not(#glass24),body.iris36 #lab24:after,body.iris36 #lab24:before{opacity:var(--caption37,1)!important}\n#lab24 #next36{font:300 25px/1 Arial;background:var(--coal24);color:var(--paper24);transition:color .22s,background .22s}\n#lab24[data-limit=\"far\"] #next36,#lab24 #next36:hover{background:var(--ruby24)}\n#lab24 #next36 span{display:block;transform:translateY(-1px)}\n#hall36,#bar36,#dots36{position:absolute;z-index:3}\n#bar36,#dots36{display:flex;align-items:center;justify-content:center;left:50%;transform:translateX(-50%)}\nbody.flying36 #scene36{cursor:pointer}\n#earlier36,#later36{font:400 22px/1 Arial!important;width:45px;height:45px}\n#hall36{inset:0;pointer-events:none}\n#hall36 button{pointer-events:auto}\n#bar36{bottom:max(8%,calc(var(--bottom) + 12px));gap:clamp(16px,3vw,72px);white-space:nowrap}\n#work36{display:grid;align-items:center;grid-template-columns:1fr auto 1fr;gap:17px;min-width:clamp(222px,20vw,343px)}\n#work36 span{font-size:clamp(23px,2.05vw,42px);font-weight:650;letter-spacing:-.055em}\n#work36 small,#tag36,#exit36{font-size:12px;letter-spacing:.047em;font-weight:550}\n#work36 small{font:500 12px/1 Consolas,monospace;justify-self:end;color:var(--accent36)}\n#work36 b{font:400 22px Arial;justify-self:start}\n#exit36,#tag36{position:absolute;top:19%;line-height:36px}\n#exit36{left:var(--pad)}\n#tag36{right:var(--pad)}\n#dots36{bottom:max(2.7%,env(safe-area-inset-bottom))}\n#dots36 button{width:23px;height:28px;display:grid;place-items:center}\n#dots36 button:after{content:\"\";display:block;width:1px;height:6px;background:currentColor;opacity:.49;transition:height .3s}\n#dots36 button[aria-current=true]:after,#dots36 button:hover:after{height:17px;width:2px;opacity:1;background:var(--accent36)}\n@media(max-width:720px),(orientation:portrait){\n #bar36{bottom:13%;gap:5px}#dots36{bottom:7%}\n #work36{gap:9px;min-width:198px}#work36 span{font-size:21px}\n #work36 b{font-size:17px}#work36 small{font-size:10px}\n #tag36,#exit36{top:21%;font-size:11px}\n}\n@media(max-height:540px) and (orientation:landscape){\n #bar36{bottom:2.9%;gap:12px} #dots36{display:none}\n #tag36,#exit36{top:auto;bottom:5%}#work36 span{font-size:20px}\n}\n\n\n";
var window;(window||={}).runtime47=(()=>{var zo=Object.defineProperty;var wm=Object.getOwnPropertyDescriptor;var Em=Object.getOwnPropertyNames;var Tm=Object.prototype.hasOwnProperty;var Am=(e,t)=>{for(var i in t)zo(e,i,{get:t[i],enumerable:!0})},Rm=(e,t,i,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Em(t))!Tm.call(e,a)&&a!==i&&zo(e,a,{get:()=>t[a],enumerable:!(r=wm(t,a))||r.enumerable});return e};var Cm=e=>Rm(zo({},"__esModule",{value:!0}),e);var p1={};Am(p1,{$:()=>Ro,A:()=>T,Aa:()=>qh,B:()=>Xe,Ba:()=>Rn,C:()=>St,Ca:()=>Yh,D:()=>tt,Da:()=>sm,E:()=>fi,Ea:()=>gm,F:()=>Sn,Fa:()=>hm,G:()=>ke,Ga:()=>c1,H:()=>it,Ha:()=>go,I:()=>_e,Ia:()=>u1,J:()=>Wi,Ja:()=>d1,K:()=>at,L:()=>Se,M:()=>Je,N:()=>gt,O:()=>Ta,P:()=>ai,Q:()=>wt,R:()=>Cr,S:()=>uh,T:()=>dh,U:()=>wn,V:()=>ba,W:()=>mi,X:()=>Dr,Y:()=>fh,Z:()=>Ft,_:()=>vi,a:()=>Lm,aa:()=>gh,b:()=>Um,ba:()=>vh,c:()=>Dm,ca:()=>Qd,d:()=>Om,da:()=>yh,e:()=>Bm,ea:()=>Io,f:()=>zm,fa:()=>Po,g:()=>l1,ga:()=>Mh,h:()=>vm,ha:()=>Sh,i:()=>h1,ia:()=>wh,j:()=>vo,ja:()=>Th,k:()=>Dt,ka:()=>un,l:()=>di,la:()=>ir,m:()=>As,ma:()=>Ph,n:()=>Zl,na:()=>Lh,o:()=>Or,oa:()=>Uh,p:()=>fa,pa:()=>Uo,q:()=>xt,qa:()=>En,r:()=>pi,ra:()=>Dh,s:()=>ri,sa:()=>Do,t:()=>Fr,ta:()=>Nh,u:()=>Ut,ua:()=>Oh,v:()=>yn,va:()=>Fh,w:()=>Ht,wa:()=>No,x:()=>ar,xa:()=>Bh,y:()=>bd,ya:()=>Wp,z:()=>Q,za:()=>Xh});var Im=Object.defineProperty,Pm=(e,t)=>{for(var i in t)Im(e,i,{get:t[i],enumerable:!0})},kr,Ll=[];function Jl(){if(kr)return kr;let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d",{willReadFrequently:!0}),i=215811,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),a=(s,o)=>o%4===1?"500 "+s+"px Consolas,monospace":(o%3===2?"600 ":"500 ")+s+"px Arial,sans-serif";t.textAlign="center",t.textBaseline="middle",t.fillStyle="#fff";for(let s=0;s<51;s++){let o=Math.round(s<6?35+6*r():s<21?27+7*r():22+6*r()),l=(r()-.5)*(s%7===0?1.083:.408);t.font=a(o,s);let h=t.measureText("tan one").width*.52+9,c=.532*o+Math.abs(l)*h+9;for(let u=0;u<150;u++){let d=r()*1024,p=r()*1024;if(Ll.some(v=>{let m=Math.abs(d-v.x),f=Math.abs(p-v.y);return Math.min(m,1024-m)<h+v.w&&Math.min(f,1024-f)<c+v.h}))continue;let g=(s<6?.788:.621)+.133*r();Ll.push({x:d,y:p,w:h,h:c,size:o,roll:l,font:t.font,alpha:g});for(let v=-1;v<2;v++)for(let m=-1;m<2;m++){let f=d+v*1024,x=p+m*1024;f<-h||x<-c||f>1024+h||x>1024+c||(t.save(),t.translate(f,x),t.rotate(l),t.globalAlpha=g,t.fillText("tan one",0,0),t.restore())}break}}let n=t.getImageData(0,0,1024,1024).data;kr=new Uint8Array(1024*1024);for(let s=0;s<kr.length;s++)kr[s]=n[4*s+3];return e.width=e.height=1,kr}function Lm(e,t){let i=e.createTexture(),r=e.TEXTURE_2D;e.activeTexture(e.TEXTURE4),e.bindTexture(r,i),e.texImage2D(r,0,e.R8,1024,1024,0,e.RED,e.UNSIGNED_BYTE,Jl()),e.texParameteri(r,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(r,e.TEXTURE_MAG_FILTER,e.LINEAR),e.generateMipmap(r),e.activeTexture(e.TEXTURE0),e.useProgram(t),e.uniform1i(e.getUniformLocation(t,"signatures39"),4);let a=e.getUniformLocation(t,"drift39");return(n,s)=>e.uniform4f(a,n,Math.min(innerWidth,innerHeight),s.yaw,s.pitch)}function Um(e){let t=new e.DataTexture(Jl(),1024,1024,e.RedFormat,e.UnsignedByteType);return t.generateMipmaps=!0,t.flipY=!1,t.wrapT=t.wrapS=e.RepeatWrapping,t.minFilter=e.LinearMipmapLinearFilter,t.magFilter=e.LinearFilter,t.needsUpdate=!0,{signatures39:{value:t},drift39:{value:new e.Vector4}}}var Dm=`
#define TAN_INSIDE_GLASS
uniform sampler2D signatures39;
uniform vec4 drift39;
`,Nm=`
vec3 signature39(vec3 base,vec2 uv,vec2 q,vec2 axis,vec2 span,vec2 res,float local,float lab,float opacity){
 float m=min(res.x,res.y);
 float sheet=clamp(.71*drift39.y,433.,945.)/drift39.y;
 float tm=drift39.x;
 vec2 eye=beam.zw-.5+vec2(.34,-.36)*drift39.zw;
 vec2 at=(uv-.5)*res/m*vec2(1.,-1.);
 vec2 s=(at+.051*eye+vec2(.021*sin(.126*tm),.034*cos(.236*tm)))/sheet+vec2(.41,.733);
 vec2 t=(at-.076*eye+vec2(.051*cos(.212*tm),.026*sin(.167*tm)))/(sheet*.592)+vec2(.241,.136);
 float mip=max(.0,log2(1024./(m*sheet))-.75);
 // Use the same air / glass refraction as the scene, with a shorter
 // path from the near sheet to the exit face to preserve small counters.
 const float tilt=.692;
 vec2 indices=refractiveIndices(.55);
 float theta=tilt-asin(sin(tilt)*indices.x/indices.y);
 float leave=atan(indices.y*sin(theta),indices.y*cos(theta)-1.);
 vec3 ray=normalize(vec3(q*.096,-1.));
 vec3 seam=vec3(axis*sin(tilt),cos(tilt)),exitN=vec3(axis*sin(leave),cos(leave));
 vec2 v=slope37(ray,seam,exitN,.55);
 vec2 r=(slope37(ray,seam,exitN,.634)-v)*span*res/m*vec2(.216,-.216)/sheet;
 vec2 b=(slope37(ray,seam,exitN,.463)-v)*span*res/m*vec2(.216,-.216)/sheet;
 vec3 nearWords=vec3(textureLod(signatures39,s+r,mip).r,textureLod(signatures39,s,mip).r,textureLod(signatures39,s+b,mip).r);
 float faint=textureLod(signatures39,t,mip+1.16).r;
 float solid=smoothstep(.016,.564,opacity);
 float weight=mix(.757,mix(.45,.209,lab),solid);
 float negative=smoothstep(.235,.635,dot(base,vec3(.263,.641,.096)));
 vec3 carbon=mix(vec3(.987,.991,1.),vec3(.007,.012,.021),negative);
 vec3 coverage=max(nearWords,.274*faint);
 #ifdef INK39
 vec2 blood=textureLod(pigment39,uv,.0).rg;
 weight*=1.-.86*smoothstep(.02,.34,blood.r+blood.g);
 #endif
 return mix(base,carbon,coverage*weight);
}
`;function Om(e,t,i,r,a,n,s,o){Jl();let l=Math.min(t,i),h=Math.max(.71*l,433*t/innerWidth),c=r.t;e.save(),e.fillStyle=a?"#fafafa":"#101217",e.textAlign="center",e.textBaseline="middle";for(let u of[1,.592]){let d=h*u,p=d/1024,g=d*(u===1?.41:.241)+l*.021*Math.sin(c*.126),v=d*(u===1?.733:.136)+l*.034*Math.cos(c*.236);for(let m of Ll){let f=t*.5+m.x*p-g,x=i*.5+m.y*p-v,_=f+d*Math.round((n-f)/d),y=x+d*Math.round((s-x)/d);Math.abs(n-_)>2.16*o+.12*d||Math.abs(s-y)>2.16*o+.04*d||(e.save(),e.translate(_,y),e.scale(p,p),e.rotate(m.roll),e.globalAlpha*=m.alpha*(u===1?.699:.26),e.font=m.font,e.fillText("tan one",0,0),e.restore())}}e.restore()}var Pa=e=>Math.min(1,Math.max(0,e));function Fm(){let e=new Float32Array([.5,.5,.5,.5]),t=new Float32Array([0,1,1,0]),i=matchMedia("(prefers-reduced-motion:reduce)"),r=.5,a=.5,n=r,s=a,o=r,l=a,h=0,c=0,u=0,d=!1,p=!0,g=null,v=-999,m=-999,f,x,_=0,y=0,C=0,E=0,A=0,P=1,b=0,S=0,I=0,B=F=>F.target?.closest?.("#face,#targets,#spot")||!F.target?.closest?.("button,input,label,a,select,video"),H=F=>{if(F.isPrimary===!1)return;if(!B(F)){d=!1;return}let te=Pa(F.clientX/innerWidth),le=1-Pa(F.clientY/innerHeight);(p||u<.015)&&(o=n=te,l=s=le,p=!1,h=c=0),d=!0,r=te,a=le,g&&!g.lock&&Math.hypot(F.clientX-g.x,F.clientY-g.y)>10&&(g.moved=!0)},z=()=>{g=null,d=!1,_=0,p=!0,v=-999},J=()=>{y=0,g=null,v=m=-999,E=b=0,S=I=0};function G(F){F-m<190||(y=1-y,m=F,v=-999,S=1,E+=y?13:-13,b+=4.2)}let ee=(F,te)=>window.addEventListener(F,te,{passive:!0,capture:!0});for(let F of["pointermove","pointerover"])ee(F,H);return ee("pointerdown",F=>{F.button!==0||F.isPrimary===!1||!B(F)||(H(F),F.target?.id!=="scene36"&&(g={x:F.clientX,y:F.clientY,when:performance.now(),id:F.pointerId,moved:!1},b-=3.9,E-=2.15,S=.25))}),ee("pointerup",F=>{if(!g||F.pointerId!==g.id)return;let te=g,le=performance.now();H(F),g=null,!te.moved&&le-te.when<300&&d?le-v<381&&Math.hypot(F.clientX-f,F.clientY-x)<27?G(le):(v=le,f=F.clientX,x=F.clientY,S=.93,b+=6.8,E+=6.5):te.moved||(E-=4,b-=2.5,S=.52),F.pointerType!=="mouse"&&(d=!1,_=le+640)}),ee("dblclick",F=>{B(F)&&performance.now()-v<360&&performance.now()-m>380&&G(performance.now())}),ee("pointerout",F=>{!F.relatedTarget&&F.pointerType==="mouse"&&z()}),ee("pointercancel",z),window.addEventListener("blur",z),ee("pagehide",z),{state:e,motion:t,reset:J,cancel:z,get amount(){return u},get held(){return!!g?.lock},get doubled(){return performance.now()-m<95},tick(F){F=Math.max(.002,Math.min(.07,F));let te=performance.now(),le=Math.min(innerHeight,innerWidth)||1,Ue=d||te<_,De=g&&!g.moved?Pa((te-g.when-236)/630):0;De>.24&&(g.lock=!0);let $e=De*De*(3-2*De),Ve=q=>1-Math.exp(-F*q),X=(r-o)*innerWidth/le,ue=(a-l)*innerHeight/le;o=r,l=a;let he=(X/F-h)*Ve(16),xe=(ue/F-c)*Ve(16);h+=he,c+=xe;let Le=Pa(Math.hypot(h,c)*.34),Me=Pa(Math.hypot(he,xe)/F*.017);A+=(Me-A)*Ve(Me>A?31:8),I+=(Le*.62+A*.57-I)*Ve(11),S*=Math.exp(-F*6.1);let Ze=.365*Math.tanh(.6*h-.35*c)+.174*Math.tanh((he-xe)*.89)+$e*(.67+.068*Math.sin(g?(te-g.when)*.004:0)),L=1+.73*$e+.087*Le-.126*A+(g&&!g.moved?-.107*(1-$e):0),Y=Math.ceil(F*130),$=F/Y;for(let q=0;q<Y;q++)E+=((Ze-C)*218-E*16)*$,C+=E*$,b+=((L-P)*259-b*17)*$,P+=b*$;let ie=i.matches?.16:1;t[0]=Math.tanh(C)*ie,t[1]=Math.max(.72,Math.min(1.82,i.matches?1+$e*.52:P)),t[2]=Math.min(4.2,1+ie*(I*1.69+S*3.22)+$e*1.15),t[3]+=(y-t[3])*Ve(16),n+=(r-n)*Ve(10),s+=(a-s)*Ve(10),u+=(+Ue-u)*Ve(Ue?31:7.1),e[0]=r,e[1]=a,e[2]=n,e[3]=s}}}var Bm=Fm(),zm=`
uniform vec4 beam;
uniform float energy;
uniform vec4 impulse;
mat2 lensTurn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec3 boxSpace(vec3 p,vec3 rot){
 p.xy=lensTurn(rot.z)*p.xy;p.yz=lensTurn(rot.x)*p.yz;p.xz=lensTurn(rot.y)*p.xz;
 return p;
}
float gapToEdge(vec3 p){
 vec3 d=abs(abs(p)-1.);
 return max(min(d.x,d.y),min(max(d.x,d.y),d.z));
}
// Cauchy dispersion for crown and dense flint, with wavelength in micrometres.
// A direct-vision pair keeps the 550 nm chief ray on axis. Trace each ray
// through air / crown / flint / air rather than offsetting the RGB planes.
vec2 refractiveIndices(float um){
  return vec2(1.5046,1.728)+vec2(.00420,.0198)/(um*um);
}
vec2 slope37(vec3 ray,vec3 joint,vec3 back,float lambda){
  vec2 n=refractiveIndices(lambda);
  vec3 p=refract(ray,vec3(0.,0.,1.),1./n.x);
  p=refract(p,joint,n.x/n.y);
  p=refract(p,back,n.y);
  return p.xy/max(.24,-p.z);
}
#ifdef TAN_INSIDE_GLASS
${Nm}
#endif
vec3 transmitted37(sampler2D src,vec2 uv,float color){
  vec3 raw=textureLod(src,uv,0.).rgb;
  vec3 rgb=mix(raw.rrr,raw,color);
  #ifdef INK39
  rgb=expose39(rgb,textureLod(pigment39,uv,0.).rg,0.);
  #endif
  return rgb*rgb;
}
vec3 spectro37(sampler2D src,vec2 uv,vec2 q,vec2 axis,vec2 span,float color){
  const float tilt=.692;
  vec2 base=refractiveIndices(.55);
  float theta=tilt-asin(sin(tilt)*base.x/base.y);
  float leave=atan(base.y*sin(theta),base.y*cos(theta)-1.);
  vec3 ray=normalize(vec3(q*.096,-1.));
  vec3 joint=vec3(axis*sin(tilt),cos(tilt)),back=vec3(axis*sin(leave),cos(leave));
  vec2 primary=slope37(ray,joint,back,.550);
  vec2 root=uv-primary*span;
  vec3 C=vec3(0.);
  C+=vec3(.130,.000,.000)*transmitted37(src,root+span*slope37(ray,joint,back,.682),color);
  C+=vec3(.361,.015,.000)*transmitted37(src,root+span*slope37(ray,joint,back,.634),color);
  C+=vec3(.348,.102,.000)*transmitted37(src,root+span*slope37(ray,joint,back,.601),color);
  C+=vec3(.142,.250,.006)*transmitted37(src,root+span*slope37(ray,joint,back,.574),color);
  C+=vec3(.018,.320,.024)*transmitted37(src,uv,color);
  C+=vec3(.001,.219,.102)*transmitted37(src,root+span*slope37(ray,joint,back,.521),color);
  C+=vec3(.000,.078,.254)*transmitted37(src,root+span*slope37(ray,joint,back,.492),color);
  C+=vec3(.000,.015,.405)*transmitted37(src,root+span*slope37(ray,joint,back,.463),color);
  C+=vec3(.000,.001,.209)*transmitted37(src,root+span*slope37(ray,joint,back,.435),color);
  return sqrt(max(C,vec3(0.)));
}
vec3 optical37(sampler2D src,vec2 uv,vec2 res,vec3 milk,float inv,float lab,float color,float release){
 if(energy<.004)return milk;
 float size=min(res.x,res.y)*mix(.165,.184,lab)*(.85+.15*energy)*impulse.y;
 vec2 center=mix(beam.xy,beam.zw,.114);
 vec2 margin=.46*size/res;
 vec2 q=(uv-clamp(center,margin,1.-margin))*res/size;
 if(max(abs(q.x),abs(q.y))>2.18)return milk;
 vec2 drift=clamp((beam.xy-beam.zw)*res/size,vec2(-1.),vec2(1.));
 vec3 rot=vec3(.419+(center.y-.5)*.37+.12*drift.y,-.572+(center.x-.5)*.47-.178*drift.x,.175+.187*(center.x-.5)+.061*drift.x);
 rot+=impulse.x*vec3(.51,-.87,1.23);
 vec3 ro=boxSpace(vec3(0.,0.,5.36),rot),rd=boxSpace(vec3(q,-5.36),rot);
 vec3 ri=sign(rd)/max(abs(rd),vec3(.00001));
 vec3 nearT=(-ro-sign(rd))*ri,farT=(-ro+sign(rd))*ri;
 float t0=max(max(nearT.x,nearT.y),nearT.z),t1=min(min(farT.x,farT.y),farT.z);
 float thick=5.36*(t1-t0),aa=1./size;
 if(thick < -aa*9.)return milk;
 float alpha=smoothstep(-aa*4.,aa*4.+1.42*release,thick)*energy;
 vec3 facePos=ro+t0*rd,backPos=ro+t1*rd;
 float nearD=gapToEdge(facePos),farD=gapToEdge(backPos);
 vec3 normal=step(vec3(t0-.00001),nearT);
 float width=max(1.13,min(res.x,res.y)*.00161);
 float rim=1.-smoothstep(.21,1.461,nearD*size/width);
 rim=max(rim,1.-smoothstep(1.09,6.691,thick*size/width));
 float rear=1.-smoothstep(.12,1.22,farD*size/width);
 float film=1.-smoothstep(.005,.047,nearD);
 vec2 v=vec2(.34,-.27)*normal.z+vec2(-.85,.1)*normal.x+vec2(.17,.83)*normal.y;
 vec2 axis=normalize(mix(vec2(.99,-.232)+.24*v+vec2(0.,impulse.x*.24),vec2(1.,.033),color));
 float fadeFace=1.-smoothstep(.08,.73,release);
 vec2 p=uv+(-q*.078+v*.061*fadeFace)*(size/res);
 float depth=max(.04,thick)*.65+1.06;
 float distanceToImage=depth*(.59+.54*impulse.z)*(1.+1.11*film*fadeFace);
 vec2 span=size/res*distanceToImage;
 vec3 values=spectro37(src,p,q,axis,span,color);
 vec3 shade=mix(clamp((values-.75)*mix(1.32,1.12,lab)+.765,0.,1.),values,color);
 float local=mix(inv,1.-inv,impulse.w);
 shade=mix(shade,1.-shade.bgr,local);
 #ifndef INK39
 vec4 clearSample=textureLod(src,p,0.);
 vec3 red=mix(vec3(.62,.012,.01),vec3(1.,.16,.094),local);
 shade=mix(shade,red*(.78+.41*clearSample.r),lab*clearSample.b*.11);
 #endif
 float top=normal.y,side=normal.x;
 shade+=fadeFace*(vec3(.006,.011,.018)+top*.048-side*.071+.027*q.y);
 shade+=fadeFace*(.068*film+.049*exp(-abs(q.x+.64*q.y+.72)*14.));
 #ifdef TAN_INSIDE_GLASS
 shade=signature39(shade,p,q,axis,span,res,local,lab,textureLod(src,p,1.7).a);
 #endif
 vec3 edge=mix(vec3(.015,.017,.023),vec3(.865,.915,.984),local);
 shade=mix(shade,edge,.427*rear*fadeFace);
 shade=mix(shade,edge,rim*.91*fadeFace);
 float vertex=length(abs(facePos)-1.)*size;
 shade=mix(shade,edge,(1.-smoothstep(2.1*width,3.1*width,vertex))*fadeFace);
 return mix(milk,shade,alpha);
}
vec3 openGlass(sampler2D src,vec2 uv,vec2 res,vec3 milk,float inv,float lab){
 return optical37(src,uv,res,milk,inv,lab,0.,0.);
}
`;/**
* @license
* Copyright 2010-2025 Three.js Authors
* SPDX-License-Identifier: MIT
*/var Hm="180",km={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Du=0,Ul=1,Nu=2,Gm=3,Wm=0,vo=1,Ou=2,wi=3,Hi=0,Dt=1,di=2,Fi=0,Pr=1,As=2,Dl=3,Nl=4,Fu=5,Qi=100,Bu=101,zu=102,Hu=103,ku=104,Vu=200,Gu=201,Wu=202,Xu=203,Rs=204,Cs=205,ju=206,qu=207,Yu=208,Ju=209,Zu=210,Ku=211,$u=212,Qu=213,ed=214,Is=0,Ps=1,Ls=2,Ur=3,Us=4,Ds=5,Ns=6,Os=7,xn=0,td=1,id=2,Bi=0,rd=1,ad=2,nd=3,sd=4,od=5,ld=6,Zl=7,Ol="attached",hd="detached",_o=300,ki=301,rr=302,tn=303,rn=304,Or=306,fa=1e3,ii=1001,an=1002,At=1003,Kl=1004,Xm=1004,ua=1005,jm=1005,xt=1006,qa=1007,qm=1007,pi=1008,Ym=1008,ri=1009,$l=1010,Ql=1011,ga=1012,xo=1013,Vi=1014,Wt=1015,Fr=1016,yo=1017,Mo=1018,va=1020,eh=35902,th=35899,ih=1021,rh=1022,Ut=1023,_a=1026,xa=1027,yn=1028,Mn=1029,ah=1030,So=1031,Jm=1032,bo=1033,Ya=33776,Ja=33777,Za=33778,Ka=33779,Fs=35840,Bs=35841,zs=35842,Hs=35843,ks=36196,Vs=37492,Gs=37496,Ws=37808,Xs=37809,js=37810,qs=37811,Ys=37812,Js=37813,Zs=37814,Ks=37815,$s=37816,Qs=37817,eo=37818,to=37819,io=37820,ro=37821,ao=36492,no=36494,so=36495,oo=36283,lo=36284,ho=36285,co=36286,cd=2200,ud=2201,dd=2202,nn=2300,uo=2301,Ss=2302,Ar=2400,Rr=2401,sn=2402,wo=2500,nh=2501,Zm=0,Km=1,$m=2,pd=3200,md=3201,Qm=3202,ef=3203,sr=0,fd=1,Di="",Ht="srgb",ar="srgb-linear",on="linear",rt="srgb",tf=0,wr=7680,rf=7681,af=7682,nf=7683,sf=34055,of=34056,lf=5386,hf=512,cf=513,uf=514,df=515,pf=516,mf=517,ff=518,Fl=519,gd=512,vd=513,_d=514,sh=515,xd=516,yd=517,Md=518,Sd=519,ln=35044,bd=35048,gf=35040,vf=35045,_f=35049,xf=35041,yf=35046,Mf=35050,Sf=35042,bf="100",Bl="300 es",Zt=2e3,ya=2001,wf={COMPUTE:"compute",RENDER:"render"},Ef={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Tf={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ac=1234567,Lr=Math.PI/180,Ma=180/Math.PI;function Kt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ct[e&255]+Ct[e>>8&255]+Ct[e>>16&255]+Ct[e>>24&255]+"-"+Ct[t&255]+Ct[t>>8&255]+"-"+Ct[t>>16&15|64]+Ct[t>>24&255]+"-"+Ct[i&63|128]+Ct[i>>8&255]+"-"+Ct[i>>16&255]+Ct[i>>24&255]+Ct[r&255]+Ct[r>>8&255]+Ct[r>>16&255]+Ct[r>>24&255]).toLowerCase()}function Fe(e,t,i){return Math.max(t,Math.min(i,e))}function oh(e,t){return(e%t+t)%t}function Af(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function Rf(e,t,i){return e!==t?(i-e)/(t-e):0}function $a(e,t,i){return(1-i)*e+i*t}function Cf(e,t,i,r){return $a(e,t,1-Math.exp(-i*r))}function If(e,t=1){return t-Math.abs(oh(e,t*2)-t)}function Pf(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Lf(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function Uf(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Df(e,t){return e+Math.random()*(t-e)}function Nf(e){return e*(.5-Math.random())}function Of(e){e!==void 0&&(ac=e);let t=ac+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ff(e){return e*Lr}function Bf(e){return e*Ma}function zf(e){return(e&e-1)===0&&e!==0}function Hf(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function kf(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Vf(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),h=n((t+r)/2),c=s((t+r)/2),u=n((t-r)/2),d=s((t-r)/2),p=n((r-t)/2),g=s((r-t)/2);switch(a){case"XYX":e.set(o*c,l*u,l*d,o*h);break;case"YZY":e.set(l*d,o*c,l*u,o*h);break;case"ZXZ":e.set(l*u,l*d,o*c,o*h);break;case"XZX":e.set(o*c,l*g,l*p,o*h);break;case"YXY":e.set(l*p,o*c,l*g,o*h);break;case"ZYZ":e.set(l*g,l*p,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function kt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function je(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Gf={DEG2RAD:Lr,RAD2DEG:Ma,generateUUID:Kt,clamp:Fe,euclideanModulo:oh,mapLinear:Af,inverseLerp:Rf,lerp:$a,damp:Cf,pingpong:If,smoothstep:Pf,smootherstep:Lf,randInt:Uf,randFloat:Df,randFloatSpread:Nf,seededRandom:Of,degToRad:Ff,radToDeg:Bf,isPowerOfTwo:zf,ceilPowerOfTwo:Hf,floorPowerOfTwo:kf,setQuaternionFromProperEuler:Vf,normalize:je,denormalize:kt},Q=class wd{constructor(t=0,i=0){wd.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Fe(this.x,t.x,i.x),this.y=Fe(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Fe(this.x,t,i),this.y=Fe(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Fe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Fe(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[n+0],d=a[n+1],p=a[n+2],g=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=g;return}if(c!==g||o!==u||l!==d||h!==p){let v=1-s,m=o*u+l*d+h*p+c*g,f=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let y=Math.sqrt(x),C=Math.atan2(y,m*f);v=Math.sin(v*C)/y,s=Math.sin(s*C)/y}let _=s*f;if(o=o*v+u*_,l=l*v+d*_,h=h*v+p*_,c=c*v+g*_,v===1-s){let y=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=y,l*=y,h*=y,c*=y}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],u=a[n+1],d=a[n+2],p=a[n+3];return e[t]=s*p+h*c+o*d-l*u,e[t+1]=o*p+h*u+l*c-s*d,e[t+2]=l*p+h*d+s*u-o*c,e[t+3]=h*p-s*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),u=o(i/2),d=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"YXZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"ZXY":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"ZYX":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"YZX":this._x=u*h*c+l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c-u*d*p;break;case"XZY":this._x=u*h*c-l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=i+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>c){let d=2*Math.sqrt(1+i-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-i-c);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class Ed{constructor(t=0,i=0,r=0){Ed.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(nc.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(nc.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),u=2*(n*r-s*i);return this.x=i+l*h+s*u-o*c,this.y=r+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Fe(this.x,t.x,i.x),this.y=Fe(this.y,t.y,i.y),this.z=Fe(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Fe(this.x,t,i),this.y=Fe(this.y,t,i),this.z=Fe(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Fe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Ho.copy(this).projectOnVector(t),this.sub(Ho)}reflect(t){return this.sub(Ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Fe(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ho=new T,nc=new Xt,Xe=class Td{constructor(t,i,r,a,n,s,o,l,h){Td.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],p=r[5],g=r[8],v=a[0],m=a[3],f=a[6],x=a[1],_=a[4],y=a[7],C=a[2],E=a[5],A=a[8];return n[0]=s*v+o*x+l*C,n[3]=s*m+o*_+l*E,n[6]=s*f+o*y+l*A,n[1]=h*v+c*x+u*C,n[4]=h*m+c*_+u*E,n[7]=h*f+c*y+u*A,n[2]=d*v+p*x+g*C,n[5]=d*m+p*_+g*E,n[8]=d*f+p*y+g*A,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,d=o*l-c*n,p=h*n-s*l,g=i*u+r*d+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(a*h-c*r)*v,t[2]=(o*r-a*s)*v,t[3]=d*v,t[4]=(c*i-a*l)*v,t[5]=(a*n-o*i)*v,t[6]=p*v,t[7]=(r*l-h*i)*v,t[8]=(s*i-r*n)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(ko.makeScale(t,i)),this}rotate(t){return this.premultiply(ko.makeRotation(-t)),this}translate(t,i){return this.premultiply(ko.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ko=new Xe;function Ad(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Wf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function da(e,t){return new Wf[e](t)}function hn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Rd(){let e=hn("canvas");return e.style.display="block",e}var sc={};function cn(e){e in sc||(sc[e]=!0,console.warn(e))}function Xf(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var oc=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lc=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){let e={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===rt&&(a.r=zi(a.r),a.g=zi(a.g),a.b=zi(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===rt&&(a.r=ma(a.r),a.g=ma(a.g),a.b=ma(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Di?on:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return cn("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return cn("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,n)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ar]:{primaries:t,whitePoint:r,transfer:on,toXYZ:oc,fromXYZ:lc,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:t,whitePoint:r,transfer:rt,toXYZ:oc,fromXYZ:lc,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),e}var Qe=jf();function zi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ma(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Vr,Cd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vr===void 0&&(Vr=hn("canvas")),Vr.width=e.width,Vr.height=e.height;let r=Vr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Vr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=zi(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qf=0,tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Kt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Vo(r[n].image)):a.push(Vo(r[n]))}else a=Vo(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Vo(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Cd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yf=0,Go=new T,St=class bs extends Ti{constructor(t=bs.DEFAULT_IMAGE,i=bs.DEFAULT_MAPPING,r=ii,a=ii,n=xt,s=pi,o=Ut,l=ri,h=bs.DEFAULT_ANISOTROPY,c=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Kt(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_o)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fa:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case an:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fa:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case an:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=_o;St.DEFAULT_ANISOTROPY=1;var tt=class Id{constructor(t=0,i=0,r=0,a=1){Id.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],p=s[2],g=s[6],v=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-p)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+p)<.1&&Math.abs(d+g)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,x=(u+1)/2,_=(v+1)/2,y=(l+c)/4,C=(h+p)/4,E=(d+g)/4;return f>x&&f>_?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=y/r,n=C/r):x>_?x<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(x),r=y/a,n=E/a):_<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(_),r=C/n,a=E/n),this.set(r,a,n,i),this}let m=Math.sqrt((g-d)*(g-d)+(h-p)*(h-p)+(c-l)*(c-l));return Math.abs(m)<.001&&(m=1),this.x=(g-d)/m,this.y=(h-p)/m,this.z=(c-l)/m,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Fe(this.x,t.x,i.x),this.y=Fe(this.y,t.y,i.y),this.z=Fe(this.z,t.z,i.z),this.w=Fe(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Fe(this.x,t,i),this.y=Fe(this.y,t,i),this.z=Fe(this.z,t,i),this.w=Fe(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Fe(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lh=class extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new St(r);this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends lh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Eo=class extends St{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=At,this.minFilter=At,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Jf=class extends fi{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Eo(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Sn=class extends St{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=At,this.minFilter=At,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zf=class extends fi{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Sn(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Nt=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,li):li.fromBufferAttribute(a,n),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pn.copy(i.boundingBox)),Pn.applyMatrix4(e.matrixWorld),this.union(Pn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(La),Ln.subVectors(this.max,La),Gr.subVectors(e.a,La),Wr.subVectors(e.b,La),Xr.subVectors(e.c,La),Xi.subVectors(Wr,Gr),ji.subVectors(Xr,Wr),cr.subVectors(Gr,Xr);let t=[0,-Xi.z,Xi.y,0,-ji.z,ji.y,0,-cr.z,cr.y,Xi.z,0,-Xi.x,ji.z,0,-ji.x,cr.z,0,-cr.x,-Xi.y,Xi.x,0,-ji.y,ji.x,0,-cr.y,cr.x,0];return!Wo(t,Gr,Wr,Xr,Ln)||(t=[1,0,0,0,1,0,0,0,1],!Wo(t,Gr,Wr,Xr,Ln))?!1:(Un.crossVectors(Xi,ji),t=[Un.x,Un.y,Un.z],Wo(t,Gr,Wr,Xr,Ln))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new T,new T,new T,new T,new T,new T,new T,new T],li=new T,Pn=new Nt,Gr=new T,Wr=new T,Xr=new T,Xi=new T,ji=new T,cr=new T,La=new T,Ln=new T,Un=new T,ur=new T;function Wo(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){ur.fromArray(e,n);let o=a.x*Math.abs(ur.x)+a.y*Math.abs(ur.y)+a.z*Math.abs(ur.z),l=t.dot(ur),h=i.dot(ur),c=r.dot(ur);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Kf=new Nt,Ua=new T,Xo=new T,Rt=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Kf.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ua.subVectors(e,this.center);let t=Ua.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ua,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ua.copy(e.center).add(Xo)),this.expandByPoint(Ua.copy(e.center).sub(Xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ci=new T,jo=new T,Dn=new T,qi=new T,qo=new T,Nn=new T,Yo=new T,Ea=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){jo.copy(e).add(t).multiplyScalar(.5),Dn.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(jo);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Dn),s=qi.dot(this.direction),o=-qi.dot(Dn),l=qi.lengthSq(),h=Math.abs(1-n*n),c,u,d,p;if(h>0)if(c=n*o-s,u=n*s-o,p=a*h,c>=0)if(u>=-p)if(u<=p){let g=1/h;c*=g,u*=g,d=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-p?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=p?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(jo).addScaledVector(Dn,u),d}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let i=Ci.dot(this.direction),r=Ci.dot(Ci)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,r,a){qo.subVectors(t,e),Nn.subVectors(i,e),Yo.crossVectors(qo,Nn);let n=this.direction.dot(Yo),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;qi.subVectors(this.origin,e);let o=s*this.direction.dot(Nn.crossVectors(qi,Nn));if(o<0)return null;let l=s*this.direction.dot(qo.cross(qi));if(l<0||o+l>n)return null;let h=-s*qi.dot(Yo);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class zl{constructor(t,i,r,a,n,s,o,l,h,c,u,d,p,g,v,m){zl.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,u,d,p,g,v,m)}set(t,i,r,a,n,s,o,l,h,c,u,d,p,g,v,m){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zl().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/jr.setFromMatrixColumn(t,0).length(),n=1/jr.setFromMatrixColumn(t,1).length(),s=1/jr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*c,p=s*u,g=o*c,v=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=p+g*h,i[5]=d-v*h,i[9]=-o*l,i[2]=v-d*h,i[6]=g+p*h,i[10]=s*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,g=h*c,v=h*u;i[0]=d+v*o,i[4]=g*o-p,i[8]=s*h,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=p*o-g,i[6]=v+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,g=h*c,v=h*u;i[0]=d-v*o,i[4]=-s*u,i[8]=g+p*o,i[1]=p+g*o,i[5]=s*c,i[9]=v-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*c,p=s*u,g=o*c,v=o*u;i[0]=l*c,i[4]=g*h-p,i[8]=d*h+v,i[1]=l*u,i[5]=v*h+d,i[9]=p*h-g,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,p=s*h,g=o*l,v=o*h;i[0]=l*c,i[4]=v-d*u,i[8]=g*u+p,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=p*u+g,i[10]=d-v*u}else if(t.order==="XZY"){let d=s*l,p=s*h,g=o*l,v=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+v,i[5]=s*c,i[9]=p*u-g,i[2]=g*u-p,i[6]=o*c,i[10]=v*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose($f,t,Qf)}lookAt(t,i,r){let a=this.elements;return Yt.subVectors(t,i),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Yi.crossVectors(r,Yt),Yi.lengthSq()===0&&(Math.abs(r.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Yi.crossVectors(r,Yt)),Yi.normalize(),On.crossVectors(Yt,Yi),a[0]=Yi.x,a[4]=On.x,a[8]=Yt.x,a[1]=Yi.y,a[5]=On.y,a[9]=Yt.y,a[2]=Yi.z,a[6]=On.z,a[10]=Yt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],p=r[13],g=r[2],v=r[6],m=r[10],f=r[14],x=r[3],_=r[7],y=r[11],C=r[15],E=a[0],A=a[4],P=a[8],b=a[12],S=a[1],I=a[5],B=a[9],H=a[13],z=a[2],J=a[6],G=a[10],ee=a[14],F=a[3],te=a[7],le=a[11],Ue=a[15];return n[0]=s*E+o*S+l*z+h*F,n[4]=s*A+o*I+l*J+h*te,n[8]=s*P+o*B+l*G+h*le,n[12]=s*b+o*H+l*ee+h*Ue,n[1]=c*E+u*S+d*z+p*F,n[5]=c*A+u*I+d*J+p*te,n[9]=c*P+u*B+d*G+p*le,n[13]=c*b+u*H+d*ee+p*Ue,n[2]=g*E+v*S+m*z+f*F,n[6]=g*A+v*I+m*J+f*te,n[10]=g*P+v*B+m*G+f*le,n[14]=g*b+v*H+m*ee+f*Ue,n[3]=x*E+_*S+y*z+C*F,n[7]=x*A+_*I+y*J+C*te,n[11]=x*P+_*B+y*G+C*le,n[15]=x*b+_*H+y*ee+C*Ue,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+n*l*u-a*h*u-n*o*d+r*h*d+a*o*p-r*l*p)+v*(+i*l*p-i*h*d+n*s*d-a*s*p+a*h*c-n*l*c)+m*(+i*h*u-i*o*p-n*s*u+r*s*p+n*o*c-r*h*c)+f*(-a*o*c-i*l*u+i*o*d+a*s*u-r*s*d+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],x=u*m*h-v*d*h+v*l*p-o*m*p-u*l*f+o*d*f,_=g*d*h-c*m*h-g*l*p+s*m*p+c*l*f-s*d*f,y=c*v*h-g*u*h+g*o*p-s*v*p-c*o*f+s*u*f,C=g*u*l-c*v*l-g*o*d+s*v*d+c*o*m-s*u*m,E=i*x+r*_+a*y+n*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=x*A,t[1]=(v*d*n-u*m*n-v*a*p+r*m*p+u*a*f-r*d*f)*A,t[2]=(o*m*n-v*l*n+v*a*h-r*m*h-o*a*f+r*l*f)*A,t[3]=(u*l*n-o*d*n-u*a*h+r*d*h+o*a*p-r*l*p)*A,t[4]=_*A,t[5]=(c*m*n-g*d*n+g*a*p-i*m*p-c*a*f+i*d*f)*A,t[6]=(g*l*n-s*m*n-g*a*h+i*m*h+s*a*f-i*l*f)*A,t[7]=(s*d*n-c*l*n+c*a*h-i*d*h-s*a*p+i*l*p)*A,t[8]=y*A,t[9]=(g*u*n-c*v*n-g*r*p+i*v*p+c*r*f-i*u*f)*A,t[10]=(s*v*n-g*o*n+g*r*h-i*v*h-s*r*f+i*o*f)*A,t[11]=(c*o*n-s*u*n-c*r*h+i*u*h+s*r*p-i*o*p)*A,t[12]=C*A,t[13]=(c*v*a-g*u*a+g*r*d-i*v*d-c*r*m+i*u*m)*A,t[14]=(g*o*a-s*v*a-g*r*l+i*v*l+s*r*m-i*o*m)*A,t[15]=(s*u*a-c*o*a+c*r*l-i*u*l-s*r*d+i*o*d)*A,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,u=o+o,d=n*h,p=n*c,g=n*u,v=s*c,m=s*u,f=o*u,x=l*h,_=l*c,y=l*u,C=r.x,E=r.y,A=r.z;return a[0]=(1-(v+f))*C,a[1]=(p+y)*C,a[2]=(g-_)*C,a[3]=0,a[4]=(p-y)*E,a[5]=(1-(d+f))*E,a[6]=(m+x)*E,a[7]=0,a[8]=(g+_)*A,a[9]=(m-x)*A,a[10]=(1-(d+v))*A,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=jr.set(a[0],a[1],a[2]).length(),s=jr.set(a[4],a[5],a[6]).length(),o=jr.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],hi.copy(this);let l=1/n,h=1/s,c=1/o;return hi.elements[0]*=l,hi.elements[1]*=l,hi.elements[2]*=l,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=c,hi.elements[9]*=c,hi.elements[10]*=c,i.setFromRotationMatrix(hi),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=Zt,l=!1){let h=this.elements,c=2*n/(i-t),u=2*n/(r-a),d=(i+t)/(i-t),p=(r+a)/(r-a),g,v;if(l)g=n/(s-n),v=s*n/(s-n);else if(o===Zt)g=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===ya)g=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Zt,l=!1){let h=this.elements,c=2/(i-t),u=2/(r-a),d=-(i+t)/(i-t),p=-(r+a)/(r-a),g,v;if(l)g=1/(s-n),v=s/(s-n);else if(o===Zt)g=-2/(s-n),v=-(s+n)/(s-n);else if(o===ya)g=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},jr=new T,hi=new ke,$f=new T(0,0,0),Qf=new T(1,1,1),Yi=new T,On=new T,Yt=new T,hc=new ke,cc=new Xt,gi=class Pd{constructor(t=0,i=0,r=0,a=Pd.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Fe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hc,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return cc.setFromEuler(this),this.setFromQuaternion(cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var To=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},eg=0,uc=new T,qr=new Xt,Ii=new ke,Fn=new T,Da=new T,tg=new T,ig=new Xt,dc=new T(1,0,0),pc=new T(0,1,0),mc=new T(0,0,1),fc={type:"added"},rg={type:"removed"},Yr={type:"childadded",child:null},Jo={type:"childremoved",child:null},it=class ws extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Kt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ws.DEFAULT_UP.clone();let t=new T,i=new gi,r=new Xt,a=new T(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ke},normalMatrix:{value:new Xe}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=ws.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ws.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return qr.setFromAxisAngle(t,i),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,i){return qr.setFromAxisAngle(t,i),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(dc,t)}rotateY(t){return this.rotateOnAxis(pc,t)}rotateZ(t){return this.rotateOnAxis(mc,t)}translateOnAxis(t,i){return uc.copy(t).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(dc,t)}translateY(t){return this.translateOnAxis(pc,t)}translateZ(t){return this.translateOnAxis(mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Fn.copy(t):Fn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Da,Fn,this.up):Ii.lookAt(Fn,Da,this.up),this.quaternion.setFromRotationMatrix(Ii),a&&(Ii.extractRotation(a.matrixWorld),qr.setFromRotationMatrix(Ii),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fc),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(rg),Jo.child=t,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fc),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,t,tg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,ig,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),p=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};it.DEFAULT_UP=new T(0,1,0);it.DEFAULT_MATRIX_AUTO_UPDATE=!0;it.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new T,Pi=new T,Zo=new T,Li=new T,Jr=new T,Zr=new T,gc=new T,Ko=new T,$o=new T,Qo=new T,el=new tt,tl=new tt,il=new tt,er=class ha{constructor(t=new T,i=new T,r=new T){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),ci.subVectors(t,i),a.cross(ci);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){ci.subVectors(a,i),Pi.subVectors(r,i),Zo.subVectors(t,i);let s=ci.dot(ci),o=ci.dot(Pi),l=ci.dot(Zo),h=Pi.dot(Pi),c=Pi.dot(Zo),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,g=(s*c-o*l)*d;return n.set(1-p-g,g,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Li.x),l.addScaledVector(s,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return el.setScalar(0),tl.setScalar(0),il.setScalar(0),el.fromBufferAttribute(t,i),tl.fromBufferAttribute(t,r),il.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(el,n.x),s.addScaledVector(tl,n.y),s.addScaledVector(il,n.z),s}static isFrontFacing(t,i,r,a){return ci.subVectors(r,i),Pi.subVectors(t,i),ci.cross(Pi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ci.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ha.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ha.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return ha.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return ha.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ha.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Jr.subVectors(a,r),Zr.subVectors(n,r),Ko.subVectors(t,r);let l=Jr.dot(Ko),h=Zr.dot(Ko);if(l<=0&&h<=0)return i.copy(r);$o.subVectors(t,a);let c=Jr.dot($o),u=Zr.dot($o);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(Jr,s);Qo.subVectors(t,n);let p=Jr.dot(Qo),g=Zr.dot(Qo);if(g>=0&&p<=g)return i.copy(n);let v=p*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),i.copy(r).addScaledVector(Zr,o);let m=c*g-p*u;if(m<=0&&u-c>=0&&p-g>=0)return gc.subVectors(n,a),o=(u-c)/(u-c+(p-g)),i.copy(a).addScaledVector(gc,o);let f=1/(m+v+d);return s=v*f,o=d*f,i.copy(r).addScaledVector(Jr,s).addScaledVector(Zr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Bn={h:0,s:0,l:0};function rl(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var _e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Qe.workingColorSpace){if(e=oh(e,1),t=Fe(t,0,1),i=Fe(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=rl(n,a,e+1/3),this.g=rl(n,a,e),this.b=rl(n,a,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,t=Ht){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=Ld[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return Qe.workingToColorSpace(It.copy(this),e),Math.round(Fe(It.r*255,0,255))*65536+Math.round(Fe(It.g*255,0,255))*256+Math.round(Fe(It.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(It.copy(this),t);let i=It.r,r=It.g,a=It.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=Ht){Qe.workingToColorSpace(It.copy(this),e);let t=It.r,i=It.g,r=It.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Bn);let i=$a(Ji.h,Bn.h,t),r=$a(Ji.s,Bn.s,t),a=$a(Ji.l,Bn.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},It=new _e;_e.NAMES=Ld;var ag=0,Ot=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Kt(),this.name="",this.type="Material",this.blending=Pr,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rs,this.blendDst=Cs,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Rs&&(i.blendSrc=this.blendSrc),this.blendDst!==Cs&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wi=class extends Ot{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=xn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ni=ng();function ng(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,n[l]=h|c}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}function Gt(e){Math.abs(e)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),e=Fe(e,-65504,65504),Ni.floatView[0]=e;let t=Ni.uint32View[0],i=t>>23&511;return Ni.baseTable[i]+((t&8388607)>>Ni.shiftTable[i])}function Wa(e){let t=e>>10;return Ni.uint32View[0]=Ni.mantissaTable[Ni.offsetTable[t]+(e&1023)]+Ni.exponentTable[t],Ni.floatView[0]}var sg=class{static toHalfFloat(e){return Gt(e)}static fromHalfFloat(e){return Wa(e)}},_t=new T,zn=new Q,og=0,at=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:og++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ln,this.updateRanges=[],this.gpuType=Wt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix3(e),this.setXY(t,zn.x,zn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=kt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=je(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kt(t,this.array)),t}setX(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kt(t,this.array)),t}setY(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kt(t,this.array)),t}setW(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),r=je(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),r=je(r,this.array),a=je(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ln&&(e.usage=this.usage),e}},lg=class extends at{constructor(e,t,i){super(new Int8Array(e),t,i)}},hg=class extends at{constructor(e,t,i){super(new Uint8Array(e),t,i)}},cg=class extends at{constructor(e,t,i){super(new Uint8ClampedArray(e),t,i)}},ug=class extends at{constructor(e,t,i){super(new Int16Array(e),t,i)}},hh=class extends at{constructor(e,t,i){super(new Uint16Array(e),t,i)}},dg=class extends at{constructor(e,t,i){super(new Int32Array(e),t,i)}},ch=class extends at{constructor(e,t,i){super(new Uint32Array(e),t,i)}},pg=class extends at{constructor(e,t,i){super(new Uint16Array(e),t,i),this.isFloat16BufferAttribute=!0}getX(e){let t=Wa(this.array[e*this.itemSize]);return this.normalized&&(t=kt(t,this.array)),t}setX(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize]=Gt(t),this}getY(e){let t=Wa(this.array[e*this.itemSize+1]);return this.normalized&&(t=kt(t,this.array)),t}setY(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+1]=Gt(t),this}getZ(e){let t=Wa(this.array[e*this.itemSize+2]);return this.normalized&&(t=kt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+2]=Gt(t),this}getW(e){let t=Wa(this.array[e*this.itemSize+3]);return this.normalized&&(t=kt(t,this.array)),t}setW(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+3]=Gt(t),this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array)),this.array[e+0]=Gt(t),this.array[e+1]=Gt(i),this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),r=je(r,this.array)),this.array[e+0]=Gt(t),this.array[e+1]=Gt(i),this.array[e+2]=Gt(r),this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),r=je(r,this.array),a=je(a,this.array)),this.array[e+0]=Gt(t),this.array[e+1]=Gt(i),this.array[e+2]=Gt(r),this.array[e+3]=Gt(a),this}},Se=class extends at{constructor(e,t,i){super(new Float32Array(e),t,i)}},mg=0,ei=new ke,al=new it,Kr=new T,Jt=new Nt,Na=new Nt,bt=new T,Je=class Ud extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Kt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?ch:hh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new Xe().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,i,r){return ei.makeTranslation(t,i,r),this.applyMatrix4(ei),this}scale(t,i,r){return ei.makeScale(t,i,r),this.applyMatrix4(ei),this}lookAt(t){return al.lookAt(t),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Se(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Jt.setFromBufferAttribute(n),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rt);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let r=this.boundingSphere.center;if(Jt.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Na.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(Jt.min,Na.min),Jt.expandByPoint(bt),bt.addVectors(Jt.max,Na.max),Jt.expandByPoint(bt)):(Jt.expandByPoint(Na.min),Jt.expandByPoint(Na.max))}Jt.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)bt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(bt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)bt.fromBufferAttribute(o,h),l&&(Kr.fromBufferAttribute(t,h),bt.add(Kr)),a=Math.max(a,r.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<r.count;P++)o[P]=new T,l[P]=new T;let h=new T,c=new T,u=new T,d=new Q,p=new Q,g=new Q,v=new T,m=new T;function f(P,b,S){h.fromBufferAttribute(r,P),c.fromBufferAttribute(r,b),u.fromBufferAttribute(r,S),d.fromBufferAttribute(n,P),p.fromBufferAttribute(n,b),g.fromBufferAttribute(n,S),c.sub(h),u.sub(h),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(I),o[P].add(v),o[b].add(v),o[S].add(v),l[P].add(m),l[b].add(m),l[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,b=x.length;P<b;++P){let S=x[P],I=S.start,B=S.count;for(let H=I,z=I+B;H<z;H+=3)f(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let _=new T,y=new T,C=new T,E=new T;function A(P){C.fromBufferAttribute(a,P),E.copy(C);let b=o[P];_.copy(b),_.sub(C.multiplyScalar(C.dot(b))).normalize(),y.crossVectors(E,b);let S=y.dot(l[P])<0?-1:1;s.setXYZW(P,_.x,_.y,_.z,S)}for(let P=0,b=x.length;P<b;++P){let S=x[P],I=S.start,B=S.count;for(let H=I,z=I+B;H<z;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new at(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new T,n=new T,s=new T,o=new T,l=new T,h=new T,c=new T,u=new T;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,m),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),h.fromBufferAttribute(r,m),o.add(c),l.add(c),h.add(c),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)bt.fromBufferAttribute(t,i),bt.normalize(),t.setXYZ(i,bt.x,bt.y,bt.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*c;for(let f=0;f<c;f++)d[g++]=h[p++]}return new at(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Ud,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=t(d,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vc=new ke,dr=new Ea,Hn=new Rt,_c=new T,kn=new T,Vn=new T,Gn=new T,nl=new T,Wn=new T,xc=new T,Xn=new T,gt=class extends it{constructor(e=new Je,t=new Wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){Wn.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(nl.fromBufferAttribute(c,e),n?Wn.addScaledVector(nl,h):Wn.addScaledVector(nl.sub(t),h))}t.add(Wn)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hn.copy(i.boundingSphere),Hn.applyMatrix4(a),dr.copy(e.ray).recast(e.near),!(Hn.containsPoint(dr.origin)===!1&&(dr.intersectSphere(Hn,_c)===null||dr.origin.distanceToSquared(_c)>(e.far-e.near)**2))&&(vc.copy(a).invert(),dr.copy(e.ray).applyMatrix4(vc),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,g=u.length;p<g;p++){let v=u[p],m=n[v.materialIndex],f=Math.max(v.start,d.start),x=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let _=f,y=x;_<y;_+=3){let C=s.getX(_),E=s.getX(_+1),A=s.getX(_+2);r=jn(this,m,e,i,l,h,c,C,E,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),g=Math.min(s.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){let f=s.getX(v),x=s.getX(v+1),_=s.getX(v+2);r=jn(this,n,e,i,l,h,c,f,x,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,g=u.length;p<g;p++){let v=u[p],m=n[v.materialIndex],f=Math.max(v.start,d.start),x=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let _=f,y=x;_<y;_+=3){let C=_,E=_+1,A=_+2;r=jn(this,m,e,i,l,h,c,C,E,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){let f=v,x=v+1,_=v+2;r=jn(this,n,e,i,l,h,c,f,x,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function fg(e,t,i,r,a,n,s,o){let l;if(t.side===Dt?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===Hi,o),l===null)return null;Xn.copy(o),Xn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Xn);return h<i.near||h>i.far?null:{distance:h,point:Xn.clone(),object:e}}function jn(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,kn),e.getVertexPosition(l,Vn),e.getVertexPosition(h,Gn);let c=fg(e,t,i,r,kn,Vn,Gn,xc);if(c){let u=new T;er.getBarycoord(xc,kn,Vn,Gn,u),a&&(c.uv=er.getInterpolatedAttribute(a,o,l,h,u,new Q)),n&&(c.uv1=er.getInterpolatedAttribute(n,o,l,h,u,new Q)),s&&(c.normal=er.getInterpolatedAttribute(s,o,l,h,u,new T),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new T,materialIndex:0};er.getNormal(kn,Vn,Gn,d.normal),c.face=d,c.barycoord=u}return c}var Ta=class Dd extends Je{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,p=0;g("z","y","x",-1,-1,r,i,t,s,n,0),g("z","y","x",1,-1,r,i,-t,s,n,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(u,2));function g(v,m,f,x,_,y,C,E,A,P,b){let S=y/A,I=C/P,B=y/2,H=C/2,z=E/2,J=A+1,G=P+1,ee=0,F=0,te=new T;for(let le=0;le<G;le++){let Ue=le*I-H;for(let De=0;De<J;De++){let $e=De*S-B;te[v]=$e*x,te[m]=Ue*_,te[f]=z,h.push(te.x,te.y,te.z),te[v]=0,te[m]=0,te[f]=E>0?1:-1,c.push(te.x,te.y,te.z),u.push(De/A),u.push(1-le/P),ee+=1}}for(let le=0;le<P;le++)for(let Ue=0;Ue<A;Ue++){let De=d+Ue+J*le,$e=d+Ue+J*(le+1),Ve=d+(Ue+1)+J*(le+1),X=d+(Ue+1)+J*le;l.push(De,$e,X),l.push($e,Ve,X),F+=6}o.addGroup(p,F,b),p+=F,d+=ee}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dd(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Sa(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function zt(e){let t={};for(let i=0;i<e.length;i++){let r=Sa(e[i]);for(let a in r)t[a]=r[a]}return t}function gg(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Nd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qe.workingColorSpace}var Od={clone:Sa,merge:zt},vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Ot{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vg,this.fragmentShader=_g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sa(e.uniforms),this.uniformsGroups=gg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ao=class extends it{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Zt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new T,yc=new Q,Mc=new Q,wt=class extends Ao{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,yc,Mc),t.subVectors(Mc,yc)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$r=-90,Qr=1,Fd=class extends it{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wt($r,Qr,e,t);r.layers=this.layers,this.add(r);let a=new wt($r,Qr,e,t);a.layers=this.layers,this.add(a);let n=new wt($r,Qr,e,t);n.layers=this.layers,this.add(n);let s=new wt($r,Qr,e,t);s.layers=this.layers,this.add(s);let o=new wt($r,Qr,e,t);o.layers=this.layers,this.add(o);let l=new wt($r,Qr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Zt)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},bn=class extends St{constructor(e=[],t=ki,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bd=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new bn(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ta(5,5,5),a=new ai({name:"CubemapFromEquirect",uniforms:Sa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:Fi});a.uniforms.tEquirect.value=t;let n=new gt(r,a),s=t.minFilter;return t.minFilter===pi&&(t.minFilter=xt),new Fd(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Cr=class extends it{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),m=this._getHandJoint(l,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Cr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},uh=class zd{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(t),this.density=i}clone(){return new zd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Hd=class kd{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new _e(t),this.near=i,this.far=r}clone(){return new kd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dh=class extends it{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},wn=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ln,this.updateRanges=[],this.version=0,this.uuid=Kt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bt=new T,ba=class Vd{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Bt.fromBufferAttribute(this,i),Bt.applyMatrix4(t),this.setXYZ(i,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Bt.fromBufferAttribute(this,i),Bt.applyNormalMatrix(t),this.setXYZ(i,Bt.x,Bt.y,Bt.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Bt.fromBufferAttribute(this,i),Bt.transformDirection(t),this.setXYZ(i,Bt.x,Bt.y,Bt.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=kt(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=je(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=je(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=je(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=je(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=je(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=kt(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=kt(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=kt(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=kt(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=je(i,this.array),r=je(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=je(i,this.array),r=je(r,this.array),a=je(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=je(i,this.array),r=je(r,this.array),a=je(a,this.array),n=je(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new at(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Vd(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ph=class extends Ot{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ea,Oa=new T,ta=new T,ia=new T,ra=new Q,Fa=new Q,Gd=new ke,qn=new T,Ba=new T,Yn=new T,Sc=new Q,sl=new Q,bc=new Q,Wd=class extends it{constructor(e=new ph){if(super(),this.isSprite=!0,this.type="Sprite",ea===void 0){ea=new Je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new wn(t,5);ea.setIndex([0,1,2,0,2,3]),ea.setAttribute("position",new ba(i,3,0,!1)),ea.setAttribute("uv",new ba(i,2,3,!1))}this.geometry=ea,this.material=e,this.center=new Q(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ta.setFromMatrixScale(this.matrixWorld),Gd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-ia.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let n=this.center;Jn(qn.set(-.5,-.5,0),ia,n,ta,r,a),Jn(Ba.set(.5,-.5,0),ia,n,ta,r,a),Jn(Yn.set(.5,.5,0),ia,n,ta,r,a),Sc.set(0,0),sl.set(1,0),bc.set(1,1);let s=e.ray.intersectTriangle(qn,Ba,Yn,!1,Oa);if(s===null&&(Jn(Ba.set(-.5,.5,0),ia,n,ta,r,a),sl.set(0,1),s=e.ray.intersectTriangle(qn,Yn,Ba,!1,Oa),s===null))return;let o=e.ray.origin.distanceTo(Oa);o<e.near||o>e.far||t.push({distance:o,point:Oa.clone(),uv:er.getInterpolation(Oa,qn,Ba,Yn,Sc,sl,bc,new Q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Jn(e,t,i,r,a,n){ra.subVectors(e,i).addScalar(.5).multiply(r),a!==void 0?(Fa.x=n*ra.x-a*ra.y,Fa.y=a*ra.x+n*ra.y):Fa.copy(ra),e.copy(t),e.x+=Fa.x,e.y+=Fa.y,e.applyMatrix4(Gd)}var Zn=new T,wc=new T,Xd=class extends it{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let i=0,r=t.length;i<r;i++){let a=t[i];this.addLevel(a.object.clone(),a.distance,a.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,i=0){t=Math.abs(t);let r=this.levels,a;for(a=0;a<r.length&&!(t<r[a].distance);a++);return r.splice(a,0,{distance:t,hysteresis:i,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let i=0;i<t.length;i++)if(t[i].distance===e){let r=t.splice(i,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),e<a)break}return t[i-1].object}return null}raycast(e,t){if(this.levels.length>0){Zn.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Zn);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Zn.setFromMatrixPosition(e.matrixWorld),wc.setFromMatrixPosition(this.matrixWorld);let i=Zn.distanceTo(wc)/e.zoom;t[0].object.visible=!0;let r,a;for(r=1,a=t.length;r<a;r++){let n=t[r].distance;if(t[r].object.visible&&(n-=n*t[r].hysteresis),i>=n)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<a;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let i=this.levels;for(let r=0,a=i.length;r<a;r++){let n=i[r];t.object.levels.push({object:n.object.uuid,distance:n.distance,hysteresis:n.hysteresis})}return t}},Ec=new T,Tc=new tt,Ac=new tt,yg=new T,Rc=new ke,Kn=new T,ol=new Rt,Cc=new ke,ll=new Ea,jd=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ol,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Kn),this.boundingBox.expandByPoint(Kn)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Kn),this.boundingSphere.expandByPoint(Kn)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ol.copy(this.boundingSphere),ol.applyMatrix4(r),e.ray.intersectsSphere(ol)!==!1&&(Cc.copy(r).invert(),ll.copy(e.ray).applyMatrix4(Cc),!(this.boundingBox!==null&&ll.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ll)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ol?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;Tc.fromBufferAttribute(r.attributes.skinIndex,e),Ac.fromBufferAttribute(r.attributes.skinWeight,e),Ec.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){let n=Ac.getComponent(a);if(n!==0){let s=Tc.getComponent(a);Rc.multiplyMatrices(i.bones[s].matrixWorld,i.boneInverses[s]),t.addScaledVector(yg.copy(Ec).applyMatrix4(Rc),n)}}return t.applyMatrix4(this.bindMatrixInverse)}},mh=class extends it{constructor(){super(),this.isBone=!0,this.type="Bone"}},mi=class extends St{constructor(e=null,t=1,i=1,r,a,n,s,o,l=At,h=At,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ic=new ke,Mg=new ke,qd=class Yd{constructor(t=[],i=[]){this.uuid=Kt(),this.bones=t.slice(0),this.boneInverses=i,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,i=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),i.length===0)this.calculateInverses();else if(t.length!==i.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,a=this.bones.length;r<a;r++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,i=this.bones.length;t<i;t++){let r=new ke;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){let t=this.bones,i=this.boneInverses,r=this.boneMatrices,a=this.boneTexture;for(let n=0,s=t.length;n<s;n++){let o=t[n]?t[n].matrixWorld:Mg;Ic.multiplyMatrices(o,i[n]),Ic.toArray(r,n*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Yd(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let i=new Float32Array(t*t*4);i.set(this.boneMatrices);let r=new mi(i,t,t,Ut,Wt);return r.needsUpdate=!0,this.boneMatrices=i,this.boneTexture=r,this}getBoneByName(t){for(let i=0,r=this.bones.length;i<r;i++){let a=this.bones[i];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,i){this.uuid=t.uuid;for(let r=0,a=t.bones.length;r<a;r++){let n=t.bones[r],s=i[n];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",n),s=new mh),this.bones.push(s),this.boneInverses.push(new ke().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let i=this.bones,r=this.boneInverses;for(let a=0,n=i.length;a<n;a++){let s=i[a];t.bones.push(s.uuid);let o=r[a];t.boneInverses.push(o.toArray())}return t}},Dr=class extends at{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},aa=new ke,Pc=new ke,$n=[],Lc=new Nt,Sg=new ke,za=new gt,Ha=new Rt,fh=class extends gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Sg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,aa),Lc.copy(e.boundingBox).applyMatrix4(aa),this.boundingBox.union(Lc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,aa),Ha.copy(e.boundingSphere).applyMatrix4(aa),this.boundingSphere.union(Ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(i),e.ray.intersectsSphere(Ha)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,aa),Pc.multiplyMatrices(i,aa),za.matrixWorld=Pc,za.raycast(e,$n);for(let n=0,s=$n.length;n<s;n++){let o=$n[n];o.instanceId=a,o.object=this,t.push(o)}$n.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(r*this.count),r,this.count,yn,Wt));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;a[o]=s,a.set(i,o+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hl=new T,bg=new T,wg=new Xe,$i=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=hl.subVectors(i,t).cross(bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(hl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wg.getNormalMatrix(e),r=this.coplanarPoint(hl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pr=new Rt,Eg=new Q(.5,.5),Qn=new T,Aa=class{constructor(e=new $i,t=new $i,i=new $i,r=new $i,a=new $i,n=new $i){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zt,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],u=a[6],d=a[7],p=a[8],g=a[9],v=a[10],m=a[11],f=a[12],x=a[13],_=a[14],y=a[15];if(r[0].setComponents(l-n,d-h,m-p,y-f).normalize(),r[1].setComponents(l+n,d+h,m+p,y+f).normalize(),r[2].setComponents(l+s,d+c,m+g,y+x).normalize(),r[3].setComponents(l-s,d-c,m-g,y-x).normalize(),i)r[4].setComponents(o,u,v,_).normalize(),r[5].setComponents(l-o,d-u,m-v,y-_).normalize();else if(r[4].setComponents(l-o,d-u,m-v,y-_).normalize(),t===Zt)r[5].setComponents(l+o,d+u,m+v,y+_).normalize();else if(t===ya)r[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let t=Eg.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Qn.x=r.normal.x>0?e.max.x:e.min.x,Qn.y=r.normal.y>0?e.max.y:e.min.y,Qn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mi=new ke,Si=new Aa,Jd=class Zd{constructor(){this.coordinateSystem=Zt}intersectsObject(t,i){if(!i.isArrayCamera||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let a=i.cameras[r];if(Mi.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Si.setFromProjectionMatrix(Mi,a.coordinateSystem,a.reversedDepth),Si.intersectsObject(t))return!0}return!1}intersectsSprite(t,i){if(!i||!i.cameras||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let a=i.cameras[r];if(Mi.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Si.setFromProjectionMatrix(Mi,a.coordinateSystem,a.reversedDepth),Si.intersectsSprite(t))return!0}return!1}intersectsSphere(t,i){if(!i||!i.cameras||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let a=i.cameras[r];if(Mi.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Si.setFromProjectionMatrix(Mi,a.coordinateSystem,a.reversedDepth),Si.intersectsSphere(t))return!0}return!1}intersectsBox(t,i){if(!i||!i.cameras||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let a=i.cameras[r];if(Mi.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Si.setFromProjectionMatrix(Mi,a.coordinateSystem,a.reversedDepth),Si.intersectsBox(t))return!0}return!1}containsPoint(t,i){if(!i||!i.cameras||i.cameras.length===0)return!1;for(let r=0;r<i.cameras.length;r++){let a=i.cameras[r];if(Mi.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Si.setFromProjectionMatrix(Mi,a.coordinateSystem,a.reversedDepth),Si.containsPoint(t))return!0}return!1}clone(){return new Zd}};function cl(e,t){return e-t}function Tg(e,t){return e.z-t.z}function Ag(e,t){return t.z-e.z}var Rg=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},Vt=new ke,Cg=new _e(1,1,1),Uc=new Aa,Ig=new Jd,es=new Nt,mr=new Rt,ka=new T,Dc=new T,Pg=new T,ul=new Rg,Pt=new gt,ts=[];function Lg(e,t,i=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let a=e.count;for(let n=0;n<a;n++)for(let s=0;s<r;s++)t.setComponent(n+i,s,e.getComponent(n,s))}else t.array.set(e.array,i*r);t.needsUpdate=!0}function fr(e,t){if(e.constructor!==t.constructor){let i=Math.min(e.length,t.length);for(let r=0;r<i;r++)t[r]=e[r]}else{let i=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,i))}}var Kd=class extends gt{constructor(e,t,i=t*2,r){super(new Je,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new mi(t,e,e,Ut,Wt);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new mi(t,e,e,Mn,Vi);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new mi(t,e,e,Ut,Wt);i.colorSpace=Qe.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in e.attributes){let n=e.getAttribute(a),{array:s,itemSize:o,normalized:l}=n,h=new s.constructor(i*o),c=new at(h,o,l);t.setAttribute(a,c)}if(e.getIndex()!==null){let a=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new at(a,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),a=t.getAttribute(i);if(r.itemSize!==a.itemSize||r.normalized!==a.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,Vt),this.getBoundingBoxAt(a,es).applyMatrix4(Vt),e.union(es)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let a=t[i].geometryIndex;this.getMatrixAt(i,Vt),this.getBoundingSphereAt(a,mr).applyMatrix4(Vt),e.union(mr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let t={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(cl),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=t):(i=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;Vt.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Cg.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},a=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let n=e.getIndex();if(n!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?n.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let s;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(cl),s=this._availableGeometryIds.shift(),a[s]=r):(s=this._geometryCount,this._geometryCount++,a.push(r)),this.setGeometryAt(s,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,s}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,a=i.getIndex(),n=t.getIndex(),s=this._geometryInfo[e];if(r&&n.count>s.reservedIndexCount||t.attributes.position.count>s.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let o=s.vertexStart,l=s.reservedVertexCount;s.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let c=t.getAttribute(h),u=i.getAttribute(h);Lg(c,u,o);let d=c.itemSize;for(let p=c.count,g=l;p<g;p++){let v=o+p;for(let m=0;m<d;m++)u.setComponent(v,m,0)}u.needsUpdate=!0,u.addUpdateRange(o*d,l*d)}if(r){let h=s.indexStart,c=s.reservedIndexCount;s.indexCount=t.getIndex().count;for(let u=0;u<n.count;u++)a.setX(h+u,o+n.getX(u));for(let u=n.count,d=c;u<d;u++)a.setX(h+u,o);a.needsUpdate=!0,a.addUpdateRange(h,s.reservedIndexCount)}return s.start=r?s.indexStart:s.vertexStart,s.count=r?s.indexCount:s.vertexCount,s.boundingBox=null,t.boundingBox!==null&&(s.boundingBox=t.boundingBox.clone()),s.boundingSphere=null,t.boundingSphere!==null&&(s.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,a=i.length;r<a;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((n,s)=>s).sort((n,s)=>i[n].vertexStart-i[s].vertexStart),a=this.geometry;for(let n=0,s=i.length;n<s;n++){let o=r[n],l=i[o];if(l.active!==!1){if(a.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:c,reservedIndexCount:u}=l,d=a.index,p=d.array,g=e-c;for(let v=h;v<h+u;v++)p[v]=p[v]+g;d.array.copyWithin(t,h,h+u),d.addUpdateRange(t,u),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:c}=l,u=a.attributes;for(let d in u){let p=u[d],{array:g,itemSize:v}=p;g.copyWithin(e*v,h*v,(h+c)*v),p.addUpdateRange(e*v,c*v)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=a.index?l.indexStart:l.vertexStart,this._nextIndexStart=a.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let a=new Nt,n=i.index,s=i.attributes.position;for(let o=r.start,l=r.start+r.count;o<l;o++){let h=o;n&&(h=n.getX(h)),a.expandByPoint(ka.fromBufferAttribute(s,h))}r.boundingBox=a}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let a=new Rt;this.getBoundingBoxAt(e,es),es.getCenter(a.center);let n=i.index,s=i.attributes.position,o=0;for(let l=r.start,h=r.start+r.count;l<h;l++){let c=l;n&&(c=n.getX(c)),ka.fromBufferAttribute(s,c),o=Math.max(o,a.center.distanceToSquared(ka))}a.radius=Math.sqrt(o),r.boundingSphere=a}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(cl);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),a=new Int32Array(e);fr(this._multiDrawCounts,r),fr(this._multiDrawStarts,a),this._multiDrawCounts=r,this._multiDrawStarts=a,this._maxInstanceCount=e;let n=this._indirectTexture,s=this._matricesTexture,o=this._colorsTexture;n.dispose(),this._initIndirectTexture(),fr(n.image.data,this._indirectTexture.image.data),s.dispose(),this._initMatricesTexture(),fr(s.image.data,this._matricesTexture.image.data),o&&(o.dispose(),this._initColorsTexture(),fr(o.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(n=>n.active);if(Math.max(...i.map(n=>n.vertexStart+n.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(n=>n.indexStart+n.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Je,this._initializeGeometry(r));let a=this.geometry;r.index&&fr(r.index.array,a.index.array);for(let n in r.attributes)fr(r.attributes[n].array,a.attributes[n].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,a=this.matrixWorld,n=this.geometry;Pt.material=this.material,Pt.geometry.index=n.index,Pt.geometry.attributes=n.attributes,Pt.geometry.boundingBox===null&&(Pt.geometry.boundingBox=new Nt),Pt.geometry.boundingSphere===null&&(Pt.geometry.boundingSphere=new Rt);for(let s=0,o=i.length;s<o;s++){if(!i[s].visible||!i[s].active)continue;let l=i[s].geometryIndex,h=r[l];Pt.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(s,Pt.matrixWorld).premultiply(a),this.getBoundingBoxAt(l,Pt.geometry.boundingBox),this.getBoundingSphereAt(l,Pt.geometry.boundingSphere),Pt.raycast(e,ts);for(let c=0,u=ts.length;c<u;c++){let d=ts[c];d.object=this,d.batchId=s,t.push(d)}ts.length=0}Pt.material=null,Pt.geometry.index=null,Pt.geometry.attributes={},Pt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,a){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let n=r.getIndex(),s=n===null?1:n.array.BYTES_PER_ELEMENT,o=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,c=this._geometryInfo,u=this.perObjectFrustumCulled,d=this._indirectTexture,p=d.image.data,g=i.isArrayCamera?Ig:Uc;u&&!i.isArrayCamera&&(Vt.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),Uc.setFromProjectionMatrix(Vt,i.coordinateSystem,i.reversedDepth));let v=0;if(this.sortObjects){Vt.copy(this.matrixWorld).invert(),ka.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Vt),Dc.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Vt);for(let x=0,_=o.length;x<_;x++)if(o[x].visible&&o[x].active){let y=o[x].geometryIndex;this.getMatrixAt(x,Vt),this.getBoundingSphereAt(y,mr).applyMatrix4(Vt);let C=!1;if(u&&(C=!g.intersectsSphere(mr,i)),!C){let E=c[y],A=Pg.subVectors(mr.center,ka).dot(Dc);ul.push(E.start,E.count,A,x)}}let m=ul.list,f=this.customSort;f===null?m.sort(a.transparent?Ag:Tg):f.call(this,m,i);for(let x=0,_=m.length;x<_;x++){let y=m[x];l[v]=y.start*s,h[v]=y.count,p[v]=y.index,v++}ul.reset()}else for(let m=0,f=o.length;m<f;m++)if(o[m].visible&&o[m].active){let x=o[m].geometryIndex,_=!1;if(u&&(this.getMatrixAt(m,Vt),this.getBoundingSphereAt(x,mr).applyMatrix4(Vt),_=!g.intersectsSphere(mr,i)),!_){let y=c[x];l[v]=y.start*s,h[v]=y.count,p[v]=m,v++}}d.needsUpdate=!0,this._multiDrawCount=v,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,a,n){this.onBeforeRender(e,null,r,a,n)}},Ft=class extends Ot{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},po=new T,mo=new T,Nc=new ke,Va=new Ea,is=new Rt,dl=new T,Oc=new T,nr=class extends it{constructor(e=new Je,t=new Ft){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)po.fromBufferAttribute(t,r-1),mo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=po.distanceTo(mo);e.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),is.copy(i.boundingSphere),is.applyMatrix4(r),is.radius+=a,e.ray.intersectsSphere(is)===!1)return;Nc.copy(r).invert(),Va.copy(e.ray).applyMatrix4(Nc);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){let u=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let p=u,g=d-1;p<g;p+=l){let v=h.getX(p),m=h.getX(p+1),f=rs(this,e,Va,o,v,m,p);f&&t.push(f)}if(this.isLineLoop){let p=h.getX(d-1),g=h.getX(u),v=rs(this,e,Va,o,p,g,d-1);v&&t.push(v)}}else{let u=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let p=u,g=d-1;p<g;p+=l){let v=rs(this,e,Va,o,p,p+1,p);v&&t.push(v)}if(this.isLineLoop){let p=rs(this,e,Va,o,d-1,u,d-1);p&&t.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function rs(e,t,i,r,a,n,s){let o=e.geometry.attributes.position;if(po.fromBufferAttribute(o,a),mo.fromBufferAttribute(o,n),i.distanceSqToSegment(po,mo,dl,Oc)>r)return;dl.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(dl);if(!(l<t.near||l>t.far))return{distance:l,point:Oc.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Fc=new T,Bc=new T,vi=class extends nr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Fc.fromBufferAttribute(t,r),Bc.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Fc.distanceTo(Bc);e.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$d=class extends nr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ro=class extends Ot{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zc=new ke,Hl=new Ea,as=new Rt,ns=new T,gh=class extends it{constructor(e=new Je,t=new Ro){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),as.copy(i.boundingSphere),as.applyMatrix4(r),as.radius+=a,e.ray.intersectsSphere(as)===!1)return;zc.copy(r).invert(),Hl.copy(e.ray).applyMatrix4(zc);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let d=c,p=u;d<p;d++){let g=l.getX(d);ns.fromBufferAttribute(h,g),Hc(ns,g,o,r,e,t,this)}}else{let c=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let d=c,p=u;d<p;d++)ns.fromBufferAttribute(h,d),Hc(ns,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Hc(e,t,i,r,a,n,s){let o=Hl.distanceSqToPoint(e);if(o<i){let l=new T;Hl.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var vh=class extends St{constructor(e,t,i,r,a=xt,n=xt,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function c(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(c)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(c))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Ug=class extends vh{constructor(e,t,i,r,a,n,s,o){super({},e,t,i,r,a,n,s,o),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Dg=class extends St{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=At,this.minFilter=At,this.generateMipmaps=!1,this.needsUpdate=!0}},Co=class extends St{constructor(e,t,i,r,a,n,s,o,l,h,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Ng=class extends Co{constructor(e,t,i,r,a,n){super(e,t,i,a,n),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=ii,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Og=class extends Co{constructor(e,t,i){super(void 0,e[0].width,e[0].height,t,i,ki),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Qd=class extends St{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_h=class extends St{constructor(e,t,i=Vi,r,a,n,s=At,o=At,l,h=_a,c=1){if(h!==_a&&h!==xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:c};super(u,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xh=class extends St{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ep=class tp extends Je{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],h=[],c=i/2,u=Math.PI/2*t,d=i,p=2*u+d,g=r*2+n,v=a+1,m=new T,f=new T;for(let x=0;x<=g;x++){let _=0,y=0,C=0,E=0;if(x<=r){let b=x/r,S=b*Math.PI/2;y=-c-t*Math.cos(S),C=t*Math.sin(S),E=-t*Math.cos(S),_=b*u}else if(x<=r+n){let b=(x-r)/n;y=-c+b*i,C=t,E=0,_=u+b*d}else{let b=(x-r-n)/r,S=b*Math.PI/2;y=c+t*Math.sin(S),C=t*Math.cos(S),E=t*Math.sin(S),_=u+d+b*u}let A=Math.max(0,Math.min(1,_/p)),P=0;x===0?P=.5/a:x===g&&(P=-.5/a);for(let b=0;b<=a;b++){let S=b/a,I=S*Math.PI*2,B=Math.sin(I),H=Math.cos(I);f.x=-C*H,f.y=y,f.z=C*B,o.push(f.x,f.y,f.z),m.set(-C*H,E,C*B),m.normalize(),l.push(m.x,m.y,m.z),h.push(S+P,A)}if(x>0){let b=(x-1)*v;for(let S=0;S<a;S++){let I=b+S,B=b+S+1,H=x*v+S,z=x*v+S+1;s.push(I,B,H),s.push(B,z,H)}}}this.setIndex(s),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tp(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},yh=class ip extends Je{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new T,c=new Q;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){let p=r+u/i*a;h.x=t*Math.cos(p),h.y=t*Math.sin(p),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=i;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ip(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Io=class rp extends Je{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],d=[],p=[],g=0,v=[],m=r/2,f=0;x(),s===!1&&(t>0&&_(!0),i>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(p,2));function x(){let y=new T,C=new T,E=0,A=(i-t)/r;for(let P=0;P<=n;P++){let b=[],S=P/n,I=S*(i-t)+t;for(let B=0;B<=a;B++){let H=B/a,z=H*l+o,J=Math.sin(z),G=Math.cos(z);C.x=I*J,C.y=-S*r+m,C.z=I*G,u.push(C.x,C.y,C.z),y.set(J,A,G).normalize(),d.push(y.x,y.y,y.z),p.push(H,1-S),b.push(g++)}v.push(b)}for(let P=0;P<a;P++)for(let b=0;b<n;b++){let S=v[b][P],I=v[b+1][P],B=v[b+1][P+1],H=v[b][P+1];(t>0||b!==0)&&(c.push(S,I,H),E+=3),(i>0||b!==n-1)&&(c.push(I,B,H),E+=3)}h.addGroup(f,E,0),f+=E}function _(y){let C=g,E=new Q,A=new T,P=0,b=y===!0?t:i,S=y===!0?1:-1;for(let B=1;B<=a;B++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),g++;let I=g;for(let B=0;B<=a;B++){let H=B/a*l+o,z=Math.cos(H),J=Math.sin(H);A.x=b*J,A.y=m*S,A.z=b*z,u.push(A.x,A.y,A.z),d.push(0,S,0),E.x=z*.5+.5,E.y=J*.5*S+.5,p.push(E.x,E.y),g++}for(let B=0;B<a;B++){let H=C+B,z=I+B;y===!0?c.push(z,z+1,H):c.push(z+1,z,H),P+=3}h.addGroup(f,P,y===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rp(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Po=class ap extends Io{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new ap(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ra=class np extends Je{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),h(r),c(),this.setAttribute("position",new Se(n,3)),this.setAttribute("normal",new Se(n.slice(),3)),this.setAttribute("uv",new Se(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new T,y=new T,C=new T;for(let E=0;E<i.length;E+=3)p(i[E+0],_),p(i[E+1],y),p(i[E+2],C),l(_,y,C,x)}function l(x,_,y,C){let E=C+1,A=[];for(let P=0;P<=E;P++){A[P]=[];let b=x.clone().lerp(y,P/E),S=_.clone().lerp(y,P/E),I=E-P;for(let B=0;B<=I;B++)B===0&&P===E?A[P][B]=b:A[P][B]=b.clone().lerp(S,B/I)}for(let P=0;P<E;P++)for(let b=0;b<2*(E-P)-1;b++){let S=Math.floor(b/2);b%2===0?(d(A[P][S+1]),d(A[P+1][S]),d(A[P][S])):(d(A[P][S+1]),d(A[P+1][S+1]),d(A[P+1][S]))}}function h(x){let _=new T;for(let y=0;y<n.length;y+=3)_.x=n[y+0],_.y=n[y+1],_.z=n[y+2],_.normalize().multiplyScalar(x),n[y+0]=_.x,n[y+1]=_.y,n[y+2]=_.z}function c(){let x=new T;for(let _=0;_<n.length;_+=3){x.x=n[_+0],x.y=n[_+1],x.z=n[_+2];let y=m(x)/2/Math.PI+.5,C=f(x)/Math.PI+.5;s.push(y,1-C)}g(),u()}function u(){for(let x=0;x<s.length;x+=6){let _=s[x+0],y=s[x+2],C=s[x+4],E=Math.max(_,y,C),A=Math.min(_,y,C);E>.9&&A<.1&&(_<.2&&(s[x+0]+=1),y<.2&&(s[x+2]+=1),C<.2&&(s[x+4]+=1))}}function d(x){n.push(x.x,x.y,x.z)}function p(x,_){let y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let x=new T,_=new T,y=new T,C=new T,E=new Q,A=new Q,P=new Q;for(let b=0,S=0;b<n.length;b+=9,S+=6){x.set(n[b+0],n[b+1],n[b+2]),_.set(n[b+3],n[b+4],n[b+5]),y.set(n[b+6],n[b+7],n[b+8]),E.set(s[S+0],s[S+1]),A.set(s[S+2],s[S+3]),P.set(s[S+4],s[S+5]),C.copy(x).add(_).add(y).divideScalar(3);let I=m(C);v(E,S+0,x,I),v(A,S+2,_,I),v(P,S+4,y,I)}}function v(x,_,y,C){C<0&&x.x===1&&(s[_]=x.x-1),y.x===0&&y.z===0&&(s[_]=C/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new np(t.vertices,t.indices,t.radius,t.details)}},Mh=class sp extends Ra{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new sp(t.radius,t.detail)}},ss=new T,os=new T,pl=new T,ls=new er,Sh=class extends Je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Lr*t),a=e.getIndex(),n=e.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),c={},u=[];for(let d=0;d<s;d+=3){a?(o[0]=a.getX(d),o[1]=a.getX(d+1),o[2]=a.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:p,b:g,c:v}=ls;if(p.fromBufferAttribute(n,o[0]),g.fromBufferAttribute(n,o[1]),v.fromBufferAttribute(n,o[2]),ls.getNormal(pl),h[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let m=0;m<3;m++){let f=(m+1)%3,x=h[m],_=h[f],y=ls[l[m]],C=ls[l[f]],E=`${x}_${_}`,A=`${_}_${x}`;A in c&&c[A]?(pl.dot(c[A].normal)<=r&&(u.push(y.x,y.y,y.z),u.push(C.x,C.y,C.z)),c[A]=null):E in c||(c[E]={index0:o[m],index1:o[f],normal:pl.clone()})}}for(let d in c)if(c[d]){let{index0:p,index1:g}=c[d];ss.fromBufferAttribute(n,p),os.fromBufferAttribute(n,g),u.push(ss.x,ss.y,ss.z),u.push(os.x,os.y,os.z)}this.setAttribute("position",new Se(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},_i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(n-h)/c;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new Q:new T);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new T,r=[],a=[],n=[],s=new T,o=new ke;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new T)}a[0]=new T,n[0]=new T;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(Fe(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,p))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(Fe(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Lo=class extends _i{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new Q){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},op=class extends Lo{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function bh(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let d=(s-n)/h-(o-n)/(h+c)+(o-s)/c,p=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,p*=c,a(s,o,d,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var hs=new T,ml=new bh,fl=new bh,gl=new bh,wh=class extends _i{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new T){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(hs.subVectors(r[0],r[1]).add(r[0]),l=hs);let c=r[s%a],u=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(hs.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=hs),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(c),d),g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),ml.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,p,g,v),fl.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,p,g,v),gl.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,p,g,v)}else this.curveType==="catmullrom"&&(ml.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),fl.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),gl.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(ml.calc(o),fl.calc(o),gl.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new T().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kc(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function Fg(e,t){let i=1-e;return i*i*t}function Bg(e,t){return 2*(1-e)*e*t}function zg(e,t){return e*e*t}function Qa(e,t,i,r){return Fg(e,t)+Bg(e,i)+zg(e,r)}function Hg(e,t){let i=1-e;return i*i*i*t}function kg(e,t){let i=1-e;return 3*i*i*e*t}function Vg(e,t){return 3*(1-e)*e*e*t}function Gg(e,t){return e*e*e*t}function en(e,t,i,r,a){return Hg(e,t)+kg(e,i)+Vg(e,r)+Gg(e,a)}var Eh=class extends _i{constructor(e=new Q,t=new Q,i=new Q,r=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Q){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(en(e,r.x,a.x,n.x,s.x),en(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Th=class extends _i{constructor(e=new T,t=new T,i=new T,r=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new T){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(en(e,r.x,a.x,n.x,s.x),en(e,r.y,a.y,n.y,s.y),en(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ah=class extends _i{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lp=class extends _i{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rh=class extends _i{constructor(e=new Q,t=new Q,i=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Q){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Qa(e,r.x,a.x,n.x),Qa(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ch=class extends _i{constructor(e=new T,t=new T,i=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new T){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Qa(e,r.x,a.x,n.x),Qa(e,r.y,a.y,n.y),Qa(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ih=class extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(kc(s,o.x,l.x,h.x,c.x),kc(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Q().fromArray(r))}return this}},fo=Object.freeze({__proto__:null,ArcCurve:op,CatmullRomCurve3:wh,CubicBezierCurve:Eh,CubicBezierCurve3:Th,EllipseCurve:Lo,LineCurve:Ah,LineCurve3:lp,QuadraticBezierCurve:Rh,QuadraticBezierCurve3:Ch,SplineCurve:Ih}),hp=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new fo[r.type]().fromJSON(r))}return this}},un=class extends hp{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ah(this.currentPoint.clone(),new Q(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Rh(this.currentPoint.clone(),new Q(e,t),new Q(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Eh(this.currentPoint.clone(),new Q(e,t),new Q(i,r),new Q(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ih(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new Lo(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ir=class extends un{constructor(e){super(e),this.uuid=Kt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new un().fromJSON(r))}return this}};function Wg(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=cp(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(r&&(n=Jg(e,t,n,i)),e.length>80*i){o=1/0,l=1/0;let c=-1/0,u=-1/0;for(let d=i;d<a;d+=i){let p=e[d],g=e[d+1];p<o&&(o=p),g<l&&(l=g),p>c&&(c=p),g>u&&(u=g)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return dn(n,s,i,o,l,h,0),s}function cp(e,t,i,r,a){let n;if(a===s0(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=Vc(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=Vc(s/r|0,e[s],e[s+1],n);return n&&wa(n,n.next)&&(mn(n),n=n.next),n}function Nr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(wa(i,i.next)||pt(i.prev,i,i.next)===0)){if(mn(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function dn(e,t,i,r,a,n,s){if(!e)return;!s&&n&&e0(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(n?jg(e,r,a,n):Xg(e)){t.push(l.i,e.i,h.i),mn(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=qg(Nr(e),t),dn(e,t,i,r,a,n,2)):s===2&&Yg(e,t,i,r,a,n):dn(Nr(e),t,i,r,a,n,1);break}}}function Xg(e){let t=e.prev,i=e,r=e.next;if(pt(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=Math.min(a,n,s),u=Math.min(o,l,h),d=Math.max(a,n,s),p=Math.max(o,l,h),g=r.next;for(;g!==t;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=p&&Xa(a,o,n,l,s,h,g.x,g.y)&&pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jg(e,t,i,r){let a=e.prev,n=e,s=e.next;if(pt(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,u=n.y,d=s.y,p=Math.min(o,l,h),g=Math.min(c,u,d),v=Math.max(o,l,h),m=Math.max(c,u,d),f=kl(p,g,t,i,r),x=kl(v,m,t,i,r),_=e.prevZ,y=e.nextZ;for(;_&&_.z>=f&&y&&y.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==a&&_!==s&&Xa(o,c,l,u,h,d,_.x,_.y)&&pt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==a&&y!==s&&Xa(o,c,l,u,h,d,y.x,y.y)&&pt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==a&&_!==s&&Xa(o,c,l,u,h,d,_.x,_.y)&&pt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==a&&y!==s&&Xa(o,c,l,u,h,d,y.x,y.y)&&pt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function qg(e,t){let i=e;do{let r=i.prev,a=i.next.next;!wa(r,a)&&dp(r,i,i.next,a)&&pn(r,a)&&pn(a,r)&&(t.push(r.i,i.i,a.i),mn(i),mn(i.next),i=e=a),i=i.next}while(i!==e);return Nr(i)}function Yg(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&r0(s,o)){let l=pp(s,o);s=Nr(s,s.next),l=Nr(l,l.next),dn(s,t,i,r,a,n,0),dn(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Jg(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=cp(e,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(i0(h))}a.sort(Zg);for(let n=0;n<a.length;n++)i=Kg(a[n],i);return i}function Zg(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function Kg(e,t){let i=$g(e,t);if(!i)return t;let r=pp(i,e);return Nr(r,r.next),Nr(i,i.next)}function $g(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(wa(e,i))return i;do{if(wa(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let u=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(u<=r&&u>n&&(n=u,s=i.x<i.next.x?i:i.next,u===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&up(a<h?r:n,a,l,h,a<h?n:r,a,i.x,i.y)){let u=Math.abs(a-i.y)/(r-i.x);pn(i,e)&&(u<c||u===c&&(i.x>s.x||i.x===s.x&&Qg(s,i)))&&(s=i,c=u)}i=i.next}while(i!==o);return s}function Qg(e,t){return pt(e.prev,e,t.prev)<0&&pt(t.next,e,e.next)<0}function e0(e,t,i,r){let a=e;do a.z===0&&(a.z=kl(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,t0(a)}function t0(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let h=0;h<i&&(o++,s=s.nextZ,!!s);h++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function kl(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function i0(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function up(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Xa(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&up(e,t,i,r,a,n,s,o)}function r0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!a0(e,t)&&(pn(e,t)&&pn(t,e)&&n0(e,t)&&(pt(e.prev,e,t.prev)||pt(e,t.prev,t))||wa(e,t)&&pt(e.prev,e,e.next)>0&&pt(t.prev,t,t.next)>0)}function pt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function wa(e,t){return e.x===t.x&&e.y===t.y}function dp(e,t,i,r){let a=us(pt(e,t,i)),n=us(pt(e,t,r)),s=us(pt(i,r,e)),o=us(pt(i,r,t));return!!(a!==n&&s!==o||a===0&&cs(e,i,t)||n===0&&cs(e,r,t)||s===0&&cs(i,e,r)||o===0&&cs(i,t,r))}function cs(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function us(e){return e>0?1:e<0?-1:0}function a0(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&dp(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function pn(e,t){return pt(e.prev,e,e.next)<0?pt(e,t,e.next)>=0&&pt(e,e.prev,t)>=0:pt(e,t,e.prev)<0||pt(e,e.next,t)<0}function n0(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function pp(e,t){let i=Vl(e.i,e.x,e.y),r=Vl(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Vc(e,t,i,r){let a=Vl(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function mn(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Vl(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s0(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var o0=class{static triangulate(e,t,i=2){return Wg(e,t,i)}},Oi=class mp{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return mp.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Gc(t),Wc(r,t);let s=t.length;i.forEach(Gc);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,Wc(r,i[l]);let o=o0.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Gc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Wc(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var Ph=class fp extends Je{constructor(t=new ir([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new Se(a,3)),this.setAttribute("uv",new Se(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:p-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,f=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:l0,_,y=!1,C,E,A,P;f&&(_=f.getSpacedPoints(c),y=!0,d=!1,C=f.computeFrenetFrames(c,!1),E=new T,A=new T,P=new T),d||(m=0,p=0,g=0,v=0);let b=o.extractPoints(h),S=b.shape,I=b.holes;if(!Oi.isClockWise(S)){S=S.reverse();for(let Y=0,$=I.length;Y<$;Y++){let ie=I[Y];Oi.isClockWise(ie)&&(I[Y]=ie.reverse())}}function B(Y){let $=10000000000000001e-36,ie=Y[0];for(let q=1;q<=Y.length;q++){let pe=q%Y.length,ne=Y[pe],oe=ne.x-ie.x,Ge=ne.y-ie.y,qe=oe*oe+Ge*Ge,We=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(ie.x),Math.abs(ie.y)),R=$*We*We;if(qe<=R){Y.splice(pe,1),q--;continue}ie=ne}}B(S),I.forEach(B);let H=I.length,z=S;for(let Y=0;Y<H;Y++){let $=I[Y];S=S.concat($)}function J(Y,$,ie){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector($,ie)}let G=S.length;function ee(Y,$,ie){let q,pe,ne,oe=Y.x-$.x,Ge=Y.y-$.y,qe=ie.x-Y.x,We=ie.y-Y.y,R=oe*oe+Ge*Ge,M=oe*We-Ge*qe;if(Math.abs(M)>Number.EPSILON){let N=Math.sqrt(R),j=Math.sqrt(qe*qe+We*We),Z=$.x-Ge/N,W=$.y+oe/N,be=ie.x-We/j,ce=ie.y+qe/j,Te=((be-Z)*We-(ce-W)*qe)/(oe*We-Ge*qe);q=Z+oe*Te-Y.x,pe=W+Ge*Te-Y.y;let Ce=q*q+pe*pe;if(Ce<=2)return new Q(q,pe);ne=Math.sqrt(Ce/2)}else{let N=!1;oe>Number.EPSILON?qe>Number.EPSILON&&(N=!0):oe<-Number.EPSILON?qe<-Number.EPSILON&&(N=!0):Math.sign(Ge)===Math.sign(We)&&(N=!0),N?(q=-Ge,pe=oe,ne=Math.sqrt(R)):(q=oe,pe=Ge,ne=Math.sqrt(R/2))}return new Q(q/ne,pe/ne)}let F=[];for(let Y=0,$=z.length,ie=$-1,q=Y+1;Y<$;Y++,ie++,q++)ie===$&&(ie=0),q===$&&(q=0),F[Y]=ee(z[Y],z[ie],z[q]);let te=[],le,Ue=F.concat();for(let Y=0,$=H;Y<$;Y++){let ie=I[Y];le=[];for(let q=0,pe=ie.length,ne=pe-1,oe=q+1;q<pe;q++,ne++,oe++)ne===pe&&(ne=0),oe===pe&&(oe=0),le[q]=ee(ie[q],ie[ne],ie[oe]);te.push(le),Ue=Ue.concat(le)}let De;if(m===0)De=Oi.triangulateShape(z,I);else{let Y=[],$=[];for(let ie=0;ie<m;ie++){let q=ie/m,pe=p*Math.cos(q*Math.PI/2),ne=g*Math.sin(q*Math.PI/2)+v;for(let oe=0,Ge=z.length;oe<Ge;oe++){let qe=J(z[oe],F[oe],ne);xe(qe.x,qe.y,-pe),q===0&&Y.push(qe)}for(let oe=0,Ge=H;oe<Ge;oe++){let qe=I[oe];le=te[oe];let We=[];for(let R=0,M=qe.length;R<M;R++){let N=J(qe[R],le[R],ne);xe(N.x,N.y,-pe),q===0&&We.push(N)}q===0&&$.push(We)}}De=Oi.triangulateShape(Y,$)}let $e=De.length,Ve=g+v;for(let Y=0;Y<G;Y++){let $=d?J(S[Y],Ue[Y],Ve):S[Y];y?(A.copy(C.normals[0]).multiplyScalar($.x),E.copy(C.binormals[0]).multiplyScalar($.y),P.copy(_[0]).add(A).add(E),xe(P.x,P.y,P.z)):xe($.x,$.y,0)}for(let Y=1;Y<=c;Y++)for(let $=0;$<G;$++){let ie=d?J(S[$],Ue[$],Ve):S[$];y?(A.copy(C.normals[Y]).multiplyScalar(ie.x),E.copy(C.binormals[Y]).multiplyScalar(ie.y),P.copy(_[Y]).add(A).add(E),xe(P.x,P.y,P.z)):xe(ie.x,ie.y,u/c*Y)}for(let Y=m-1;Y>=0;Y--){let $=Y/m,ie=p*Math.cos($*Math.PI/2),q=g*Math.sin($*Math.PI/2)+v;for(let pe=0,ne=z.length;pe<ne;pe++){let oe=J(z[pe],F[pe],q);xe(oe.x,oe.y,u+ie)}for(let pe=0,ne=I.length;pe<ne;pe++){let oe=I[pe];le=te[pe];for(let Ge=0,qe=oe.length;Ge<qe;Ge++){let We=J(oe[Ge],le[Ge],q);y?xe(We.x,We.y+_[c-1].y,_[c-1].x+ie):xe(We.x,We.y,u+ie)}}}X(),ue();function X(){let Y=a.length/3;if(d){let $=0,ie=G*$;for(let q=0;q<$e;q++){let pe=De[q];Le(pe[2]+ie,pe[1]+ie,pe[0]+ie)}$=c+m*2,ie=G*$;for(let q=0;q<$e;q++){let pe=De[q];Le(pe[0]+ie,pe[1]+ie,pe[2]+ie)}}else{for(let $=0;$<$e;$++){let ie=De[$];Le(ie[2],ie[1],ie[0])}for(let $=0;$<$e;$++){let ie=De[$];Le(ie[0]+G*c,ie[1]+G*c,ie[2]+G*c)}}r.addGroup(Y,a.length/3-Y,0)}function ue(){let Y=a.length/3,$=0;he(z,$),$+=z.length;for(let ie=0,q=I.length;ie<q;ie++){let pe=I[ie];he(pe,$),$+=pe.length}r.addGroup(Y,a.length/3-Y,1)}function he(Y,$){let ie=Y.length;for(;--ie>=0;){let q=ie,pe=ie-1;pe<0&&(pe=Y.length-1);for(let ne=0,oe=c+m*2;ne<oe;ne++){let Ge=G*ne,qe=G*(ne+1),We=$+q+Ge,R=$+pe+Ge,M=$+pe+qe,N=$+q+qe;Me(We,R,M,N)}}}function xe(Y,$,ie){l.push(Y),l.push($),l.push(ie)}function Le(Y,$,ie){Ze(Y),Ze($),Ze(ie);let q=a.length/3,pe=x.generateTopUV(r,a,q-3,q-2,q-1);L(pe[0]),L(pe[1]),L(pe[2])}function Me(Y,$,ie,q){Ze(Y),Ze($),Ze(q),Ze($),Ze(ie),Ze(q);let pe=a.length/3,ne=x.generateSideWallUV(r,a,pe-6,pe-3,pe-2,pe-1);L(ne[0]),L(ne[1]),L(ne[3]),L(ne[1]),L(ne[2]),L(ne[3])}function Ze(Y){a.push(l[Y*3+0]),a.push(l[Y*3+1]),a.push(l[Y*3+2])}function L(Y){n.push(Y.x),n.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return h0(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new fo[a.type]().fromJSON(a)),new fp(r,t.options)}},l0={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new Q(n,s),new Q(o,l),new Q(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],u=t[r*3+2],d=t[a*3],p=t[a*3+1],g=t[a*3+2],v=t[n*3],m=t[n*3+1],f=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new Q(s,1-l),new Q(h,1-u),new Q(d,1-g),new Q(v,1-f)]:[new Q(o,1-l),new Q(c,1-u),new Q(p,1-g),new Q(m,1-f)]}};function h0(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var Lh=class gp extends Ra{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new gp(t.radius,t.detail)}},Uh=class vp extends Je{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=Fe(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/i,u=new T,d=new Q,p=new T,g=new T,v=new T,m=0,f=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let x=0;x<=i;x++){let _=r+x*c*a,y=Math.sin(_),C=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*y,u.y=t[E].y,u.z=t[E].x*C,s.push(u.x,u.y,u.z),d.x=x/i,d.y=E/(t.length-1),o.push(d.x,d.y);let A=l[3*E+0]*y,P=l[3*E+1],b=l[3*E+0]*C;h.push(A,P,b)}}for(let x=0;x<i;x++)for(let _=0;_<t.length-1;_++){let y=_+x*t.length,C=y,E=y+t.length,A=y+t.length+1,P=y+1;n.push(C,E,P),n.push(A,P,E)}this.setIndex(n),this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",new Se(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vp(t.points,t.segments,t.phiStart,t.phiLength)}},Uo=class _p extends Ra{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new _p(t.radius,t.detail)}},En=class xp extends Je{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,u=t/o,d=i/l,p=[],g=[],v=[],m=[];for(let f=0;f<c;f++){let x=f*d-s;for(let _=0;_<h;_++){let y=_*u-n;g.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let _=x+h*f,y=x+h*(f+1),C=x+1+h*(f+1),E=x+1+h*f;p.push(_,y,E),p.push(y,C,E)}this.setIndex(p),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xp(t.width,t.height,t.widthSegments,t.heightSegments)}},Dh=class yp extends Je{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],c=[],u=t,d=(i-t)/a,p=new T,g=new Q;for(let v=0;v<=a;v++){for(let m=0;m<=r;m++){let f=n+m/r*s;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/i+1)/2,g.y=(p.y/i+1)/2,c.push(g.x,g.y)}u+=d}for(let v=0;v<a;v++){let m=v*(r+1);for(let f=0;f<r;f++){let x=f+m,_=x,y=x+r+1,C=x+r+2,E=x+1;o.push(_,y,E),o.push(y,C,E)}}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yp(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Mp=class Sp extends Je{constructor(t=new ir([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(n,3)),this.setAttribute("uv",new Se(s,2));function h(c){let u=a.length/3,d=c.extractPoints(i),p=d.shape,g=d.holes;Oi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let x=g[m];Oi.isClockWise(x)===!0&&(g[m]=x.reverse())}let v=Oi.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let x=g[m];p=p.concat(x)}for(let m=0,f=p.length;m<f;m++){let x=p[m];a.push(x.x,x.y,0),n.push(0,0,1),s.push(x.x,x.y)}for(let m=0,f=v.length;m<f;m++){let x=v[m],_=x[0]+u,y=x[1]+u,C=x[2]+u;r.push(_,y,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return c0(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new Sp(r,t.curveSegments)}};function c0(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var Do=class bp extends Je{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new T,d=new T,p=[],g=[],v=[],m=[];for(let f=0;f<=r;f++){let x=[],_=f/r,y=0;f===0&&s===0?y=.5/i:f===r&&l===Math.PI&&(y=-.5/i);for(let C=0;C<=i;C++){let E=C/i;u.x=-t*Math.cos(a+E*n)*Math.sin(s+_*o),u.y=t*Math.cos(s+_*o),u.z=t*Math.sin(a+E*n)*Math.sin(s+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+y,1-_),x.push(h++)}c.push(x)}for(let f=0;f<r;f++)for(let x=0;x<i;x++){let _=c[f][x+1],y=c[f][x],C=c[f+1][x],E=c[f+1][x+1];(f!==0||s>0)&&p.push(_,y,E),(f!==r-1||l<Math.PI)&&p.push(y,C,E)}this.setIndex(p),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bp(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wp=class Ep extends Ra{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Ep(t.radius,t.detail)}},Nh=class Tp extends Je{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n},r=Math.floor(r),a=Math.floor(a);let s=[],o=[],l=[],h=[],c=new T,u=new T,d=new T;for(let p=0;p<=r;p++)for(let g=0;g<=a;g++){let v=g/a*n,m=p/r*Math.PI*2;u.x=(t+i*Math.cos(m))*Math.cos(v),u.y=(t+i*Math.cos(m))*Math.sin(v),u.z=i*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/a),h.push(p/r)}for(let p=1;p<=r;p++)for(let g=1;g<=a;g++){let v=(a+1)*p+g-1,m=(a+1)*(p-1)+g-1,f=(a+1)*(p-1)+g,x=(a+1)*p+g;s.push(v,m,x),s.push(m,f,x)}this.setIndex(s),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tp(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Oh=class Ap extends Je{constructor(t=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],c=[],u=new T,d=new T,p=new T,g=new T,v=new T,m=new T,f=new T;for(let _=0;_<=r;++_){let y=_/r*n*Math.PI*2;x(y,n,s,t,p),x(y+.01,n,s,t,g),m.subVectors(g,p),f.addVectors(g,p),v.crossVectors(m,f),f.crossVectors(v,m),v.normalize(),f.normalize();for(let C=0;C<=a;++C){let E=C/a*Math.PI*2,A=-i*Math.cos(E),P=i*Math.sin(E);u.x=p.x+(A*f.x+P*v.x),u.y=p.y+(A*f.y+P*v.y),u.z=p.z+(A*f.z+P*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),c.push(_/r),c.push(C/a)}}for(let _=1;_<=r;_++)for(let y=1;y<=a;y++){let C=(a+1)*(_-1)+(y-1),E=(a+1)*_+(y-1),A=(a+1)*_+y,P=(a+1)*(_-1)+y;o.push(C,E,P),o.push(E,A,P)}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(c,2));function x(_,y,C,E,A){let P=Math.cos(_),b=Math.sin(_),S=C/y*_,I=Math.cos(S);A.x=E*(2+I)*.5*P,A.y=E*(2+I)*b*.5,A.z=E*Math.sin(S)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ap(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Fh=class Rp extends Je{constructor(t=new Ch(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new T,l=new T,h=new Q,c=new T,u=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(p,2));function v(){for(let _=0;_<i;_++)m(_);m(n===!1?i:0),x(),f()}function m(_){c=t.getPointAt(_/i,c);let y=s.normals[_],C=s.binormals[_];for(let E=0;E<=a;E++){let A=E/a*Math.PI*2,P=Math.sin(A),b=-Math.cos(A);l.x=b*y.x+P*C.x,l.y=b*y.y+P*C.y,l.z=b*y.z+P*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let _=1;_<=i;_++)for(let y=1;y<=a;y++){let C=(a+1)*(_-1)+(y-1),E=(a+1)*_+(y-1),A=(a+1)*_+y,P=(a+1)*(_-1)+y;g.push(C,E,P),g.push(E,A,P)}}function x(){for(let _=0;_<=i;_++)for(let y=0;y<=a;y++)h.x=_/i,h.y=y/a,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Rp(new fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Cp=class extends Je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new T,a=new T;if(e.index!==null){let n=e.attributes.position,s=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let c=o[l],u=c.start,d=c.count;for(let p=u,g=u+d;p<g;p+=3)for(let v=0;v<3;v++){let m=s.getX(p+v),f=s.getX(p+(v+1)%3);r.fromBufferAttribute(n,m),a.fromBufferAttribute(n,f),Xc(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let n=e.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let h=3*s+l,c=3*s+(l+1)%3;r.fromBufferAttribute(n,h),a.fromBufferAttribute(n,c),Xc(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Se(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Xc(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var jc=Object.freeze({__proto__:null,BoxGeometry:Ta,CapsuleGeometry:ep,CircleGeometry:yh,ConeGeometry:Po,CylinderGeometry:Io,DodecahedronGeometry:Mh,EdgesGeometry:Sh,ExtrudeGeometry:Ph,IcosahedronGeometry:Lh,LatheGeometry:Uh,OctahedronGeometry:Uo,PlaneGeometry:En,PolyhedronGeometry:Ra,RingGeometry:Dh,ShapeGeometry:Mp,SphereGeometry:Do,TetrahedronGeometry:wp,TorusGeometry:Nh,TorusKnotGeometry:Oh,TubeGeometry:Fh,WireframeGeometry:Cp}),Ip=class extends Ot{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new _e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Pp=class extends ai{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},No=class extends Ot{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Lp=class extends No{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Up=class extends Ot{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _e(16777215),this.specular=new _e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=xn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dp=class extends Ot{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new _e(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Np=class extends Ot{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Bh=class extends Ot{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=xn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zh=class extends Ot{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hh=class extends Ot{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Op=class extends Ot{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new _e(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fp=class extends Ft{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ir(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Bp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function zp(e){function t(a,n){return e[a]-e[n]}let i=e.length,r=new Array(i);for(let a=0;a!==i;++a)r[a]=a;return r.sort(t),r}function Gl(e,t,i){let r=e.length,a=new e.constructor(r);for(let n=0,s=0;s!==r;++n){let o=i[n]*t;for(let l=0;l!==t;++l)a[s++]=e[o+l]}return a}function kh(e,t,i,r){let a=1,n=e[0];for(;n!==void 0&&n[r]===void 0;)n=e[a++];if(n===void 0)return;let s=n[r];if(s!==void 0)if(Array.isArray(s))do s=n[r],s!==void 0&&(t.push(n.time),i.push(...s)),n=e[a++];while(n!==void 0);else if(s.toArray!==void 0)do s=n[r],s!==void 0&&(t.push(n.time),s.toArray(i,i.length)),n=e[a++];while(n!==void 0);else do s=n[r],s!==void 0&&(t.push(n.time),i.push(s)),n=e[a++];while(n!==void 0)}function u0(e,t,i,r,a=30){let n=e.clone();n.name=t;let s=[];for(let l=0;l<n.tracks.length;++l){let h=n.tracks[l],c=h.getValueSize(),u=[],d=[];for(let p=0;p<h.times.length;++p){let g=h.times[p]*a;if(!(g<i||g>=r)){u.push(h.times[p]);for(let v=0;v<c;++v)d.push(h.values[p*c+v])}}u.length!==0&&(h.times=Ir(u,h.times.constructor),h.values=Ir(d,h.values.constructor),s.push(h))}n.tracks=s;let o=1/0;for(let l=0;l<n.tracks.length;++l)o>n.tracks[l].times[0]&&(o=n.tracks[l].times[0]);for(let l=0;l<n.tracks.length;++l)n.tracks[l].shift(-1*o);return n.resetDuration(),n}function d0(e,t=0,i=e,r=30){r<=0&&(r=30);let a=i.tracks.length,n=t/r;for(let s=0;s<a;++s){let o=i.tracks[s],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let h=e.tracks.find(function(f){return f.name===o.name&&f.ValueTypeName===l});if(h===void 0)continue;let c=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=u/3);let d=0,p=h.getValueSize();h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let g=o.times.length-1,v;if(n<=o.times[0]){let f=c,x=u-c;v=o.values.slice(f,x)}else if(n>=o.times[g]){let f=g*u+c,x=f+u-c;v=o.values.slice(f,x)}else{let f=o.createInterpolant(),x=c,_=u-c;f.evaluate(n),v=f.resultBuffer.slice(x,_)}l==="quaternion"&&new Xt().fromArray(v).normalize().conjugate().toArray(v);let m=h.times.length;for(let f=0;f<m;++f){let x=f*p+d;if(l==="quaternion")Xt.multiplyQuaternionsFlat(h.values,x,v,0,h.values,x);else{let _=p-d*2;for(let y=0;y<_;++y)h.values[x+y]-=v[y]}}}return e.blendMode=nh,e}var p0=class{static convertArray(e,t){return Ir(e,t)}static isTypedArray(e){return Bp(e)}static getKeyframeOrder(e){return zp(e)}static sortedArray(e,t,i){return Gl(e,t,i)}static flattenJSON(e,t,i,r){kh(e,t,i,r)}static subclip(e,t,i,r,a=30){return u0(e,t,i,r,a)}static makeClipAdditive(e,t=0,i=e,r=30){return d0(e,t,i,r)}},Tn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];e:{t:{let n;i:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break t}n=t.length;break i}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break t}n=i,i=0;break i}break e}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hp=class extends Tn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ar,endingEnd:Ar}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Rr:a=e,s=2*t-i;break;case sn:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Rr:n=e,o=2*i-t;break;case sn:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),g=p*p,v=g*p,m=-u*v+2*u*g-u*p,f=(1+u)*v+(-1.5-2*u)*g+(-.5+u)*p+1,x=(-1-d)*v+(1.5+d)*g+.5*p,_=d*v-d*g;for(let y=0;y!==s;++y)a[y]=m*n[h+y]+f*n[l+y]+x*n[o+y]+_*n[c+y];return a}},Vh=class extends Tn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},kp=class extends Tn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ir(t,this.TimeBufferType),this.values=Ir(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ir(e.times,Array),values:Ir(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new kp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case nn:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case Ss:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nn;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return Ss}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&Bp(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ss,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let g=t[c+p];if(g!==t[u+p]||g!==t[d+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=uo;var Br=class extends ni{constructor(e,t,i){super(e,t,i)}};Br.prototype.ValueTypeName="bool";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=nn;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Gh=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};Gh.prototype.ValueTypeName="color";var fn=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};fn.prototype.ValueTypeName="number";var Vp=class extends Tn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)Xt.slerpFlat(a,0,n,l-s,n,l,o);return a}},An=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Vp(this.times,this.values,this.getValueSize(),e)}};An.prototype.ValueTypeName="quaternion";An.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends ni{constructor(e,t,i){super(e,t,i)}};zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=nn;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var gn=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};gn.prototype.ValueTypeName="vector";var vn=class{constructor(e="",t=-1,i=[],r=wo){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Kt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let n=0,s=i.length;n!==s;++n)t.push(f0(i[n]).scale(r));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,n=i.length;a!==n;++a)t.push(ni.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let a=t.length,n=[];for(let s=0;s<a;s++){let o=[],l=[];o.push((s+a-1)%a,s,(s+1)%a),l.push(0,1,0);let h=zp(o);o=Gl(o,1,h),l=Gl(l,1,h),!r&&o[0]===0&&(o.push(a),l.push(l[0])),n.push(new fn(".morphTargetInfluences["+t[s].name+"]",o,l).scale(1/i))}return new this(e,-1,n)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},a=/^([\w-]*?)([\d]+)$/;for(let s=0,o=e.length;s<o;s++){let l=e[s],h=l.name.match(a);if(h&&h.length>1){let c=h[1],u=r[c];u||(r[c]=u=[]),u.push(l)}}let n=[];for(let s in r)n.push(this.CreateFromMorphTargetSequence(s,r[s],t,i));return n}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,c,u,d,p){if(u.length!==0){let g=[],v=[];kh(u,g,v,d),g.length!==0&&p.push(new h(c,g,v))}},r=[],a=e.name||"default",n=e.fps||30,s=e.blendMode,o=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let c=l[h].keys;if(!(!c||c.length===0))if(c[0].morphTargets){let u={},d;for(d=0;d<c.length;d++)if(c[d].morphTargets)for(let p=0;p<c[d].morphTargets.length;p++)u[c[d].morphTargets[p]]=-1;for(let p in u){let g=[],v=[];for(let m=0;m!==c[d].morphTargets.length;++m){let f=c[d];g.push(f.time),v.push(f.morphTarget===p?1:0)}r.push(new fn(".morphTargetInfluence["+p+"]",g,v))}o=u.length*n}else{let u=".bones["+t[h].name+"]";i(gn,u+".position",c,"pos",r),i(An,u+".quaternion",c,"rot",r),i(gn,u+".scale",c,"scl",r)}}return r.length===0?null:new this(a,o,r,s)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function m0(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fn;case"vector":case"vector2":case"vector3":case"vector4":return gn;case"color":return Gh;case"quaternion":return An;case"bool":case"boolean":return Br;case"string":return zr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function f0(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=m0(e.type);if(e.times===void 0){let i=[],r=[];kh(e.keys,i,r,"value"),e.times=i,e.values=r}return t.parse!==void 0?t.parse(e):new t(e.name,e.times,e.values,e.interpolation)}var Ei={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},Wh=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],p=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gp=new Wh,jt=class{constructor(e){this.manager=e!==void 0?e:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};jt.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},g0=class extends Error{constructor(e,t){super(e),this.response=t}},Gi=class extends jt{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Ei.get(`file:${e}`);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:i,onError:r});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:i,onError:r});let n=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),s=this.mimeType,o=this.responseType;fetch(n).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ui[e],c=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,g=0,v=new ReadableStream({start(m){f();function f(){c.read().then(({done:x,value:_})=>{if(x)m.close();else{g+=_.byteLength;let y=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:d});for(let C=0,E=h.length;C<E;C++){let A=h[C];A.onProgress&&A.onProgress(y)}m.enqueue(_),f()}},x=>{m.error(x)})}}});return new Response(v)}else throw new g0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,s));case"json":return l.json();default:if(s==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(s),c=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(c);return l.arrayBuffer().then(d=>u.decode(d))}}}).then(l=>{Ei.add(`file:${e}`,l);let h=Ui[e];delete Ui[e];for(let c=0,u=h.length;c<u;c++){let d=h[c];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ui[e];for(let c=0,u=h.length;c<u;c++){let d=h[c];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},v0=class extends jt{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Gi(this.manager);n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):console.error(o),a.manager.itemError(e)}},i,r)}parse(e){let t=[];for(let i=0;i<e.length;i++){let r=vn.parse(e[i]);t.push(r)}return t}},_0=class extends jt{constructor(e){super(e)}load(e,t,i,r){let a=this,n=[],s=new Co,o=new Gi(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(a.withCredentials);let l=0;function h(c){o.load(e[c],function(u){let d=a.parse(u,!0);n[c]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(s.minFilter=xt),s.image=n,s.format=d.format,s.needsUpdate=!0,t&&t(s))},i,r)}if(Array.isArray(e))for(let c=0,u=e.length;c<u;++c)h(c);else o.load(e,function(c){let u=a.parse(c,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){n[p]={mipmaps:[]};for(let g=0;g<u.mipmapCount;g++)n[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+g]),n[p].format=u.format,n[p].width=u.width,n[p].height=u.height}s.image=n}else s.image.width=u.width,s.image.height=u.height,s.mipmaps=u.mipmaps;u.mipmapCount===1&&(s.minFilter=xt),s.format=u.format,s.needsUpdate=!0,t&&t(s)},i,r);return s}},na=new WeakMap,_n=class extends jt{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=Ei.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);else{let c=na.get(n);c===void 0&&(c=[],na.set(n,c)),c.push({onLoad:t,onError:r})}return n}let s=hn("img");function o(){h(),t&&t(this);let c=na.get(this)||[];for(let u=0;u<c.length;u++){let d=c[u];d.onLoad&&d.onLoad(this)}na.delete(this),a.manager.itemEnd(e)}function l(c){h(),r&&r(c),Ei.remove(`image:${e}`);let u=na.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(c)}na.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Ei.add(`image:${e}`,s),a.manager.itemStart(e),s.src=e,s}},x0=class extends jt{constructor(e){super(e)}load(e,t,i,r){let a=new bn;a.colorSpace=Ht;let n=new _n(this.manager);n.setCrossOrigin(this.crossOrigin),n.setPath(this.path);let s=0;function o(l){n.load(e[l],function(h){a.images[l]=h,s++,s===6&&(a.needsUpdate=!0,t&&t(a))},void 0,r)}for(let l=0;l<e.length;++l)o(l);return a}},y0=class extends jt{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new mi,s=new Gi(this.manager);return s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(a.withCredentials),s.load(e,function(o){let l;try{l=a.parse(o)}catch(h){if(r!==void 0)r(h);else{console.error(h);return}}l.image!==void 0?n.image=l.image:l.data!==void 0&&(n.image.width=l.width,n.image.height=l.height,n.image.data=l.data),n.wrapS=l.wrapS!==void 0?l.wrapS:ii,n.wrapT=l.wrapT!==void 0?l.wrapT:ii,n.magFilter=l.magFilter!==void 0?l.magFilter:xt,n.minFilter=l.minFilter!==void 0?l.minFilter:xt,n.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(n.colorSpace=l.colorSpace),l.flipY!==void 0&&(n.flipY=l.flipY),l.format!==void 0&&(n.format=l.format),l.type!==void 0&&(n.type=l.type),l.mipmaps!==void 0&&(n.mipmaps=l.mipmaps,n.minFilter=pi),l.mipmapCount===1&&(n.minFilter=xt),l.generateMipmaps!==void 0&&(n.generateMipmaps=l.generateMipmaps),n.needsUpdate=!0,t&&t(n,l)},i,r),n}},Wp=class extends jt{constructor(e){super(e)}load(e,t,i,r){let a=new St,n=new _n(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},or=class extends it{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xh=class extends or{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vl=new ke,qc=new T,Yc=new T,jh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Aa,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;qc.setFromMatrixPosition(e.matrixWorld),t.position.copy(qc),Yc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yc),t.updateMatrixWorld(),vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},M0=class extends jh{constructor(){super(new wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ma*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Xp=class extends or{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new M0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Jc=new ke,Ga=new T,_l=new T,S0=class extends jh{constructor(){super(new wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Ga.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ga),_l.copy(i.position),_l.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(_l),i.updateMatrixWorld(),r.makeTranslation(-Ga.x,-Ga.y,-Ga.z),Jc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc,i.coordinateSystem,i.reversedDepth)}},qh=class extends or{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new S0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rn=class extends Ao{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},b0=class extends jh{constructor(){super(new Rn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yh=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.shadow=new b0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jp=class extends or{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},qp=class extends or{constructor(e,t,i=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Yp=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new T)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.282095),t.addScaledVector(n[1],.488603*r),t.addScaledVector(n[2],.488603*a),t.addScaledVector(n[3],.488603*i),t.addScaledVector(n[4],1.092548*(i*r)),t.addScaledVector(n[5],1.092548*(r*a)),t.addScaledVector(n[6],.315392*(3*a*a-1)),t.addScaledVector(n[7],1.092548*(i*a)),t.addScaledVector(n[8],.546274*(i*i-r*r)),t}getIrradianceAt(e,t){let i=e.x,r=e.y,a=e.z,n=this.coefficients;return t.copy(n[0]).multiplyScalar(.886227),t.addScaledVector(n[1],2*.511664*r),t.addScaledVector(n[2],2*.511664*a),t.addScaledVector(n[3],2*.511664*i),t.addScaledVector(n[4],2*.429043*i*r),t.addScaledVector(n[5],2*.429043*r*a),t.addScaledVector(n[6],.743125*a*a-.247708),t.addScaledVector(n[7],2*.429043*i*a),t.addScaledVector(n[8],.429043*(i*i-r*r)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(e.coefficients[i],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let i=0;i<9;i++)this.coefficients[i].lerp(e.coefficients[i],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].fromArray(e,t+r*3);return this}toArray(e=[],t=0){let i=this.coefficients;for(let r=0;r<9;r++)i[r].toArray(e,t+r*3);return e}static getBasisAt(e,t){let i=e.x,r=e.y,a=e.z;t[0]=.282095,t[1]=.488603*r,t[2]=.488603*a,t[3]=.488603*i,t[4]=1.092548*i*r,t[5]=1.092548*r*a,t[6]=.315392*(3*a*a-1),t[7]=1.092548*i*a,t[8]=.546274*(i*i-r*r)}},Jp=class extends or{constructor(e=new Yp,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Zp=class Kp extends jt{constructor(t){super(t),this.textures={}}load(t,i,r,a){let n=this,s=new Gi(n.manager);s.setPath(n.path),s.setRequestHeader(n.requestHeader),s.setWithCredentials(n.withCredentials),s.load(t,function(o){try{i(n.parse(JSON.parse(o)))}catch(l){a?a(l):console.error(l),n.manager.itemError(t)}},r,a)}parse(t){let i=this.textures;function r(n){return i[n]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",n),i[n]}let a=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(a.uuid=t.uuid),t.name!==void 0&&(a.name=t.name),t.color!==void 0&&a.color!==void 0&&a.color.setHex(t.color),t.roughness!==void 0&&(a.roughness=t.roughness),t.metalness!==void 0&&(a.metalness=t.metalness),t.sheen!==void 0&&(a.sheen=t.sheen),t.sheenColor!==void 0&&(a.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(a.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&a.emissive!==void 0&&a.emissive.setHex(t.emissive),t.specular!==void 0&&a.specular!==void 0&&a.specular.setHex(t.specular),t.specularIntensity!==void 0&&(a.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&a.specularColor!==void 0&&a.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(a.shininess=t.shininess),t.clearcoat!==void 0&&(a.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(a.dispersion=t.dispersion),t.iridescence!==void 0&&(a.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(a.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(a.transmission=t.transmission),t.thickness!==void 0&&(a.thickness=t.thickness),t.attenuationDistance!==void 0&&(a.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&a.attenuationColor!==void 0&&a.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(a.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(a.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(a.fog=t.fog),t.flatShading!==void 0&&(a.flatShading=t.flatShading),t.blending!==void 0&&(a.blending=t.blending),t.combine!==void 0&&(a.combine=t.combine),t.side!==void 0&&(a.side=t.side),t.shadowSide!==void 0&&(a.shadowSide=t.shadowSide),t.opacity!==void 0&&(a.opacity=t.opacity),t.transparent!==void 0&&(a.transparent=t.transparent),t.alphaTest!==void 0&&(a.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(a.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(a.depthFunc=t.depthFunc),t.depthTest!==void 0&&(a.depthTest=t.depthTest),t.depthWrite!==void 0&&(a.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(a.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(a.blendSrc=t.blendSrc),t.blendDst!==void 0&&(a.blendDst=t.blendDst),t.blendEquation!==void 0&&(a.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(a.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(a.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(a.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&a.blendColor!==void 0&&a.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(a.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(a.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(a.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(a.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(a.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(a.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(a.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(a.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(a.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(a.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(a.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(a.rotation=t.rotation),t.linewidth!==void 0&&(a.linewidth=t.linewidth),t.dashSize!==void 0&&(a.dashSize=t.dashSize),t.gapSize!==void 0&&(a.gapSize=t.gapSize),t.scale!==void 0&&(a.scale=t.scale),t.polygonOffset!==void 0&&(a.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(a.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(a.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(a.dithering=t.dithering),t.alphaToCoverage!==void 0&&(a.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(a.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(a.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(a.visible=t.visible),t.toneMapped!==void 0&&(a.toneMapped=t.toneMapped),t.userData!==void 0&&(a.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?a.vertexColors=t.vertexColors>0:a.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(a.uniforms[n]={},s.type){case"t":a.uniforms[n].value=r(s.value);break;case"c":a.uniforms[n].value=new _e().setHex(s.value);break;case"v2":a.uniforms[n].value=new Q().fromArray(s.value);break;case"v3":a.uniforms[n].value=new T().fromArray(s.value);break;case"v4":a.uniforms[n].value=new tt().fromArray(s.value);break;case"m3":a.uniforms[n].value=new Xe().fromArray(s.value);break;case"m4":a.uniforms[n].value=new ke().fromArray(s.value);break;default:a.uniforms[n].value=s.value}}if(t.defines!==void 0&&(a.defines=t.defines),t.vertexShader!==void 0&&(a.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(a.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(a.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)a.extensions[n]=t.extensions[n];if(t.lights!==void 0&&(a.lights=t.lights),t.clipping!==void 0&&(a.clipping=t.clipping),t.size!==void 0&&(a.size=t.size),t.sizeAttenuation!==void 0&&(a.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(a.map=r(t.map)),t.matcap!==void 0&&(a.matcap=r(t.matcap)),t.alphaMap!==void 0&&(a.alphaMap=r(t.alphaMap)),t.bumpMap!==void 0&&(a.bumpMap=r(t.bumpMap)),t.bumpScale!==void 0&&(a.bumpScale=t.bumpScale),t.normalMap!==void 0&&(a.normalMap=r(t.normalMap)),t.normalMapType!==void 0&&(a.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),a.normalScale=new Q().fromArray(n)}return t.displacementMap!==void 0&&(a.displacementMap=r(t.displacementMap)),t.displacementScale!==void 0&&(a.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(a.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(a.roughnessMap=r(t.roughnessMap)),t.metalnessMap!==void 0&&(a.metalnessMap=r(t.metalnessMap)),t.emissiveMap!==void 0&&(a.emissiveMap=r(t.emissiveMap)),t.emissiveIntensity!==void 0&&(a.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(a.specularMap=r(t.specularMap)),t.specularIntensityMap!==void 0&&(a.specularIntensityMap=r(t.specularIntensityMap)),t.specularColorMap!==void 0&&(a.specularColorMap=r(t.specularColorMap)),t.envMap!==void 0&&(a.envMap=r(t.envMap)),t.envMapRotation!==void 0&&a.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(a.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(a.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(a.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(a.lightMap=r(t.lightMap)),t.lightMapIntensity!==void 0&&(a.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(a.aoMap=r(t.aoMap)),t.aoMapIntensity!==void 0&&(a.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(a.gradientMap=r(t.gradientMap)),t.clearcoatMap!==void 0&&(a.clearcoatMap=r(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(a.clearcoatRoughnessMap=r(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(a.clearcoatNormalMap=r(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(a.clearcoatNormalScale=new Q().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(a.iridescenceMap=r(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(a.iridescenceThicknessMap=r(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(a.transmissionMap=r(t.transmissionMap)),t.thicknessMap!==void 0&&(a.thicknessMap=r(t.thicknessMap)),t.anisotropyMap!==void 0&&(a.anisotropyMap=r(t.anisotropyMap)),t.sheenColorMap!==void 0&&(a.sheenColorMap=r(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(a.sheenRoughnessMap=r(t.sheenRoughnessMap)),a}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return Kp.createMaterialFromType(t)}static createMaterialFromType(t){let i={ShadowMaterial:Ip,SpriteMaterial:ph,RawShaderMaterial:Pp,ShaderMaterial:ai,PointsMaterial:Ro,MeshPhysicalMaterial:Lp,MeshStandardMaterial:No,MeshPhongMaterial:Up,MeshToonMaterial:Dp,MeshNormalMaterial:Np,MeshLambertMaterial:Bh,MeshDepthMaterial:zh,MeshDistanceMaterial:Hh,MeshBasicMaterial:Wi,MeshMatcapMaterial:Op,LineDashedMaterial:Fp,LineBasicMaterial:Ft,Material:Ot};return new i[t]}},Wl=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},$p=class extends Je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Qp=class extends jt{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Gi(a.manager);n.setPath(a.path),n.setRequestHeader(a.requestHeader),n.setWithCredentials(a.withCredentials),n.load(e,function(s){try{t(a.parse(JSON.parse(s)))}catch(o){r?r(o):console.error(o),a.manager.itemError(e)}},i,r)}parse(e){let t={},i={};function r(u,d){if(t[d]!==void 0)return t[d];let p=u.interleavedBuffers[d],g=a(u,p.buffer),v=da(p.type,g),m=new wn(v,p.stride);return m.uuid=p.uuid,t[d]=m,m}function a(u,d){if(i[d]!==void 0)return i[d];let p=u.arrayBuffers[d],g=new Uint32Array(p).buffer;return i[d]=g,g}let n=e.isInstancedBufferGeometry?new $p:new Je,s=e.data.index;if(s!==void 0){let u=da(s.type,s.array);n.setIndex(new at(u,1))}let o=e.data.attributes;for(let u in o){let d=o[u],p;if(d.isInterleavedBufferAttribute){let g=r(e.data,d.data);p=new ba(g,d.itemSize,d.offset,d.normalized)}else{let g=da(d.type,d.array),v=d.isInstancedBufferAttribute?Dr:at;p=new v(g,d.itemSize,d.normalized)}d.name!==void 0&&(p.name=d.name),d.usage!==void 0&&p.setUsage(d.usage),n.setAttribute(u,p)}let l=e.data.morphAttributes;if(l)for(let u in l){let d=l[u],p=[];for(let g=0,v=d.length;g<v;g++){let m=d[g],f;if(m.isInterleavedBufferAttribute){let x=r(e.data,m.data);f=new ba(x,m.itemSize,m.offset,m.normalized)}else{let x=da(m.type,m.array);f=new at(x,m.itemSize,m.normalized)}m.name!==void 0&&(f.name=m.name),p.push(f)}n.morphAttributes[u]=p}e.data.morphTargetsRelative&&(n.morphTargetsRelative=!0);let h=e.data.groups||e.data.drawcalls||e.data.offsets;if(h!==void 0)for(let u=0,d=h.length;u!==d;++u){let p=h[u];n.addGroup(p.start,p.count,p.materialIndex)}let c=e.data.boundingSphere;return c!==void 0&&(n.boundingSphere=new Rt().fromJSON(c)),e.name&&(n.name=e.name),e.userData&&(n.userData=e.userData),n}},w0=class extends jt{constructor(e){super(e)}load(e,t,i,r){let a=this,n=this.path===""?Wl.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let s=new Gi(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(o){let l=null;try{l=JSON.parse(o)}catch(c){r!==void 0&&r(c),console.error("THREE:ObjectLoader: Can't parse "+e+".",c.message);return}let h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){r!==void 0&&r(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}a.parse(l,t)},i,r)}async loadAsync(e,t){let i=this,r=this.path===""?Wl.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||r;let a=new Gi(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials);let n=await a.loadAsync(e,t),s=JSON.parse(n),o=s.metadata;if(o===void 0||o.type===void 0||o.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await i.parseAsync(s)}parse(e,t){let i=this.parseAnimations(e.animations),r=this.parseShapes(e.shapes),a=this.parseGeometries(e.geometries,r),n=this.parseImages(e.images,function(){t!==void 0&&t(l)}),s=this.parseTextures(e.textures,n),o=this.parseMaterials(e.materials,s),l=this.parseObject(e.object,a,o,s,i),h=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),t!==void 0){let c=!1;for(let u in n)if(n[u].data instanceof HTMLImageElement){c=!0;break}c===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=await this.parseImagesAsync(e.images),n=this.parseTextures(e.textures,a),s=this.parseMaterials(e.materials,n),o=this.parseObject(e.object,r,s,n,t),l=this.parseSkeletons(e.skeletons,o);return this.bindSkeletons(o,l),this.bindLightTargets(o),o}parseShapes(e){let t={};if(e!==void 0)for(let i=0,r=e.length;i<r;i++){let a=new ir().fromJSON(e[i]);t[a.uuid]=a}return t}parseSkeletons(e,t){let i={},r={};if(t.traverse(function(a){a.isBone&&(r[a.uuid]=a)}),e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=new qd().fromJSON(e[a],r);i[s.uuid]=s}return i}parseGeometries(e,t){let i={};if(e!==void 0){let r=new Qp;for(let a=0,n=e.length;a<n;a++){let s,o=e[a];switch(o.type){case"BufferGeometry":case"InstancedBufferGeometry":s=r.parse(o);break;default:o.type in jc?s=jc[o.type].fromJSON(o,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${o.type}"`)}s.uuid=o.uuid,o.name!==void 0&&(s.name=o.name),o.userData!==void 0&&(s.userData=o.userData),i[o.uuid]=s}}return i}parseMaterials(e,t){let i={},r={};if(e!==void 0){let a=new Zp;a.setTextures(t);for(let n=0,s=e.length;n<s;n++){let o=e[n];i[o.uuid]===void 0&&(i[o.uuid]=a.parse(o)),r[o.uuid]=i[o.uuid]}}return r}parseAnimations(e){let t={};if(e!==void 0)for(let i=0;i<e.length;i++){let r=e[i],a=vn.parse(r);t[a.uuid]=a}return t}parseImages(e,t){let i=this,r={},a;function n(o){return i.manager.itemStart(o),a.load(o,function(){i.manager.itemEnd(o)},void 0,function(){i.manager.itemError(o),i.manager.itemEnd(o)})}function s(o){if(typeof o=="string"){let l=o,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:i.resourcePath+l;return n(h)}else return o.data?{data:da(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){let o=new Wh(t);a=new _n(o),a.setCrossOrigin(this.crossOrigin);for(let l=0,h=e.length;l<h;l++){let c=e[l],u=c.url;if(Array.isArray(u)){let d=[];for(let p=0,g=u.length;p<g;p++){let v=u[p],m=s(v);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new mi(m.data,m.width,m.height)))}r[c.uuid]=new tr(d)}else{let d=s(c.url);r[c.uuid]=new tr(d)}}}return r}async parseImagesAsync(e){let t=this,i={},r;async function a(n){if(typeof n=="string"){let s=n,o=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(s)?s:t.resourcePath+s;return await r.loadAsync(o)}else return n.data?{data:da(n.type,n.data),width:n.width,height:n.height}:null}if(e!==void 0&&e.length>0){r=new _n(this.manager),r.setCrossOrigin(this.crossOrigin);for(let n=0,s=e.length;n<s;n++){let o=e[n],l=o.url;if(Array.isArray(l)){let h=[];for(let c=0,u=l.length;c<u;c++){let d=l[c],p=await a(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new mi(p.data,p.width,p.height)))}i[o.uuid]=new tr(h)}else{let h=await a(o.url);i[o.uuid]=new tr(h)}}}return i}parseTextures(e,t){function i(a,n){return typeof a=="number"?a:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",a),n[a])}let r={};if(e!==void 0)for(let a=0,n=e.length;a<n;a++){let s=e[a];s.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',s.uuid),t[s.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",s.image);let o=t[s.image],l=o.data,h;Array.isArray(l)?(h=new bn,l.length===6&&(h.needsUpdate=!0)):(l&&l.data?h=new mi:h=new St,l&&(h.needsUpdate=!0)),h.source=o,h.uuid=s.uuid,s.name!==void 0&&(h.name=s.name),s.mapping!==void 0&&(h.mapping=i(s.mapping,E0)),s.channel!==void 0&&(h.channel=s.channel),s.offset!==void 0&&h.offset.fromArray(s.offset),s.repeat!==void 0&&h.repeat.fromArray(s.repeat),s.center!==void 0&&h.center.fromArray(s.center),s.rotation!==void 0&&(h.rotation=s.rotation),s.wrap!==void 0&&(h.wrapS=i(s.wrap[0],Zc),h.wrapT=i(s.wrap[1],Zc)),s.format!==void 0&&(h.format=s.format),s.internalFormat!==void 0&&(h.internalFormat=s.internalFormat),s.type!==void 0&&(h.type=s.type),s.colorSpace!==void 0&&(h.colorSpace=s.colorSpace),s.minFilter!==void 0&&(h.minFilter=i(s.minFilter,Kc)),s.magFilter!==void 0&&(h.magFilter=i(s.magFilter,Kc)),s.anisotropy!==void 0&&(h.anisotropy=s.anisotropy),s.flipY!==void 0&&(h.flipY=s.flipY),s.generateMipmaps!==void 0&&(h.generateMipmaps=s.generateMipmaps),s.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=s.premultiplyAlpha),s.unpackAlignment!==void 0&&(h.unpackAlignment=s.unpackAlignment),s.compareFunction!==void 0&&(h.compareFunction=s.compareFunction),s.userData!==void 0&&(h.userData=s.userData),r[s.uuid]=h}return r}parseObject(e,t,i,r,a){let n;function s(u){return t[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",u),t[u]}function o(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,g=u.length;p<g;p++){let v=u[p];i[v]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",v),d.push(i[v])}return d}return i[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",u),i[u]}}function l(u){return r[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",u),r[u]}let h,c;switch(e.type){case"Scene":n=new dh,e.background!==void 0&&(Number.isInteger(e.background)?n.background=new _e(e.background):n.background=l(e.background)),e.environment!==void 0&&(n.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?n.fog=new Hd(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(n.fog=new uh(e.fog.color,e.fog.density)),e.fog.name!==""&&(n.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(n.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(n.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&n.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(n.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&n.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":n=new wt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(n.focus=e.focus),e.zoom!==void 0&&(n.zoom=e.zoom),e.filmGauge!==void 0&&(n.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(n.filmOffset=e.filmOffset),e.view!==void 0&&(n.view=Object.assign({},e.view));break;case"OrthographicCamera":n=new Rn(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(n.zoom=e.zoom),e.view!==void 0&&(n.view=Object.assign({},e.view));break;case"AmbientLight":n=new jp(e.color,e.intensity);break;case"DirectionalLight":n=new Yh(e.color,e.intensity),n.target=e.target||"";break;case"PointLight":n=new qh(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":n=new qp(e.color,e.intensity,e.width,e.height);break;case"SpotLight":n=new Xp(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),n.target=e.target||"";break;case"HemisphereLight":n=new Xh(e.color,e.groundColor,e.intensity);break;case"LightProbe":n=new Jp().fromJSON(e);break;case"SkinnedMesh":h=s(e.geometry),c=o(e.material),n=new jd(h,c),e.bindMode!==void 0&&(n.bindMode=e.bindMode),e.bindMatrix!==void 0&&n.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(n.skeleton=e.skeleton);break;case"Mesh":h=s(e.geometry),c=o(e.material),n=new gt(h,c);break;case"InstancedMesh":h=s(e.geometry),c=o(e.material);let u=e.count,d=e.instanceMatrix,p=e.instanceColor;n=new fh(h,c,u),n.instanceMatrix=new Dr(new Float32Array(d.array),16),p!==void 0&&(n.instanceColor=new Dr(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":h=s(e.geometry),c=o(e.material),n=new Kd(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,c),n.geometry=h,n.perObjectFrustumCulled=e.perObjectFrustumCulled,n.sortObjects=e.sortObjects,n._drawRanges=e.drawRanges,n._reservedRanges=e.reservedRanges,n._geometryInfo=e.geometryInfo.map(g=>{let v=null,m=null;return g.boundingBox!==void 0&&(v=new Nt().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(m=new Rt().fromJSON(g.boundingSphere)),{...g,boundingBox:v,boundingSphere:m}}),n._instanceInfo=e.instanceInfo,n._availableInstanceIds=e._availableInstanceIds,n._availableGeometryIds=e._availableGeometryIds,n._nextIndexStart=e.nextIndexStart,n._nextVertexStart=e.nextVertexStart,n._geometryCount=e.geometryCount,n._maxInstanceCount=e.maxInstanceCount,n._maxVertexCount=e.maxVertexCount,n._maxIndexCount=e.maxIndexCount,n._geometryInitialized=e.geometryInitialized,n._matricesTexture=l(e.matricesTexture.uuid),n._indirectTexture=l(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(n._colorsTexture=l(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(n.boundingSphere=new Rt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(n.boundingBox=new Nt().fromJSON(e.boundingBox));break;case"LOD":n=new Xd;break;case"Line":n=new nr(s(e.geometry),o(e.material));break;case"LineLoop":n=new $d(s(e.geometry),o(e.material));break;case"LineSegments":n=new vi(s(e.geometry),o(e.material));break;case"PointCloud":case"Points":n=new gh(s(e.geometry),o(e.material));break;case"Sprite":n=new Wd(o(e.material));break;case"Group":n=new Cr;break;case"Bone":n=new mh;break;default:n=new it}if(n.uuid=e.uuid,e.name!==void 0&&(n.name=e.name),e.matrix!==void 0?(n.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(n.matrixAutoUpdate=e.matrixAutoUpdate),n.matrixAutoUpdate&&n.matrix.decompose(n.position,n.quaternion,n.scale)):(e.position!==void 0&&n.position.fromArray(e.position),e.rotation!==void 0&&n.rotation.fromArray(e.rotation),e.quaternion!==void 0&&n.quaternion.fromArray(e.quaternion),e.scale!==void 0&&n.scale.fromArray(e.scale)),e.up!==void 0&&n.up.fromArray(e.up),e.castShadow!==void 0&&(n.castShadow=e.castShadow),e.receiveShadow!==void 0&&(n.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(n.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(n.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(n.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(n.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&n.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(n.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(n.visible=e.visible),e.frustumCulled!==void 0&&(n.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(n.renderOrder=e.renderOrder),e.userData!==void 0&&(n.userData=e.userData),e.layers!==void 0&&(n.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let d=0;d<u.length;d++)n.add(this.parseObject(u[d],t,i,r,a))}if(e.animations!==void 0){let u=e.animations;for(let d=0;d<u.length;d++){let p=u[d];n.animations.push(a[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(n.autoUpdate=e.autoUpdate);let u=e.levels;for(let d=0;d<u.length;d++){let p=u[d],g=n.getObjectByProperty("uuid",p.object);g!==void 0&&n.addLevel(g,p.distance,p.hysteresis)}}return n}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){let r=t[i.skeleton];r===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(r,i.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let i=t.target,r=e.getObjectByProperty("uuid",i);r!==void 0?t.target=r:t.target=new it}})}},E0={UVMapping:_o,CubeReflectionMapping:ki,CubeRefractionMapping:rr,EquirectangularReflectionMapping:tn,EquirectangularRefractionMapping:rn,CubeUVReflectionMapping:Or},Zc={RepeatWrapping:fa,ClampToEdgeWrapping:ii,MirroredRepeatWrapping:an},Kc={NearestFilter:At,NearestMipmapNearestFilter:Kl,NearestMipmapLinearFilter:ua,LinearFilter:xt,LinearMipmapNearestFilter:qa,LinearMipmapLinearFilter:pi},xl=new WeakMap,T0=class extends jt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=Ei.get(`image-bitmap:${e}`);if(n!==void 0){if(a.manager.itemStart(e),n.then){n.then(l=>{if(xl.has(n)===!0)r&&r(xl.get(n)),a.manager.itemError(e),a.manager.itemEnd(e);else return t&&t(l),a.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0),n}let s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader,s.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,s).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ei.add(`image-bitmap:${e}`,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){r&&r(l),xl.set(o,l),Ei.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Ei.add(`image-bitmap:${e}`,o),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ds,Jh=class{static getContext(){return ds===void 0&&(ds=new(window.AudioContext||window.webkitAudioContext)),ds}static setContext(e){ds=e}},A0=class extends jt{constructor(e){super(e)}load(e,t,i,r){let a=this,n=new Gi(this.manager);n.setResponseType("arraybuffer"),n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,function(o){try{let l=o.slice(0);Jh.getContext().decodeAudioData(l,function(h){t(h)}).catch(s)}catch(l){s(l)}},i,r);function s(o){r?r(o):console.error(o),a.manager.itemError(e)}}},$c=new ke,Qc=new ke,gr=new ke,R0=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new wt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new wt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,gr.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(Lr*t.fov*.5)/t.zoom,n,s;Qc.elements[12]=-i,$c.elements[12]=i,n=-a*t.aspect+r,s=a*t.aspect+r,gr.elements[0]=2*t.near/(s-n),gr.elements[8]=(s+n)/(s-n),this.cameraL.projectionMatrix.copy(gr),n=-a*t.aspect-r,s=a*t.aspect-r,gr.elements[0]=2*t.near/(s-n),gr.elements[8]=(s+n)/(s-n),this.cameraR.projectionMatrix.copy(gr)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(Qc),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply($c)}},em=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},tm=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},vr=new T,yl=new Xt,C0=new T,_r=new T,xr=new T,I0=class extends it{constructor(){super(),this.type="AudioListener",this.context=Jh.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new tm}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(vr,yl,C0),_r.set(0,0,-1).applyQuaternion(yl),xr.set(0,1,0).applyQuaternion(yl),t.positionX){let i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(vr.x,i),t.positionY.linearRampToValueAtTime(vr.y,i),t.positionZ.linearRampToValueAtTime(vr.z,i),t.forwardX.linearRampToValueAtTime(_r.x,i),t.forwardY.linearRampToValueAtTime(_r.y,i),t.forwardZ.linearRampToValueAtTime(_r.z,i),t.upX.linearRampToValueAtTime(xr.x,i),t.upY.linearRampToValueAtTime(xr.y,i),t.upZ.linearRampToValueAtTime(xr.z,i)}else t.setPosition(vr.x,vr.y,vr.z),t.setOrientation(_r.x,_r.y,_r.z,xr.x,xr.y,xr.z)}},im=class extends it{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},yr=new T,eu=new Xt,P0=new T,Mr=new T,L0=class extends im{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,i){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=i,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(yr,eu,P0),Mr.set(0,0,1).applyQuaternion(eu);let t=this.panner;if(t.positionX){let i=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(yr.x,i),t.positionY.linearRampToValueAtTime(yr.y,i),t.positionZ.linearRampToValueAtTime(yr.z,i),t.orientationX.linearRampToValueAtTime(Mr.x,i),t.orientationY.linearRampToValueAtTime(Mr.y,i),t.orientationZ.linearRampToValueAtTime(Mr.z,i)}else t.setPosition(yr.x,yr.y,yr.z),t.setOrientation(Mr.x,Mr.y,Mr.z)}},U0=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let i=0;i<t.length;i++)e+=t[i];return e/t.length}},rm=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let r,a,n;switch(t){case"quaternion":r=this._slerp,a=this._slerpAdditive,n=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":r=this._select,a=this._select,n=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:r=this._lerp,a=this._lerpAdditive,n=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=a,this._setIdentity=n,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,r=this.valueSize,a=e*r+r,n=this.cumulativeWeight;if(n===0){for(let s=0;s!==r;++s)i[a+s]=i[s];n=t}else{n+=t;let s=t/n;this._mixBufferRegion(i,a,0,s,r)}this.cumulativeWeight=n}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,r=e*t+t,a=this.cumulativeWeight,n=this.cumulativeWeightAdditive,s=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){let o=t*this._origIndex;this._mixBufferRegion(i,r,o,1-a,t)}n>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*t,1,t);for(let o=t,l=t+t;o!==l;++o)if(i[o]!==i[o+t]){s.setValue(i,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,r=i*this._origIndex;e.getValue(t,r);for(let a=i,n=r;a!==n;++a)t[a]=t[r+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,r,a){if(r>=.5)for(let n=0;n!==a;++n)e[t+n]=e[i+n]}_slerp(e,t,i,r){Xt.slerpFlat(e,t,e,t,e,i,r)}_slerpAdditive(e,t,i,r,a){let n=this._workIndex*a;Xt.multiplyQuaternionsFlat(e,n,e,t,e,i),Xt.slerpFlat(e,t,e,t,e,n,r)}_lerp(e,t,i,r,a){let n=1-r;for(let s=0;s!==a;++s){let o=t+s;e[o]=e[o]*n+e[i+s]*r}}_lerpAdditive(e,t,i,r,a){for(let n=0;n!==a;++n){let s=t+n;e[s]=e[s]+e[i+n]*r}}},Zh="\\[\\]\\.:\\/",D0=new RegExp("["+Zh+"]","g"),Kh="[^"+Zh+"]",N0="[^"+Zh.replace("\\.","")+"]",O0=/((?:WC+[\/:])*)/.source.replace("WC",Kh),F0=/(WCOD+)?/.source.replace("WCOD",N0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),H0=new RegExp("^"+O0+F0+B0+z0+"$"),k0=["material","materials","bones","map"],V0=class{constructor(e,t,i){let r=i||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},st=class ca{constructor(t,i,r){this.path=i,this.parsedPath=r||ca.parseTrackName(i),this.node=ca.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new ca.Composite(t,i,r):new ca(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(t){let i=H0.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);k0.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=ca.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=V0;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G0=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Kt(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let i=0,r=arguments.length;i!==r;++i)e[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,i=this._paths,r=this._parsedPaths,a=this._bindings,n=a.length,s,o=e.length,l=this.nCachedObjects_;for(let h=0,c=arguments.length;h!==c;++h){let u=arguments[h],d=u.uuid,p=t[d];if(p===void 0){p=o++,t[d]=p,e.push(u);for(let g=0,v=n;g!==v;++g)a[g].push(new st(u,i[g],r[g]))}else if(p<l){s=e[p];let g=--l,v=e[g];t[v.uuid]=p,e[p]=v,t[d]=g,e[g]=u;for(let m=0,f=n;m!==f;++m){let x=a[m],_=x[g],y=x[p];x[p]=_,y===void 0&&(y=new st(u,i[m],r[m])),x[g]=y}}else e[p]!==s&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_;for(let n=0,s=arguments.length;n!==s;++n){let o=arguments[n],l=o.uuid,h=t[l];if(h!==void 0&&h>=a){let c=a++,u=e[c];t[u.uuid]=h,e[h]=u,t[l]=c,e[c]=o;for(let d=0,p=r;d!==p;++d){let g=i[d],v=g[c],m=g[h];g[h]=v,g[c]=m}}}this.nCachedObjects_=a}uncache(){let e=this._objects,t=this._indicesByUUID,i=this._bindings,r=i.length,a=this.nCachedObjects_,n=e.length;for(let s=0,o=arguments.length;s!==o;++s){let l=arguments[s],h=l.uuid,c=t[h];if(c!==void 0)if(delete t[h],c<a){let u=--a,d=e[u],p=--n,g=e[p];t[d.uuid]=c,e[c]=d,t[g.uuid]=u,e[u]=g,e.pop();for(let v=0,m=r;v!==m;++v){let f=i[v],x=f[u],_=f[p];f[c]=x,f[u]=_,f.pop()}}else{let u=--n,d=e[u];u>0&&(t[d.uuid]=c),e[c]=d,e.pop();for(let p=0,g=r;p!==g;++p){let v=i[p];v[c]=v[u],v.pop()}}}this.nCachedObjects_=a}subscribe_(e,t){let i=this._bindingsIndicesByPath,r=i[e],a=this._bindings;if(r!==void 0)return a[r];let n=this._paths,s=this._parsedPaths,o=this._objects,l=o.length,h=this.nCachedObjects_,c=new Array(l);r=a.length,i[e]=r,n.push(e),s.push(t),a.push(c);for(let u=h,d=o.length;u!==d;++u){let p=o[u];c[u]=new st(p,e,t)}return c}unsubscribe_(e){let t=this._bindingsIndicesByPath,i=t[e];if(i!==void 0){let r=this._paths,a=this._parsedPaths,n=this._bindings,s=n.length-1,o=n[s],l=e[s];t[l]=i,n[i]=o,n.pop(),a[i]=a[s],a.pop(),r[i]=r[s],r.pop()}}},am=class{constructor(e,t,i=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=r;let a=t.tracks,n=a.length,s=new Array(n),o={endingStart:Ar,endingEnd:Ar};for(let l=0;l!==n;++l){let h=a[l].createInterpolant(null);s[l]=h,h.settings=o}this._interpolantSettings=o,this._interpolants=s,this._propertyBindings=new Array(n),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ud,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let r=this._clip.duration,a=e._clip.duration,n=a/r,s=r/a;e.warp(1,n,t),this.warp(s,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let r=this._mixer,a=r.time,n=this.timeScale,s=this._timeScaleInterpolant;s===null&&(s=r._lendControlInterpolant(),this._timeScaleInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=a,o[1]=a+i,l[0]=e/n,l[1]=t/n,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,r){if(!this.enabled){this._updateWeight(e);return}let a=this._startTime;if(a!==null){let o=(e-a)*i;o<0||i===0?t=0:(this._startTime=null,t=i*o)}t*=this._updateTimeScale(e);let n=this._updateTime(t),s=this._updateWeight(e);if(s>0){let o=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case nh:for(let h=0,c=o.length;h!==c;++h)o[h].evaluate(n),l[h].accumulateAdditive(s);break;case wo:default:for(let h=0,c=o.length;h!==c;++h)o[h].evaluate(n),l[h].accumulate(r,s)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,r=this.time+e,a=this._loopCount,n=i===dd;if(e===0)return a===-1?r:n&&(a&1)===1?t-r:r;if(i===cd){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,n)):this._setEndings(this.repetitions===0,!0,n)),r>=t||r<0){let s=Math.floor(r/t);r-=t*s,a+=Math.abs(s);let o=this.repetitions-a;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(o===1){let l=e<0;this._setEndings(l,!l,n)}else this._setEndings(!1,!1,n);this._loopCount=a,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:s})}}else this.time=r;if(n&&(a&1)===1)return t-r}return r}_setEndings(e,t,i){let r=this._interpolantSettings;i?(r.endingStart=Rr,r.endingEnd=Rr):(e?r.endingStart=this.zeroSlopeAtStart?Rr:Ar:r.endingStart=sn,t?r.endingEnd=this.zeroSlopeAtEnd?Rr:Ar:r.endingEnd=sn)}_scheduleFading(e,t,i){let r=this._mixer,a=r.time,n=this._weightInterpolant;n===null&&(n=r._lendControlInterpolant(),this._weightInterpolant=n);let s=n.parameterPositions,o=n.sampleValues;return s[0]=a,o[0]=t,s[1]=a+e,o[1]=i,this}},W0=new Float32Array(1),X0=class extends Ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,r=e._clip.tracks,a=r.length,n=e._propertyBindings,s=e._interpolants,o=i.uuid,l=this._bindingsByRootAndName,h=l[o];h===void 0&&(h={},l[o]=h);for(let c=0;c!==a;++c){let u=r[c],d=u.name,p=h[d];if(p!==void 0)++p.referenceCount,n[c]=p;else{if(p=n[c],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,o,d));continue}let g=t&&t._propertyBindings[c].binding.parsedPath;p=new rm(st.create(i,d,g),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,o,d),n[c]=p}s[c].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,r=e._clip.uuid,a=this._actionsByClip[r];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,r,i)}let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let r=this._actions,a=this._actionsByClip,n=a[t];if(n===void 0)n={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[t]=n;else{let s=n.knownActions;e._byClipCacheIndex=s.length,s.push(e)}e._cacheIndex=r.length,r.push(e),n.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],r=e._cacheIndex;i._cacheIndex=r,t[r]=i,t.pop(),e._cacheIndex=null;let a=e._clip.uuid,n=this._actionsByClip,s=n[a],o=s.knownActions,l=o[o.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,o[h]=l,o.pop(),e._byClipCacheIndex=null;let c=s.actionByRoot,u=(e._localRoot||this._root).uuid;delete c[u],o.length===0&&delete n[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){let a=t[i];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,r=this._nActiveActions++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,r=--this._nActiveActions,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_addInactiveBinding(e,t,i){let r=this._bindingsByRootAndName,a=this._bindings,n=r[t];n===void 0&&(n={},r[t]=n),n[i]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,r=i.rootNode.uuid,a=i.path,n=this._bindingsByRootAndName,s=n[r],o=t[t.length-1],l=e._cacheIndex;o._cacheIndex=l,t[l]=o,t.pop(),delete s[a],Object.keys(s).length===0&&delete n[r]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,r=this._nActiveBindings++,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,r=--this._nActiveBindings,a=t[r];e._cacheIndex=r,t[r]=e,a._cacheIndex=i,t[i]=a}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Vh(new Float32Array(2),new Float32Array(2),1,W0),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,r=--this._nActiveControlInterpolants,a=t[r];e.__cacheIndex=r,t[r]=e,a.__cacheIndex=i,t[i]=a}clipAction(e,t,i){let r=t||this._root,a=r.uuid,n=typeof e=="string"?vn.findByName(r,e):e,s=n!==null?n.uuid:e,o=this._actionsByClip[s],l=null;if(i===void 0&&(n!==null?i=n.blendMode:i=wo),o!==void 0){let c=o.actionByRoot[a];if(c!==void 0&&c.blendMode===i)return c;l=o.knownActions[0],n===null&&(n=l._clip)}if(n===null)return null;let h=new am(this,n,t,i);return this._bindAction(h,l),this._addInactiveAction(h,s,a),h}existingAction(e,t){let i=t||this._root,r=i.uuid,a=typeof e=="string"?vn.findByName(i,e):e,n=a?a.uuid:e,s=this._actionsByClip[n];return s!==void 0&&s.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,r=this.time+=e,a=Math.sign(e),n=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(r,e,a,n);let s=this._bindings,o=this._nActiveBindings;for(let l=0;l!==o;++l)s[l].apply(n);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,r=this._actionsByClip,a=r[i];if(a!==void 0){let n=a.knownActions;for(let s=0,o=n.length;s!==o;++s){let l=n[s];this._deactivateAction(l);let h=l._cacheIndex,c=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,c._cacheIndex=h,t[h]=c,t.pop(),this._removeInactiveBindingsForAction(l)}delete r[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let n in i){let s=i[n].actionByRoot,o=s[t];o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let r=this._bindingsByRootAndName,a=r[t];if(a!==void 0)for(let n in a){let s=a[n];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}},j0=class extends lh{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isRenderTarget3D=!0,this.depth=i,this.texture=new Sn(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},q0=class nm{constructor(t){this.value=t}clone(){return new nm(this.value.clone===void 0?this.value:this.value.clone())}},Y0=0,J0=class extends Ti{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Y0++}),this.name="",this.usage=ln,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let i=0,r=t.length;i<r;i++){let a=Array.isArray(t[i])?t[i]:[t[i]];for(let n=0;n<a.length;n++)this.uniforms.push(a[n].clone())}return this}clone(){return new this.constructor().copy(this)}},Z0=class extends wn{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},K0=class{constructor(e,t,i,r,a,n=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=r,this.count=a,this.normalized=n,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},tu=new ke,sm=class{constructor(e,t,i=0,r=1/0){this.ray=new Ea(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new To,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tu),this}intersectObject(e,t=!0,i=[]){return Xl(e,this,i,t),i.sort(iu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Xl(e[r],this,i,t);return i.sort(iu),i}};function iu(e,t){return e.distance-t.distance}function Xl(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)Xl(n[s],t,i,!0)}}var $0=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Q0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Q0(){this._document.hidden===!1&&this.reset()}var ev=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Fe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},tv=class{constructor(e=1,t=0,i=0){this.radius=e,this.theta=t,this.y=i}set(e,t,i){return this.radius=e,this.theta=t,this.y=i,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+i*i),this.theta=Math.atan2(e,i),this.y=t,this}clone(){return new this.constructor().copy(this)}},iv=class om{constructor(t,i,r,a){om.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}},ru=new Q,rv=class{constructor(e=new Q(1/0,1/0),t=new Q(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ru.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ru).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},au=new T,ps=new T,sa=new T,oa=new T,Ml=new T,av=new T,nv=new T,sv=class{constructor(e=new T,t=new T){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){au.subVectors(e,this.start),ps.subVectors(this.end,this.start);let i=ps.dot(ps),r=ps.dot(au)/i;return t&&(r=Fe(r,0,1)),r}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=av,i=nv){let r=10000000000000001e-32,a,n,s=this.start,o=e.start,l=this.end,h=e.end;sa.subVectors(l,s),oa.subVectors(h,o),Ml.subVectors(s,o);let c=sa.dot(sa),u=oa.dot(oa),d=oa.dot(Ml);if(c<=r&&u<=r)return t.copy(s),i.copy(o),t.sub(i),t.dot(t);if(c<=r)a=0,n=d/u,n=Fe(n,0,1);else{let p=sa.dot(Ml);if(u<=r)n=0,a=Fe(-p/c,0,1);else{let g=sa.dot(oa),v=c*u-g*g;v!==0?a=Fe((g*d-p*u)/v,0,1):a=0,n=(g*a+d)/u,n<0?(n=0,a=Fe(-p/c,0,1)):n>1&&(n=1,a=Fe((g-p)/c,0,1))}}return t.copy(s).add(sa.multiplyScalar(a)),i.copy(o).add(oa.multiplyScalar(n)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},nu=new T,ov=class extends it{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let i=new Je,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let n=0,s=1,o=32;n<o;n++,s++){let l=n/o*Math.PI*2,h=s/o*Math.PI*2;r.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}i.setAttribute("position",new Se(r,3));let a=new Ft({fog:!1,toneMapped:!1});this.cone=new vi(i,a),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),nu.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(nu),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Ki=new T,ms=new ke,Sl=new ke,lv=class extends vi{constructor(e){let t=lm(e),i=new Je,r=[],a=[];for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(r.push(0,0,0),r.push(0,0,0),a.push(0,0,0),a.push(0,0,0))}i.setAttribute("position",new Se(r,3)),i.setAttribute("color",new Se(a,3));let n=new Ft({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,n),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let s=new _e(255),o=new _e(65280);this.setColors(s,o)}updateMatrixWorld(e){let t=this.bones,i=this.geometry,r=i.getAttribute("position");Sl.copy(this.root.matrixWorld).invert();for(let a=0,n=0;a<t.length;a++){let s=t[a];s.parent&&s.parent.isBone&&(ms.multiplyMatrices(Sl,s.matrixWorld),Ki.setFromMatrixPosition(ms),r.setXYZ(n,Ki.x,Ki.y,Ki.z),ms.multiplyMatrices(Sl,s.parent.matrixWorld),Ki.setFromMatrixPosition(ms),r.setXYZ(n+1,Ki.x,Ki.y,Ki.z),n+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function lm(e){let t=[];e.isBone===!0&&t.push(e);for(let i=0;i<e.children.length;i++)t.push(...lm(e.children[i]));return t}var hv=class extends gt{constructor(e,t,i){let r=new Do(t,4,2),a=new Wi({wireframe:!0,fog:!1,toneMapped:!1});super(r,a),this.light=e,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},cv=new T,su=new _e,ou=new _e,uv=class extends it{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";let r=new Uo(t);r.rotateY(Math.PI*.5),this.material=new Wi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let a=r.getAttribute("position"),n=new Float32Array(a.count*3);r.setAttribute("color",new at(n,3)),this.add(new gt(r,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");su.copy(this.light.color),ou.copy(this.light.groundColor);for(let i=0,r=t.count;i<r;i++){let a=i<r/2?su:ou;t.setXYZ(i,a.r,a.g,a.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(cv.setFromMatrixPosition(this.light.matrixWorld).negate())}},dv=class extends vi{constructor(e=10,t=10,i=4473924,r=8947848){i=new _e(i),r=new _e(r);let a=t/2,n=e/t,s=e/2,o=[],l=[];for(let u=0,d=0,p=-s;u<=t;u++,p+=n){o.push(-s,0,p,s,0,p),o.push(p,0,-s,p,0,s);let g=u===a?i:r;g.toArray(l,d),d+=3,g.toArray(l,d),d+=3,g.toArray(l,d),d+=3,g.toArray(l,d),d+=3}let h=new Je;h.setAttribute("position",new Se(o,3)),h.setAttribute("color",new Se(l,3));let c=new Ft({vertexColors:!0,toneMapped:!1});super(h,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},pv=class extends vi{constructor(e=10,t=16,i=8,r=64,a=4473924,n=8947848){a=new _e(a),n=new _e(n);let s=[],o=[];if(t>1)for(let c=0;c<t;c++){let u=c/t*(Math.PI*2),d=Math.sin(u)*e,p=Math.cos(u)*e;s.push(0,0,0),s.push(d,0,p);let g=c&1?a:n;o.push(g.r,g.g,g.b),o.push(g.r,g.g,g.b)}for(let c=0;c<i;c++){let u=c&1?a:n,d=e-e/i*c;for(let p=0;p<r;p++){let g=p/r*(Math.PI*2),v=Math.sin(g)*d,m=Math.cos(g)*d;s.push(v,0,m),o.push(u.r,u.g,u.b),g=(p+1)/r*(Math.PI*2),v=Math.sin(g)*d,m=Math.cos(g)*d,s.push(v,0,m),o.push(u.r,u.g,u.b)}}let l=new Je;l.setAttribute("position",new Se(s,3)),l.setAttribute("color",new Se(o,3));let h=new Ft({vertexColors:!0,toneMapped:!1});super(l,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},lu=new T,fs=new T,hu=new T,mv=class extends it{constructor(e,t,i){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",t===void 0&&(t=1);let r=new Je;r.setAttribute("position",new Se([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let a=new Ft({fog:!1,toneMapped:!1});this.lightPlane=new nr(r,a),this.add(this.lightPlane),r=new Je,r.setAttribute("position",new Se([0,0,0,0,0,1],3)),this.targetLine=new nr(r,a),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),lu.setFromMatrixPosition(this.light.matrixWorld),fs.setFromMatrixPosition(this.light.target.matrixWorld),hu.subVectors(fs,lu),this.lightPlane.lookAt(fs),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(fs),this.targetLine.scale.z=hu.length()}},gs=new T,mt=new Ao,fv=class extends vi{constructor(e){let t=new Je,i=new Ft({color:16777215,vertexColors:!0,toneMapped:!1}),r=[],a=[],n={};s("n1","n2"),s("n2","n4"),s("n4","n3"),s("n3","n1"),s("f1","f2"),s("f2","f4"),s("f4","f3"),s("f3","f1"),s("n1","f1"),s("n2","f2"),s("n3","f3"),s("n4","f4"),s("p","n1"),s("p","n2"),s("p","n3"),s("p","n4"),s("u1","u2"),s("u2","u3"),s("u3","u1"),s("c","t"),s("p","c"),s("cn1","cn2"),s("cn3","cn4"),s("cf1","cf2"),s("cf3","cf4");function s(p,g){o(p),o(g)}function o(p){r.push(0,0,0),a.push(0,0,0),n[p]===void 0&&(n[p]=[]),n[p].push(r.length/3-1)}t.setAttribute("position",new Se(r,3)),t.setAttribute("color",new Se(a,3)),super(t,i),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=n,this.update();let l=new _e(16755200),h=new _e(16711680),c=new _e(43775),u=new _e(16777215),d=new _e(3355443);this.setColors(l,h,c,u,d)}setColors(e,t,i,r,a){let n=this.geometry.getAttribute("color");return n.setXYZ(0,e.r,e.g,e.b),n.setXYZ(1,e.r,e.g,e.b),n.setXYZ(2,e.r,e.g,e.b),n.setXYZ(3,e.r,e.g,e.b),n.setXYZ(4,e.r,e.g,e.b),n.setXYZ(5,e.r,e.g,e.b),n.setXYZ(6,e.r,e.g,e.b),n.setXYZ(7,e.r,e.g,e.b),n.setXYZ(8,e.r,e.g,e.b),n.setXYZ(9,e.r,e.g,e.b),n.setXYZ(10,e.r,e.g,e.b),n.setXYZ(11,e.r,e.g,e.b),n.setXYZ(12,e.r,e.g,e.b),n.setXYZ(13,e.r,e.g,e.b),n.setXYZ(14,e.r,e.g,e.b),n.setXYZ(15,e.r,e.g,e.b),n.setXYZ(16,e.r,e.g,e.b),n.setXYZ(17,e.r,e.g,e.b),n.setXYZ(18,e.r,e.g,e.b),n.setXYZ(19,e.r,e.g,e.b),n.setXYZ(20,e.r,e.g,e.b),n.setXYZ(21,e.r,e.g,e.b),n.setXYZ(22,e.r,e.g,e.b),n.setXYZ(23,e.r,e.g,e.b),n.setXYZ(24,t.r,t.g,t.b),n.setXYZ(25,t.r,t.g,t.b),n.setXYZ(26,t.r,t.g,t.b),n.setXYZ(27,t.r,t.g,t.b),n.setXYZ(28,t.r,t.g,t.b),n.setXYZ(29,t.r,t.g,t.b),n.setXYZ(30,t.r,t.g,t.b),n.setXYZ(31,t.r,t.g,t.b),n.setXYZ(32,i.r,i.g,i.b),n.setXYZ(33,i.r,i.g,i.b),n.setXYZ(34,i.r,i.g,i.b),n.setXYZ(35,i.r,i.g,i.b),n.setXYZ(36,i.r,i.g,i.b),n.setXYZ(37,i.r,i.g,i.b),n.setXYZ(38,r.r,r.g,r.b),n.setXYZ(39,r.r,r.g,r.b),n.setXYZ(40,a.r,a.g,a.b),n.setXYZ(41,a.r,a.g,a.b),n.setXYZ(42,a.r,a.g,a.b),n.setXYZ(43,a.r,a.g,a.b),n.setXYZ(44,a.r,a.g,a.b),n.setXYZ(45,a.r,a.g,a.b),n.setXYZ(46,a.r,a.g,a.b),n.setXYZ(47,a.r,a.g,a.b),n.setXYZ(48,a.r,a.g,a.b),n.setXYZ(49,a.r,a.g,a.b),n.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,i=1,r=1,a,n;if(mt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)a=1,n=0;else if(this.camera.coordinateSystem===Zt)a=-1,n=1;else if(this.camera.coordinateSystem===ya)a=0,n=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);ft("c",t,e,mt,0,0,a),ft("t",t,e,mt,0,0,n),ft("n1",t,e,mt,-i,-r,a),ft("n2",t,e,mt,i,-r,a),ft("n3",t,e,mt,-i,r,a),ft("n4",t,e,mt,i,r,a),ft("f1",t,e,mt,-i,-r,n),ft("f2",t,e,mt,i,-r,n),ft("f3",t,e,mt,-i,r,n),ft("f4",t,e,mt,i,r,n),ft("u1",t,e,mt,i*.7,r*1.1,a),ft("u2",t,e,mt,-i*.7,r*1.1,a),ft("u3",t,e,mt,0,r*2,a),ft("cf1",t,e,mt,-i,0,n),ft("cf2",t,e,mt,i,0,n),ft("cf3",t,e,mt,0,-r,n),ft("cf4",t,e,mt,0,r,n),ft("cn1",t,e,mt,-i,0,a),ft("cn2",t,e,mt,i,0,a),ft("cn3",t,e,mt,0,-r,a),ft("cn4",t,e,mt,0,r,a),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function ft(e,t,i,r,a,n,s){gs.set(a,n,s).unproject(r);let o=t[e];if(o!==void 0){let l=i.getAttribute("position");for(let h=0,c=o.length;h<c;h++)l.setXYZ(o[h],gs.x,gs.y,gs.z)}}var vs=new Nt,gv=class extends vi{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),a=new Je;a.setIndex(new at(i,1)),a.setAttribute("position",new at(r,3)),super(a,new Ft({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&vs.setFromObject(this.object),vs.isEmpty())return;let e=vs.min,t=vs.max,i=this.geometry.attributes.position,r=i.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},vv=class extends vi{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],a=new Je;a.setIndex(new at(i,1)),a.setAttribute("position",new Se(r,3)),super(a,new Ft({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},_v=class extends nr{constructor(e,t=1,i=16776960){let r=i,a=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],n=new Je;n.setAttribute("position",new Se(a,3)),n.computeBoundingSphere(),super(n,new Ft({color:r,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let s=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],o=new Je;o.setAttribute("position",new Se(s,3)),o.computeBoundingSphere(),this.add(new gt(o,new Wi({color:r,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},cu=new T,_s,bl,xv=class extends it{constructor(e=new T(0,0,1),t=new T(0,0,0),i=1,r=16776960,a=i*.2,n=a*.2){super(),this.type="ArrowHelper",_s===void 0&&(_s=new Je,_s.setAttribute("position",new Se([0,0,0,0,1,0],3)),bl=new Po(.5,1,5,1),bl.translate(0,-.5,0)),this.position.copy(t),this.line=new nr(_s,new Ft({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new gt(bl,new Wi({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,a,n)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{cu.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(cu,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},yv=class extends vi{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new Je;r.setAttribute("position",new Se(t,3)),r.setAttribute("color",new Se(i,3));let a=new Ft({vertexColors:!0,toneMapped:!1});super(r,a),this.type="AxesHelper"}setColors(e,t,i){let r=new _e,a=this.geometry.attributes.color.array;return r.set(e),r.toArray(a,0),r.toArray(a,3),r.set(t),r.toArray(a,6),r.toArray(a,9),r.set(i),r.toArray(a,12),r.toArray(a,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Mv=class{constructor(){this.type="ShapePath",this.color=new _e,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new un,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,a,n){return this.currentPath.bezierCurveTo(e,t,i,r,a,n),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(m){let f=[];for(let x=0,_=m.length;x<_;x++){let y=m[x],C=new ir;C.curves=y.curves,f.push(C)}return f}function i(m,f){let x=f.length,_=!1;for(let y=x-1,C=0;C<x;y=C++){let E=f[y],A=f[C],P=A.x-E.x,b=A.y-E.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(E=f[C],P=-P,A=f[y],b=-b),m.y<E.y||m.y>A.y)continue;if(m.y===E.y){if(m.x===E.x)return!0}else{let S=b*(m.x-E.x)-P*(m.y-E.y);if(S===0)return!0;if(S<0)continue;_=!_}}else{if(m.y!==E.y)continue;if(A.x<=m.x&&m.x<=E.x||E.x<=m.x&&m.x<=A.x)return!0}}return _}let r=Oi.isClockWise,a=this.subPaths;if(a.length===0)return[];let n,s,o,l=[];if(a.length===1)return s=a[0],o=new ir,o.curves=s.curves,l.push(o),l;let h=!r(a[0].getPoints());h=e?!h:h;let c=[],u=[],d=[],p=0,g;u[p]=void 0,d[p]=[];for(let m=0,f=a.length;m<f;m++)s=a[m],g=s.getPoints(),n=r(g),n=e?!n:n,n?(!h&&u[p]&&p++,u[p]={s:new ir,p:g},u[p].s.curves=s.curves,h&&p++,d[p]=[]):d[p].push({h:s,p:g[0]});if(!u[0])return t(a);if(u.length>1){let m=!1,f=0;for(let x=0,_=u.length;x<_;x++)c[x]=[];for(let x=0,_=u.length;x<_;x++){let y=d[x];for(let C=0;C<y.length;C++){let E=y[C],A=!0;for(let P=0;P<u.length;P++)i(E.p,u[P].p)&&(x!==P&&f++,A?(A=!1,c[P].push(E)):m=!0);A&&c[x].push(E)}}f>0&&m===!1&&(d=c)}let v;for(let m=0,f=u.length;m<f;m++){o=u[m].s,l.push(o),v=d[m];for(let x=0,_=v.length;x<_;x++)o.holes.push(v[x].h)}return l}},Sv=class extends Ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function bv(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2):(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0),e}function wv(e,t){let i=e.image&&e.image.width?e.image.width/e.image.height:1;return i>t?(e.repeat.x=t/i,e.repeat.y=1,e.offset.x=(1-e.repeat.x)/2,e.offset.y=0):(e.repeat.x=1,e.repeat.y=i/t,e.offset.x=0,e.offset.y=(1-e.repeat.y)/2),e}function Ev(e){return e.repeat.x=1,e.repeat.y=1,e.offset.x=0,e.offset.y=0,e}function jl(e,t,i,r){let a=Tv(r);switch(i){case ih:return e*t;case yn:return e*t/a.components*a.byteLength;case Mn:return e*t/a.components*a.byteLength;case ah:return e*t*2/a.components*a.byteLength;case So:return e*t*2/a.components*a.byteLength;case rh:return e*t*3/a.components*a.byteLength;case Ut:return e*t*4/a.components*a.byteLength;case bo:return e*t*4/a.components*a.byteLength;case Ya:case Ja:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Za:case Ka:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Bs:case Hs:return Math.max(e,16)*Math.max(t,8)/4;case Fs:case zs:return Math.max(e,8)*Math.max(t,8)/2;case ks:case Vs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Gs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ws:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Xs:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case js:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case qs:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ys:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Js:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Zs:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ks:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case $s:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Qs:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case eo:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case to:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case io:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ro:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ao:case no:case so:return Math.ceil(e/4)*Math.ceil(t/4)*16;case oo:case lo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ho:case co:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Tv(e){switch(e){case ri:case $l:return{byteLength:1,components:1};case ga:case Ql:case Fr:return{byteLength:2,components:1};case yo:case Mo:return{byteLength:2,components:4};case Vi:case xo:case Wt:return{byteLength:4,components:1};case eh:case th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}var Av=class{static contain(e,t){return bv(e,t)}static cover(e,t){return wv(e,t)}static fill(e){return Ev(e)}static getByteLength(e,t,i,r){return jl(e,t,i,r)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var hm={};Pm(hm,{ACESFilmicToneMapping:()=>sd,AddEquation:()=>Qi,AddOperation:()=>id,AdditiveAnimationBlendMode:()=>nh,AdditiveBlending:()=>As,AgXToneMapping:()=>ld,AlphaFormat:()=>ih,AlwaysCompare:()=>Sd,AlwaysDepth:()=>Ps,AlwaysStencilFunc:()=>Fl,AmbientLight:()=>jp,AnimationAction:()=>am,AnimationClip:()=>vn,AnimationLoader:()=>v0,AnimationMixer:()=>X0,AnimationObjectGroup:()=>G0,AnimationUtils:()=>p0,ArcCurve:()=>op,ArrayCamera:()=>em,ArrowHelper:()=>xv,AttachedBindMode:()=>Ol,Audio:()=>im,AudioAnalyser:()=>U0,AudioContext:()=>Jh,AudioListener:()=>I0,AudioLoader:()=>A0,AxesHelper:()=>yv,BackSide:()=>Dt,BasicDepthPacking:()=>pd,BasicShadowMap:()=>Wm,BatchedMesh:()=>Kd,Bone:()=>mh,BooleanKeyframeTrack:()=>Br,Box2:()=>rv,Box3:()=>Nt,Box3Helper:()=>vv,BoxGeometry:()=>Ta,BoxHelper:()=>gv,BufferAttribute:()=>at,BufferGeometry:()=>Je,BufferGeometryLoader:()=>Qp,ByteType:()=>$l,Cache:()=>Ei,Camera:()=>Ao,CameraHelper:()=>fv,CanvasTexture:()=>Qd,CapsuleGeometry:()=>ep,CatmullRomCurve3:()=>wh,CineonToneMapping:()=>nd,CircleGeometry:()=>yh,ClampToEdgeWrapping:()=>ii,Clock:()=>tm,Color:()=>_e,ColorKeyframeTrack:()=>Gh,ColorManagement:()=>Qe,CompressedArrayTexture:()=>Ng,CompressedCubeTexture:()=>Og,CompressedTexture:()=>Co,CompressedTextureLoader:()=>_0,ConeGeometry:()=>Po,ConstantAlphaFactor:()=>Qu,ConstantColorFactor:()=>Ku,Controls:()=>Sv,CubeCamera:()=>Fd,CubeReflectionMapping:()=>ki,CubeRefractionMapping:()=>rr,CubeTexture:()=>bn,CubeTextureLoader:()=>x0,CubeUVReflectionMapping:()=>Or,CubicBezierCurve:()=>Eh,CubicBezierCurve3:()=>Th,CubicInterpolant:()=>Hp,CullFaceBack:()=>Ul,CullFaceFront:()=>Nu,CullFaceFrontBack:()=>Gm,CullFaceNone:()=>Du,Curve:()=>_i,CurvePath:()=>hp,CustomBlending:()=>Fu,CustomToneMapping:()=>od,CylinderGeometry:()=>Io,Cylindrical:()=>tv,Data3DTexture:()=>Sn,DataArrayTexture:()=>Eo,DataTexture:()=>mi,DataTextureLoader:()=>y0,DataUtils:()=>sg,DecrementStencilOp:()=>nf,DecrementWrapStencilOp:()=>of,DefaultLoadingManager:()=>Gp,DepthFormat:()=>_a,DepthStencilFormat:()=>xa,DepthTexture:()=>_h,DetachedBindMode:()=>hd,DirectionalLight:()=>Yh,DirectionalLightHelper:()=>mv,DiscreteInterpolant:()=>kp,DodecahedronGeometry:()=>Mh,DoubleSide:()=>di,DstAlphaFactor:()=>ju,DstColorFactor:()=>Yu,DynamicCopyUsage:()=>Mf,DynamicDrawUsage:()=>bd,DynamicReadUsage:()=>_f,EdgesGeometry:()=>Sh,EllipseCurve:()=>Lo,EqualCompare:()=>_d,EqualDepth:()=>Us,EqualStencilFunc:()=>uf,EquirectangularReflectionMapping:()=>tn,EquirectangularRefractionMapping:()=>rn,Euler:()=>gi,EventDispatcher:()=>Ti,ExternalTexture:()=>xh,ExtrudeGeometry:()=>Ph,FileLoader:()=>Gi,Float16BufferAttribute:()=>pg,Float32BufferAttribute:()=>Se,FloatType:()=>Wt,Fog:()=>Hd,FogExp2:()=>uh,FramebufferTexture:()=>Dg,FrontSide:()=>Hi,Frustum:()=>Aa,FrustumArray:()=>Jd,GLBufferAttribute:()=>K0,GLSL1:()=>bf,GLSL3:()=>Bl,GreaterCompare:()=>xd,GreaterDepth:()=>Ns,GreaterEqualCompare:()=>Md,GreaterEqualDepth:()=>Ds,GreaterEqualStencilFunc:()=>ff,GreaterStencilFunc:()=>pf,GridHelper:()=>dv,Group:()=>Cr,HalfFloatType:()=>Fr,HemisphereLight:()=>Xh,HemisphereLightHelper:()=>uv,IcosahedronGeometry:()=>Lh,ImageBitmapLoader:()=>T0,ImageLoader:()=>_n,ImageUtils:()=>Cd,IncrementStencilOp:()=>af,IncrementWrapStencilOp:()=>sf,InstancedBufferAttribute:()=>Dr,InstancedBufferGeometry:()=>$p,InstancedInterleavedBuffer:()=>Z0,InstancedMesh:()=>fh,Int16BufferAttribute:()=>ug,Int32BufferAttribute:()=>dg,Int8BufferAttribute:()=>lg,IntType:()=>xo,InterleavedBuffer:()=>wn,InterleavedBufferAttribute:()=>ba,Interpolant:()=>Tn,InterpolateDiscrete:()=>nn,InterpolateLinear:()=>uo,InterpolateSmooth:()=>Ss,InterpolationSamplingMode:()=>Tf,InterpolationSamplingType:()=>Ef,InvertStencilOp:()=>lf,KeepStencilOp:()=>wr,KeyframeTrack:()=>ni,LOD:()=>Xd,LatheGeometry:()=>Uh,Layers:()=>To,LessCompare:()=>vd,LessDepth:()=>Ls,LessEqualCompare:()=>sh,LessEqualDepth:()=>Ur,LessEqualStencilFunc:()=>df,LessStencilFunc:()=>cf,Light:()=>or,LightProbe:()=>Jp,Line:()=>nr,Line3:()=>sv,LineBasicMaterial:()=>Ft,LineCurve:()=>Ah,LineCurve3:()=>lp,LineDashedMaterial:()=>Fp,LineLoop:()=>$d,LineSegments:()=>vi,LinearFilter:()=>xt,LinearInterpolant:()=>Vh,LinearMipMapLinearFilter:()=>Ym,LinearMipMapNearestFilter:()=>qm,LinearMipmapLinearFilter:()=>pi,LinearMipmapNearestFilter:()=>qa,LinearSRGBColorSpace:()=>ar,LinearToneMapping:()=>rd,LinearTransfer:()=>on,Loader:()=>jt,LoaderUtils:()=>Wl,LoadingManager:()=>Wh,LoopOnce:()=>cd,LoopPingPong:()=>dd,LoopRepeat:()=>ud,MOUSE:()=>km,Material:()=>Ot,MaterialLoader:()=>Zp,MathUtils:()=>Gf,Matrix2:()=>iv,Matrix3:()=>Xe,Matrix4:()=>ke,MaxEquation:()=>ku,Mesh:()=>gt,MeshBasicMaterial:()=>Wi,MeshDepthMaterial:()=>zh,MeshDistanceMaterial:()=>Hh,MeshLambertMaterial:()=>Bh,MeshMatcapMaterial:()=>Op,MeshNormalMaterial:()=>Np,MeshPhongMaterial:()=>Up,MeshPhysicalMaterial:()=>Lp,MeshStandardMaterial:()=>No,MeshToonMaterial:()=>Dp,MinEquation:()=>Hu,MirroredRepeatWrapping:()=>an,MixOperation:()=>td,MultiplyBlending:()=>Nl,MultiplyOperation:()=>xn,NearestFilter:()=>At,NearestMipMapLinearFilter:()=>jm,NearestMipMapNearestFilter:()=>Xm,NearestMipmapLinearFilter:()=>ua,NearestMipmapNearestFilter:()=>Kl,NeutralToneMapping:()=>Zl,NeverCompare:()=>gd,NeverDepth:()=>Is,NeverStencilFunc:()=>hf,NoBlending:()=>Fi,NoColorSpace:()=>Di,NoToneMapping:()=>Bi,NormalAnimationBlendMode:()=>wo,NormalBlending:()=>Pr,NotEqualCompare:()=>yd,NotEqualDepth:()=>Os,NotEqualStencilFunc:()=>mf,NumberKeyframeTrack:()=>fn,Object3D:()=>it,ObjectLoader:()=>w0,ObjectSpaceNormalMap:()=>fd,OctahedronGeometry:()=>Uo,OneFactor:()=>Gu,OneMinusConstantAlphaFactor:()=>ed,OneMinusConstantColorFactor:()=>$u,OneMinusDstAlphaFactor:()=>qu,OneMinusDstColorFactor:()=>Ju,OneMinusSrcAlphaFactor:()=>Cs,OneMinusSrcColorFactor:()=>Xu,OrthographicCamera:()=>Rn,PCFShadowMap:()=>vo,PCFSoftShadowMap:()=>Ou,PMREMGenerator:()=>ql,Path:()=>un,PerspectiveCamera:()=>wt,Plane:()=>$i,PlaneGeometry:()=>En,PlaneHelper:()=>_v,PointLight:()=>qh,PointLightHelper:()=>hv,Points:()=>gh,PointsMaterial:()=>Ro,PolarGridHelper:()=>pv,PolyhedronGeometry:()=>Ra,PositionalAudio:()=>L0,PropertyBinding:()=>st,PropertyMixer:()=>rm,QuadraticBezierCurve:()=>Rh,QuadraticBezierCurve3:()=>Ch,Quaternion:()=>Xt,QuaternionKeyframeTrack:()=>An,QuaternionLinearInterpolant:()=>Vp,RED_GREEN_RGTC2_Format:()=>ho,RED_RGTC1_Format:()=>oo,REVISION:()=>Hm,RGBADepthPacking:()=>md,RGBAFormat:()=>Ut,RGBAIntegerFormat:()=>bo,RGBA_ASTC_10x10_Format:()=>to,RGBA_ASTC_10x5_Format:()=>$s,RGBA_ASTC_10x6_Format:()=>Qs,RGBA_ASTC_10x8_Format:()=>eo,RGBA_ASTC_12x10_Format:()=>io,RGBA_ASTC_12x12_Format:()=>ro,RGBA_ASTC_4x4_Format:()=>Ws,RGBA_ASTC_5x4_Format:()=>Xs,RGBA_ASTC_5x5_Format:()=>js,RGBA_ASTC_6x5_Format:()=>qs,RGBA_ASTC_6x6_Format:()=>Ys,RGBA_ASTC_8x5_Format:()=>Js,RGBA_ASTC_8x6_Format:()=>Zs,RGBA_ASTC_8x8_Format:()=>Ks,RGBA_BPTC_Format:()=>ao,RGBA_ETC2_EAC_Format:()=>Gs,RGBA_PVRTC_2BPPV1_Format:()=>Hs,RGBA_PVRTC_4BPPV1_Format:()=>zs,RGBA_S3TC_DXT1_Format:()=>Ja,RGBA_S3TC_DXT3_Format:()=>Za,RGBA_S3TC_DXT5_Format:()=>Ka,RGBDepthPacking:()=>Qm,RGBFormat:()=>rh,RGBIntegerFormat:()=>Jm,RGB_BPTC_SIGNED_Format:()=>no,RGB_BPTC_UNSIGNED_Format:()=>so,RGB_ETC1_Format:()=>ks,RGB_ETC2_Format:()=>Vs,RGB_PVRTC_2BPPV1_Format:()=>Bs,RGB_PVRTC_4BPPV1_Format:()=>Fs,RGB_S3TC_DXT1_Format:()=>Ya,RGDepthPacking:()=>ef,RGFormat:()=>ah,RGIntegerFormat:()=>So,RawShaderMaterial:()=>Pp,Ray:()=>Ea,Raycaster:()=>sm,RectAreaLight:()=>qp,RedFormat:()=>yn,RedIntegerFormat:()=>Mn,ReinhardToneMapping:()=>ad,RenderTarget:()=>lh,RenderTarget3D:()=>j0,RepeatWrapping:()=>fa,ReplaceStencilOp:()=>rf,ReverseSubtractEquation:()=>zu,RingGeometry:()=>Dh,SIGNED_RED_GREEN_RGTC2_Format:()=>co,SIGNED_RED_RGTC1_Format:()=>lo,SRGBColorSpace:()=>Ht,SRGBTransfer:()=>rt,Scene:()=>dh,ShaderChunk:()=>Ye,ShaderLib:()=>ui,ShaderMaterial:()=>ai,ShadowMaterial:()=>Ip,Shape:()=>ir,ShapeGeometry:()=>Mp,ShapePath:()=>Mv,ShapeUtils:()=>Oi,ShortType:()=>Ql,Skeleton:()=>qd,SkeletonHelper:()=>lv,SkinnedMesh:()=>jd,Source:()=>tr,Sphere:()=>Rt,SphereGeometry:()=>Do,Spherical:()=>ev,SphericalHarmonics3:()=>Yp,SplineCurve:()=>Ih,SpotLight:()=>Xp,SpotLightHelper:()=>ov,Sprite:()=>Wd,SpriteMaterial:()=>ph,SrcAlphaFactor:()=>Rs,SrcAlphaSaturateFactor:()=>Zu,SrcColorFactor:()=>Wu,StaticCopyUsage:()=>yf,StaticDrawUsage:()=>ln,StaticReadUsage:()=>vf,StereoCamera:()=>R0,StreamCopyUsage:()=>Sf,StreamDrawUsage:()=>gf,StreamReadUsage:()=>xf,StringKeyframeTrack:()=>zr,SubtractEquation:()=>Bu,SubtractiveBlending:()=>Dl,TOUCH:()=>Vm,TangentSpaceNormalMap:()=>sr,TetrahedronGeometry:()=>wp,Texture:()=>St,TextureLoader:()=>Wp,TextureUtils:()=>Av,Timer:()=>$0,TimestampQuery:()=>wf,TorusGeometry:()=>Nh,TorusKnotGeometry:()=>Oh,Triangle:()=>er,TriangleFanDrawMode:()=>$m,TriangleStripDrawMode:()=>Km,TrianglesDrawMode:()=>Zm,TubeGeometry:()=>Fh,UVMapping:()=>_o,Uint16BufferAttribute:()=>hh,Uint32BufferAttribute:()=>ch,Uint8BufferAttribute:()=>hg,Uint8ClampedBufferAttribute:()=>cg,Uniform:()=>q0,UniformsGroup:()=>J0,UniformsLib:()=>me,UniformsUtils:()=>Od,UnsignedByteType:()=>ri,UnsignedInt101111Type:()=>th,UnsignedInt248Type:()=>va,UnsignedInt5999Type:()=>eh,UnsignedIntType:()=>Vi,UnsignedShort4444Type:()=>yo,UnsignedShort5551Type:()=>Mo,UnsignedShortType:()=>ga,VSMShadowMap:()=>wi,Vector2:()=>Q,Vector3:()=>T,Vector4:()=>tt,VectorKeyframeTrack:()=>gn,VideoFrameTexture:()=>Ug,VideoTexture:()=>vh,WebGL3DRenderTarget:()=>Zf,WebGLArrayRenderTarget:()=>Jf,WebGLCoordinateSystem:()=>Zt,WebGLCubeRenderTarget:()=>Bd,WebGLRenderTarget:()=>fi,WebGLRenderer:()=>gm,WebGLUtils:()=>fm,WebGPUCoordinateSystem:()=>ya,WebXRController:()=>Es,WireframeGeometry:()=>Cp,WrapAroundEnding:()=>sn,ZeroCurvatureEnding:()=>Ar,ZeroFactor:()=>Vu,ZeroSlopeEnding:()=>Rr,ZeroStencilOp:()=>tf,createCanvasElement:()=>Rd});/**
* @license
* Copyright 2010-2025 Three.js Authors
* SPDX-License-Identifier: MIT
*/function cm(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Rv(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=e.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,h){let c=l.array,u=l.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,c);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];e.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var Cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Vv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$v=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Qv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,e_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,t_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n_="gl_FragColor = linearToOutputTexel( gl_FragColor );",s_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,c_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,d_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,v_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,__=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,M_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,S_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,A_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,R_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,C_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,I_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,B_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,X_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,px=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Nx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ox=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Gx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$x=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Qx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ey=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ty=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ry=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ay=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ny=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,oy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:Cv,alphahash_pars_fragment:Iv,alphamap_fragment:Pv,alphamap_pars_fragment:Lv,alphatest_fragment:Uv,alphatest_pars_fragment:Dv,aomap_fragment:Nv,aomap_pars_fragment:Ov,batching_pars_vertex:Fv,batching_vertex:Bv,begin_vertex:zv,beginnormal_vertex:Hv,bsdfs:kv,iridescence_fragment:Vv,bumpmap_pars_fragment:Gv,clipping_planes_fragment:Wv,clipping_planes_pars_fragment:Xv,clipping_planes_pars_vertex:jv,clipping_planes_vertex:qv,color_fragment:Yv,color_pars_fragment:Jv,color_pars_vertex:Zv,color_vertex:Kv,common:$v,cube_uv_reflection_fragment:Qv,defaultnormal_vertex:e_,displacementmap_pars_vertex:t_,displacementmap_vertex:i_,emissivemap_fragment:r_,emissivemap_pars_fragment:a_,colorspace_fragment:n_,colorspace_pars_fragment:s_,envmap_fragment:o_,envmap_common_pars_fragment:l_,envmap_pars_fragment:h_,envmap_pars_vertex:c_,envmap_physical_pars_fragment:M_,envmap_vertex:u_,fog_vertex:d_,fog_pars_vertex:p_,fog_fragment:m_,fog_pars_fragment:f_,gradientmap_pars_fragment:g_,lightmap_pars_fragment:v_,lights_lambert_fragment:__,lights_lambert_pars_fragment:x_,lights_pars_begin:y_,lights_toon_fragment:S_,lights_toon_pars_fragment:b_,lights_phong_fragment:w_,lights_phong_pars_fragment:E_,lights_physical_fragment:T_,lights_physical_pars_fragment:A_,lights_fragment_begin:R_,lights_fragment_maps:C_,lights_fragment_end:I_,logdepthbuf_fragment:P_,logdepthbuf_pars_fragment:L_,logdepthbuf_pars_vertex:U_,logdepthbuf_vertex:D_,map_fragment:N_,map_pars_fragment:O_,map_particle_fragment:F_,map_particle_pars_fragment:B_,metalnessmap_fragment:z_,metalnessmap_pars_fragment:H_,morphinstance_vertex:k_,morphcolor_vertex:V_,morphnormal_vertex:G_,morphtarget_pars_vertex:W_,morphtarget_vertex:X_,normal_fragment_begin:j_,normal_fragment_maps:q_,normal_pars_fragment:Y_,normal_pars_vertex:J_,normal_vertex:Z_,normalmap_pars_fragment:K_,clearcoat_normal_fragment_begin:$_,clearcoat_normal_fragment_maps:Q_,clearcoat_pars_fragment:ex,iridescence_pars_fragment:tx,opaque_fragment:ix,packing:rx,premultiplied_alpha_fragment:ax,project_vertex:nx,dithering_fragment:sx,dithering_pars_fragment:ox,roughnessmap_fragment:lx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:ux,shadowmap_vertex:dx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:fx,skinning_vertex:gx,skinnormal_vertex:vx,specularmap_fragment:_x,specularmap_pars_fragment:xx,tonemapping_fragment:yx,tonemapping_pars_fragment:Mx,transmission_fragment:Sx,transmission_pars_fragment:bx,uv_pars_fragment:wx,uv_pars_vertex:Ex,uv_vertex:Tx,worldpos_vertex:Ax,background_vert:Rx,background_frag:Cx,backgroundCube_vert:Ix,backgroundCube_frag:Px,cube_vert:Lx,cube_frag:Ux,depth_vert:Dx,depth_frag:Nx,distanceRGBA_vert:Ox,distanceRGBA_frag:Fx,equirect_vert:Bx,equirect_frag:zx,linedashed_vert:Hx,linedashed_frag:kx,meshbasic_vert:Vx,meshbasic_frag:Gx,meshlambert_vert:Wx,meshlambert_frag:Xx,meshmatcap_vert:jx,meshmatcap_frag:qx,meshnormal_vert:Yx,meshnormal_frag:Jx,meshphong_vert:Zx,meshphong_frag:Kx,meshphysical_vert:$x,meshphysical_frag:Qx,meshtoon_vert:ey,meshtoon_frag:ty,points_vert:iy,points_frag:ry,shadow_vert:ay,shadow_frag:ny,sprite_vert:sy,sprite_frag:oy},me={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},ui={basic:{uniforms:zt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:zt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:zt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:zt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:zt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:zt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:zt([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:zt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:zt([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:zt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:zt([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:zt([me.common,me.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:zt([me.lights,me.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ui.physical={uniforms:zt([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var xs={r:0,b:0,g:0},Sr=new gi,ly=new ke;function hy(e,t,i,r,a,n,s){let o=new _e(0),l=n===!0?0:1,h,c,u=null,d=0,p=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?i:t).get(y)),y}function v(_){let y=!1,C=g(_);C===null?f(o,l):C&&C.isColor&&(f(C,1),y=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?r.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||y)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(_,y){let C=g(y);C&&(C.isCubeTexture||C.mapping===Or)?(c===void 0&&(c=new gt(new Ta(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Sa(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),Sr.copy(y.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),c.material.uniforms.envMap.value=C,c.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ly.makeRotationFromEuler(Sr)),c.material.toneMapped=Qe.getTransfer(C.colorSpace)!==rt,(u!==C||d!==C.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,p=e.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new gt(new En(2,2),new ai({name:"BackgroundMaterial",uniforms:Sa(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=Qe.getTransfer(C.colorSpace)!==rt,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,p=e.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function f(_,y){_.getRGB(xs,Nd(e)),r.buffers.color.setClear(xs.r,xs.g,xs.b,y,s)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(o,l)},render:v,addToRenderList:m,dispose:x}}function cy(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(S,I,B,H,z){let J=!1,G=u(H,B,I);n!==G&&(n=G,h(n.object)),J=p(S,H,B,z),J&&g(S,H,B,z),z!==null&&t.update(z,e.ELEMENT_ARRAY_BUFFER),(J||s)&&(s=!1,y(S,I,B,H),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return e.createVertexArray()}function h(S){return e.bindVertexArray(S)}function c(S){return e.deleteVertexArray(S)}function u(S,I,B){let H=B.wireframe===!0,z=r[S.id];z===void 0&&(z={},r[S.id]=z);let J=z[I.id];J===void 0&&(J={},z[I.id]=J);let G=J[H];return G===void 0&&(G=d(l()),J[H]=G),G}function d(S){let I=[],B=[],H=[];for(let z=0;z<i;z++)I[z]=0,B[z]=0,H[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:H,object:S,attributes:{},index:null}}function p(S,I,B,H){let z=n.attributes,J=I.attributes,G=0,ee=B.getAttributes();for(let F in ee)if(ee[F].location>=0){let te=z[F],le=J[F];if(le===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),te===void 0||te.attribute!==le||le&&te.data!==le.data)return!0;G++}return n.attributesNum!==G||n.index!==H}function g(S,I,B,H){let z={},J=I.attributes,G=0,ee=B.getAttributes();for(let F in ee)if(ee[F].location>=0){let te=J[F];te===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(te=S.instanceColor));let le={};le.attribute=te,te&&te.data&&(le.data=te.data),z[F]=le,G++}n.attributes=z,n.attributesNum=G,n.index=H}function v(){let S=n.newAttributes;for(let I=0,B=S.length;I<B;I++)S[I]=0}function m(S){f(S,0)}function f(S,I){let B=n.newAttributes,H=n.enabledAttributes,z=n.attributeDivisors;B[S]=1,H[S]===0&&(e.enableVertexAttribArray(S),H[S]=1),z[S]!==I&&(e.vertexAttribDivisor(S,I),z[S]=I)}function x(){let S=n.newAttributes,I=n.enabledAttributes;for(let B=0,H=I.length;B<H;B++)I[B]!==S[B]&&(e.disableVertexAttribArray(B),I[B]=0)}function _(S,I,B,H,z,J,G){G===!0?e.vertexAttribIPointer(S,I,B,z,J):e.vertexAttribPointer(S,I,B,H,z,J)}function y(S,I,B,H){v();let z=H.attributes,J=B.getAttributes(),G=I.defaultAttributeValues;for(let ee in J){let F=J[ee];if(F.location>=0){let te=z[ee];if(te===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(te=S.instanceColor)),te!==void 0){let le=te.normalized,Ue=te.itemSize,De=t.get(te);if(De===void 0)continue;let $e=De.buffer,Ve=De.type,X=De.bytesPerElement,ue=Ve===e.INT||Ve===e.UNSIGNED_INT||te.gpuType===xo;if(te.isInterleavedBufferAttribute){let he=te.data,xe=he.stride,Le=te.offset;if(he.isInstancedInterleavedBuffer){for(let Me=0;Me<F.locationSize;Me++)f(F.location+Me,he.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Me=0;Me<F.locationSize;Me++)m(F.location+Me);e.bindBuffer(e.ARRAY_BUFFER,$e);for(let Me=0;Me<F.locationSize;Me++)_(F.location+Me,Ue/F.locationSize,Ve,le,xe*X,(Le+Ue/F.locationSize*Me)*X,ue)}else{if(te.isInstancedBufferAttribute){for(let he=0;he<F.locationSize;he++)f(F.location+he,te.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<F.locationSize;he++)m(F.location+he);e.bindBuffer(e.ARRAY_BUFFER,$e);for(let he=0;he<F.locationSize;he++)_(F.location+he,Ue/F.locationSize,Ve,le,Ue*X,Ue/F.locationSize*he*X,ue)}}else if(G!==void 0){let le=G[ee];if(le!==void 0)switch(le.length){case 2:e.vertexAttrib2fv(F.location,le);break;case 3:e.vertexAttrib3fv(F.location,le);break;case 4:e.vertexAttrib4fv(F.location,le);break;default:e.vertexAttrib1fv(F.location,le)}}}}x()}function C(){P();for(let S in r){let I=r[S];for(let B in I){let H=I[B];for(let z in H)c(H[z].object),delete H[z];delete I[B]}delete r[S]}}function E(S){if(r[S.id]===void 0)return;let I=r[S.id];for(let B in I){let H=I[B];for(let z in H)c(H[z].object),delete H[z];delete I[B]}delete r[S.id]}function A(S){for(let I in r){let B=r[I];if(B[S.id]===void 0)continue;let H=B[S.id];for(let z in H)c(H[z].object),delete H[z];delete B[S.id]}}function P(){b(),s=!0,n!==a&&(n=a,h(n.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function uy(e,t,i){let r;function a(h){r=h}function n(h,c){e.drawArrays(r,h,c),i.update(c,r,1)}function s(h,c,u){u!==0&&(e.drawArraysInstanced(r,h,c,u),i.update(c,r,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];i.update(d,r,1)}function l(h,c,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)s(h[g],c[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(r,h,0,c,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=c[v]*d[v];i.update(g,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dy(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(A){return!(A!==Ut&&r.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let P=A===Fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ri&&r.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Wt&&!P)}function l(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=i.logarithmicDepthBuffer===!0,d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:C,maxSamples:E}}function py(e){let t=this,i=null,r=0,a=!1,n=!1,s=new $i,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||r!==0||a;return a=d,r=u.length,p},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=e.get(u);if(!a||g===null||g.length===0||n&&!m)n?c(null):h();else{let x=n?0:r,_=x*4,y=f.clippingState||null;l.value=y,y=c(g,d,_,p);for(let C=0;C!==_;++C)y[C]=i[C];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,y=p;_!==v;++_,y+=4)s.copy(u[_]).applyMatrix4(x,o),s.normal.toArray(m,y),m[y+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function my(e){let t=new WeakMap;function i(s,o){return o===tn?s.mapping=ki:o===rn&&(s.mapping=rr),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===tn||o===rn)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new Bd(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),i(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var pa=4,uu=[.125,.215,.35,.446,.526,.582],Tr=20,wl=new Rn,du=new _e,El=null,Tl=0,Al=0,Rl=!1,Er=(1+Math.sqrt(5))/2,la=1/Er,pu=[new T(-Er,la,0),new T(Er,la,0),new T(-la,0,Er),new T(la,0,Er),new T(0,Er,-la),new T(0,Er,la),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],fy=new T,ql=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:n=256,position:s=fy}=a;El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(El,Tl,Al),this._renderer.xr.enabled=Rl,e.scissorTest=!1,ys(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:Fr,format:Ut,colorSpace:ar,depthBuffer:!1},r=mu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gy(a)),this._blurMaterial=vy(a,e,t)}return r}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,wl)}_sceneToCubeUV(e,t,i,r,a){let n=new wt(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,c=l.toneMapping;l.getClearColor(du),l.toneMapping=Bi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let u=new Wi({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),d=new gt(new Ta,u),p=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,p=!0):(u.color.copy(du),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[v],a.y,a.z)):m===1?(n.up.set(0,0,s[v]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[v],a.z)):(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[v]));let f=this._cubeSize;ys(r,m*f,v>2?f:0,f,f),l.setRenderTarget(r),p&&l.render(d,n),l.render(e,n)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=c,l.autoClear=h,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ki||e.mapping===rr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fu());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new gt(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;ys(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,wl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=pu[(r-a-1)%pu.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new gt(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Tr-1),g=a/p,v=isFinite(a)?1+Math.floor(h*g):Tr;v>Tr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Tr}`);let m=[],f=0;for(let E=0;E<Tr;++E){let A=E/g,P=Math.exp(-A*A/2);m.push(P),E===0?f+=P:E<v&&(f+=2*P)}for(let E=0;E<m.length;E++)m[E]=m[E]/f;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-i;let _=this._sizeLods[r],y=3*_*(r>x-pa?r-x+pa:0),C=4*(this._cubeSize-_);ys(t,y,C,3*_,2*_),o.setRenderTarget(t),o.render(c,wl)}};function gy(e){let t=[],i=[],r=[],a=e,n=e-pa+1+uu.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-pa?l=uu[s-e+pa-1]:s===0&&(l=0),r.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,g=6,v=3,m=2,f=1,x=new Float32Array(v*g*p),_=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,P=E>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(b,v*g*E),_.set(d,m*g*E);let S=[E,E,E,E,E,E];y.set(S,f*g*E)}let C=new Je;C.setAttribute("position",new at(x,v)),C.setAttribute("uv",new at(_,m)),C.setAttribute("faceIndex",new at(y,f)),t.push(C),a>pa&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function mu(e,t,i){let r=new fi(e,t,i);return r.texture.mapping=Or,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ys(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function vy(e,t,i){let r=new Float32Array(Tr),a=new T(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function fu(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function gu(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function $h(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _y(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===tn||l===rn,c=l===ki||l===rr;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new ql(e)),u=h?i.fromEquirectangular(o,u):i.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return h&&p&&p.height>0||c&&p&&a(p)?(i===null&&(i=new ql(e)),u=h?i.fromEquirectangular(o):i.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",n),u.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function xy(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&cn("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function yy(e,t,i,r){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",s),delete a[d.id];let p=n.get(d);p&&(t.remove(p),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],e.ARRAY_BUFFER)}function h(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let x=p.array;v=p.version;for(let _=0,y=x.length;_<y;_+=3){let C=x[_+0],E=x[_+1],A=x[_+2];d.push(C,E,E,A,A,C)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let C=_+0,E=_+1,A=_+2;d.push(C,E,E,A,A,C)}}else return;let m=new(Ad(d)?ch:hh)(d,1);m.version=v;let f=n.get(u);f&&t.remove(f),n.set(u,m)}function c(u){let d=n.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function My(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,p){e.drawElements(r,p,n,d*s),i.update(p,r,1)}function h(d,p,g){g!==0&&(e.drawElementsInstanced(r,p,n,d*s,g),i.update(p,r,g))}function c(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,p,0,n,d,0,g);let v=0;for(let m=0;m<g;m++)v+=p[m];i.update(v,r,1)}function u(d,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)h(d[f]/s,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(r,p,0,n,d,0,v,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*v[x];i.update(f,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Sy(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function by(e,t,i){let r=new WeakMap,a=new tt;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=r.get(o);if(d===void 0||d.count!==u){let p=function(){P.dispose(),r.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let C=o.attributes.position.count*y,E=1;C>t.maxTextureSize&&(E=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let A=new Float32Array(C*E*4*u),P=new Eo(A,C,E,u);P.type=Wt,P.needsUpdate=!0;let b=y*4;for(let S=0;S<u;S++){let I=f[S],B=x[S],H=_[S],z=C*E*4*S;for(let J=0;J<I.count;J++){let G=J*b;g===!0&&(a.fromBufferAttribute(I,J),A[z+G+0]=a.x,A[z+G+1]=a.y,A[z+G+2]=a.z,A[z+G+3]=0),v===!0&&(a.fromBufferAttribute(B,J),A[z+G+4]=a.x,A[z+G+5]=a.y,A[z+G+6]=a.z,A[z+G+7]=0),m===!0&&(a.fromBufferAttribute(H,J),A[z+G+8]=a.x,A[z+G+9]=a.y,A[z+G+10]=a.z,A[z+G+11]=H.itemSize===4?a.w:1)}}d={count:u,texture:P,size:new Q(C,E)},r.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function wy(e,t,i,r){let a=new WeakMap;function n(l){let h=r.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:n,dispose:s}}var um=new St,vu=new _h(1,1),dm=new Eo,pm=new Sn,mm=new bn,_u=[],xu=[],yu=new Float32Array(16),Mu=new Float32Array(9),Su=new Float32Array(4);function Ca(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=_u[a];if(n===void 0&&(n=new Float32Array(a),_u[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function yt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Mt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Oo(e,t){let i=xu[t];i===void 0&&(i=new Int32Array(t),xu[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Ey(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Ty(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yt(i,t))return;e.uniform2fv(this.addr,t),Mt(i,t)}}function Ay(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(yt(i,t))return;e.uniform3fv(this.addr,t),Mt(i,t)}}function Ry(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yt(i,t))return;e.uniform4fv(this.addr,t),Mt(i,t)}}function Cy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(yt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Mt(i,t)}else{if(yt(i,r))return;Su.set(r),e.uniformMatrix2fv(this.addr,!1,Su),Mt(i,r)}}function Iy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(yt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Mt(i,t)}else{if(yt(i,r))return;Mu.set(r),e.uniformMatrix3fv(this.addr,!1,Mu),Mt(i,r)}}function Py(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(yt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Mt(i,t)}else{if(yt(i,r))return;yu.set(r),e.uniformMatrix4fv(this.addr,!1,yu),Mt(i,r)}}function Ly(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Uy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yt(i,t))return;e.uniform2iv(this.addr,t),Mt(i,t)}}function Dy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yt(i,t))return;e.uniform3iv(this.addr,t),Mt(i,t)}}function Ny(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yt(i,t))return;e.uniform4iv(this.addr,t),Mt(i,t)}}function Oy(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Fy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yt(i,t))return;e.uniform2uiv(this.addr,t),Mt(i,t)}}function By(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yt(i,t))return;e.uniform3uiv(this.addr,t),Mt(i,t)}}function zy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yt(i,t))return;e.uniform4uiv(this.addr,t),Mt(i,t)}}function Hy(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(vu.compareFunction=sh,n=vu):n=um,i.setTexture2D(t||n,a)}function ky(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||pm,a)}function Vy(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||mm,a)}function Gy(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||dm,a)}function Wy(e){switch(e){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Iy;case 35676:return Py;case 5124:case 35670:return Ly;case 35667:case 35671:return Uy;case 35668:case 35672:return Dy;case 35669:case 35673:return Ny;case 5125:return Oy;case 36294:return Fy;case 36295:return By;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function Xy(e,t){e.uniform1fv(this.addr,t)}function jy(e,t){let i=Ca(t,this.size,2);e.uniform2fv(this.addr,i)}function qy(e,t){let i=Ca(t,this.size,3);e.uniform3fv(this.addr,i)}function Yy(e,t){let i=Ca(t,this.size,4);e.uniform4fv(this.addr,i)}function Jy(e,t){let i=Ca(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Zy(e,t){let i=Ca(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Ky(e,t){let i=Ca(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function $y(e,t){e.uniform1iv(this.addr,t)}function Qy(e,t){e.uniform2iv(this.addr,t)}function eM(e,t){e.uniform3iv(this.addr,t)}function tM(e,t){e.uniform4iv(this.addr,t)}function iM(e,t){e.uniform1uiv(this.addr,t)}function rM(e,t){e.uniform2uiv(this.addr,t)}function aM(e,t){e.uniform3uiv(this.addr,t)}function nM(e,t){e.uniform4uiv(this.addr,t)}function sM(e,t,i){let r=this.cache,a=t.length,n=Oo(i,a);yt(r,n)||(e.uniform1iv(this.addr,n),Mt(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||um,n[s])}function oM(e,t,i){let r=this.cache,a=t.length,n=Oo(i,a);yt(r,n)||(e.uniform1iv(this.addr,n),Mt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||pm,n[s])}function lM(e,t,i){let r=this.cache,a=t.length,n=Oo(i,a);yt(r,n)||(e.uniform1iv(this.addr,n),Mt(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||mm,n[s])}function hM(e,t,i){let r=this.cache,a=t.length,n=Oo(i,a);yt(r,n)||(e.uniform1iv(this.addr,n),Mt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||dm,n[s])}function cM(e){switch(e){case 5126:return Xy;case 35664:return jy;case 35665:return qy;case 35666:return Yy;case 35674:return Jy;case 35675:return Zy;case 35676:return Ky;case 5124:case 35670:return $y;case 35667:case 35671:return Qy;case 35668:case 35672:return eM;case 35669:case 35673:return tM;case 5125:return iM;case 36294:return rM;case 36295:return aM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return hM}}var uM=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Wy(t.type)}},dM=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cM(t.type)}},pM=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Cl=/(\w+)(\])?(\[|\.)?/g;function bu(e,t){e.seq.push(t),e.map[t.id]=t}function mM(e,t,i){let r=e.name,a=r.length;for(Cl.lastIndex=0;;){let n=Cl.exec(r),s=Cl.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){bu(i,h===void 0?new uM(o,e,t):new dM(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new pM(o),bu(i,c)),i=c}}}var Ts=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);mM(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function wu(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var fM=37297,gM=0;function vM(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Eu=new Xe;function _M(e){Qe._getMatrix(Eu,Qe.workingColorSpace,e);let t=`mat3( ${Eu.elements.map(i=>i.toFixed(4))} )`;switch(Qe.getTransfer(e)){case on:return[t,"LinearTransferOETF"];case rt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Tu(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+vM(e.getShaderSource(t),s)}else return a}function xM(e,t){let i=_M(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function yM(e,t){let i;switch(t){case rd:i="Linear";break;case ad:i="Reinhard";break;case nd:i="Cineon";break;case sd:i="ACESFilmic";break;case ld:i="AgX";break;case Zl:i="Neutral";break;case od:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Ms=new T;function MM(){Qe.getLuminanceCoefficients(Ms);let e=Ms.x.toFixed(4),t=Ms.y.toFixed(4),i=Ms.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SM(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function bM(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function wM(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function ja(e){return e!==""}function Au(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ru(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var EM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(e){return e.replace(EM,AM)}var TM=new Map;function AM(e,t){let i=Ye[t];if(i===void 0){let r=TM.get(t);if(r!==void 0)i=Ye[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Yl(i)}var RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(e){return e.replace(RM,CM)}function CM(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Iu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function IM(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===vo?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Ou?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function PM(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ki:case rr:t="ENVMAP_TYPE_CUBE";break;case Or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function LM(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case rr:t="ENVMAP_MODE_REFRACTION";break}return t}function UM(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case xn:t="ENVMAP_BLENDING_MULTIPLY";break;case td:t="ENVMAP_BLENDING_MIX";break;case id:t="ENVMAP_BLENDING_ADD";break}return t}function DM(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function NM(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=IM(i),h=PM(i),c=LM(i),u=UM(i),d=DM(i),p=SM(i),g=bM(n),v=a.createProgram(),m,f,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(ja).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(ja).join(`
`),f.length>0&&(f+=`
`)):(m=[Iu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),f=[Iu(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Bi?"#define TONE_MAPPING":"",i.toneMapping!==Bi?Ye.tonemapping_pars_fragment:"",i.toneMapping!==Bi?yM("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,xM("linearToOutputTexel",i.outputColorSpace),MM(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ja).join(`
`)),s=Yl(s),s=Au(s,i),s=Ru(s,i),o=Yl(o),o=Au(o,i),o=Ru(o,i),s=Cu(s),o=Cu(o),i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",i.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=x+m+s,y=x+f+o,C=wu(a,a.VERTEX_SHADER,_),E=wu(a,a.FRAGMENT_SHADER,y);a.attachShader(v,C),a.attachShader(v,E),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function A(I){if(e.debug.checkShaderErrors){let B=a.getProgramInfoLog(v)||"",H=a.getShaderInfoLog(C)||"",z=a.getShaderInfoLog(E)||"",J=B.trim(),G=H.trim(),ee=z.trim(),F=!0,te=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(F=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,C,E);else{let le=Tu(a,C,"vertex"),Ue=Tu(a,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+J+`
`+le+`
`+Ue)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(G===""||ee==="")&&(te=!1);te&&(I.diagnostics={runnable:F,programLog:J,vertexShader:{log:G,prefix:m},fragmentShader:{log:ee,prefix:f}})}a.deleteShader(C),a.deleteShader(E),P=new Ts(a,v),b=wM(a,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=a.getProgramParameter(v,fM)),S},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=gM++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=E,this}var OM=0,FM=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new BM(e),t.set(e,i)),i}},BM=class{constructor(e){this.id=OM++,this.code=e,this.usedTimes=0}};function zM(e,t,i,r,a,n,s){let o=new To,l=new FM,h=new Set,c=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures,p=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return h.add(b),b===0?"uv":`uv${b}`}function m(b,S,I,B,H){let z=B.fog,J=H.geometry,G=b.isMeshStandardMaterial?B.environment:null,ee=(b.isMeshStandardMaterial?i:t).get(b.envMap||G),F=ee&&ee.mapping===Or?ee.image.height:null,te=g[b.type];b.precision!==null&&(p=a.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let le=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ue=le!==void 0?le.length:0,De=0;J.morphAttributes.position!==void 0&&(De=1),J.morphAttributes.normal!==void 0&&(De=2),J.morphAttributes.color!==void 0&&(De=3);let $e,Ve,X,ue;if(te){let nt=ui[te];$e=nt.vertexShader,Ve=nt.fragmentShader}else $e=b.vertexShader,Ve=b.fragmentShader,l.update(b),X=l.getVertexShaderID(b),ue=l.getFragmentShaderID(b);let he=e.getRenderTarget(),xe=e.state.buffers.depth.getReversed(),Le=H.isInstancedMesh===!0,Me=H.isBatchedMesh===!0,Ze=!!b.map,L=!!b.matcap,Y=!!ee,$=!!b.aoMap,ie=!!b.lightMap,q=!!b.bumpMap,pe=!!b.normalMap,ne=!!b.displacementMap,oe=!!b.emissiveMap,Ge=!!b.metalnessMap,qe=!!b.roughnessMap,We=b.anisotropy>0,R=b.clearcoat>0,M=b.dispersion>0,N=b.iridescence>0,j=b.sheen>0,Z=b.transmission>0,W=We&&!!b.anisotropyMap,be=R&&!!b.clearcoatMap,ce=R&&!!b.clearcoatNormalMap,Te=R&&!!b.clearcoatRoughnessMap,Ce=N&&!!b.iridescenceMap,se=N&&!!b.iridescenceThicknessMap,fe=j&&!!b.sheenColorMap,Oe=j&&!!b.sheenRoughnessMap,Pe=!!b.specularMap,ve=!!b.specularColorMap,Ke=!!b.specularIntensityMap,U=Z&&!!b.transmissionMap,ge=Z&&!!b.thicknessMap,de=!!b.gradientMap,Re=!!b.alphaMap,ae=b.alphaTest>0,K=!!b.alphaHash,Ae=!!b.extensions,Ne=Bi;b.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let vt={shaderID:te,shaderType:b.type,shaderName:b.name,vertexShader:$e,fragmentShader:Ve,defines:b.defines,customVertexShaderID:X,customFragmentShaderID:ue,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Me,batchingColor:Me&&H._colorsTexture!==null,instancing:Le,instancingColor:Le&&H.instanceColor!==null,instancingMorph:Le&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?e.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ar,alphaToCoverage:!!b.alphaToCoverage,map:Ze,matcap:L,envMap:Y,envMapMode:Y&&ee.mapping,envMapCubeUVHeight:F,aoMap:$,lightMap:ie,bumpMap:q,normalMap:pe,displacementMap:d&&ne,emissiveMap:oe,normalMapObjectSpace:pe&&b.normalMapType===fd,normalMapTangentSpace:pe&&b.normalMapType===sr,metalnessMap:Ge,roughnessMap:qe,anisotropy:We,anisotropyMap:W,clearcoat:R,clearcoatMap:be,clearcoatNormalMap:ce,clearcoatRoughnessMap:Te,dispersion:M,iridescence:N,iridescenceMap:Ce,iridescenceThicknessMap:se,sheen:j,sheenColorMap:fe,sheenRoughnessMap:Oe,specularMap:Pe,specularColorMap:ve,specularIntensityMap:Ke,transmission:Z,transmissionMap:U,thicknessMap:ge,gradientMap:de,opaque:b.transparent===!1&&b.blending===Pr&&b.alphaToCoverage===!1,alphaMap:Re,alphaTest:ae,alphaHash:K,combine:b.combine,mapUv:Ze&&v(b.map.channel),aoMapUv:$&&v(b.aoMap.channel),lightMapUv:ie&&v(b.lightMap.channel),bumpMapUv:q&&v(b.bumpMap.channel),normalMapUv:pe&&v(b.normalMap.channel),displacementMapUv:ne&&v(b.displacementMap.channel),emissiveMapUv:oe&&v(b.emissiveMap.channel),metalnessMapUv:Ge&&v(b.metalnessMap.channel),roughnessMapUv:qe&&v(b.roughnessMap.channel),anisotropyMapUv:W&&v(b.anisotropyMap.channel),clearcoatMapUv:be&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&v(b.sheenRoughnessMap.channel),specularMapUv:Pe&&v(b.specularMap.channel),specularColorMapUv:ve&&v(b.specularColorMap.channel),specularIntensityMapUv:Ke&&v(b.specularIntensityMap.channel),transmissionMapUv:U&&v(b.transmissionMap.channel),thicknessMapUv:ge&&v(b.thicknessMap.channel),alphaMapUv:Re&&v(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(pe||We),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!J.attributes.uv&&(Ze||Re),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:H.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:De,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Ze&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===rt,decodeVideoTextureEmissive:oe&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===rt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===di,flipSided:b.side===Dt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ae&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&b.extensions.multiDraw===!0||Me)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vt.vertexUv1s=h.has(1),vt.vertexUv2s=h.has(2),vt.vertexUv3s=h.has(3),h.clear(),vt}function f(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(x(S,b),_(S,b),S.push(e.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let S=g[b.type],I;if(S){let B=ui[S];I=Od.clone(B.uniforms)}else I=b.uniforms;return I}function C(b,S){let I;for(let B=0,H=c.length;B<H;B++){let z=c[B];if(z.cacheKey===S){I=z,++I.usedTimes;break}}return I===void 0&&(I=new NM(e,S,b,n),c.push(I)),I}function E(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),b.destroy()}}function A(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:C,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:P}}function HM(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function kM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Pu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Lu(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u,d,p,g,v,m){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function o(u,d,p,g,v,m){let f=s(u,d,p,g,v,m);p.transmission>0?r.push(f):p.transparent===!0?a.push(f):i.push(f)}function l(u,d,p,g,v,m){let f=s(u,d,p,g,v,m);p.transmission>0?r.unshift(f):p.transparent===!0?a.unshift(f):i.unshift(f)}function h(u,d){i.length>1&&i.sort(u||kM),r.length>1&&r.sort(d||Pu),a.length>1&&a.sort(d||Pu)}function c(){for(let u=t,d=e.length;u<d;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function VM(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Lu,e.set(r,[s])):a>=n.length?(s=new Lu,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function GM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new T,color:new _e};break;case"SpotLight":i={position:new T,direction:new T,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new T,color:new _e,distance:0,decay:0};break;case"HemisphereLight":i={direction:new T,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":i={color:new _e,position:new T,halfWidth:new T,halfHeight:new T};break}return e[t.id]=i,i}}}function WM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var XM=0;function jM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function qM(e){let t=new GM,i=WM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new T);let a=new T,n=new ke,s=new ke;function o(h){let c=0,u=0,d=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,x=0,_=0,y=0,C=0,E=0,A=0;h.sort(jM);for(let b=0,S=h.length;b<S;b++){let I=h[b],B=I.color,H=I.intensity,z=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)c+=B.r*H,u+=B.g*H,d+=B.b*H;else if(I.isLightProbe){for(let G=0;G<9;G++)r.probe[G].addScaledVector(I.sh.coefficients[G],H);A++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ee=I.shadow,F=i.get(I);F.shadowIntensity=ee.intensity,F.shadowBias=ee.bias,F.shadowNormalBias=ee.normalBias,F.shadowRadius=ee.radius,F.shadowMapSize=ee.mapSize,r.directionalShadow[p]=F,r.directionalShadowMap[p]=J,r.directionalShadowMatrix[p]=I.shadow.matrix,x++}r.directional[p]=G,p++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(B).multiplyScalar(H),G.distance=z,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,r.spot[v]=G;let ee=I.shadow;if(I.map&&(r.spotLightMap[C]=I.map,C++,ee.updateMatrices(I),I.castShadow&&E++),r.spotLightMatrix[v]=ee.matrix,I.castShadow){let F=i.get(I);F.shadowIntensity=ee.intensity,F.shadowBias=ee.bias,F.shadowNormalBias=ee.normalBias,F.shadowRadius=ee.radius,F.shadowMapSize=ee.mapSize,r.spotShadow[v]=F,r.spotShadowMap[v]=J,y++}v++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(B).multiplyScalar(H),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),r.rectArea[m]=G,m++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let ee=I.shadow,F=i.get(I);F.shadowIntensity=ee.intensity,F.shadowBias=ee.bias,F.shadowNormalBias=ee.normalBias,F.shadowRadius=ee.radius,F.shadowMapSize=ee.mapSize,F.shadowCameraNear=ee.camera.near,F.shadowCameraFar=ee.camera.far,r.pointShadow[g]=F,r.pointShadowMap[g]=J,r.pointShadowMatrix[g]=I.shadow.matrix,_++}r.point[g]=G,g++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(H),G.groundColor.copy(I.groundColor).multiplyScalar(H),r.hemi[f]=G,f++}}m>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=me.LTC_FLOAT_1,r.rectAreaLTC2=me.LTC_FLOAT_2):(r.rectAreaLTC1=me.LTC_HALF_1,r.rectAreaLTC2=me.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=u,r.ambient[2]=d;let P=r.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==x||P.numPointShadows!==_||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==A)&&(r.directional.length=p,r.spot.length=v,r.rectArea.length=m,r.point.length=g,r.hemi.length=f,r.directionalShadow.length=x,r.directionalShadowMap.length=x,r.pointShadow.length=_,r.pointShadowMap.length=_,r.spotShadow.length=y,r.spotShadowMap.length=y,r.directionalShadowMatrix.length=x,r.pointShadowMatrix.length=_,r.spotLightMatrix.length=y+C-E,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=E,r.numLightProbes=A,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=x,P.numPointShadows=_,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=A,r.version=XM++)}function l(h,c){let u=0,d=0,p=0,g=0,v=0,m=c.matrixWorldInverse;for(let f=0,x=h.length;f<x;f++){let _=h[f];if(_.isDirectionalLight){let y=r.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=r.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let y=r.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),s.identity(),n.copy(_.matrixWorld),n.premultiply(m),s.extractRotation(n),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),g++}else if(_.isPointLight){let y=r.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=r.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:r}}function Uu(e){let t=new qM(e),i=[],r=[];function a(c){h.camera=c,i.length=0,r.length=0}function n(c){i.push(c)}function s(c){r.push(c)}function o(){t.setup(i)}function l(c){t.setupView(i,c)}let h={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function YM(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Uu(e),t.set(a,[o])):n>=s.length?(o=new Uu(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var JM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function KM(e,t,i){let r=new Aa,a=new Q,n=new Q,s=new tt,o=new zh({depthPacking:md}),l=new Hh,h={},c=i.maxTextureSize,u={[Hi]:Dt,[Dt]:Hi,[di]:di},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:JM,fragmentShader:ZM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vo;let f=this.type;this.render=function(E,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=e.getRenderTarget(),S=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),B=e.state;B.setBlending(Fi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=f!==wi&&this.type===wi,z=f===wi&&this.type!==wi;for(let J=0,G=E.length;J<G;J++){let ee=E[J],F=ee.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;a.copy(F.mapSize);let te=F.getFrameExtents();if(a.multiply(te),n.copy(F.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/te.x),a.x=n.x*te.x,F.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/te.y),a.y=n.y*te.y,F.mapSize.y=n.y)),F.map===null||H===!0||z===!0){let Ue=this.type!==wi?{minFilter:At,magFilter:At}:{};F.map!==null&&F.map.dispose(),F.map=new fi(a.x,a.y,Ue),F.map.texture.name=ee.name+".shadowMap",F.camera.updateProjectionMatrix()}e.setRenderTarget(F.map),e.clear();let le=F.getViewportCount();for(let Ue=0;Ue<le;Ue++){let De=F.getViewport(Ue);s.set(n.x*De.x,n.y*De.y,n.x*De.z,n.y*De.w),B.viewport(s),F.updateMatrices(ee,Ue),r=F.getFrustum(),y(A,P,F.camera,ee,this.type)}F.isPointLightShadow!==!0&&this.type===wi&&x(F,P),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(b,S,I)};function x(E,A){let P=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new fi(a.x,a.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(A,null,P,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(A,null,P,p,v,null)}function _(E,A,P,b){let S=null,I=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)S=I;else if(S=P.isPointLight===!0?l:o,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let B=S.uuid,H=A.uuid,z=h[B];z===void 0&&(z={},h[B]=z);let J=z[H];J===void 0&&(J=S.clone(),z[H]=J,A.addEventListener("dispose",C)),S=J}if(S.visible=A.visible,S.wireframe=A.wireframe,b===wi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let B=e.properties.get(S);B.light=P}return S}function y(E,A,P,b,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===wi)&&(!E.frustumCulled||r.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let B=t.update(E),H=E.material;if(Array.isArray(H)){let z=B.groups;for(let J=0,G=z.length;J<G;J++){let ee=z[J],F=H[ee.materialIndex];if(F&&F.visible){let te=_(E,F,b,S);E.onBeforeShadow(e,E,A,P,B,te,ee),e.renderBufferDirect(P,null,B,te,E,ee),E.onAfterShadow(e,E,A,P,B,te,ee)}}}else if(H.visible){let z=_(E,H,b,S);E.onBeforeShadow(e,E,A,P,B,z,null),e.renderBufferDirect(P,null,B,z,E,null),E.onAfterShadow(e,E,A,P,B,z,null)}}let I=E.children;for(let B=0,H=I.length;B<H;B++)y(I[B],A,P,b,S)}function C(E){E.target.removeEventListener("dispose",C);for(let A in h){let P=h[A],b=E.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}var $M={[Is]:Ps,[Ls]:Ns,[Us]:Os,[Ur]:Ds,[Ps]:Is,[Ns]:Ls,[Os]:Us,[Ds]:Ur};function QM(e,t){function i(){let U=!1,ge=new tt,de=null,Re=new tt(0,0,0,0);return{setMask:function(ae){de!==ae&&!U&&(e.colorMask(ae,ae,ae,ae),de=ae)},setLocked:function(ae){U=ae},setClear:function(ae,K,Ae,Ne,vt){vt===!0&&(ae*=Ne,K*=Ne,Ae*=Ne),ge.set(ae,K,Ae,Ne),Re.equals(ge)===!1&&(e.clearColor(ae,K,Ae,Ne),Re.copy(ge))},reset:function(){U=!1,de=null,Re.set(-1,0,0,0)}}}function r(){let U=!1,ge=!1,de=null,Re=null,ae=null;return{setReversed:function(K){if(ge!==K){let Ae=t.get("EXT_clip_control");K?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ge=K;let Ne=ae;ae=null,this.setClear(Ne)}},getReversed:function(){return ge},setTest:function(K){K?he(e.DEPTH_TEST):xe(e.DEPTH_TEST)},setMask:function(K){de!==K&&!U&&(e.depthMask(K),de=K)},setFunc:function(K){if(ge&&(K=$M[K]),Re!==K){switch(K){case Is:e.depthFunc(e.NEVER);break;case Ps:e.depthFunc(e.ALWAYS);break;case Ls:e.depthFunc(e.LESS);break;case Ur:e.depthFunc(e.LEQUAL);break;case Us:e.depthFunc(e.EQUAL);break;case Ds:e.depthFunc(e.GEQUAL);break;case Ns:e.depthFunc(e.GREATER);break;case Os:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Re=K}},setLocked:function(K){U=K},setClear:function(K){ae!==K&&(ge&&(K=1-K),e.clearDepth(K),ae=K)},reset:function(){U=!1,de=null,Re=null,ae=null,ge=!1}}}function a(){let U=!1,ge=null,de=null,Re=null,ae=null,K=null,Ae=null,Ne=null,vt=null;return{setTest:function(nt){U||(nt?he(e.STENCIL_TEST):xe(e.STENCIL_TEST))},setMask:function(nt){ge!==nt&&!U&&(e.stencilMask(nt),ge=nt)},setFunc:function(nt,xi,yi){(de!==nt||Re!==xi||ae!==yi)&&(e.stencilFunc(nt,xi,yi),de=nt,Re=xi,ae=yi)},setOp:function(nt,xi,yi){(K!==nt||Ae!==xi||Ne!==yi)&&(e.stencilOp(nt,xi,yi),K=nt,Ae=xi,Ne=yi)},setLocked:function(nt){U=nt},setClear:function(nt){vt!==nt&&(e.clearStencil(nt),vt=nt)},reset:function(){U=!1,ge=null,de=null,Re=null,ae=null,K=null,Ae=null,Ne=null,vt=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,_=null,y=null,C=null,E=null,A=new _e(0,0,0),P=0,b=!1,S=null,I=null,B=null,H=null,z=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,F=e.getParameter(e.VERSION);F.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(F)[1]),G=ee>=1):F.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),G=ee>=2);let te=null,le={},Ue=e.getParameter(e.SCISSOR_BOX),De=e.getParameter(e.VIEWPORT),$e=new tt().fromArray(Ue),Ve=new tt().fromArray(De);function X(U,ge,de,Re){let ae=new Uint8Array(4),K=e.createTexture();e.bindTexture(U,K),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<de;Ae++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(ge,0,e.RGBA,1,1,Re,0,e.RGBA,e.UNSIGNED_BYTE,ae):e.texImage2D(ge+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ae);return K}let ue={};ue[e.TEXTURE_2D]=X(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=X(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=X(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=X(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),he(e.DEPTH_TEST),s.setFunc(Ur),q(!1),pe(Ul),he(e.CULL_FACE),$(Fi);function he(U){c[U]!==!0&&(e.enable(U),c[U]=!0)}function xe(U){c[U]!==!1&&(e.disable(U),c[U]=!1)}function Le(U,ge){return u[U]!==ge?(e.bindFramebuffer(U,ge),u[U]=ge,U===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ge),U===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ge),!0):!1}function Me(U,ge){let de=p,Re=!1;if(U){de=d.get(ge),de===void 0&&(de=[],d.set(ge,de));let ae=U.textures;if(de.length!==ae.length||de[0]!==e.COLOR_ATTACHMENT0){for(let K=0,Ae=ae.length;K<Ae;K++)de[K]=e.COLOR_ATTACHMENT0+K;de.length=ae.length,Re=!0}}else de[0]!==e.BACK&&(de[0]=e.BACK,Re=!0);Re&&e.drawBuffers(de)}function Ze(U){return g!==U?(e.useProgram(U),g=U,!0):!1}let L={[Qi]:e.FUNC_ADD,[Bu]:e.FUNC_SUBTRACT,[zu]:e.FUNC_REVERSE_SUBTRACT};L[Hu]=e.MIN,L[ku]=e.MAX;let Y={[Vu]:e.ZERO,[Gu]:e.ONE,[Wu]:e.SRC_COLOR,[Rs]:e.SRC_ALPHA,[Zu]:e.SRC_ALPHA_SATURATE,[Yu]:e.DST_COLOR,[ju]:e.DST_ALPHA,[Xu]:e.ONE_MINUS_SRC_COLOR,[Cs]:e.ONE_MINUS_SRC_ALPHA,[Ju]:e.ONE_MINUS_DST_COLOR,[qu]:e.ONE_MINUS_DST_ALPHA,[Ku]:e.CONSTANT_COLOR,[$u]:e.ONE_MINUS_CONSTANT_COLOR,[Qu]:e.CONSTANT_ALPHA,[ed]:e.ONE_MINUS_CONSTANT_ALPHA};function $(U,ge,de,Re,ae,K,Ae,Ne,vt,nt){if(U===Fi){v===!0&&(xe(e.BLEND),v=!1);return}if(v===!1&&(he(e.BLEND),v=!0),U!==Fu){if(U!==m||nt!==b){if((f!==Qi||y!==Qi)&&(e.blendEquation(e.FUNC_ADD),f=Qi,y=Qi),nt)switch(U){case Pr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case As:e.blendFunc(e.ONE,e.ONE);break;case Dl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Nl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Pr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case As:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Dl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,_=null,C=null,E=null,A.set(0,0,0),P=0,m=U,b=nt}return}ae=ae||ge,K=K||de,Ae=Ae||Re,(ge!==f||ae!==y)&&(e.blendEquationSeparate(L[ge],L[ae]),f=ge,y=ae),(de!==x||Re!==_||K!==C||Ae!==E)&&(e.blendFuncSeparate(Y[de],Y[Re],Y[K],Y[Ae]),x=de,_=Re,C=K,E=Ae),(Ne.equals(A)===!1||vt!==P)&&(e.blendColor(Ne.r,Ne.g,Ne.b,vt),A.copy(Ne),P=vt),m=U,b=!1}function ie(U,ge){U.side===di?xe(e.CULL_FACE):he(e.CULL_FACE);let de=U.side===Dt;ge&&(de=!de),q(de),U.blending===Pr&&U.transparent===!1?$(Fi):$(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),n.setMask(U.colorWrite);let Re=U.stencilWrite;o.setTest(Re),Re&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):xe(e.SAMPLE_ALPHA_TO_COVERAGE)}function q(U){S!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),S=U)}function pe(U){U!==Du?(he(e.CULL_FACE),U!==I&&(U===Ul?e.cullFace(e.BACK):U===Nu?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):xe(e.CULL_FACE),I=U}function ne(U){U!==B&&(G&&e.lineWidth(U),B=U)}function oe(U,ge,de){U?(he(e.POLYGON_OFFSET_FILL),(H!==ge||z!==de)&&(e.polygonOffset(ge,de),H=ge,z=de)):xe(e.POLYGON_OFFSET_FILL)}function Ge(U){U?he(e.SCISSOR_TEST):xe(e.SCISSOR_TEST)}function qe(U){U===void 0&&(U=e.TEXTURE0+J-1),te!==U&&(e.activeTexture(U),te=U)}function We(U,ge,de){de===void 0&&(te===null?de=e.TEXTURE0+J-1:de=te);let Re=le[de];Re===void 0&&(Re={type:void 0,texture:void 0},le[de]=Re),(Re.type!==U||Re.texture!==ge)&&(te!==de&&(e.activeTexture(de),te=de),e.bindTexture(U,ge||ue[U]),Re.type=U,Re.texture=ge)}function R(){let U=le[te];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{e.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function N(){try{e.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{e.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{e.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{e.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{e.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{e.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{e.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{e.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{e.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(U){$e.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),$e.copy(U))}function Oe(U){Ve.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),Ve.copy(U))}function Pe(U,ge){let de=h.get(ge);de===void 0&&(de=new WeakMap,h.set(ge,de));let Re=de.get(U);Re===void 0&&(Re=e.getUniformBlockIndex(ge,U.name),de.set(U,Re))}function ve(U,ge){let de=h.get(ge).get(U);l.get(ge)!==de&&(e.uniformBlockBinding(ge,de,U.__bindingPointIndex),l.set(ge,de))}function Ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},te=null,le={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,_=null,y=null,C=null,E=null,A=new _e(0,0,0),P=0,b=!1,S=null,I=null,B=null,H=null,z=null,$e.set(0,0,e.canvas.width,e.canvas.height),Ve.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:he,disable:xe,bindFramebuffer:Le,drawBuffers:Me,useProgram:Ze,setBlending:$,setMaterial:ie,setFlipSided:q,setCullFace:pe,setLineWidth:ne,setPolygonOffset:oe,setScissorTest:Ge,activeTexture:qe,bindTexture:We,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:N,texImage2D:Ce,texImage3D:se,updateUBOMapping:Pe,uniformBlockBinding:ve,texStorage2D:ce,texStorage3D:Te,texSubImage2D:j,texSubImage3D:Z,compressedTexSubImage2D:W,compressedTexSubImage3D:be,scissor:fe,viewport:Oe,reset:Ke}}function e1(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Q,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):hn("canvas")}function v(R,M,N){let j=1,Z=We(R);if((Z.width>N||Z.height>N)&&(j=N/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let W=Math.floor(j*Z.width),be=Math.floor(j*Z.height);u===void 0&&(u=g(W,be));let ce=M?g(W,be):u;return ce.width=W,ce.height=be,ce.getContext("2d").drawImage(R,0,0,W,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+W+"x"+be+")."),ce}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){e.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(R,M,N,j,Z=!1){if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let W=M;if(M===e.RED&&(N===e.FLOAT&&(W=e.R32F),N===e.HALF_FLOAT&&(W=e.R16F),N===e.UNSIGNED_BYTE&&(W=e.R8)),M===e.RED_INTEGER&&(N===e.UNSIGNED_BYTE&&(W=e.R8UI),N===e.UNSIGNED_SHORT&&(W=e.R16UI),N===e.UNSIGNED_INT&&(W=e.R32UI),N===e.BYTE&&(W=e.R8I),N===e.SHORT&&(W=e.R16I),N===e.INT&&(W=e.R32I)),M===e.RG&&(N===e.FLOAT&&(W=e.RG32F),N===e.HALF_FLOAT&&(W=e.RG16F),N===e.UNSIGNED_BYTE&&(W=e.RG8)),M===e.RG_INTEGER&&(N===e.UNSIGNED_BYTE&&(W=e.RG8UI),N===e.UNSIGNED_SHORT&&(W=e.RG16UI),N===e.UNSIGNED_INT&&(W=e.RG32UI),N===e.BYTE&&(W=e.RG8I),N===e.SHORT&&(W=e.RG16I),N===e.INT&&(W=e.RG32I)),M===e.RGB_INTEGER&&(N===e.UNSIGNED_BYTE&&(W=e.RGB8UI),N===e.UNSIGNED_SHORT&&(W=e.RGB16UI),N===e.UNSIGNED_INT&&(W=e.RGB32UI),N===e.BYTE&&(W=e.RGB8I),N===e.SHORT&&(W=e.RGB16I),N===e.INT&&(W=e.RGB32I)),M===e.RGBA_INTEGER&&(N===e.UNSIGNED_BYTE&&(W=e.RGBA8UI),N===e.UNSIGNED_SHORT&&(W=e.RGBA16UI),N===e.UNSIGNED_INT&&(W=e.RGBA32UI),N===e.BYTE&&(W=e.RGBA8I),N===e.SHORT&&(W=e.RGBA16I),N===e.INT&&(W=e.RGBA32I)),M===e.RGB&&(N===e.UNSIGNED_INT_5_9_9_9_REV&&(W=e.RGB9_E5),N===e.UNSIGNED_INT_10F_11F_11F_REV&&(W=e.R11F_G11F_B10F)),M===e.RGBA){let be=Z?on:Qe.getTransfer(j);N===e.FLOAT&&(W=e.RGBA32F),N===e.HALF_FLOAT&&(W=e.RGBA16F),N===e.UNSIGNED_BYTE&&(W=be===rt?e.SRGB8_ALPHA8:e.RGBA8),N===e.UNSIGNED_SHORT_4_4_4_4&&(W=e.RGBA4),N===e.UNSIGNED_SHORT_5_5_5_1&&(W=e.RGB5_A1)}return(W===e.R16F||W===e.R32F||W===e.RG16F||W===e.RG32F||W===e.RGBA16F||W===e.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function y(R,M){let N;return R?M===null||M===Vi||M===va?N=e.DEPTH24_STENCIL8:M===Wt?N=e.DEPTH32F_STENCIL8:M===ga&&(N=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Vi||M===va?N=e.DEPTH_COMPONENT24:M===Wt?N=e.DEPTH_COMPONENT32F:M===ga&&(N=e.DEPTH_COMPONENT16),N}function C(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==At&&R.minFilter!==xt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function E(R){let M=R.target;M.removeEventListener("dispose",E),P(M),M.isVideoTexture&&c.delete(M)}function A(R){let M=R.target;M.removeEventListener("dispose",A),S(M)}function P(R){let M=r.get(R);if(M.__webglInit===void 0)return;let N=R.source,j=d.get(N);if(j){let Z=j[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&b(R),Object.keys(j).length===0&&d.delete(N)}r.remove(R)}function b(R){let M=r.get(R);e.deleteTexture(M.__webglTexture);let N=R.source,j=d.get(N);delete j[M.__cacheKey],s.memory.textures--}function S(R){let M=r.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),r.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let Z=0;Z<M.__webglFramebuffer[j].length;Z++)e.deleteFramebuffer(M.__webglFramebuffer[j][Z]);else e.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)e.deleteFramebuffer(M.__webglFramebuffer[j]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let N=R.textures;for(let j=0,Z=N.length;j<Z;j++){let W=r.get(N[j]);W.__webglTexture&&(e.deleteTexture(W.__webglTexture),s.memory.textures--),r.remove(N[j])}r.remove(R)}let I=0;function B(){I=0}function H(){let R=I;return R>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+a.maxTextures),I+=1,R}function z(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function J(R,M){let N=r.get(R);if(R.isVideoTexture&&Ge(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&N.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(N,R,M);return}}else R.isExternalTexture&&(N.__webglTexture=R.sourceTexture?R.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+M)}function G(R,M){let N=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){ue(N,R,M);return}i.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+M)}function ee(R,M){let N=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){ue(N,R,M);return}i.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+M)}function F(R,M){let N=r.get(R);if(R.version>0&&N.__version!==R.version){he(N,R,M);return}i.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+M)}let te={[fa]:e.REPEAT,[ii]:e.CLAMP_TO_EDGE,[an]:e.MIRRORED_REPEAT},le={[At]:e.NEAREST,[Kl]:e.NEAREST_MIPMAP_NEAREST,[ua]:e.NEAREST_MIPMAP_LINEAR,[xt]:e.LINEAR,[qa]:e.LINEAR_MIPMAP_NEAREST,[pi]:e.LINEAR_MIPMAP_LINEAR},Ue={[gd]:e.NEVER,[Sd]:e.ALWAYS,[vd]:e.LESS,[sh]:e.LEQUAL,[_d]:e.EQUAL,[Md]:e.GEQUAL,[xd]:e.GREATER,[yd]:e.NOTEQUAL};function De(R,M){if(M.type===Wt&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===xt||M.magFilter===qa||M.magFilter===ua||M.magFilter===pi||M.minFilter===xt||M.minFilter===qa||M.minFilter===ua||M.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,te[M.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,te[M.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,te[M.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,le[M.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,le[M.minFilter]),M.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Ue[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===At||M.minFilter!==ua&&M.minFilter!==pi||M.type===Wt&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function $e(R,M){let N=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",E));let j=M.source,Z=d.get(j);Z===void 0&&(Z={},d.set(j,Z));let W=z(M);if(W!==R.__cacheKey){Z[W]===void 0&&(Z[W]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,N=!0),Z[W].usedTimes++;let be=Z[R.__cacheKey];be!==void 0&&(Z[R.__cacheKey].usedTimes--,be.usedTimes===0&&b(M)),R.__cacheKey=W,R.__webglTexture=Z[W].texture}return N}function Ve(R,M,N){return Math.floor(Math.floor(R/N)/M)}function X(R,M,N,j){let Z=R.updateRanges;if(Z.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,N,j,M.data);else{Z.sort((Ce,se)=>Ce.start-se.start);let W=0;for(let Ce=1;Ce<Z.length;Ce++){let se=Z[W],fe=Z[Ce],Oe=se.start+se.count,Pe=Ve(fe.start,M.width,4),ve=Ve(se.start,M.width,4);fe.start<=Oe+1&&Pe===ve&&Ve(fe.start+fe.count-1,M.width,4)===Pe?se.count=Math.max(se.count,fe.start+fe.count-se.start):(++W,Z[W]=fe)}Z.length=W+1;let be=e.getParameter(e.UNPACK_ROW_LENGTH),ce=e.getParameter(e.UNPACK_SKIP_PIXELS),Te=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let Ce=0,se=Z.length;Ce<se;Ce++){let fe=Z[Ce],Oe=Math.floor(fe.start/4),Pe=Math.ceil(fe.count/4),ve=Oe%M.width,Ke=Math.floor(Oe/M.width),U=Pe;e.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ke),i.texSubImage2D(e.TEXTURE_2D,0,ve,Ke,U,1,N,j,M.data)}R.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,be),e.pixelStorei(e.UNPACK_SKIP_PIXELS,ce),e.pixelStorei(e.UNPACK_SKIP_ROWS,Te)}}function ue(R,M,N){let j=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=e.TEXTURE_3D);let Z=$e(R,M),W=M.source;i.bindTexture(j,R.__webglTexture,e.TEXTURE0+N);let be=r.get(W);if(W.version!==be.__version||Z===!0){i.activeTexture(e.TEXTURE0+N);let ce=Qe.getPrimaries(Qe.workingColorSpace),Te=M.colorSpace===Di?null:Qe.getPrimaries(M.colorSpace),Ce=M.colorSpace===Di||ce===Te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let se=v(M.image,!1,a.maxTextureSize);se=qe(M,se);let fe=n.convert(M.format,M.colorSpace),Oe=n.convert(M.type),Pe=_(M.internalFormat,fe,Oe,M.colorSpace,M.isVideoTexture);De(j,M);let ve,Ke=M.mipmaps,U=M.isVideoTexture!==!0,ge=be.__version===void 0||Z===!0,de=W.dataReady,Re=C(M,se);if(M.isDepthTexture)Pe=y(M.format===xa,M.type),ge&&(U?i.texStorage2D(e.TEXTURE_2D,1,Pe,se.width,se.height):i.texImage2D(e.TEXTURE_2D,0,Pe,se.width,se.height,0,fe,Oe,null));else if(M.isDataTexture)if(Ke.length>0){U&&ge&&i.texStorage2D(e.TEXTURE_2D,Re,Pe,Ke[0].width,Ke[0].height);for(let ae=0,K=Ke.length;ae<K;ae++)ve=Ke[ae],U?de&&i.texSubImage2D(e.TEXTURE_2D,ae,0,0,ve.width,ve.height,fe,Oe,ve.data):i.texImage2D(e.TEXTURE_2D,ae,Pe,ve.width,ve.height,0,fe,Oe,ve.data);M.generateMipmaps=!1}else U?(ge&&i.texStorage2D(e.TEXTURE_2D,Re,Pe,se.width,se.height),de&&X(M,se,fe,Oe)):i.texImage2D(e.TEXTURE_2D,0,Pe,se.width,se.height,0,fe,Oe,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&ge&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Re,Pe,Ke[0].width,Ke[0].height,se.depth);for(let ae=0,K=Ke.length;ae<K;ae++)if(ve=Ke[ae],M.format!==Ut)if(fe!==null)if(U){if(de)if(M.layerUpdates.size>0){let Ae=jl(ve.width,ve.height,M.format,M.type);for(let Ne of M.layerUpdates){let vt=ve.data.subarray(Ne*Ae/ve.data.BYTES_PER_ELEMENT,(Ne+1)*Ae/ve.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,Ne,ve.width,ve.height,1,fe,vt)}M.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,ve.width,ve.height,se.depth,fe,ve.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ae,Pe,ve.width,ve.height,se.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?de&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ae,0,0,0,ve.width,ve.height,se.depth,fe,Oe,ve.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ae,Pe,ve.width,ve.height,se.depth,0,fe,Oe,ve.data)}else{U&&ge&&i.texStorage2D(e.TEXTURE_2D,Re,Pe,Ke[0].width,Ke[0].height);for(let ae=0,K=Ke.length;ae<K;ae++)ve=Ke[ae],M.format!==Ut?fe!==null?U?de&&i.compressedTexSubImage2D(e.TEXTURE_2D,ae,0,0,ve.width,ve.height,fe,ve.data):i.compressedTexImage2D(e.TEXTURE_2D,ae,Pe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?de&&i.texSubImage2D(e.TEXTURE_2D,ae,0,0,ve.width,ve.height,fe,Oe,ve.data):i.texImage2D(e.TEXTURE_2D,ae,Pe,ve.width,ve.height,0,fe,Oe,ve.data)}else if(M.isDataArrayTexture)if(U){if(ge&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Re,Pe,se.width,se.height,se.depth),de)if(M.layerUpdates.size>0){let ae=jl(se.width,se.height,M.format,M.type);for(let K of M.layerUpdates){let Ae=se.data.subarray(K*ae/se.data.BYTES_PER_ELEMENT,(K+1)*ae/se.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,se.width,se.height,1,fe,Oe,Ae)}M.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,fe,Oe,se.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Pe,se.width,se.height,se.depth,0,fe,Oe,se.data);else if(M.isData3DTexture)U?(ge&&i.texStorage3D(e.TEXTURE_3D,Re,Pe,se.width,se.height,se.depth),de&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,fe,Oe,se.data)):i.texImage3D(e.TEXTURE_3D,0,Pe,se.width,se.height,se.depth,0,fe,Oe,se.data);else if(M.isFramebufferTexture){if(ge)if(U)i.texStorage2D(e.TEXTURE_2D,Re,Pe,se.width,se.height);else{let ae=se.width,K=se.height;for(let Ae=0;Ae<Re;Ae++)i.texImage2D(e.TEXTURE_2D,Ae,Pe,ae,K,0,fe,Oe,null),ae>>=1,K>>=1}}else if(Ke.length>0){if(U&&ge){let ae=We(Ke[0]);i.texStorage2D(e.TEXTURE_2D,Re,Pe,ae.width,ae.height)}for(let ae=0,K=Ke.length;ae<K;ae++)ve=Ke[ae],U?de&&i.texSubImage2D(e.TEXTURE_2D,ae,0,0,fe,Oe,ve):i.texImage2D(e.TEXTURE_2D,ae,Pe,fe,Oe,ve);M.generateMipmaps=!1}else if(U){if(ge){let ae=We(se);i.texStorage2D(e.TEXTURE_2D,Re,Pe,ae.width,ae.height)}de&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,Oe,se)}else i.texImage2D(e.TEXTURE_2D,0,Pe,fe,Oe,se);m(M)&&f(j),be.__version=W.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function he(R,M,N){if(M.image.length!==6)return;let j=$e(R,M),Z=M.source;i.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+N);let W=r.get(Z);if(Z.version!==W.__version||j===!0){i.activeTexture(e.TEXTURE0+N);let be=Qe.getPrimaries(Qe.workingColorSpace),ce=M.colorSpace===Di?null:Qe.getPrimaries(M.colorSpace),Te=M.colorSpace===Di||be===ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ce=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,fe=[];for(let K=0;K<6;K++)!Ce&&!se?fe[K]=v(M.image[K],!0,a.maxCubemapSize):fe[K]=se?M.image[K].image:M.image[K],fe[K]=qe(M,fe[K]);let Oe=fe[0],Pe=n.convert(M.format,M.colorSpace),ve=n.convert(M.type),Ke=_(M.internalFormat,Pe,ve,M.colorSpace),U=M.isVideoTexture!==!0,ge=W.__version===void 0||j===!0,de=Z.dataReady,Re=C(M,Oe);De(e.TEXTURE_CUBE_MAP,M);let ae;if(Ce){U&&ge&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Re,Ke,Oe.width,Oe.height);for(let K=0;K<6;K++){ae=fe[K].mipmaps;for(let Ae=0;Ae<ae.length;Ae++){let Ne=ae[Ae];M.format!==Ut?Pe!==null?U?de&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae,0,0,Ne.width,Ne.height,Pe,Ne.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae,Ke,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?de&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae,0,0,Ne.width,Ne.height,Pe,ve,Ne.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae,Ke,Ne.width,Ne.height,0,Pe,ve,Ne.data)}}}else{if(ae=M.mipmaps,U&&ge){ae.length>0&&Re++;let K=We(fe[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Re,Ke,K.width,K.height)}for(let K=0;K<6;K++)if(se){U?de&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,fe[K].width,fe[K].height,Pe,ve,fe[K].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ke,fe[K].width,fe[K].height,0,Pe,ve,fe[K].data);for(let Ae=0;Ae<ae.length;Ae++){let Ne=ae[Ae].image[K].image;U?de&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae+1,0,0,Ne.width,Ne.height,Pe,ve,Ne.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae+1,Ke,Ne.width,Ne.height,0,Pe,ve,Ne.data)}}else{U?de&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Pe,ve,fe[K]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ke,Pe,ve,fe[K]);for(let Ae=0;Ae<ae.length;Ae++){let Ne=ae[Ae];U?de&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae+1,0,0,Pe,ve,Ne.image[K]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae+1,Ke,Pe,ve,Ne.image[K])}}}m(M)&&f(e.TEXTURE_CUBE_MAP),W.__version=Z.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function xe(R,M,N,j,Z,W){let be=n.convert(N.format,N.colorSpace),ce=n.convert(N.type),Te=_(N.internalFormat,be,ce,N.colorSpace),Ce=r.get(M),se=r.get(N);if(se.__renderTarget=M,!Ce.__hasExternalTextures){let fe=Math.max(1,M.width>>W),Oe=Math.max(1,M.height>>W);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?i.texImage3D(Z,W,Te,fe,Oe,M.depth,0,be,ce,null):i.texImage2D(Z,W,Te,fe,Oe,0,be,ce,null)}i.bindFramebuffer(e.FRAMEBUFFER,R),oe(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,Z,se.__webglTexture,0,ne(M)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,Z,se.__webglTexture,W),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Le(R,M,N){if(e.bindRenderbuffer(e.RENDERBUFFER,R),M.depthBuffer){let j=M.depthTexture,Z=j&&j.isDepthTexture?j.type:null,W=y(M.stencilBuffer,Z),be=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=ne(M);oe(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce,W,M.width,M.height):N?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce,W,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,W,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,be,e.RENDERBUFFER,R)}else{let j=M.textures;for(let Z=0;Z<j.length;Z++){let W=j[Z],be=n.convert(W.format,W.colorSpace),ce=n.convert(W.type),Te=_(W.internalFormat,be,ce,W.colorSpace),Ce=ne(M);N&&oe(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce,Te,M.width,M.height):oe(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce,Te,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,Te,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Me(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=r.get(M.depthTexture);N.__renderTarget=M,(!N.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);let j=N.__webglTexture,Z=ne(M);if(M.depthTexture.format===_a)oe(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(M.depthTexture.format===xa)oe(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ze(R){let M=r.get(R),N=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){let Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=j}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let j=R.texture.mipmaps;j&&j.length>0?Me(M.__webglFramebuffer[0],R):Me(M.__webglFramebuffer,R)}else if(N){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=e.createRenderbuffer(),Le(M.__webglDepthbuffer[j],R,!1);else{let Z=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,W),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,W)}}else{let j=R.texture.mipmaps;if(j&&j.length>0?i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Le(M.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,W),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,W)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function L(R,M,N){let j=r.get(R);M!==void 0&&xe(j.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),N!==void 0&&Ze(R)}function Y(R){let M=R.texture,N=r.get(R),j=r.get(M);R.addEventListener("dispose",A);let Z=R.textures,W=R.isWebGLCubeRenderTarget===!0,be=Z.length>1;if(be||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=M.version,s.memory.textures++),W){N.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer[ce]=[];for(let Te=0;Te<M.mipmaps.length;Te++)N.__webglFramebuffer[ce][Te]=e.createFramebuffer()}else N.__webglFramebuffer[ce]=e.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer=[];for(let ce=0;ce<M.mipmaps.length;ce++)N.__webglFramebuffer[ce]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(be)for(let ce=0,Te=Z.length;ce<Te;ce++){let Ce=r.get(Z[ce]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=e.createTexture(),s.memory.textures++)}if(R.samples>0&&oe(R)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ce=0;ce<Z.length;ce++){let Te=Z[ce];N.__webglColorRenderbuffer[ce]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[ce]);let Ce=n.convert(Te.format,Te.colorSpace),se=n.convert(Te.type),fe=_(Te.internalFormat,Ce,se,Te.colorSpace,R.isXRRenderTarget===!0),Oe=ne(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe,fe,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,N.__webglColorRenderbuffer[ce])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(N.__webglDepthRenderbuffer=e.createRenderbuffer(),Le(N.__webglDepthRenderbuffer,R,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(W){i.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),De(e.TEXTURE_CUBE_MAP,M);for(let ce=0;ce<6;ce++)if(M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)xe(N.__webglFramebuffer[ce][Te],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te);else xe(N.__webglFramebuffer[ce],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(M)&&f(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(be){for(let ce=0,Te=Z.length;ce<Te;ce++){let Ce=Z[ce],se=r.get(Ce),fe=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(fe,se.__webglTexture),De(fe,Ce),xe(N.__webglFramebuffer,R,Ce,e.COLOR_ATTACHMENT0+ce,fe,0),m(Ce)&&f(fe)}i.unbindTexture()}else{let ce=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(ce,j.__webglTexture),De(ce,M),M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)xe(N.__webglFramebuffer[Te],R,M,e.COLOR_ATTACHMENT0,ce,Te);else xe(N.__webglFramebuffer,R,M,e.COLOR_ATTACHMENT0,ce,0);m(M)&&f(ce),i.unbindTexture()}R.depthBuffer&&Ze(R)}function $(R){let M=R.textures;for(let N=0,j=M.length;N<j;N++){let Z=M[N];if(m(Z)){let W=x(R),be=r.get(Z).__webglTexture;i.bindTexture(W,be),f(W),i.unbindTexture()}}}let ie=[],q=[];function pe(R){if(R.samples>0){if(oe(R)===!1){let M=R.textures,N=R.width,j=R.height,Z=e.COLOR_BUFFER_BIT,W=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=r.get(R),ce=M.length>1;if(ce)for(let Ce=0;Ce<M.length;Ce++)i.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let Te=R.texture.mipmaps;Te&&Te.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ce=0;Ce<M.length;Ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),ce){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,be.__webglColorRenderbuffer[Ce]);let se=r.get(M[Ce]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,se,0)}e.blitFramebuffer(0,0,N,j,0,0,N,j,Z,e.NEAREST),l===!0&&(ie.length=0,q.length=0,ie.push(e.COLOR_ATTACHMENT0+Ce),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ie.push(W),q.push(W),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,q)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ie))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ce)for(let Ce=0;Ce<M.length;Ce++){i.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.RENDERBUFFER,be.__webglColorRenderbuffer[Ce]);let se=r.get(M[Ce]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ce,e.TEXTURE_2D,se,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function ne(R){return Math.min(a.maxSamples,R.samples)}function oe(R){let M=r.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ge(R){let M=s.render.frame;c.get(R)!==M&&(c.set(R,M),R.update())}function qe(R,M){let N=R.colorSpace,j=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||N!==ar&&N!==Di&&(Qe.getTransfer(N)===rt?(j!==Ut||Z!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),M}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=J,this.setTexture2DArray=G,this.setTexture3D=ee,this.setTextureCube=F,this.rebindTextures=L,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=oe}function fm(e,t){function i(r,a=Di){let n,s=Qe.getTransfer(a);if(r===ri)return e.UNSIGNED_BYTE;if(r===yo)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Mo)return e.UNSIGNED_SHORT_5_5_5_1;if(r===eh)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===th)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===$l)return e.BYTE;if(r===Ql)return e.SHORT;if(r===ga)return e.UNSIGNED_SHORT;if(r===xo)return e.INT;if(r===Vi)return e.UNSIGNED_INT;if(r===Wt)return e.FLOAT;if(r===Fr)return e.HALF_FLOAT;if(r===ih)return e.ALPHA;if(r===rh)return e.RGB;if(r===Ut)return e.RGBA;if(r===_a)return e.DEPTH_COMPONENT;if(r===xa)return e.DEPTH_STENCIL;if(r===yn)return e.RED;if(r===Mn)return e.RED_INTEGER;if(r===ah)return e.RG;if(r===So)return e.RG_INTEGER;if(r===bo)return e.RGBA_INTEGER;if(r===Ya||r===Ja||r===Za||r===Ka)if(s===rt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Ya)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ja)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Za)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ka)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Ya)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ja)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Za)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ka)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Fs||r===Bs||r===zs||r===Hs)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Fs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Bs)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===zs)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Hs)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ks||r===Vs||r===Gs)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===ks||r===Vs)return s===rt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Gs)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ws||r===Xs||r===js||r===qs||r===Ys||r===Js||r===Zs||r===Ks||r===$s||r===Qs||r===eo||r===to||r===io||r===ro)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Ws)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Xs)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===js)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===qs)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ys)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Js)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Zs)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ks)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===$s)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Qs)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===eo)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===to)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===io)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ro)return s===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ao||r===no||r===so)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===ao)return s===rt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===no)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===so)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===oo||r===lo||r===ho||r===co)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===oo)return n.COMPRESSED_RED_RGTC1_EXT;if(r===lo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ho)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===co)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===va?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,r1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new xh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ai({vertexShader:t1,fragmentShader:i1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},a1=class extends Ti{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,p=null,g=typeof XRWebGLBinding<"u",v=new r1,m={},f=t.getContextAttributes(),x=null,_=null,y=[],C=[],E=new Q,A=null,P=new wt;P.viewport=new tt;let b=new wt;b.viewport=new tt;let S=[P,b],I=new em,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ue=y[X];return ue===void 0&&(ue=new Es,y[X]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(X){let ue=y[X];return ue===void 0&&(ue=new Es,y[X]=ue),ue.getGripSpace()},this.getHand=function(X){let ue=y[X];return ue===void 0&&(ue=new Es,y[X]=ue),ue.getHandSpace()};function z(X){let ue=C.indexOf(X.inputSource);if(ue===-1)return;let he=y[ue];he!==void 0&&(he.update(X.inputSource,X.frame,l||n),he.dispatchEvent({type:X.type,data:X.inputSource}))}function J(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",G);for(let X=0;X<y.length;X++){let ue=C[X];ue!==null&&(C[X]=null,y[X].disconnect(ue))}B=null,H=null,v.reset();for(let X in m)delete m[X];e.setRenderTarget(x),d=null,u=null,c=null,r=null,_=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c===null&&g&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",J),r.addEventListener("inputsourceschange",G),f.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,he=null,xe=null;f.depth&&(xe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=f.stencil?xa:_a,he=f.stencil?va:Vi);let Le={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:a};c=this.getBinding(),u=c.createProjectionLayer(Le),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new fi(u.textureWidth,u.textureHeight,{format:Ut,type:ri,depthTexture:new _h(u.textureWidth,u.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ue={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new fi(d.framebufferWidth,d.framebufferHeight,{format:Ut,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),Ve.setContext(r),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(X){for(let ue=0;ue<X.removed.length;ue++){let he=X.removed[ue],xe=C.indexOf(he);xe>=0&&(C[xe]=null,y[xe].disconnect(he))}for(let ue=0;ue<X.added.length;ue++){let he=X.added[ue],xe=C.indexOf(he);if(xe===-1){for(let Me=0;Me<y.length;Me++)if(Me>=C.length){C.push(he),xe=Me;break}else if(C[Me]===null){C[Me]=he,xe=Me;break}if(xe===-1)break}let Le=y[xe];Le&&Le.connect(he)}}let ee=new T,F=new T;function te(X,ue,he){ee.setFromMatrixPosition(ue.matrixWorld),F.setFromMatrixPosition(he.matrixWorld);let xe=ee.distanceTo(F),Le=ue.projectionMatrix.elements,Me=he.projectionMatrix.elements,Ze=Le[14]/(Le[10]-1),L=Le[14]/(Le[10]+1),Y=(Le[9]+1)/Le[5],$=(Le[9]-1)/Le[5],ie=(Le[8]-1)/Le[0],q=(Me[8]+1)/Me[0],pe=Ze*ie,ne=Ze*q,oe=xe/(-ie+q),Ge=oe*-ie;if(ue.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ge),X.translateZ(oe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Le[10]===-1)X.projectionMatrix.copy(ue.projectionMatrix),X.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let qe=Ze+oe,We=L+oe,R=pe-Ge,M=ne+(xe-Ge),N=Y*L/We*qe,j=$*L/We*qe;X.projectionMatrix.makePerspective(R,M,N,j,qe,We),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function le(X,ue){ue===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ue.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let ue=X.near,he=X.far;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(he=v.depthFar)),I.near=b.near=P.near=ue,I.far=b.far=P.far=he,(B!==I.near||H!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,H=I.far),I.layers.mask=X.layers.mask|6,P.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;let xe=X.parent,Le=I.cameras;le(I,xe);for(let Me=0;Me<Le.length;Me++)le(Le[Me],xe);Le.length===2?te(I,P,b):I.projectionMatrix.copy(P.projectionMatrix),Ue(X,I,xe)};function Ue(X,ue,he){he===null?X.matrix.copy(ue.matrixWorld):(X.matrix.copy(he.matrixWorld),X.matrix.invert(),X.matrix.multiply(ue.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ue.projectionMatrix),X.projectionMatrixInverse.copy(ue.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ma*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(X){o=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(X){return m[X]};let De=null;function $e(X,ue){if(h=ue.getViewerPose(l||n),p=ue,h!==null){let he=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let xe=!1;he.length!==I.cameras.length&&(I.cameras.length=0,xe=!0);for(let Me=0;Me<he.length;Me++){let Ze=he[Me],L=null;if(d!==null)L=d.getViewport(Ze);else{let $=c.getViewSubImage(u,Ze);L=$.viewport,Me===0&&(e.setRenderTargetTextures(_,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(_))}let Y=S[Me];Y===void 0&&(Y=new wt,Y.layers.enable(Me),Y.viewport=new tt,S[Me]=Y),Y.matrix.fromArray(Ze.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Ze.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(L.x,L.y,L.width,L.height),Me===0&&(I.matrix.copy(Y.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),xe===!0&&I.cameras.push(Y)}let Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){c=i.getBinding();let Me=c.getDepthInformation(he[0]);Me&&Me.isValid&&Me.texture&&v.init(Me,r.renderState)}if(Le&&Le.includes("camera-access")&&g){e.state.unbindTexture(),c=i.getBinding();for(let Me=0;Me<he.length;Me++){let Ze=he[Me].camera;if(Ze){let L=m[Ze];L||(L=new xh,m[Ze]=L);let Y=c.getCameraImage(Ze);L.sourceTexture=Y}}}}for(let he=0;he<y.length;he++){let xe=C[he],Le=y[he];xe!==null&&Le!==void 0&&Le.update(xe,ue,l||n)}De&&De(X,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),p=null}let Ve=new cm;Ve.setAnimationLoop($e),this.setAnimationLoop=function(X){De=X},this.dispose=function(){}}},br=new gi,n1=new ke;function s1(e,t){function i(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,Nd(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,x,_,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?n(m,f):f.isMeshToonMaterial?(n(m,f),u(m,f)):f.isMeshPhongMaterial?(n(m,f),c(m,f)):f.isMeshStandardMaterial?(n(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(n(m,f),g(m,f)):f.isMeshDepthMaterial?n(m,f):f.isMeshDistanceMaterial?(n(m,f),v(m,f)):f.isMeshNormalMaterial?n(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,_):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,i(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Dt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,i(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Dt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,i(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,i(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=t.get(f),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,br.copy(y),br.x*=-1,br.y*=-1,br.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),m.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(br)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=_*.5,f.map&&(m.map.value=f.map,i(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Dt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function o1(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let y=_.program;r.uniformBlockBinding(x,y)}function h(x,_){let y=a[x.id];y===void 0&&(g(x),y=c(x),a[x.id]=y,x.addEventListener("dispose",m));let C=_.program;r.updateUBOMapping(x,C);let E=t.render.frame;n[x.id]!==E&&(d(x),n[x.id]=E)}function c(x){let _=u();x.__bindingPointIndex=_;let y=e.createBuffer(),C=x.__size,E=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,C,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=a[x.id],y=x.uniforms,C=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let E=0,A=y.length;E<A;E++){let P=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,S=P.length;b<S;b++){let I=P[b];if(p(I,E,b,C)===!0){let B=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],z=0;for(let J=0;J<H.length;J++){let G=H[J],ee=v(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,e.bufferSubData(e.UNIFORM_BUFFER,B+z,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,z),z+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,B,I.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(x,_,y,C){let E=x.value,A=_+"_"+y;if(C[A]===void 0)return typeof E=="number"||typeof E=="boolean"?C[A]=E:C[A]=E.clone(),!0;{let P=C[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return C[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(x){let _=x.uniforms,y=0,C=16;for(let A=0,P=_.length;A<P;A++){let b=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,I=b.length;S<I;S++){let B=b[S],H=Array.isArray(B.value)?B.value:[B.value];for(let z=0,J=H.length;z<J;z++){let G=H[z],ee=v(G),F=y%C,te=F%ee.boundary,le=F+te;y+=te,le!==0&&C-le<ee.storage&&(y+=C-le),B.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=ee.storage}}}let E=y%C;return E>0&&(y+=C-E),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let y=s.indexOf(_.__bindingPointIndex);s.splice(y,1),e.deleteBuffer(a[_.id]),delete a[_.id],delete n[_.id]}function f(){for(let x in a)e.deleteBuffer(a[x]);s=[],a={},n={}}return{bind:l,update:h,dispose:f}}var gm=class{constructor(e={}){let{canvas:t=Rd(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=n;let p=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,f=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,y=!1;this._outputColorSpace=Ht;let C=0,E=0,A=null,P=-1,b=null,S=new tt,I=new tt,B=null,H=new _e(0),z=0,J=t.width,G=t.height,ee=1,F=null,te=null,le=new tt(0,0,J,G),Ue=new tt(0,0,J,G),De=!1,$e=new Aa,Ve=!1,X=!1,ue=new ke,he=new T,xe=new tt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ze(){return A===null?ee:1}let L=i;function Y(w,O){return t.getContext(w,O)}try{let w={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",Re,!1),L===null){let O="webgl2";if(L=Y(O,w),L===null)throw Y(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let $,ie,q,pe,ne,oe,Ge,qe,We,R,M,N,j,Z,W,be,ce,Te,Ce,se,fe,Oe,Pe,ve;function Ke(){$=new xy(L),$.init(),Oe=new fm(L,$),ie=new dy(L,$,e,Oe),q=new QM(L,$),ie.reversedDepthBuffer&&u&&q.buffers.depth.setReversed(!0),pe=new Sy(L),ne=new HM,oe=new e1(L,$,q,ne,ie,Oe,pe),Ge=new my(_),qe=new _y(_),We=new Rv(L),Pe=new cy(L,We),R=new yy(L,We,pe,Pe),M=new wy(L,R,We,pe),Ce=new by(L,ie,oe),be=new py(ne),N=new zM(_,Ge,qe,$,ie,Pe,be),j=new s1(_,ne),Z=new VM,W=new YM($),Te=new hy(_,Ge,qe,q,M,d,o),ce=new KM(_,M,ie),ve=new o1(L,pe,ie,q),se=new uy(L,$,pe),fe=new My(L,$,pe),pe.programs=N.programs,_.capabilities=ie,_.extensions=$,_.properties=ne,_.renderLists=Z,_.shadowMap=ce,_.state=q,_.info=pe}Ke();let U=new a1(_,L);this.xr=U,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=$.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=$.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(w){w!==void 0&&(ee=w,this.setSize(J,G,!1))},this.getSize=function(w){return w.set(J,G)},this.setSize=function(w,O,k=!0){if(U.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=w,G=O,t.width=Math.floor(w*ee),t.height=Math.floor(O*ee),k===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(J*ee,G*ee).floor()},this.setDrawingBufferSize=function(w,O,k){J=w,G=O,ee=k,t.width=Math.floor(w*k),t.height=Math.floor(O*k),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(S)},this.getViewport=function(w){return w.copy(le)},this.setViewport=function(w,O,k,V){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,O,k,V),q.viewport(S.copy(le).multiplyScalar(ee).round())},this.getScissor=function(w){return w.copy(Ue)},this.setScissor=function(w,O,k,V){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,O,k,V),q.scissor(I.copy(Ue).multiplyScalar(ee).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(w){q.setScissorTest(De=w)},this.setOpaqueSort=function(w){F=w},this.setTransparentSort=function(w){te=w},this.getClearColor=function(w){return w.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,k=!0){let V=0;if(w){let D=!1;if(A!==null){let re=A.texture.format;D=re===bo||re===So||re===Mn}if(D){let re=A.texture.type,ye=re===ri||re===Vi||re===ga||re===va||re===yo||re===Mo,we=Te.getClearColor(),Ee=Te.getClearAlpha(),Be=we.r,He=we.g,ze=we.b;ye?(p[0]=Be,p[1]=He,p[2]=ze,p[3]=Ee,L.clearBufferuiv(L.COLOR,0,p)):(g[0]=Be,g[1]=He,g[2]=ze,g[3]=Ee,L.clearBufferiv(L.COLOR,0,g))}else V|=L.COLOR_BUFFER_BIT}O&&(V|=L.DEPTH_BUFFER_BIT),k&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Te.dispose(),Z.dispose(),W.dispose(),ne.dispose(),Ge.dispose(),qe.dispose(),M.dispose(),Pe.dispose(),ve.dispose(),N.dispose(),U.dispose(),U.removeEventListener("sessionstart",xi),U.removeEventListener("sessionend",yi),lr.stop()};function ge(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let w=pe.autoReset,O=ce.enabled,k=ce.autoUpdate,V=ce.needsUpdate,D=ce.type;Ke(),pe.autoReset=w,ce.enabled=O,ce.autoUpdate=k,ce.needsUpdate=V,ce.type=D}function Re(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ae(w){let O=w.target;O.removeEventListener("dispose",ae),K(O)}function K(w){Ae(w),ne.remove(w)}function Ae(w){let O=ne.get(w).programs;O!==void 0&&(O.forEach(function(k){N.releaseProgram(k)}),w.isShaderMaterial&&N.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,k,V,D,re){O===null&&(O=Le);let ye=D.isMesh&&D.matrixWorld.determinant()<0,we=_m(w,O,k,V,D);q.setMaterial(V,ye);let Ee=k.index,Be=1;if(V.wireframe===!0){if(Ee=R.getWireframeAttribute(k),Ee===void 0)return;Be=2}let He=k.drawRange,ze=k.attributes.position,et=He.start*Be,ot=(He.start+He.count)*Be;re!==null&&(et=Math.max(et,re.start*Be),ot=Math.min(ot,(re.start+re.count)*Be)),Ee!==null?(et=Math.max(et,0),ot=Math.min(ot,Ee.count)):ze!=null&&(et=Math.max(et,0),ot=Math.min(ot,ze.count));let ct=ot-et;if(ct<0||ct===1/0)return;Pe.setup(D,V,we,k,Ee);let ut,lt=se;if(Ee!==null&&(ut=We.get(Ee),lt=fe,lt.setIndex(ut)),D.isMesh)V.wireframe===!0?(q.setLineWidth(V.wireframeLinewidth*Ze()),lt.setMode(L.LINES)):lt.setMode(L.TRIANGLES);else if(D.isLine){let Ie=V.linewidth;Ie===void 0&&(Ie=1),q.setLineWidth(Ie*Ze()),D.isLineSegments?lt.setMode(L.LINES):D.isLineLoop?lt.setMode(L.LINE_LOOP):lt.setMode(L.LINE_STRIP)}else D.isPoints?lt.setMode(L.POINTS):D.isSprite&&lt.setMode(L.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)cn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if($.get("WEBGL_multi_draw"))lt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Ie=D._multiDrawStarts,Et=D._multiDrawCounts,Ai=D._multiDrawCount,si=Ee?We.get(Ee).bytesPerElement:1,Hr=ne.get(V).currentProgram.getUniforms();for(let qt=0;qt<Ai;qt++)Hr.setValue(L,"_gl_DrawID",qt),lt.render(Ie[qt]/si,Et[qt])}else if(D.isInstancedMesh)lt.renderInstances(et,ct,D.count);else if(k.isInstancedBufferGeometry){let Ie=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Et=Math.min(k.instanceCount,Ie);lt.renderInstances(et,ct,Et)}else lt.render(et,ct)};function Ne(w,O,k){w.transparent===!0&&w.side===di&&w.forceSinglePass===!1?(w.side=Dt,w.needsUpdate=!0,In(w,O,k),w.side=Hi,w.needsUpdate=!0,In(w,O,k),w.side=di):In(w,O,k)}this.compile=function(w,O,k=null){k===null&&(k=w),m=W.get(k),m.init(O),x.push(m),k.traverseVisible(function(D){D.isLight&&D.layers.test(O.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),w!==k&&w.traverseVisible(function(D){D.isLight&&D.layers.test(O.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),m.setupLights();let V=new Set;return w.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let re=D.material;if(re)if(Array.isArray(re))for(let ye=0;ye<re.length;ye++){let we=re[ye];Ne(we,k,D),V.add(we)}else Ne(re,k,D),V.add(re)}),m=x.pop(),V},this.compileAsync=function(w,O,k=null){let V=this.compile(w,O,k);return new Promise(D=>{function re(){if(V.forEach(function(ye){ne.get(ye).currentProgram.isReady()&&V.delete(ye)}),V.size===0){D(w);return}setTimeout(re,10)}$.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let vt=null;function nt(w){vt&&vt(w)}function xi(){lr.stop()}function yi(){lr.start()}let lr=new cm;lr.setAnimationLoop(nt),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(w){vt=w,U.setAnimationLoop(w),w===null?lr.stop():lr.start()},U.addEventListener("sessionstart",xi),U.addEventListener("sessionend",yi),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(U.cameraAutoUpdate===!0&&U.updateCamera(O),O=U.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,O,A),m=W.get(w,x.length),m.init(O),x.push(m),ue.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$e.setFromProjectionMatrix(ue,Zt,O.reversedDepth),X=this.localClippingEnabled,Ve=be.init(this.clippingPlanes,X),v=Z.get(w,f.length),v.init(),f.push(v),U.enabled===!0&&U.isPresenting===!0){let re=_.xr.getDepthSensingMesh();re!==null&&Fo(re,O,-1/0,_.sortObjects)}Fo(w,O,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(F,te),Me=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,Me&&Te.addToRenderList(v,w),this.info.render.frame++,Ve===!0&&be.beginShadows();let k=m.state.shadowsArray;ce.render(k,w,O),Ve===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=v.opaque,D=v.transmissive;if(m.setupLights(),O.isArrayCamera){let re=O.cameras;if(D.length>0)for(let ye=0,we=re.length;ye<we;ye++){let Ee=re[ye];ec(V,D,w,Ee)}Me&&Te.render(w);for(let ye=0,we=re.length;ye<we;ye++){let Ee=re[ye];Qh(v,w,Ee,Ee.viewport)}}else D.length>0&&ec(V,D,w,O),Me&&Te.render(w),Qh(v,w,O);A!==null&&E===0&&(oe.updateMultisampleRenderTarget(A),oe.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(_,w,O),Pe.resetDefaultState(),P=-1,b=null,x.pop(),x.length>0?(m=x[x.length-1],Ve===!0&&be.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function Fo(w,O,k,V){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$e.intersectsSprite(w)){V&&xe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ue);let re=M.update(w),ye=w.material;ye.visible&&v.push(w,re,ye,k,xe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$e.intersectsObject(w))){let re=M.update(w),ye=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),xe.copy(w.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),xe.copy(re.boundingSphere.center)),xe.applyMatrix4(w.matrixWorld).applyMatrix4(ue)),Array.isArray(ye)){let we=re.groups;for(let Ee=0,Be=we.length;Ee<Be;Ee++){let He=we[Ee],ze=ye[He.materialIndex];ze&&ze.visible&&v.push(w,re,ze,k,xe.z,He)}}else ye.visible&&v.push(w,re,ye,k,xe.z,null)}}let D=w.children;for(let re=0,ye=D.length;re<ye;re++)Fo(D[re],O,k,V)}function Qh(w,O,k,V){let D=w.opaque,re=w.transmissive,ye=w.transparent;m.setupLightsView(k),Ve===!0&&be.setGlobalState(_.clippingPlanes,k),V&&q.viewport(S.copy(V)),D.length>0&&Cn(D,O,k),re.length>0&&Cn(re,O,k),ye.length>0&&Cn(ye,O,k),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function ec(w,O,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new fi(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?Fr:ri,minFilter:pi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let D=m.state.transmissionRenderTarget[V.id],re=V.viewport||S;D.setSize(re.z*_.transmissionResolutionScale,re.w*_.transmissionResolutionScale);let ye=_.getRenderTarget(),we=_.getActiveCubeFace(),Ee=_.getActiveMipmapLevel();_.setRenderTarget(D),_.getClearColor(H),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),Me&&Te.render(k);let Be=_.toneMapping;_.toneMapping=Bi;let He=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),Ve===!0&&be.setGlobalState(_.clippingPlanes,V),Cn(w,k,V),oe.updateMultisampleRenderTarget(D),oe.updateRenderTargetMipmap(D),$.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let et=0,ot=O.length;et<ot;et++){let ct=O[et],ut=ct.object,lt=ct.geometry,Ie=ct.material,Et=ct.group;if(Ie.side===di&&ut.layers.test(V.layers)){let Ai=Ie.side;Ie.side=Dt,Ie.needsUpdate=!0,tc(ut,k,V,lt,Ie,Et),Ie.side=Ai,Ie.needsUpdate=!0,ze=!0}}ze===!0&&(oe.updateMultisampleRenderTarget(D),oe.updateRenderTargetMipmap(D))}_.setRenderTarget(ye,we,Ee),_.setClearColor(H,z),He!==void 0&&(V.viewport=He),_.toneMapping=Be}function Cn(w,O,k){let V=O.isScene===!0?O.overrideMaterial:null;for(let D=0,re=w.length;D<re;D++){let ye=w[D],we=ye.object,Ee=ye.geometry,Be=ye.group,He=ye.material;He.allowOverride===!0&&V!==null&&(He=V),we.layers.test(k.layers)&&tc(we,O,k,Ee,He,Be)}}function tc(w,O,k,V,D,re){w.onBeforeRender(_,O,k,V,D,re),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),D.onBeforeRender(_,O,k,V,w,re),D.transparent===!0&&D.side===di&&D.forceSinglePass===!1?(D.side=Dt,D.needsUpdate=!0,_.renderBufferDirect(k,O,V,D,w,re),D.side=Hi,D.needsUpdate=!0,_.renderBufferDirect(k,O,V,D,w,re),D.side=di):_.renderBufferDirect(k,O,V,D,w,re),w.onAfterRender(_,O,k,V,D,re)}function In(w,O,k){O.isScene!==!0&&(O=Le);let V=ne.get(w),D=m.state.lights,re=m.state.shadowsArray,ye=D.state.version,we=N.getParameters(w,D.state,re,O,k),Ee=N.getProgramCacheKey(we),Be=V.programs;V.environment=w.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(w.isMeshStandardMaterial?qe:Ge).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",ae),Be=new Map,V.programs=Be);let He=Be.get(Ee);if(He!==void 0){if(V.currentProgram===He&&V.lightsStateVersion===ye)return rc(w,we),He}else we.uniforms=N.getUniforms(w),w.onBeforeCompile(we,_),He=N.acquireProgram(we,Ee),Be.set(Ee,He),V.uniforms=we.uniforms;let ze=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ze.clippingPlanes=be.uniform),rc(w,we),V.needsLights=ym(w),V.lightsStateVersion=ye,V.needsLights&&(ze.ambientLightColor.value=D.state.ambient,ze.lightProbe.value=D.state.probe,ze.directionalLights.value=D.state.directional,ze.directionalLightShadows.value=D.state.directionalShadow,ze.spotLights.value=D.state.spot,ze.spotLightShadows.value=D.state.spotShadow,ze.rectAreaLights.value=D.state.rectArea,ze.ltc_1.value=D.state.rectAreaLTC1,ze.ltc_2.value=D.state.rectAreaLTC2,ze.pointLights.value=D.state.point,ze.pointLightShadows.value=D.state.pointShadow,ze.hemisphereLights.value=D.state.hemi,ze.directionalShadowMap.value=D.state.directionalShadowMap,ze.directionalShadowMatrix.value=D.state.directionalShadowMatrix,ze.spotShadowMap.value=D.state.spotShadowMap,ze.spotLightMatrix.value=D.state.spotLightMatrix,ze.spotLightMap.value=D.state.spotLightMap,ze.pointShadowMap.value=D.state.pointShadowMap,ze.pointShadowMatrix.value=D.state.pointShadowMatrix),V.currentProgram=He,V.uniformsList=null,He}function ic(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Ts.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function rc(w,O){let k=ne.get(w);k.outputColorSpace=O.outputColorSpace,k.batching=O.batching,k.batchingColor=O.batchingColor,k.instancing=O.instancing,k.instancingColor=O.instancingColor,k.instancingMorph=O.instancingMorph,k.skinning=O.skinning,k.morphTargets=O.morphTargets,k.morphNormals=O.morphNormals,k.morphColors=O.morphColors,k.morphTargetsCount=O.morphTargetsCount,k.numClippingPlanes=O.numClippingPlanes,k.numIntersection=O.numClipIntersection,k.vertexAlphas=O.vertexAlphas,k.vertexTangents=O.vertexTangents,k.toneMapping=O.toneMapping}function _m(w,O,k,V,D){O.isScene!==!0&&(O=Le),oe.resetTextureUnits();let re=O.fog,ye=V.isMeshStandardMaterial?O.environment:null,we=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ar,Ee=(V.isMeshStandardMaterial?qe:Ge).get(V.envMap||ye),Be=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,He=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ze=!!k.morphAttributes.position,et=!!k.morphAttributes.normal,ot=!!k.morphAttributes.color,ct=Bi;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ct=_.toneMapping);let ut=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,lt=ut!==void 0?ut.length:0,Ie=ne.get(V),Et=m.state.lights;if(Ve===!0&&(X===!0||w!==b)){let Tt=w===b&&V.id===P;be.setState(V,w,Tt)}let Ai=!1;V.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Et.state.version||Ie.outputColorSpace!==we||D.isBatchedMesh&&Ie.batching===!1||!D.isBatchedMesh&&Ie.batching===!0||D.isBatchedMesh&&Ie.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Ie.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Ie.instancing===!1||!D.isInstancedMesh&&Ie.instancing===!0||D.isSkinnedMesh&&Ie.skinning===!1||!D.isSkinnedMesh&&Ie.skinning===!0||D.isInstancedMesh&&Ie.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Ie.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Ie.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Ie.instancingMorph===!1&&D.morphTexture!==null||Ie.envMap!==Ee||V.fog===!0&&Ie.fog!==re||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==be.numPlanes||Ie.numIntersection!==be.numIntersection)||Ie.vertexAlphas!==Be||Ie.vertexTangents!==He||Ie.morphTargets!==ze||Ie.morphNormals!==et||Ie.morphColors!==ot||Ie.toneMapping!==ct||Ie.morphTargetsCount!==lt)&&(Ai=!0):(Ai=!0,Ie.__version=V.version);let si=Ie.currentProgram;Ai===!0&&(si=In(V,O,D));let Hr=!1,qt=!1,Ia=!1,dt=si.getUniforms(),$t=Ie.uniforms;if(q.useProgram(si.program)&&(Hr=!0,qt=!0,Ia=!0),V.id!==P&&(P=V.id,qt=!0),Hr||b!==w){q.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),dt.setValue(L,"projectionMatrix",w.projectionMatrix),dt.setValue(L,"viewMatrix",w.matrixWorldInverse);let Tt=dt.map.cameraPosition;Tt!==void 0&&Tt.setValue(L,he.setFromMatrixPosition(w.matrixWorld)),ie.logarithmicDepthBuffer&&dt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&dt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,qt=!0,Ia=!0)}if(D.isSkinnedMesh){dt.setOptional(L,D,"bindMatrix"),dt.setOptional(L,D,"bindMatrixInverse");let Tt=D.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),dt.setValue(L,"boneTexture",Tt.boneTexture,oe))}D.isBatchedMesh&&(dt.setOptional(L,D,"batchingTexture"),dt.setValue(L,"batchingTexture",D._matricesTexture,oe),dt.setOptional(L,D,"batchingIdTexture"),dt.setValue(L,"batchingIdTexture",D._indirectTexture,oe),dt.setOptional(L,D,"batchingColorTexture"),D._colorsTexture!==null&&dt.setValue(L,"batchingColorTexture",D._colorsTexture,oe));let Qt=k.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&Ce.update(D,k,si),(qt||Ie.receiveShadow!==D.receiveShadow)&&(Ie.receiveShadow=D.receiveShadow,dt.setValue(L,"receiveShadow",D.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&($t.envMap.value=Ee,$t.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&O.environment!==null&&($t.envMapIntensity.value=O.environmentIntensity),qt&&(dt.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ie.needsLights&&xm($t,Ia),re&&V.fog===!0&&j.refreshFogUniforms($t,re),j.refreshMaterialUniforms($t,V,ee,G,m.state.transmissionRenderTarget[w.id]),Ts.upload(L,ic(Ie),$t,oe)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ts.upload(L,ic(Ie),$t,oe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&dt.setValue(L,"center",D.center),dt.setValue(L,"modelViewMatrix",D.modelViewMatrix),dt.setValue(L,"normalMatrix",D.normalMatrix),dt.setValue(L,"modelMatrix",D.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Tt=V.uniformsGroups;for(let oi=0,Bo=Tt.length;oi<Bo;oi++){let hr=Tt[oi];ve.update(hr,si),ve.bind(hr,si)}}return si}function xm(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function ym(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,O,k){let V=ne.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ne.get(w.texture).__webglTexture=O,ne.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:k,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let k=ne.get(w);k.__webglFramebuffer=O,k.__useDefaultFramebuffer=O===void 0};let Mm=L.createFramebuffer();this.setRenderTarget=function(w,O=0,k=0){A=w,C=O,E=k;let V=!0,D=null,re=!1,ye=!1;if(w){let we=ne.get(w);if(we.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(we.__webglFramebuffer===void 0)oe.setupRenderTarget(w);else if(we.__hasExternalTextures)oe.rebindTextures(w,ne.get(w.texture).__webglTexture,ne.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let He=w.depthTexture;if(we.__boundDepthTexture!==He){if(He!==null&&ne.has(He)&&(w.width!==He.image.width||w.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(w)}}let Ee=w.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ye=!0);let Be=ne.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Be[O])?D=Be[O][k]:D=Be[O],re=!0):w.samples>0&&oe.useMultisampledRTT(w)===!1?D=ne.get(w).__webglMultisampledFramebuffer:Array.isArray(Be)?D=Be[k]:D=Be,S.copy(w.viewport),I.copy(w.scissor),B=w.scissorTest}else S.copy(le).multiplyScalar(ee).floor(),I.copy(Ue).multiplyScalar(ee).floor(),B=De;if(k!==0&&(D=Mm),q.bindFramebuffer(L.FRAMEBUFFER,D)&&V&&q.drawBuffers(w,D),q.viewport(S),q.scissor(I),q.setScissorTest(B),re){let we=ne.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,k)}else if(ye){let we=O;for(let Ee=0;Ee<w.textures.length;Ee++){let Be=ne.get(w.textures[Ee]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ee,Be.__webglTexture,k,we)}}else if(w!==null&&k!==0){let we=ne.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,we.__webglTexture,k)}P=-1},this.readRenderTargetPixels=function(w,O,k,V,D,re,ye,we=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){q.bindFramebuffer(L.FRAMEBUFFER,Ee);try{let Be=w.textures[we],He=Be.format,ze=Be.type;if(!ie.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-V&&k>=0&&k<=w.height-D&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+we),L.readPixels(O,k,V,D,Oe.convert(He),Oe.convert(ze),re))}finally{let Be=A!==null?ne.get(A).__webglFramebuffer:null;q.bindFramebuffer(L.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(w,O,k,V,D,re,ye,we=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee)if(O>=0&&O<=w.width-V&&k>=0&&k<=w.height-D){q.bindFramebuffer(L.FRAMEBUFFER,Ee);let Be=w.textures[we],He=Be.format,ze=Be.type;if(!ie.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.bufferData(L.PIXEL_PACK_BUFFER,re.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+we),L.readPixels(O,k,V,D,Oe.convert(He),Oe.convert(ze),0);let ot=A!==null?ne.get(A).__webglFramebuffer:null;q.bindFramebuffer(L.FRAMEBUFFER,ot);let ct=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Xf(L,ct,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,re),L.deleteBuffer(et),L.deleteSync(ct),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,k=0){let V=Math.pow(2,-k),D=Math.floor(w.image.width*V),re=Math.floor(w.image.height*V),ye=O!==null?O.x:0,we=O!==null?O.y:0;oe.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,ye,we,D,re),q.unbindTexture()};let Sm=L.createFramebuffer(),bm=L.createFramebuffer();this.copyTextureToTexture=function(w,O,k=null,V=null,D=0,re=null){re===null&&(D!==0?(cn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=D,D=0):re=0);let ye,we,Ee,Be,He,ze,et,ot,ct,ut=w.isCompressedTexture?w.mipmaps[re]:w.image;if(k!==null)ye=k.max.x-k.min.x,we=k.max.y-k.min.y,Ee=k.isBox3?k.max.z-k.min.z:1,Be=k.min.x,He=k.min.y,ze=k.isBox3?k.min.z:0;else{let Qt=Math.pow(2,-D);ye=Math.floor(ut.width*Qt),we=Math.floor(ut.height*Qt),w.isDataArrayTexture?Ee=ut.depth:w.isData3DTexture?Ee=Math.floor(ut.depth*Qt):Ee=1,Be=0,He=0,ze=0}V!==null?(et=V.x,ot=V.y,ct=V.z):(et=0,ot=0,ct=0);let lt=Oe.convert(O.format),Ie=Oe.convert(O.type),Et;O.isData3DTexture?(oe.setTexture3D(O,0),Et=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(oe.setTexture2DArray(O,0),Et=L.TEXTURE_2D_ARRAY):(oe.setTexture2D(O,0),Et=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let Ai=L.getParameter(L.UNPACK_ROW_LENGTH),si=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Hr=L.getParameter(L.UNPACK_SKIP_PIXELS),qt=L.getParameter(L.UNPACK_SKIP_ROWS),Ia=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ut.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ut.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Be),L.pixelStorei(L.UNPACK_SKIP_ROWS,He),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ze);let dt=w.isDataArrayTexture||w.isData3DTexture,$t=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let Qt=ne.get(w),Tt=ne.get(O),oi=ne.get(Qt.__renderTarget),Bo=ne.get(Tt.__renderTarget);q.bindFramebuffer(L.READ_FRAMEBUFFER,oi.__webglFramebuffer),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,Bo.__webglFramebuffer);for(let hr=0;hr<Ee;hr++)dt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ne.get(w).__webglTexture,D,ze+hr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ne.get(O).__webglTexture,re,ct+hr)),L.blitFramebuffer(Be,He,ye,we,et,ot,ye,we,L.DEPTH_BUFFER_BIT,L.NEAREST);q.bindFramebuffer(L.READ_FRAMEBUFFER,null),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(D!==0||w.isRenderTargetTexture||ne.has(w)){let Qt=ne.get(w),Tt=ne.get(O);q.bindFramebuffer(L.READ_FRAMEBUFFER,Sm),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,bm);for(let oi=0;oi<Ee;oi++)dt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qt.__webglTexture,D,ze+oi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qt.__webglTexture,D),$t?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.__webglTexture,re,ct+oi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Tt.__webglTexture,re),D!==0?L.blitFramebuffer(Be,He,ye,we,et,ot,ye,we,L.COLOR_BUFFER_BIT,L.NEAREST):$t?L.copyTexSubImage3D(Et,re,et,ot,ct+oi,Be,He,ye,we):L.copyTexSubImage2D(Et,re,et,ot,Be,He,ye,we);q.bindFramebuffer(L.READ_FRAMEBUFFER,null),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else $t?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Et,re,et,ot,ct,ye,we,Ee,lt,Ie,ut.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Et,re,et,ot,ct,ye,we,Ee,lt,ut.data):L.texSubImage3D(Et,re,et,ot,ct,ye,we,Ee,lt,Ie,ut):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,re,et,ot,ye,we,lt,Ie,ut.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,re,et,ot,ut.width,ut.height,lt,ut.data):L.texSubImage2D(L.TEXTURE_2D,re,et,ot,ye,we,lt,Ie,ut);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ai),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,si),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Hr),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ia),re===0&&O.generateMipmaps&&L.generateMipmap(Et),q.unbindTexture()},this.initRenderTarget=function(w){ne.get(w).__webglFramebuffer===void 0&&oe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?oe.setTextureCube(w,0):w.isData3DTexture?oe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?oe.setTexture2DArray(w,0):oe.setTexture2D(w,0),q.unbindTexture()},this.resetState=function(){C=0,E=0,A=null,q.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}},Il;function l1(){if(Il)return Il;let e=32,t=new Uint8Array(e*e*e),i=512333;for(let r=0;r<t.length;r++)i=Math.imul(1664525,i)+1013904223>>>0,t[r]=i>>>24;return Il=t}var vm=`
float facingWeight(vec3 normalDir,vec3 viewDir,float blend){
 float mu=abs(dot(normalize(normalDir),normalize(viewDir)));
 return pow(clamp(1.-mu,0.,1.),blend);
}
`,h1=`
precision highp sampler3D;
uniform sampler3D cloud23;
uniform float clock23;
${vm}
// RGB is integrated in-scattered light, A is the surviving direct beam.
// A common direction for the key light keeps shadows still as the eye moves.
vec4 air23(vec2 p,float farZ,float fogK,float jitter){
 vec3 direction=vec3(p*.52,1.);
 float stepD=(.074+farZ*2.87)/7.;
 float Tr=1.;
 vec3 scatter=vec3(0.);
 vec3 flow=vec3(.0064,-.0023,.0037)*clock23;
 vec3 origin=vec3(p*.77,.0);
 for(int j=0;j<7;j++){
    float d=(float(j)+.51+.44*jitter)*stepD;
    vec3 pt=origin+direction*d;
    float n=texture(cloud23,pt*.067+flow).r;
    float m=texture(cloud23,pt*.139-flow*.68).r;
    float rho=.217+.274*n+.176*m+.157*smoothstep(.28,1.6,d);
    float dt=exp(-rho*fogK*stepD);
    float path=pt.x-.42*pt.y+.189*pt.z+.156*(n-.5);
    float window=exp(-path*path*1.16);
    float key=.805+.12*window+.076*m+.036*pt.y;
    vec3 light=vec3(key,key+.001,key+.014);
    scatter+=Tr*(1.-dt)*light;
    Tr*=dt;
 }
 return vec4(scatter,Tr);
}
`,c1=window.clock42,go=Array.from({length:3},()=>new Float32Array(16)),f1=Math.PI*2,ti,ht,Pl=-1,bi=0,Lt=new Float32Array(16);function u1(e,t,i,r,a,n){for(let s=0;s<8;s++){let o=(s&1?.5:-.5)*r,l=(s&2?.5:-.5)*a;go[e][2*s]=t+Math.cos(n)*o-Math.sin(n)*l+(s>=4?6:0),go[e][2*s+1]=i+Math.sin(n)*o+Math.cos(n)*l+(s>=4?5:0)}}function d1(e,t){let{hover:i,w:r,h:a,q:n,enter:s,dt:o,t:l,phone:h}=e,c=i>=0&&n>.82&&s<.11&&!document.body.classList.contains("depth24");if(!c&&bi<.006){t.wrap=bi=0,ti&&(ti.hidden=!0);return}ti||(ti=document.createElement("canvas"),ti.id="sights36",document.getElementById("stage").append(ti),ht=ti.getContext("2d")),ti.hidden=!1,c&&(Pl=i);let u=Math.min(1.6,devicePixelRatio);(ti.width!==Math.round(r*u)||ti.height!==Math.round(a*u))&&(ti.width=Math.round(r*u),ti.height=Math.round(a*u)),ht.setTransform(u,0,0,u,0,0),ht.clearRect(0,0,r,a);let d=go[Pl],p=1-Math.exp(-o*16),g=(d[0]+d[6])*.5,v=(d[1]+d[7])*.5;for(let _=0;_<8;_++){let y=t.state[0]*r+(_&1?1:-1)*Math.min(r,a)*.135+(_>=4?17:-6),C=(1-t.state[1])*a+(_&2?1:-1)*Math.min(r,a)*.135+(_>=4?12:-5);bi<.006&&(Lt[_*2]=y,Lt[_*2+1]=C),Lt[2*_]+=((c?g+(d[2*_]-g)*1.072:y)-Lt[2*_])*p,Lt[2*_+1]+=((c?v+(d[2*_+1]-v)*1.064:C)-Lt[2*_+1])*p}bi+=(Number(c)-bi)*p,t.wrap=bi;let m=e.black?"#b51a12":"#ff5543",f=e.black?"#17171a":"#fafaff";ht.save(),ht.lineWidth=.86;function x(_){ht.beginPath();for(let y of _)ht.lineTo(Lt[y*2],Lt[y*2+1]);ht.stroke()}ht.strokeStyle=f,ht.globalAlpha=.43*bi,x([0,1,3,2,0]),ht.globalAlpha=.22*bi,x([4,5,7,6,4]);for(let _=0;_<4;_++)x([_,_+4]);for(let _=0;_<4;_++){let y=Lt[2*_],C=Lt[2*_+1];ht.strokeStyle=m,ht.lineWidth=2,ht.globalAlpha=bi,ht.beginPath();for(let E of[_^1,_^2]){let A=Lt[2*E]-y,P=Lt[2*E+1]-C,b=(h?13:19)/Math.hypot(A,P);ht.moveTo(y,C),ht.lineTo(y+A*b,C+P*b)}ht.stroke()}ht.globalAlpha=bi,ht.fillStyle=m,ht.fillRect(Lt[2]-23,Lt[3]-6,23,12),ht.fillStyle=e.black?"#fff":"#0b0b0c",ht.textAlign="center",ht.font="bold 10px Consolas,monospace",ht.fillText("0"+(Pl+1),Lt[2]-11,Lt[3]+3.5),ht.restore()}return Cm(p1);})();
;(()=>{var o=window.runtime47,{PI:dt,cos:we,sin:te,min:be,max:de}=Math;function pt(e,t,a,l,r=0){e.save(),e.translate(t,a),e.rotate(r),e.beginPath(),e.moveTo(l,0);for(let i=0;i<4;i++)e.quadraticCurveTo(l*.11,l*.11,0,l),e.rotate(dt*.5);e.fill(),e.restore()}function ze(e,t,a,l,r,i=.055){let n=["M4 28V10Q4 1 13 1Q22 1 22 10V28Q22 37 13 37Q4 37 4 28M4 29L22 9","M5 2H14V36M4 36H24","M4 10Q4 1 13 1Q23 1 22 10C22 17 4 28 4 36H23","M4 2H22L10 17Q23 15 23 27Q23 37 13 37Q3 37 3 29","M17 37V2H15L2 26H25","M23 2H6L5 18Q7 15 14 15Q23 15 23 26Q23 37 13 37Q3 37 3 29","M22 8Q21 1 13 1Q4 1 4 11V28Q4 37 13 37Q23 37 23 26Q23 16 14 16Q6 16 4 23","M3 3V2H23L9 37","M13 18C2 13 2 1 13 1C24 1 24 13 13 18C0 23 1 37 13 37C25 37 26 23 13 18","M4 30Q5 37 13 37Q22 37 22 27V10Q22 1 13 1Q3 1 3 11Q3 21 12 21Q20 21 22 14"];e.save(),e.translate(a,l),e.scale(r/40,r/38),e.lineWidth=i*38,e.lineCap="square",e.lineJoin="miter";for(let h of t)h!==" "&&e.stroke(new Path2D(n[+h])),e.translate(31,0);e.restore()}function mt(e,{w:t,h:a,t:l,mode:r,neg:i,px:n=0,py:h=0,hover:A=-1}){let v=t<a,z=be(1.8,devicePixelRatio,2100/t,2e3/a),f=Math.round(t*z),d=Math.round(a*z);(e.width!==f||e.height!==d)&&(e.width=f,e.height=d);let s=e.getContext("2d");if(s.setTransform(z,0,0,z,0,0),s.clearRect(0,0,t,a),r===3||r===4)return;let k=r===0,u=r===1,x=u?i?"#ededed":"#1d1d1d":i?"#ff715f":"#981309",p=i?"#eeeef0":"#121318",S=be(t/1370,a/807),c=v?t*.068:t*.097,y=t-c;function m(M,C,b,T,q=.7,P=1,O=x){s.beginPath(),s.strokeStyle=O,s.lineWidth=q,s.globalAlpha=P,s.moveTo(M,C),s.lineTo(b,T),s.stroke(),s.globalAlpha=1}function g(M,C,b,T="left",q=10){s.font="600 "+de(v?8:9,be(16,S*q))+"px Consolas,monospace",s.textAlign=T,s.letterSpacing=".65px",s.fillText(M,C,b)}function U(M,C,b=5){m(M-b,C,M+b,C,1),m(M,C-b,M,C+b,1)}let w=(.51+.135*te(l*.261)+n*.061)*t,L=a*(.34-.052*te(l*.441)+h*.072);if(s.fillStyle=s.strokeStyle=x,k){let M=!v&&a<=520,C=v?.221:M?.19:.175,b=t*.071,T=a*(.879+.044*h),q=t*.934,P=.135*a,O=W=>T+(P-T)*(W-b)/(q-b),B=w-(v?36:123),Q=w+(v?18:58);m(b,T,B,O(B),.7,.62),m(Q,O(Q),q,P,.7,.62);let F=v?t*.152:be(.079*t,a*(M?.112:.13)),R=a*C,N=(v?.75:M?.714:.689)*a;s.fillStyle=s.strokeStyle=x;let Z="10",H="01";if(v)ze(s,"10",c,R-.056*a,F),ze(s,"01",y-F*1.409,R-.056*a,F),g("TAN ONE",c,R-.066*a),g("FOLIO",y,R-.066*a,"right");else{ze(s,Z,c,R,F),ze(s,H,y-F*1.409,N,F);let W=F*.169;U(c+W*.56,R-W*.99,W*.4),U(c+W*1.77,R-W*.99,W*.4),g("TAN ONE",c+2,R+F+(M?12:17)),g("FOLIO",y,N-12,"right"),s.fillRect(y-F*.59,N+F+12,F*.59,3)}for(let W=0;W<3;W++){let ve=t*[.407,.582,.647][W]+(n*14+8)*te(l*.632+W),ye=a*[v?.206:.274,.749,.24][W]+te(l*.712+W)*11;pt(s,ve,ye,de(6,S*[12,22,8][W])*(1+te(l*1.62+W)*.23),.35*te(W+l*.35))}}else u?v||(g("01   /   03",t*.05,a*.9),g("↘",t*.95,a*.9,"right"),m(t*.05,a*.918,t*.118,a*.918,.72,.65),m(t*.882,a*.918,t*.95,a*.918,.72,.65)):v||m(.12*t,a*.815,.868*t,a*.116,.65,.45);let V=[[(v?.136:.272)*t,.72*a],[.766*t,.255*a],[.486*t,.144*a]],D=r===2?10:u?8:21;V.forEach(([M,C],b)=>{u&&(M=[.08,.923,.62][b]*t,C=a*[.775,.241,.848][b]);for(let T=0;T<D;T++){let q=T*1.737+b*17.1,P=((T+.24)/D)**.7*(.89+.113*we(q+l*.59))*de(37,90*S),O=l*(.227+.006*T)+q,B=M+P*(te(O)+.624*we(O*1.983))+n*P*.661,Q=C+P*(we(O)-.61*te(O*.623))+h*P*.481,F=B-t*(.5+n*.454),R=Q-a*(.5+h*.454),N=Math.sqrt(F*F+R*R)+.001,Z=de(0,109-N);B+=.65*Z*F/N,Q+=.65*Z*R/N;let H=de(1.75,S*(9.2+7.5*te(2*q+l*.65)))*(T%7===0?1.76:.82);s.strokeStyle=p,s.lineWidth=Math.min(1.39,.63+H*.037),s.globalAlpha=(.425+.294*we(O*2))*(r===2?.51:1),s.strokeRect(B-H*.5,Q-H*.5,H,H),T%7===0&&T>0&&m(B,Q,M,C,.55,.32,p),T%11===0&&(s.fillStyle=x,s.globalAlpha=.84,s.fillRect(B,Q,3,3))}}),s.globalAlpha=1}var{sin:_,cos:ee,min:ke,max:ut,PI:Xe}=Math,pe,Qe,le,X,oe,$,me,Ye,Y,Ze=-3,Ue,Le,$e=!1,Je,se=0,ne=0;function ht(){let e=window.handset42,t=e?228:396,a=e?32:52,l=[],r=[],i=[],n=new o.A,h=new o.A,A=new o.A,v=new o.A,z=new o.A;function f(u,x){let p=.617+.233*ee(3*u+.32);return x.set(p*ee(2*u),p*_(2*u),.303*_(3*u)+.049*_(4*u))}for(let u=0;u<=t;u++){let x=2*Xe*u/t,p=1.26*_(3*x+.15)+.52*ee(2*x);f(x,n),f(x+1e-4,h).sub(f(x-1e-4,A)).normalize(),v.set(-h.y,h.x,0).normalize(),z.crossVectors(h,v).normalize();let S=.205+.036*_(3*x+.8)+.017*_(8*x),c=.057+.029*ee(x*3);for(let y=0;y<=a;y++){let m=2*Xe*y/a,g=ee(m),U=_(m),w=S*g,L=c*U*(1+.16*ee(6*g+.9*_(x*3)))+S*(.19*g*g+.065*_(4*g+x*4)),V=w*ee(p)-L*_(p),D=L*ee(p)+w*_(p);if(l.push(n.x+V*v.x+D*z.x,n.y+V*v.y+D*z.y,n.z+V*v.z+D*z.z),r.push(u/t,y/a),u<t&&y<a){let M=u*(a+1)+y;i.push(M,M+1,M+a+1,M+a+1,M+1,M+a+2)}}}let d=new o.M;d.setAttribute("position",new o.L(l,3)),d.setAttribute("uv",new o.L(r,2)),d.setIndex(i),d.computeVertexNormals();let s=d.attributes.normal;function k(u,x){v.fromBufferAttribute(s,u).add(z.fromBufferAttribute(s,x)).normalize(),s.setXYZ(u,v.x,v.y,v.z),s.setXYZ(x,v.x,v.y,v.z)}for(let u=0;u<=t;u++)k(u*(a+1),u*(a+1)+a);for(let u=0;u<=a;u++)k(u,(a+1)*t+u);return d}function Fe(){return new o.P({side:o.l,depthWrite:!1,transparent:!0,uniforms:{skin:{value:0},sampleMode:{value:0},shift:{value:0},time:{value:0}},vertexShader:`
 varying vec3 eye,coord;varying vec2 U;
 void main(){U=uv;coord=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);eye=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 eye,coord;varying vec2 U;
 ${o.h}
 uniform float sampleMode,time,shift,skin;
 float band(float d,float w,float f){return 1.-smoothstep(w,w+f,abs(d));}
 void main(){
 vec3 n=normalize(coord);if(n.z<0.)n=-n;
 vec3 ray=reflect(normalize(-vec3(eye.xy*.54,eye.z)),n);
 float b=ray.y+.196*ray.x+.123*ray.z+.11*sin(time*.49);
 float l=ray.x-.42*ray.y-.18*ray.z;
 float v=.077+.23*smoothstep(-.97,.1,b)+.69*smoothstep(.22,.92,b);
 v+=.47*band(b+.435,.13,.28)+.15*band(b+.69,.02,.11);
 v*=1.-.884*band(b+.078,.116,.093);
 v+=1.14*band(l+.44,.114,.14)+.39*band(l-.761,.103,.092);
 v*=1.-.88*band(l-.145,.125,.1);
 v+=.94*band(b-.25,.012,.056)+.86*band(l-.52,.005,.052);
 v+=.48*band(l+.133,.003,.016)+.72*band(b+.24,.002,.026);
 float edge=pow(1.-abs(n.z),3.);
 v=v*(1.-.4*edge)+edge*.65;
 v*=.73+.27*smoothstep(-.32,.44,4.-eye.z);
 v=clamp(v+.012*sin(U.y*1552.),.015,1.);
 vec3 outC=vec3(v*.988,v*.991,v)+.018;
 if(sampleMode>.5){
    float darken=band(U.y-.422,.044,.006);
    float seam=max(band(U.y-.494,.007,.002),band(U.y-.382,.003,.002));
    float reflection=band(b+.171,.096,.064)*smoothstep(-.7,.3,ray.x);
    outC=mix(outC,vec3(.31+v*.59,.013+.124*v*v,.006+.082*v*v),clamp(darken+seam+reflection,0.,1.));
    outC+=.2*band(b-.185,.009,.036);
 }
 float z=clamp(.58+(4.-eye.z)*.388+shift,.045,.999);
 if(sampleMode>.5){gl_FragColor=vec4(outC,1.);return;}
 // Store light, eye-space proximity, and grazing angle separately.
 // Alpha now controls actual material transmission. Back and front faces accumulate.
 float edgeWeight=facingWeight(n,vec3(0.,0.,1.),.87);
 float shine=pow(edgeWeight,3.65);
 float alpha=mix(.146,.968,edgeWeight)+.19*smoothstep(.63,.995,z);
 float luma=mix(v*.887+.036,1.,shine);
 if(skin>.5){
    alpha=.019+.734*pow(edgeWeight,1.95);
    luma=.866+.129*edgeWeight;
 }
 gl_FragColor=vec4(luma,z,edgeWeight,min(.985,alpha));
 }`})}function gt(){if(!($e||pe))try{let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!1});if(!t)throw Error("no webgl");pe=new o.Ea({canvas:e,context:t,alpha:!0,antialias:!1,premultipliedAlpha:!1}),document.getElementById("env22").append(e),Qe=new o.T,le=new o.Ba(-1,1,1,-1,.1,16),le.position.z=4,X=new o.N(ht(),Fe()),oe=new o.N(X.geometry,Fe()),$=new o.N(X.geometry,Fe()),$.material.uniforms.skin.value=1,oe.renderOrder=-2,X.renderOrder=-1,$.renderOrder=0,Qe.add(X,oe,$);let a=new o.F((0,o.g)(),32,32,32);a.format=o.v,a.type=o.s,a.wrapS=a.wrapT=a.wrapR=o.p,a.minFilter=a.magFilter=o.q,a.unpackAlignment=1,a.needsUpdate=!0,me=new o.E(2,2,{minFilter:o.r,generateMipmaps:!0}),me.texture.generateMipmaps=!0,Y={...(0,o.b)(o.Fa),impulse:{value:new o.D},beam:{value:new o.D},energy:{value:0},cloud23:{value:a},clock23:{value:0},tex:{value:me.texture},size:{value:new o.z},point:{value:new o.z},contrast:{value:0},inverse:{value:0},fog:{value:0}},Ye=new o.N(new o.qa(2,2),new o.P({depthTest:!1,depthWrite:!1,uniforms:Y,vertexShader:"varying vec2 U;void main(){U=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tex;uniform float contrast,inverse,fog;uniform vec2 size,point;varying vec2 U;
   ${o.i}
   ${o.c}
   ${o.f}
   float dice(vec2 f){return fract(52.982*fract(.06711056*f.x+.00583715*f.y));}
   void main(){
     vec2 p=U,dp=(U-point)*size/size.y;float dist=dot(dp,dp);
     float grain=dice(gl_FragCoord.xy)-.5;
     float lift=.16*exp(-dist*21.)*energy;
     vec4 hit=textureLod(tex,p,2.23);
     float depth=clamp(hit.g/max(hit.a,.17),0.,1.);
     float body=hit.a;
     float weight=hit.b;
     float spread=1.-smoothstep(.44,.997,depth+.066*lift);
     float blur=mix(.5,5.81,pow(spread,.66))+.45*spread-.514*lift-.12*weight;
     blur+=log2(max(.57,size.y/865.));
     vec2 dx=vec2(.421,.287)*exp2(blur)/size,dy=vec2(-.287,.421)*exp2(blur)/size;
     vec2 facet=vec2(grain,dice(gl_FragCoord.yx+12.)-.5);
     p+=dp*.026*lift+facet*(1.-.7*lift)*(.00149+.0079*spread);
     vec3 color=textureLod(tex,p,blur).rgb*.27+
      .1825*(textureLod(tex,p+dx,blur).rgb+textureLod(tex,p-dx,blur).rgb+textureLod(tex,p+dy,blur).rgb+textureLod(tex,p-dy,blur).rgb);
     float rim=dot(U-.5,U-.5);
     float power=contrast+.12*lift;
     vec2 origin=(U-.5)*size/size.y;
     float lengthInFog=clamp(1.-depth+.15*(1.-body)-.18*lift,.035,1.);
     vec4 air=air23(origin,lengthInFog,.45,grain);
     float line=textureLod(tex,U,.54).b;
     vec3 core=vec3(color.r*.998,color.r,color.r*1.007);
     core+=vec3(.157)*pow(line,3.4)*(.41+depth);
     color=core*air.a+air.rgb;
     vec3 bg=vec3(.927,.926,.933)-.076*rim;
     color=mix(bg,color,clamp(power,.07,1.));
     color=mix(color,vec3(.969,.966,.976),.018+.042*spread);
     color+=grain*(.049+spread*.032+.023*body);
     vec3 negative=vec3(1.-dot(color,vec3(.299,.587,.114)));
     float r=length((U-.5)*vec2(size.x/max(size.x,size.y),size.y/max(size.x,size.y)));
     float f=smoothstep(r,r+.23,inverse*1.04);
     gl_FragColor=vec4(openGlass(tex,U,size,mix(color,negative,f),f,0.),1.);
   }`}))}catch{$e=!0,pe=null,document.getElementById("env22").classList.add("fallback22")}}function xt(e,t){le.left=-e/t,le.right=e/t,le.updateProjectionMatrix()}function yt({w:e,h:t,px:a,py:l,t:r,dt:i,goal:n,black:h,q:A,room:v,lab:z,video:f,reduce:d,hover:s}){if(document.hidden)return;let k=n===1&&v<0,u=v<0&&n<2&&h!==k,x=n===0&&v<0,p=x?0:k?1:z?2:v>=0?3:4,S=d?1:x?.026:k?.032:p===3?.083:.055;if(e<760&&(S=Math.max(S,p===3?.13:.047)),p===Je&&r-Ze<S&&Ue===e&&Le===t&&!!Ke===u)return;Je=p,Ke=u,Ze=r;let c=d?1.6:r,y=e<t;gt();let m=document.getElementById("silver22");if(pe){let g=pe,U=e/t,w=Math.round(ke(e*(y?1.12:1),p===3?760:1350,(y?890:1080)*U)),L=Math.round(w/U);(Ue!==e||Le!==t||g.domElement.width!==w||g.domElement.height!==L)&&(g.setSize(w,L,!1),me.setSize(w,L),Y.size.value.set(w,L),Ue=e,Le=t,xt(w,L));let V=d?1:ke(1,(i+S)*3.3);se+=((d?0:a)-se)*V,ne+=((d?0:l)-ne)*V;let D=1+.27*A,M=.082*_(c*.44),C=(y?.995:1.24)*D;X.rotation.set(.729+.297*_(c*.231)+ne*.212,.052+ee(c*.212)*.347+se*.21,1.284+.41*_(c*.197)-.64*A),X.scale.set(C*(y?.926:1.37),C*1.14,C),X.position.set(.039*U+se*.083,M+(y?.12:0)-ne*.073,-.465+.244*ee(c*.512)),X.material.uniforms.time.value=c,oe.visible=!0,oe.position.set(-.43*U+.18*_(c*.423),-.43+ne*.152,-1.42),oe.rotation.set(-.65,1.36+M,-.43+.17*c),oe.scale.setScalar(.972),oe.material.uniforms.time.value=c+1.8,$.visible=!0,$.position.copy(X.position),$.position.z+=.29,$.rotation.copy(X.rotation),$.rotateY(.065+.12*_(c*.29)),$.scale.copy(X.scale).multiplyScalar(1.213+.036*_(c*.35)),$.material.uniforms.time.value=c,Y.clock23.value=c,Y.drift39.value.set(c,ke(e,t),0,0),g.setRenderTarget(me),g.setClearColor(new o.I(.848,0,0),0),g.render(Qe,le),g.setRenderTarget(null),Y.impulse.value.fromArray(o.e.motion),Y.beam.value.fromArray(o.e.state),Y.energy.value=o.e.amount*(1-(o.e.wrap||0)),Y.point.value.set(.5+se*.453,.5-ne*.453);let b=x?.974:k?.691:p===2?.762:p===3?.39:.33,T=d?1:Math.min(1,i*9);Ie+=(b-Ie)*T,Pe+=ut(-T*.716,ke(T*.716,(u?1:0)-Pe)),Y.contrast.value=Ie,Y.fog.value=.45,Y.inverse.value=Pe,g.render(Ye,le)}m.classList.toggle("invert22",u),mt(document.getElementById("etch22"),{w:e,h:t,t:c,mode:p,neg:u,px:se,py:ne,hover:s})}var Ke=!1,Pe=0,Ie=.974,wt=new o.A;function bt(){if(!I)return null;I.render(ce,j);let e=document.createElement("canvas");return e.width=I.domElement.width,e.height=I.domElement.height,e.getContext("2d").drawImage(I.domElement,0,0),e}var zt=["#1440ff","#e3e3df","#121316"],kt=["#f5f6ff","#111214","#ffffff"],We=["游戏","空间","MV 视频"],Ve=["GAMES","SPACE","MUSIC VIDEO"],ie=Math.PI,{min:re,max:et,cos:Mt,sin:Me}=Math,I,ce,j,Se,Ce,Te;function tt(e,t,a){let l=document.createElement("canvas"),r=a?896:1312,i=Math.round(r*t);l.width=r,l.height=i;let n=l.getContext("2d");n.fillStyle=zt[e],n.fillRect(0,0,r,i);let h=kt[e],A=e===1;n.fillStyle=n.strokeStyle=h;function v(f,d,s,k,u=600,x=-.05,p="left",S=r){n.font=u+" "+k+'px Arial,"Microsoft Yahei","PingFang SC",sans-serif',n.textAlign=p,n.textBaseline="middle",n.letterSpacing=k*x+"px",n.fillText(f,d,s,S)}function z(f,d,s){n.save(),n.translate(f,d),n.lineWidth=s*.144,n.beginPath(),n.moveTo(-.83*s,.83*s),n.lineTo(.779*s,-.779*s),n.moveTo(-.676*s,-.779*s),n.lineTo(.779*s,-.779*s),n.lineTo(.779*s,.671*s),n.stroke(),n.restore()}if(a)v(We[e],.385*r,i*.501,e===2?114:137,830,-.081,"left",r*.483),v(Ve[e],.397*r,i*.728,42,600,-.024),v("0"+(e+1),.397*r,i*.259,43,650),z(r*.901,i*.21,r*.038);else{v("0"+(e+1),.091*r,.093*i,65,600,-.065),z(.883*r,.091*i,r*.048),v(We[e],.069*r,.745*i,e===2?211:258,850,-.088,"left",.832*r),n.globalAlpha=.42,n.fillRect(r*.089,i*.858,r*.822,3),n.globalAlpha=1,v(Ve[e],.09*r,.912*i,53,620,-.031);for(let f=0;f<35;f++){let d=f%13*.69+2;n.fillRect(r*(.722+f*.0053),i*.896,d,i*.029)}}return l}function Ee(e,t,a){let l=new o.la,r=-e/2,i=-t/2;return l.moveTo(r+a,i),l.lineTo(r+e-a,i),l.quadraticCurveTo(r+e,i,r+e,i+a),l.lineTo(r+e,i+t-a),l.quadraticCurveTo(r+e,i+t,r+e-a,i+t),l.lineTo(r+a,i+t),l.quadraticCurveTo(r,i+t,r,i+t-a),l.lineTo(r,i+a),l.quadraticCurveTo(r,i,r+a,i),l.closePath(),l}var St="varying vec3 N,V,L;void main(){L=position;N=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);V=-mv.xyz;gl_Position=projectionMatrix*mv;}",Ae;function Ct(){if(Ae)return Ae;let e=document.createElement("canvas");e.width=512,e.height=48;let t=e.getContext("2d");return t.fillStyle="#fff",t.font="bold 35px Consolas,monospace",t.textBaseline="middle",t.textAlign="center",Array.from(" .:;+=*/0x1#%@&X").forEach((a,l)=>t.fillText(a,l*32+16,24)),Ae=new o.ca(e),Ae}var at=[0,1,2].map(e=>({pointer22:{value:new o.z(.5,.5)},origin22:{value:new o.z(.5,.5)},viewport22:{value:new o.A(1,1,1)},open22:{value:0},phase22:{value:0},life22:{value:0},dark22:{value:0}})),Tt=`uniform sampler2D glyph22;
uniform vec2 pointer22,origin22;
uniform vec3 viewport22;
uniform float open22,phase22,life22,dark22;
uniform sampler2D label; uniform vec3 ink;uniform float shape,kind,t,focus,phone;
varying vec3 N,V,L;
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
float strip(float x,float p,float w,float a){return 1.-smoothstep(w,w+a,abs(x-p));}
vec3 room(vec3 r){
 float v=r.y+.214*r.x;
 vec3 c=mix(vec3(.06,.074,.09),vec3(.74,.784,.815),smoothstep(-.85,-.1,v));
 c*=1.-.961*smoothstep(-.079,.018,v);
 c+=vec3(.728,.787,.875)*smoothstep(.123,.761,v);
 c+=vec3(1.)*strip(r.x-.321*r.z+.282*r.y,-.54,.15,.093);
 c+=vec3(.86,.933,1.)*strip(r.y-.573*r.x,.68,.066,.086);
 c+=vec3(.418,.437,.496)*strip(r.y-.393*r.x,-.853,.019,.051);
 c*=1.-.91*strip(r.x+r.y*.49,.161,.129,.133);
 return c;
}
void main(){
 vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
 vec3 d=normalize(vec3(-.461,.818,.53)),s=normalize(vec3(.723,.33,-.314));
 float lam=dot(n,d),f=pow(1.-max(0.,dot(n,v)),3.);
 float rim=smoothstep(.812,.943,dot(n,s));
 float grain=hash(gl_FragCoord.xy)-.5;
 vec3 env=room(r);
 vec3 c=ink;
 if(kind<2.9){
  vec2 p=vec2(L.x+.5,L.y/shape+.5);
  vec3 pigment=texture2D(label,clamp(p,.001,.999)).rgb;
  float edge=1.-smoothstep(.034,.044,L.z);
  float light=.829+.31*lam;
  float spill=smoothstep(.27,.82,dot(n,normalize(vec3(-.146,.311,.74))));
  float trim=strip(p.y+p.x*.15,.032,.0027,.0013);
  float comb=hash(vec2(floor(p.y*1280.),floor(p.x*4.)))-.5;
  if(kind<.5){
    c=pigment*light+env*(.041+.118*f+.175*edge)+vec3(.028,.072,.142)*rim;
  }else if(kind<1.5){
    c=pigment*(.672+.233*lam+.241*dot(env,vec3(.333)))+env*(.052+.491*edge)+.009*comb;
    c*=1.-.126*edge;
  }else{
    c=pigment*(.83+.27*lam)+env*(.086+.17*f+.212*edge)+.042*rim;
  }
  c*=1.-edge*.236;
  c+=vec3(.143,.132,.115)*strip(p.x+.238*p.y,.49+.269*sin(t*.66)+.37*r.x,.0,.126)*(.134+focus*.583);
  c+=.011*grain;
 }else if(kind<3.5){
   c=ink*(.769+.207*lam)+.128*env+f*.12;
 }else if(kind<4.5){
   c=env*.914+vec3(.048,.047,.046)+.031*grain;
 }else{
   c=ink*(.779+.27*lam)+.082*env+.16*f;
 }
 // A hard colour gate, then a typeset travelling wave in screen coordinates
 float grey=dot(clamp(c,0.,1.),vec3(.299,.587,.114));
 float lum=clamp(.028+.976*grey,.018,.989);
 vec3 mono=vec3(mix(1.-lum,lum,dark22));
 if(open22>0.){
   vec2 v=gl_FragCoord.xy/viewport22.z,screen=viewport22.xy/viewport22.z;
   vec2 size=vec2(8.65,12.75)*clamp(screen.x*.00081,.82,1.48);
   vec2 cell=v/size,id=floor(cell);
   vec2 u=(id+.5)*size;
   float rng=hash(id+13.7),d=length(origin22*screen-u),d2=length(pointer22*screen-u);
   float edge=(phase22-.02)*min(screen.x,screen.y)*.87;
   float lead=edge-d+18.*sin(.043*u.y+life22*5.)+(rng-.5)*66.;
   float src=smoothstep(-26.,35.,lead);
   float echo=sin(.057*d2-life22*5.45+sin(u.x*.022)*.9);
   float trail=(1.-smoothstep(26.,98.,abs(lead)))+(.32+.21*echo)*smoothstep(.58,.995,echo)*src;
   float mask=clamp(trail+.44*(1.-smoothstep(10.,110.,d2)),0.,1.);
   vec2 shift=fract(cell+vec2(.03,.14)*mask*sin(.062*d2+life22*6.3));
   float ch=floor(1.+15.*fract(rng+.13*floor(life22*9.+rng*6.)+.27*grey));
   float letter=texture2D(glyph22,vec2((ch+.11+.78*shift.x)/16.,.05+.90*shift.y)).a;
   vec3 surf=mix(mono,clamp(c,0.,1.),src);
   vec3 strike=mix(vec3(.014),vec3(1.),step(dot(surf,vec3(.333)),.53));
   surf=mix(surf,strike,clamp(mask*(letter*1.2+.13*step(.86,rng)),0.,1.));
   mono=mix(mono,surf,open22);
 }
 gl_FragColor=vec4(mono,1.);
}`;function ue(e,t=0,a=1,l=null){let r=[[.96,.966,1],[.132,.151,.188],[1,.146,.053]];return new o.P({uniforms:{...at[e],glyph22:{value:Ct()},kind:{value:t},ink:{value:new o.A(...r[e])},label:{value:l},shape:{value:a},t:{value:0},focus:{value:0},phone:{value:0}},vertexShader:St,fragmentShader:Tt})}function he(e,t,a,l,r=5){let i=new o.ma(e,{depth:t,bevelEnabled:!0,bevelThickness:a,bevelSize:a,bevelSegments:r,curveSegments:18,steps:1});return i.translate(0,0,-t*.5),new o.N(i,l)}function Re(e,t,a,l,r=0){let i=new o.P({transparent:!0,depthWrite:!1,uniforms:{a:{value:l},detail:{value:r}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float a,detail;void main(){vec2 p=abs(v-.5);vec2 u=p-vec2(.291,.278);float d=max(0.,length(max(u,vec2(0.)))+min(max(u.x,u.y),0.));float b=exp(-d*d*mix(148.,331.,min(1.,detail)));
if(detail>1.5){
 vec2 r=abs(v-.5);
 if(detail<2.5){float crossbar=min(max(r.x-.129,r.y-.347),max(r.x-.351,r.y-.125));b=1.-smoothstep(-.072,.132,crossbar);}
 else if(detail<3.5){float box=r.x*.849+r.y*.92;b=1.-smoothstep(.128,.467,box);}
 else {float pwr=.321*exp(-r.x*4.68)+.041;b=(1.-smoothstep(.328,.483,r.x))*(1.-smoothstep(pwr*.198,pwr+.12,r.y));}
}
gl_FragColor=vec4(.018,.024,.052,a*b);}`}),n=new o.N(new o.qa(e,t),i);return n.position.z=a,n}function Et(e,t,a){let l=new o.R,r=new o.ca(tt(e,t,a));r.anisotropy=re(I.capabilities.getMaxAnisotropy(),4);let i=Ee(.972,t-.028,.054),n=new o.ka,h=a?-.299:0,A=t*(a?.336:.41),v=a?.036:.068,z=a?.012:.018;n.moveTo(h-v,A-z),n.lineTo(h+v,A-z),n.absarc(h+v,A,z,-ie/2,ie/2,!1),n.lineTo(h-v,A+z),n.absarc(h-v,A,z,ie/2,ie*1.5,!1),n.closePath(),i.holes.push(n);let f=he(i,.055,.014,ue(e,e,t,r),7);l.add(f);let d=he(Ee(.942,t-.059,.053),.019,.009,ue(e,4),3);d.position.z=-.048,l.add(d);let s=a?.519:1,k=new o.R;l.add(k),k.position.set(a?-.286:0,a?-t*.036:t*.118,.056),k.scale.setScalar(s);let u=Re(.65,.656,.006,.21,e+2);u.position.y=-.034,u.position.x=.012,k.add(u);let x=[];if(e===0){let c=new o.la,y=.222,m=.077;[[-m,y],[m,y],[m,m],[y,m],[y,-m],[m,-m],[m,-y],[-m,-y],[-m,-m],[-y,-m],[-y,m],[-m,m]].forEach(([U,w],L)=>L?c.lineTo(U,w):c.moveTo(U,w)),c.closePath();let g=he(c,.07,.013,ue(e,3),6);g.position.z=.048,k.add(g),x.push(g);for(let U=0;U<4;U++){let w=new o.N(new o.da(.011,3),new o.J({color:2631720})),L=U*ie/2;w.position.set(-.177*Me(L),.177*Mt(L),.102),w.rotation.z=L+ie/2,k.add(w)}}else if(e===1){u.scale.x=.8;for(let c=0;c<4;c++){let y=he(Ee(.316,.316,.024),.022,.006,ue(e,c===1?5:4));y.rotation.set(.663,.48,.611),y.position.set(0,(c-1.5)*.072,.258-(c-1.5)*.021),k.add(y),x.push(y)}}else{u.scale.y=.66;for(let c=0;c<13;c++){let y=[.099,.211,.164,.356,.243,.391,.557,.307,.238,.348,.125,.23,.099][c],m=he(Ee(.021,y,.0103),.051,.004,ue(e,5),3);m.position.set((c-6)*.044,0,.038),k.add(m),x.push(m)}}let p=Re(1.59,t*1.59,-.188,.172);l.add(p),p.position.x=.033,p.position.y=-.072;let S=Re(1.332,t*1.327,-.102,.216,1);return S.position.set(.006,-.038,-.102),l.add(S),{body:l,emblem:k,pieces:x,panel:f,shadow:p,seam:S,hot:0}}function ot(){if(I)return!0;if(I===null)return!1;try{let e=document.createElement("canvas");return e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})?(I=new o.Ea({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),I.setClearColor(0,0),ce=new o.T,j=new o.Q(31,1,.1,13e3),!0):(I=null,!1)}catch{return I=null,!1}}function At(e){e?.traverse(t=>{t.geometry?.dispose(),t.material?.uniforms?.label?.value?.dispose(),t.material?.dispose()})}function Qt(e,t,a,l,r=!0){let i=document.querySelector("#labels"),n=l?re(.431,t*.195/(e*.774)):1.27,h=l?re(e*.779,t*.467):re(e*.248,t*.399);if(!r)return[h,h*n];if(ot())I.domElement.parentNode!==i&&i.append(I.domElement),I.setPixelRatio(re(1.7,a,1900/e,1980/t)),I.setSize(e,t,!1),j.aspect=e/t,j.position.z=t/(2*Math.tan(j.fov*ie/360)),j.near=j.position.z*.13,j.far=j.position.z*3.8,j.updateProjectionMatrix();else if(!i.children.length||Te!==l||Ce!==n){i.replaceChildren(),Te=l,Ce=n;for(let A=0;A<3;A++){let v=tt(A,n,l);v.style.position="absolute",v.style.borderRadius="6%",v.style.boxShadow="0 12px 18px #1112,0 6px 1px #333",i.append(v)}}if(I&&(!Se||Te!==l||Ce!==n)){At(ce),ce.clear(),Te=l,Ce=n,Se=[0,1,2].map(A=>Et(A,n,l));for(let A of Se)ce.add(A.body)}return[h,h*n]}var De=0,Oe=0;function Ut(e){let{t,w:a,h:l,width:r,height:i,q:n,phone:h,hover:A,dt:v,px:z,py:f,enter:d,chosen:s,still:k}=e,u=document.querySelectorAll("#targets button"),x=k?1:1-Math.exp(-v*9.1);De+=(z-De)*x,Oe+=(f-Oe)*x,z=De,f=Oe;for(let p=0;p<3;p++){let S=u[p],c=Se?.[p],y=k?1:1-Math.exp(-v*11.23),m=(c?.hot||0)*(1-y)+y*+(p===A),g=p-1,U=et(0,re(1,(n-p*.082)/.829));U=U*U*(3-2*U);let w=k?0:Me(t*1.29+2.046*p),L=a*.5+(h?g*.039*a:g*r*1.17)*(U*.669+.331),V=l*(h?.536:.53)+(h?g*i*1.165:(p===1?-.031:.024)*l)+l*(1-U)*1.046+r*(w*.014-m*(h?.014:.083)),D=(h?[.044,-.038,.025]:[.117,-.056,-.112])[p]*(1-m*.83)+g*(1-U)*.526+w*.012+z*.013;if(!k&&n<.99){let Q=Math.max(0,Math.min(1,(n-.41-p*.039)/.471)),F=Q*Q*(3-2*Q),R=Math.max(0,Math.min(1,(n-p*.063)/.556)),N=1-(1-R)**3,Z=1-F;L+=(a*.5+g*r*.052-L)*Z,V+=(l*(.524+(1-N)*1.09)+g*i*.026-V)*Z,D+=(-.118*g+.029-D)*Z}let M=1+m*(h?.044:.084);d>0&&(s===p?(L+=(a*.5-L)*d,V+=(l*.5-V)*d,D*=1-d,M+=d*1.872):(V+=l*d*(p%2?-1:1),L+=a*g*d*.77)),(0,o.Ia)(p,L,V,r*M,i*M,-D);let C="translate3d("+(L-r/2)+"px,"+(V-i/2)+"px,0) rotate("+-D+"rad) scale("+M+")";(!S.dataset.geo||S.dataset.geo!==[a,l,h].join(":"))&&(S.dataset.geo=[a,l,h].join(":"),S.style.width=r+"px",S.style.height=i+"px",S.style.transform="translate3d("+(a*.5+(h?g*.039*a:g*r*1.17)-r/2)+"px,"+(l*(h?.536:.53)+(h?g*i*1.165:(p===1?-.031:.024)*l)-i/2)+"px,0) rotate("+-(h?[.044,-.038,.025]:[.117,-.056,-.112])[p]+"rad)",S.style.left=S.style.top="0");let b=at[p],T=p===A&&n>.78&&(!d||s===p),q=b.pointer22.value;if(q.set(e.wx/a,1-e.wy/l),T&&!b.was&&(b.origin22.value.copy(q),b.phase22.value=0,b.life22.value=0),b.was=T,b.phase22.value=k?1:re(1,b.phase22.value+v*1.29),b.life22.value+=k?0:v,b.open22.value=T?1:0,b.dark22.value=+e.black,I&&b.viewport22.value.set(I.domElement.width,I.domElement.height,I.getPixelRatio()),!c){let Q=document.querySelector("#labels").children[p];Object.assign(Q.style,{width:r+"px",height:i+"px",filter:T?"none":"grayscale(1) invert("+(e.black?0:1)+")",transform:C,left:"0",top:"0"});continue}let P=k?1:re(1,et(0,(n-.818)/.133));P=P*P*(3-2*P),c.emblem.scale.z=(h?.519:1)*(.058+.942*P),c.hot=m,c.body.position.set(L-a*.5,l*.5-V,k?0:r*(p-1)*.16*(1-P)),c.body.scale.setScalar(r*M);let O=1-m*.536;if(c.body.rotation.set((1-n)*.17+.084*O+f*(.085+m*.153),g*-.119*O*P+z*(.084+m*.164),D,"ZXY"),j){c.body.updateMatrixWorld();for(let Q=0;Q<8;Q++){let F=wt.set(Q&1?.5:-.5,(Q&2?-.5:.5)*i/r,Q<4?.056:-.058).applyMatrix4(c.body.matrixWorld).project(j);o.Ha[p][Q*2]=(1+F.x)*a*.5,o.Ha[p][Q*2+1]=(1-F.y)*l*.5}}c.panel.material.uniforms.focus.value=m,c.panel.material.uniforms.t.value=t,c.shadow.position.y=-.072-m*.092,c.shadow.material.uniforms.a.value=.139+.081*m,c.seam.material.uniforms.a.value=.188-.137*m;let B=t*.901+p*1.481;p===0?(c.emblem.rotation.z=-.168+.024*w+.18*m,c.pieces[0].position.z=.048+2e-4*m*Me(t*8)):p===1?(c.emblem.rotation.z=.049*w+z*.114,c.pieces.forEach((Q,F)=>{Q.rotation.z=.61+.19*w+m*(F-1.5)*.263,Q.position.y=(F-1.5)*(.072+m*.029)})):c.pieces.forEach((Q,F)=>Q.scale.y=1+(.079+.37*m)*(.18+.82*o.Ga.kick)*Me(o.Ga.n*1.571+F))}I&&I.render(ce,j),(0,o.Ja)(e,o.e)}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var G=Uint8Array,fe=Uint16Array,Lt=Int32Array,rt=new G([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),lt=new G([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ft=new G([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),nt=function(e,t){for(var a=new fe(31),l=0;l<31;++l)a[l]=t+=1<<e[l-1];for(var r=new Lt(a[30]),l=1;l<30;++l)for(var i=a[l];i<a[l+1];++i)r[i]=i-a[l]<<5|l;return{b:a,r}},it=nt(rt,2),st=it.b,Pt=it.r;st[28]=258,Pt[258]=28;var ct=nt(lt,0),It=ct.b,Xt=ct.r,_e=new fe(32768);for(E=0;E<32768;++E)ae=(E&43690)>>1|(E&21845)<<1,ae=(ae&52428)>>2|(ae&13107)<<2,ae=(ae&61680)>>4|(ae&3855)<<4,_e[E]=((ae&65280)>>8|(ae&255)<<8)>>1;var ae,E,ge=(function(e,t,a){for(var l=e.length,r=0,i=new fe(t);r<l;++r)e[r]&&++i[e[r]-1];var n=new fe(t);for(r=1;r<t;++r)n[r]=n[r-1]+i[r-1]<<1;var h;if(a){h=new fe(1<<t);var A=15-t;for(r=0;r<l;++r)if(e[r])for(var v=r<<4|e[r],z=t-e[r],f=n[e[r]-1]++<<z,d=f|(1<<z)-1;f<=d;++f)h[_e[f]>>A]=v}else for(h=new fe(l),r=0;r<l;++r)e[r]&&(h[r]=_e[n[e[r]-1]++]>>15-e[r]);return h}),xe=new G(288);for(E=0;E<144;++E)xe[E]=8;var E;for(E=144;E<256;++E)xe[E]=9;var E;for(E=256;E<280;++E)xe[E]=7;var E;for(E=280;E<288;++E)xe[E]=8;var E,ft=new G(32);for(E=0;E<32;++E)ft[E]=5;var E,Wt=ge(xe,9,1),Vt=ge(ft,5,1),qe=function(e){for(var t=e[0],a=1;a<e.length;++a)e[a]>t&&(t=e[a]);return t},J=function(e,t,a){var l=t/8|0;return(e[l]|e[l+1]<<8)>>(t&7)&a},Ne=function(e,t){var a=t/8|0;return(e[a]|e[a+1]<<8|e[a+2]<<16)>>(t&7)},Rt=function(e){return(e+7)/8|0},Dt=function(e,t,a){return(t==null||t<0)&&(t=0),(a==null||a>e.length)&&(a=e.length),new G(e.subarray(t,a))},Ot=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],K=function(e,t,a){var l=new Error(t||Ot[e]);if(l.code=e,Error.captureStackTrace&&Error.captureStackTrace(l,K),!a)throw l;return l},_t=function(e,t,a,l){var r=e.length,i=l?l.length:0;if(!r||t.f&&!t.l)return a||new G(0);var n=!a,h=n||t.i!=2,A=t.i;n&&(a=new G(r*3));var v=function(He){var je=a.length;if(He>je){var Ge=new G(Math.max(je*2,He));Ge.set(a),a=Ge}},z=t.f||0,f=t.p||0,d=t.b||0,s=t.l,k=t.d,u=t.m,x=t.n,p=r*8;do{if(!s){z=J(e,f,1);var S=J(e,f+1,3);if(f+=3,S)if(S==1)s=Wt,k=Vt,u=9,x=5;else if(S==2){var c=J(e,f,31)+257,y=J(e,f+10,15)+4,m=c+J(e,f+5,31)+1;f+=14;for(var g=new G(m),U=new G(19),w=0;w<y;++w)U[Ft[w]]=J(e,f+w*3,7);f+=y*3;for(var L=qe(U),V=(1<<L)-1,D=ge(U,L,1),w=0;w<m;){var M=D[J(e,f,V)];f+=M&15;var C=M>>4;if(C<16)g[w++]=C;else{var b=0,T=0;for(C==16?(T=3+J(e,f,3),f+=2,b=g[w-1]):C==17?(T=3+J(e,f,7),f+=3):C==18&&(T=11+J(e,f,127),f+=7);T--;)g[w++]=b}}var q=g.subarray(0,c),P=g.subarray(c);u=qe(q),x=qe(P),s=ge(q,u,1),k=ge(P,x,1)}else K(1);else{var C=Rt(f)+4,O=e[C-4]|e[C-3]<<8,B=C+O;if(B>r){A&&K(0);break}h&&v(d+O),a.set(e.subarray(C,B),d),t.b=d+=O,t.p=f=B*8,t.f=z;continue}if(f>p){A&&K(0);break}}h&&v(d+131072);for(var Q=(1<<u)-1,F=(1<<x)-1,R=f;;R=f){var b=s[Ne(e,f)&Q],N=b>>4;if(f+=b&15,f>p){A&&K(0);break}if(b||K(2),N<256)a[d++]=N;else if(N==256){R=f,s=null;break}else{var Z=N-254;if(N>264){var w=N-257,H=rt[w];Z=J(e,f,(1<<H)-1)+st[w],f+=H}var W=k[Ne(e,f)&F],ve=W>>4;W||K(3),f+=W&15;var P=It[ve];if(ve>3){var H=lt[ve];P+=Ne(e,f)&(1<<H)-1,f+=H}if(f>p){A&&K(0);break}h&&v(d+131072);var ye=d+Z;if(d<P){var Be=i-P,vt=Math.min(P,ye);for(Be+d<0&&K(3);d<vt;++d)a[d]=l[Be+d]}for(;d<ye;++d)a[d]=a[d-P]}}t.l=s,t.p=R,t.b=d,t.f=z,s&&(z=1,t.m=u,t.d=k,t.n=x)}while(!z);return d!=a.length&&n?Dt(a,0,d):a.subarray(0,d)},qt=new G(0),Nt=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&K(6,"invalid gzip data");var t=e[3],a=10;t&4&&(a+=(e[10]|e[11]<<8)+2);for(var l=(t>>3&1)+(t>>4&1);l>0;l-=!e[a++]);return a+(t&2)},Bt=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0};function Ht(e,t){var a=Nt(e);return a+8>e.length&&K(6,"invalid gzip data"),_t(e.subarray(a,-8),{i:2},t&&t.out||new G(Bt(e)),t&&t.dictionary)}var jt=typeof TextDecoder<"u"&&new TextDecoder,Gt=0;try{jt.decode(qt,{stream:!0}),Gt=1}catch{}typeof DecompressionStream!="function"&&(window.unzip45=Ht),window.linkViews42({glassLight24:o.e,visual22:yt,boot:ot,fit:Qt,animateTags:Ut,names:We,en:Ve,take36:bt,TT:{WebGLRenderer:o.Ea,PerspectiveCamera:o.Q,Scene:o.T,TorusKnotGeometry:o.ua,Vector3:o.A,ShaderMaterial:o.P,Color:o.I,Mesh:o.N}});
})();
