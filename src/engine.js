// Course engine: the "smart" template (lesson tree | stage + timeline | step card; Practice, Cards, Summary,
// Self-check; VI/EN) plus a `graph` scene that draws each lesson's architecture diagram and lights it step by step.
// tools/build.js injects the data before this file: C (content per language), D (self-check + summary extras),
// DG (diagram geometry per lesson), ICONS (lucide icon markup by name).
const $=s=>document.querySelector(s);
const pad=n=>String(n).padStart(2,'0');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=s=>String(s).replace(/<[^>]+>/g,'');
const ic=d=>`<svg class="ic" viewBox="0 0 24 24">${d}</svg>`;
const I={copy:ic('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'),clock:ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),chart:ic('<path d="M5 20V11M11 20V5M17 20v-6M3 20h18"/>'),list:ic('<path d="M10 6h10M10 12h10M10 18h10M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>'),rep:ic('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),play:ic('<path d="M7 4l13 8-13 8z"/>'),pause:ic('<path d="M8 4v16M16 4v16"/>'),l:ic('<path d="M19 12H5M11 6l-6 6 6 6"/>'),r:ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),ck:ic('<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>'),doc:ic('<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/>'),car:'<svg class="ic car" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',cup:ic('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8"/>'),shuf:ic('<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>'),book:ic('<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6v14"/>'),graph:ic('<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-3h14v3"/>'),scene:ic('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/>')};
const folder=c=>`<svg class="fd" viewBox="0 0 24 20" aria-hidden="true"><path d="M1 3a2 2 0 0 1 2-2h6l2 3h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" style="fill:${c}"/></svg>`;

const UI={
vi:{
 title:'AI Agents chuyên sâu',brand:'chuyên sâu',copyT:'Sao chép',copied:'Đã chép vào bộ nhớ tạm',copyFail:'Chưa chép được: đã bôi đen, nhấn Ctrl+C hoặc ⌘C',
 tab_learn:'Học',tab_practice:'Luyện tập',tab_cards:'Thẻ nhớ',cardsH:'Thẻ nhớ',tab_sheet:'Tóm tắt',tab_test:'Tự đánh giá',
 sbox:'Tìm bài học, khái niệm…',based:'dựa trên sách',course:'Khóa học',progress:'TIẾN ĐỘ',
 a_menu:'Mở danh sách bài học',a_nav:'Phần của khóa học',a_search:'Tìm kiếm',a_theme:'Đổi giao diện sáng hoặc tối',a_side:'Danh sách bài học',a_tl:'Các bước trong bài',a_step:'Nội dung bước',p_pal:'Tìm bài học, bước, khái niệm…',
 lessons:' bài',lessonOf:(a,b)=>`Bài ${a} trên ${b}`,min:'phút',steps:'bước',replay:'Phát lại',pages:p=>`PDF tr. ${p}`,
 legend:['yêu cầu đi vào','phản hồi / kết quả','nét đứt: tùy chọn / bất đồng bộ','lỗi, bị chặn'],
 showG:'Xem sơ đồ',showS:'Xem lại cảnh',down:'HỎNG',code:'code',problem:'VẤN ĐỀ',key:'Ý CHÍNH',changes:'THAY ĐỔI',srcs:'NGUỒN',
 learn:'BẠN SẼ HỌC ĐƯỢC',play:'Chạy',pause:'Dừng',next:'Tiếp: ',nextLesson:'Bài tiếp: ',toPractice:'Sang phần luyện tập',
 STEP:'BƯỚC',Step:'Bước',back:'Lùi',hint:'bước · <span class="kb">R</span> phát lại · <span class="kb">Space</span> chạy/dừng',inLesson:'TRONG BÀI NÀY',
 qn:'C',right:'Chính xác.',wrong:'Chưa đúng.',score:(o,n,a)=>`${o} / ${n} đúng · ${a} đã trả lời`,
 pracP:'Kiểm tra lại từng chương. Chọn một đáp án để xem giải thích; kết quả được giữ lại trên trình duyệt này.',all:'Tất cả',redo:'Làm lại phần này',
 thH:'Câu hỏi suy ngẫm',thP:'Câu hỏi mở từ cuối mỗi chương của sách. Không có đáp án đúng duy nhất: hãy tự trả lời, rồi đối chiếu với các bài đã học.',
 cardsP:'Đọc mặt trước, tự trả lời trong đầu, rồi lật thẻ. Đánh dấu thẻ đã nhớ để lần sau chỉ ôn những thẻ còn lại.',notYet:'Chưa nhớ',shuffle:'Xáo thẻ',flip:'Lật thẻ',known:'Đã nhớ',backTip:'Mặt sau · bấm để lật lại',frontTip:'Bấm hoặc nhấn Space để lật',prev:'Trước',nextC:'Sau',allKnown:'Bạn đã đánh dấu nhớ hết các thẻ. Chọn “Tất cả” để ôn lại.',
 refs:'Nguồn tham khảo',refsP:'Sách gốc, các công trình sách trích dẫn, và nguồn của các bước Cập nhật 2026, xếp theo chương. Bạn không cần đọc chúng để học; danh sách ở đây để kiểm chứng khi cần.',
 sheetP:'Cả khóa học trên một trang: khung tư duy chung, rồi những khái niệm cần nhớ của từng chương.',
 none:'Không tìm thấy kết quả.',idxLesson:'Bài ',idxStep:' › bước ',idxSheet:'Tóm tắt · ',refsSub:'Tóm tắt · sách và nguồn được nhắc trong khóa học',
 testT:'Tự đánh giá: bạn xây Agent vững đến đâu',testSub:n=>`Bài tự đánh giá · ${n} câu, khoảng 10 phút, không cần học trước`,date:'vi-VN',
 introP:n=>`Nhìn lại cách bạn thiết kế context, trao tool, đánh giá và cải tiến một Agent qua ${n} câu hỏi. Không cần học khóa học trước: chỉ cần trả lời thật về cách bạn thường làm hôm nay.`,
 qCount:'Số câu',time:'Thời gian',timeV:'khoảng 10 phút',struct:'Cấu trúc',structV:'2 phần',prereq:'Cần học trước',prereqV:'Không',
 measures:n=>`Bài tự đánh giá đo ${n} mảng`,how:'Cách làm',
 howList:(a,b)=>`<li><b>Phần 1, ${a} câu:</b> đọc mỗi câu và chọn mức độ nó giống bạn. Trả lời theo cách bạn thường làm, không phải cách bạn muốn làm.</li><li><b>Phần 2, ${b} tình huống:</b> chọn điều bạn nhiều khả năng sẽ làm nhất. Có lựa chọn tốt hơn và kém hơn; trang kết quả giải thích từng câu.</li><li>Câu trả lời tự lưu trên trình duyệt này, nên bạn có thể dừng giữa chừng rồi quay lại làm tiếp.</li>`,
 start:'Bắt đầu',lastRes:o=>`Xem kết quả gần nhất · ${o}/100`,
 tip1:'Phần này không có đáp án đúng hay sai. Đừng nghĩ quá lâu: cảm nhận đầu tiên thường là đủ.',
 tip2:n=>`<b>Xong phần 1.</b> Phần 2 gồm ${n} tình huống: chọn điều bạn nhiều khả năng sẽ làm nhất, không phải điều nghe hay nhất.`,
 aOpts:'Các lựa chọn',aLk:'Mức độ giống bạn',p1h:'PHẦN 1 · TỰ ĐÁNH GIÁ',p2h:'PHẦN 2 · TÌNH HUỐNG',qOf:(i,n)=>`Câu ${i} / ${n}`,sitOf:(i,n)=>`Tình huống ${i} / ${n}`,likeYou:'Câu này giống bạn đến mức nào?',
 toIntro:'Về giới thiệu',prevQ:'Câu trước',keys:m=>`Phím <span class="kb">1</span>–<span class="kb">${m}</span> để chọn · <span class="kb">←</span> quay lại`,
 gapItem:(n,a,b)=>`<b>${n}</b> (tự chấm ${a}, tình huống ${b})`,see:'Bài nên xem: ',youChose:'BẠN CHỌN',best:'CÁCH TỐT NHẤT',
 resT:'Kết quả của bạn',resP:(d,n)=>`Làm ngày ${d} · ${n} câu · điểm từ 0 đến 100`,vsPrev:(x,d)=>`${x} so với lần trước (${d})`,byArea:'Theo từng mảng',outOf:' trên 100',selfL:'Tự đánh giá',sitL:'Tình huống',
 even:'Các mảng của bạn khá đồng đều, không có chỗ nào tụt hẳn.',hiLo:(h,hv,l,lv)=>`Mạnh nhất: <b>${h}</b> (${hv}). Nên bắt đầu luyện: <b>${l}</b> (${lv}).`,avgNote:' Mỗi mảng là trung bình của phần tự đánh giá và phần tình huống.',
 gapH:'Tự đánh giá và cách xử lý tình huống chưa khớp',
 gapUp:': bạn tự chấm cao hơn hẳn cách bạn chọn trong tình huống. Có thể bạn biết nguyên tắc, nhưng khi gấp thì thói quen cũ vẫn thắng; hoặc bạn đang nhìn mình hơi lạc quan.',
 gapDn:': bạn chọn khá chuẩn trong tình huống nhưng tự chấm thấp hơn nhiều. Có thể bạn đang khắt khe với bản thân, hoặc bạn biết cách tốt nhất trên giấy nhưng chưa thành thói quen hằng ngày.',
 gapEnd:'Khoảng cách giữa điều mình biết và điều mình thường làm chính là chỗ đáng luyện nhất.',
 nextH:'Nên làm gì tiếp',startHere:'Nên bắt đầu ở đây',howTrain:'Cách luyện',reviewH:'Xem lại phần tình huống',reviewS:n=>`${n} tình huống, lựa chọn của bạn và lời giải thích`,
 attempts:'Các lần làm',dateH:'Ngày',total:'Tổng',retake:'Làm lại bài tự đánh giá',home:'Về trang giới thiệu'
},
en:{
 title:'AI Agents in depth',brand:'in depth',copyT:'Copy',copied:'Copied to the clipboard',copyFail:'Couldn’t copy: text selected, press Ctrl+C or ⌘C',
 tab_learn:'Learn',tab_practice:'Practice',tab_cards:'Cards',cardsH:'Flashcards',tab_sheet:'Summary',tab_test:'Self-check',
 sbox:'Search lessons, concepts…',based:'based on the book',course:'Course',progress:'PROGRESS',
 a_menu:'Open the lesson list',a_nav:'Course sections',a_search:'Search',a_theme:'Switch light or dark theme',a_side:'Lesson list',a_tl:'Steps in this lesson',a_step:'Step content',p_pal:'Search lessons, steps, concepts…',
 lessons:' lessons',lessonOf:(a,b)=>`Lesson ${a} of ${b}`,min:'min',steps:'steps',replay:'Replay',pages:p=>`PDF p. ${p}`,
 legend:['request','response / result','dashed: optional / async','failure, blocked'],
 showG:'Show diagram',showS:'Back to scene',down:'DOWN',code:'code',problem:'THE PROBLEM',key:'KEY IDEA',changes:'WHAT CHANGED',srcs:'SOURCES',
 learn:'WHAT YOU’LL LEARN',play:'Play',pause:'Pause',next:'Next: ',nextLesson:'Next lesson: ',toPractice:'Go to practice',
 STEP:'STEP',Step:'Step',back:'Back',hint:'step · <span class="kb">R</span> replay · <span class="kb">Space</span> play/pause',inLesson:'IN THIS LESSON',
 qn:'Q',right:'Correct.',wrong:'Not quite.',score:(o,n,a)=>`${o} / ${n} correct · ${a} answered`,
 pracP:'Check yourself chapter by chapter. Pick an answer to see the explanation; your results stay in this browser.',all:'All',redo:'Reset this section',
 thH:'Thought questions',thP:'Open questions from the end of each chapter of the book. There is no single right answer: answer them yourself, then compare with the lessons.',
 cardsP:'Read the front, answer in your head, then flip the card. Mark the cards you know so next time you only review the rest.',notYet:'Not yet',shuffle:'Shuffle',flip:'Flip card',known:'Known',backTip:'Back · click to flip again',frontTip:'Click or press Space to flip',prev:'Previous',nextC:'Next',allKnown:'You have marked every card as known. Choose “All” to review again.',
 refs:'References',refsP:'The book, the works it cites, and the sources of the Update 2026 steps, grouped by chapter. You don’t need to read them to learn; the list is here so you can check the sources.',
 sheetP:'The whole course on one page: the shared frame, then the concepts to remember from each chapter.',
 none:'No results found.',idxLesson:'Lesson ',idxStep:' › step ',idxSheet:'Summary · ',refsSub:'Summary · the book and sources mentioned in the course',
 testT:'Self-check: how solid is your Agent practice',testSub:n=>`Self-check · ${n} questions, about 10 minutes, no study needed first`,date:'en-GB',
 introP:n=>`Look back at how you design context, give tools, evaluate and improve an Agent, through ${n} questions. You don’t need to take the course first: just answer honestly about how you usually work today.`,
 qCount:'Questions',time:'Time',timeV:'about 10 minutes',struct:'Structure',structV:'2 parts',prereq:'Study needed first',prereqV:'No',
 measures:n=>`The self-check covers ${n} areas`,how:'How it works',
 howList:(a,b)=>`<li><b>Part 1, ${a} statements:</b> read each one and choose how much it sounds like you. Answer the way you usually work, not the way you would like to.</li><li><b>Part 2, ${b} situations:</b> choose what you would most likely do. Some options are better than others; the results page explains each one.</li><li>Your answers save automatically in this browser, so you can stop halfway and come back later.</li>`,
 start:'Start',lastRes:o=>`See latest result · ${o}/100`,
 tip1:'There are no right or wrong answers in this part. Don’t overthink it: your first instinct is usually enough.',
 tip2:n=>`<b>Part 1 done.</b> Part 2 has ${n} situations: choose what you would most likely do, not what sounds best.`,
 aOpts:'Options',aLk:'How much this sounds like you',p1h:'PART 1 · SELF-RATING',p2h:'PART 2 · SITUATIONS',qOf:(i,n)=>`Question ${i} / ${n}`,sitOf:(i,n)=>`Situation ${i} / ${n}`,likeYou:'How much does this sound like you?',
 toIntro:'Back to intro',prevQ:'Previous',keys:m=>`Press <span class="kb">1</span>–<span class="kb">${m}</span> to choose · <span class="kb">←</span> to go back`,
 gapItem:(n,a,b)=>`<b>${n}</b> (self-rating ${a}, situations ${b})`,see:'Lessons to review: ',youChose:'YOU CHOSE',best:'BEST OPTION',
 resT:'Your results',resP:(d,n)=>`Taken on ${d} · ${n} questions · scores from 0 to 100`,vsPrev:(x,d)=>`${x} vs. last time (${d})`,byArea:'By area',outOf:' out of 100',selfL:'Self-rating',sitL:'Situations',
 even:'Your areas are fairly even, with no clear weak spot.',hiLo:(h,hv,l,lv)=>`Strongest: <b>${h}</b> (${hv}). Start practicing: <b>${l}</b> (${lv}).`,avgNote:' Each area is the average of the self-rating and the situations.',
 gapH:'Your self-rating and your choices in situations don’t match',
 gapUp:': you rate yourself much higher than your choices in the situations. You may know the principle, but under time pressure the old habit still wins; or you see yourself a little optimistically.',
 gapDn:': you chose well in the situations but rated yourself much lower. You may be harder on yourself than needed, or you know the best approach on paper but it isn’t a daily habit yet.',
 gapEnd:'The gap between what you know and what you usually do is exactly where practice pays off most.',
 nextH:'What to do next',startHere:'Start here',howTrain:'How to practice',reviewH:'Review the situations',reviewS:n=>`${n} situations, your choices and the explanations`,
 attempts:'Attempts',dateH:'Date',total:'Total',retake:'Retake the self-check',home:'Back to intro'
}};
let LANG='vi',U=UI.vi,MODS,L,QZ,FC,REFS,TH,TD=[],LK,SJL,TQ=[],N1=0,N2=0,TL,TS,TDISC,SHEET;
const KC={Problem:'rd',Technique:'pu',Solution:'ae',Pitfall:'am',Example:'or',Concept:'bl',Summary:'mu','Update 2026':'te','Vấn đề':'rd','Kỹ thuật':'pu','Giải pháp':'ae','Bẫy':'am','Ví dụ':'or','Khái niệm':'bl','Tóm tắt':'mu','Cập nhật 2026':'te'};
const kc=k=>KC[k]||'bl';
const isSum=k=>k==='Summary'||k==='Tóm tắt';
// Vietnamese: “ngữ cảnh (context)” -> the English gloss in teal
const VNR=/[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i,ENR=/^[A-Za-z][A-Za-z0-9 \-–/,&’'.+]*[A-Za-z0-9.]$/;
const glp=c=>{if(!VNR.test(c))return ENR.test(c)&&!/^(và|or|e\.g\.|i\.e\.)$/i.test(c)&&/[a-z]{3}/.test(c)?`<span class="en">(${c})</span>`:`(${c})`;const v=c.search(VNR),cut=Math.max(c.lastIndexOf(', ',v),c.lastIndexOf(': ',v));if(cut<1)return `(${c})`;const e=c.slice(0,cut);return ENR.test(e)?`(<span class="en">${e}</span>${c.slice(cut)})`:`(${c})`};
const gl=x=>LANG!=='vi'?x:String(x).replace(/(<code>[^<]*<\/code>)|(<[^>]+>)|\(([^()<>]*)\)/g,(m,cd,tag,c)=>cd||tag||glp(c));

let S={done:[],learn:{},known:[],quiz:{},pos:{},last:null,t:{st:'intro',q:0,a:{},res:[]}};
try{const raw=localStorage.getItem('aiad-cs-v1');if(raw)S=Object.assign(S,JSON.parse(raw))}catch(e){}
if(!S.t||!Array.isArray(S.t.res))S.t={st:'intro',q:0,a:{},res:[]};
const save=()=>{try{localStorage.setItem('aiad-cs-v1',JSON.stringify(S))}catch(e){}};
let view='learn',cur=null,si=0,alt=false,playT=null,jump=null,pm=0,fi=0,flipped=false,fOnly=false,order=[];
const openMods=new Set([1]);

/* ---------- smart scenes ---------- */
const sc=s=>s>=.7?'ae':s>=.4?'am':'rd';
const isOn=(h,i)=>h==null||h==='all'||h===i||(Array.isArray(h)&&h.includes(i));
function rViews(p){return `<div class="sides go${p.hi==='all'?' all':''}"><div class="q">“${p.q}”</div><div class="g4">${p.cells.map((c,i)=>`<div class="c4${p.hi===i||p.hi==='all'?' on':''}"><h4>${c.h}</h4><p>${c.p}</p></div>`).join('')}</div></div>`}
function rLayers(p){
 const on=i=>p.hi==='all'||p.hi===i||(Array.isArray(p.hi)&&p.hi.includes(i))||(p.on||[]).includes(i);
 return `<div class="lys go${p.flat?' fl':''}">${p.items.map((it,i)=>`<div class="ly${(p.bad||[]).includes(i)?' bad':on(i)?(p.tone==='bad'?' bad':' on'):''}"${p.flat?'':` style="margin-inline:${i*(p.step||3.5)}%"`}><span class="lnum">${i+1}</span><div><b>${it[0]}</b>${it[1]?`<small>${it[1]}</small>`:''}</div>${p.mark===i&&p.note?`<em>${p.note}</em>`:''}</div>`).join('')}</div>`;
}
function rCards(p){return `<div class="cds go" data-n="${p.n}" style="--n:${p.n}">${p.items.map(c=>`<div class="cd t-${c.t||'mid'}"><h4>${c.h}</h4>${c.li?`<ul>${c.li.map(x=>`<li>${x}</li>`).join('')}</ul>`:`<p>${String(c.p).replace(/\n/g,'<br>')}</p>`}</div>`).join('')}</div>`}
function rQuad(p){const on=i=>p.hi==='all'||(Array.isArray(p.hi)?p.hi.includes(i):p.hi===i);return `<div class="quad go"><div class="qy">${p.y}</div><div class="qg">${p.cells.map((c,i)=>`<div class="qc t-${c[2]||'mid'}${on(i)?' on':''}"><h4>${c[0]}</h4><p>${c[1]}</p></div>`).join('')}</div><div class="qx">${p.x}</div></div>`}
function rBA(p){
 const ch=(t,y)=>t&&t.length?`<span class="lts">${t.map(x=>`<span class="nchip ${y?'y':'n'}">${x}</span>`).join('')}</span>`:'<span></span>';
 const bx=(lab,txt,t,y,pl,cls)=>`<div class="bx ${cls}"><small>${lab}</small><p>${txt}</p><div class="bf">${ch(t,y)}${pl?`<span class="pill p-${y?'pass':'block'}">${pl}</span>`:''}</div></div>`;
 return `<div class="ba go">${bx(p.al||(LANG==='vi'?'Trước':'Before'),p.a,p.at,0,p.ap,'b1')}<span class="ar">${I.r}</span>${bx(p.bl||(LANG==='vi'?'Sau':'After'),p.b,p.bt,1,p.bp,'b2')}</div>`;
}
function rCycle(p){const on=i=>p.hi==='all'||p.hi===i||(Array.isArray(p.hi)&&p.hi.includes(i));return `<div class="cyc go"><div class="cg">${p.items.map((it,i)=>`<div class="cn k${i}${on(i)?' on':''}"><span class="lnum">${i+1}</span><div><b>${it[0]}</b><small>${it[1]||''}</small></div></div>`).join('')}<div class="cc">${I.rep}<span>${p.c}</span></div></div></div>`}
function rBars(p){
 const mx=p.max||Math.max(...p.items.map(b=>(b.x||0)+b.v))*1.08,dim=i=>p.hi!=null&&!isOn(p.hi,i);
 return `<div class="bars go">${p.cap?`<div class="pq">${p.cap}</div>`:''}${p.items.map((b,i)=>`<div class="brw${dim(i)?' dim':''}"><span class="bn">${b.n}</span><span class="btr">${p.mark?`<em style="left:${p.mark.v/mx*100}%"></em>`:''}<i style="left:${(b.x||0)/mx*100}%;width:${Math.max(.5,b.v/mx*100)}%;background:var(--${b.c||'ae'})"></i></span><b style="color:var(--${b.c||'ae'})">${b.t}</b></div>`).join('')}${p.mark?`<div class="bmk">${LANG==='vi'?'Vạch đứt: ':'Dashed line: '}${p.mark.t}</div>`:''}</div>`;
}
function rTline(p){return `<div class="tln go" style="--n:${p.items.length}">${p.items.map((x,i)=>`<div class="tp${p.hi==null||isOn(p.hi,i)?' on':''}" style="--d:${i*.15}s"><span class="td"></span><b>${x[0]}</b><small>${x[1]||''}</small></div>`).join('')}</div>`}
function rTree(p){const on=k=>p.hi==='all'||(p.hi||[]).includes(k)?' on':'';return `<div class="trs go"><div class="tn${on('r')}">${p.root}</div><div class="tstem"></div><div class="tks" style="--n:${p.kids.length}">${p.kids.map((k,i)=>`<div class="tk2"><div class="tn${on('k'+i)}"><small>${k.h}</small>${k.p}</div><div class="tstem"></div><div class="tgs">${(k.kids||[]).map((g,j)=>`<div class="tn g${on('k'+i+'-'+j)}">${g}</div>`).join('')}</div></div>`).join('')}</div></div>`}
function rMeter(p){return `<div class="okr go${p.t?' t-'+p.t:''}"><div class="oh"><small>${p.small||''}</small><b>${p.o}</b>${p.tag?`<span class="pill" style="color:var(--${p.tc||'mu'})">${p.tag}</span>`:''}</div>${p.krs.map((k,i)=>{const c=k.c||sc(k.s);return `<div class="kr${isOn(p.hi,i)?'':' dim'}"><small>${k.k||''}</small><span class="kn2">${k.n}</span>${k.s==null?'<span></span>':`<span class="btr"><i style="width:${Math.max(0,Math.min(1,k.s))*100}%;background:var(--${c})"></i></span>`}<b style="color:var(--${c})">${k.v!=null?k.v:Math.round(k.s*100)+'%'}</b></div>`}).join('')}</div>`}
function rTable(p){
 const tone={'✓':'ae','✗':'rd','⚠':'am','◆':'pu'};
 const cell=(x,j)=>{x=String(x);const m=tone[x[0]];return `<td data-l="${esc(strip(p.h[j]||''))}"${m?` class="c-${m}"`:''}>${x}</td>`};
 const rs=i=>{if((p.bad||[]).includes(i))return ' class="bad"';if(p.hi==null||p.hi==='all')return '';return isOn(p.hi,i)?' class="on"':' class="dim"'};
 return `<div class="tbw go">${p.cap?`<p class="tbcap">${p.cap}</p>`:''}<table class="tb"><thead><tr>${p.h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${p.r.map((r,i)=>`<tr${rs(i)}>${r.map(cell).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function rTerm(p){return `<div class="term go"><div class="th"><i></i><i></i><i></i><span>${p.title||U.code}</span></div><pre>${p.lines.map((l,i)=>{const a=Array.isArray(l)?l:[l,''];return `<span class="ln${a[1]?' '+a[1]:''}" style="--d:${(i*.05).toFixed(2)}s">${a[0]||' '}</span>`}).join('')}</pre></div>`}
const R={views:rViews,layers:rLayers,cards:rCards,quad:rQuad,ba:rBA,cycle:rCycle,bars:rBars,tline:rTline,tree:rTree,meter:rMeter,table:rTable,term:rTerm};

/* ---------- graph scene: isometric architecture diagram (ported from the first version of this course) ---------- */
const SVGNS='http://www.w3.org/2000/svg',INK='#1d1b18',T30=Math.tan(Math.PI/6);
const KIND={llm:'#dcd1f4',context:'#f6dc98',tool:'#f7c79c',env:'#d2e7b6',user:'#efe9e0',data:'#c4d7f3',process:'#c2e5de',memory:'#f5cfda',eval:'#efe9a6',model:'#cdd2f3',warn:'#f5c4bc',neutral:'#e7e2d9'};
const SIZES={box:[140,84],cyl:[110,96],people:[150,90],doc:[120,96],chip:[120,36]};
function SV(tag,attrs,parent){const el=document.createElementNS(SVGNS,tag);if(attrs)for(const k in attrs)if(attrs[k]!=null)el.setAttribute(k,attrs[k]);if(parent)parent.appendChild(el);return el}
function iconEl(name,size,color){const s=SV('svg',{viewBox:'0 0 24 24',fill:'none',stroke:color||'currentColor','stroke-width':2,'stroke-linecap':'round','stroke-linejoin':'round',width:size,height:size});s.innerHTML=ICONS[name]||ICONS.box||'';return s}
const nodeGeom=n=>{const shape=n.shape||'box',d=SIZES[shape]||SIZES.box;return {shape,w:n.w||d[0],h:n.h||d[1],x:n.x,y:n.y}};
const captionDrop=n=>(n.shape||'box')==='people'?(n.label?36:0):(n.sub?26:0);
const pillSize=(label,fs,icon)=>{fs=fs||10.5;return {w:Math.max(28,String(label).length*fs*.62+(icon?34:18)),h:fs+11}};
function nodeRects(n){
 const G=nodeGeom(n),rects=[{x1:G.x-G.w/2,y1:G.y-G.h/2,x2:G.x+G.w/2,y2:G.y+G.h/2+10}];let cap=null;
 if(G.shape==='people'&&n.label)cap={y:G.y+G.h/2+26,text:n.label.replace(/\n/g,' '),fs:11.5,icon:true};
 else if(n.sub)cap={y:G.y+G.h/2+(G.shape==='cyl'||G.shape==='chip'?18:26),text:n.sub,fs:10.5};
 if(cap){const s=pillSize(cap.text,cap.fs,cap.icon);rects.push({x1:G.x-s.w/2,y1:cap.y-s.h/2,x2:G.x+s.w/2,y2:cap.y+s.h/2})}
 return rects;
}
function rayBox(cx,cy,hw,hh,tx,ty,extra){const dx=tx-cx,dy=ty-cy;if(extra&&dy>0)hh+=extra;if(!dx&&!dy)return [cx,cy];const t=Math.min(dx?hw/Math.abs(dx):Infinity,dy?hh/Math.abs(dy):Infinity);return [cx+dx*t,cy+dy*t]}
function edgePath(e,a,b){
 const A=nodeGeom(a),B=nodeGeom(b),mx=(A.x+B.x)/2,my=(A.y+B.y)/2,bend=e.bend||0;let cx=mx,cy=my;
 if(bend){const len=Math.hypot(B.x-A.x,B.y-A.y)||1;cx=mx+(-(B.y-A.y)/len)*bend;cy=my+((B.x-A.x)/len)*bend}
 const s=rayBox(A.x,A.y,A.w/2+6,A.h/2+8,bend?cx:B.x,bend?cy:B.y,captionDrop(a)),t=rayBox(B.x,B.y,B.w/2+8,B.h/2+10,bend?cx:A.x,bend?cy:A.y,captionDrop(b));
 return {s,c:[cx,cy],t,bend,d:bend?`M${s[0]},${s[1]} Q${cx},${cy} ${t[0]},${t[1]}`:`M${s[0]},${s[1]} L${t[0]},${t[1]}`};
}
function pointAt(p,u){if(!p.bend)return [p.s[0]+(p.t[0]-p.s[0])*u,p.s[1]+(p.t[1]-p.s[1])*u];const v=1-u;return [v*v*p.s[0]+2*v*u*p.c[0]+u*u*p.t[0],v*v*p.s[1]+2*v*u*p.c[1]+u*u*p.t[1]]}
const overlap=(r,q,pd)=>r.x1<q.x2+pd&&r.x2>q.x1-pd&&r.y1<q.y2+pd&&r.y2>q.y1-pd;
function layoutLabels(dg){
 const nodes={};dg.nodes.forEach(n=>{nodes[n.id]=n});
 const obstacles=[];dg.nodes.forEach(n=>nodeRects(n).forEach(r=>obstacles.push(r)));
 const placed=[],out={};
 dg.edges.forEach(e=>{
  const a=nodes[e.from],b=nodes[e.to];if(!a||!b)return;
  const p=edgePath(e,a,b);out[e.id]={path:p};
  if(e.label){const size=pillSize(e.label);let best=null,bs=Infinity;
   for(const u of [.5,.42,.58,.34,.66,.27,.73]){const pt=pointAt(p,u),r={x1:pt[0]-size.w/2,y1:pt[1]-size.h/2,x2:pt[0]+size.w/2,y2:pt[1]+size.h/2};let sc2=Math.abs(u-.5);for(const o of obstacles)if(overlap(r,o,2))sc2+=10;for(const o of placed)if(overlap(r,o,3))sc2+=10;if(sc2<bs){bs=sc2;best={pt,rect:r}}}
   placed.push(best.rect);out[e.id].label=best}
 });
 return out;
}
function textLines(parent,str,x,y,o={}){
 const lines=String(str||'').split('\n'),lh=o.lh||15;
 const t=SV('text',{x,y:y-((lines.length-1)*lh)/2,'text-anchor':'middle','dominant-baseline':'central','font-size':o.size||13,'font-weight':o.weight||700,fill:o.fill||INK},parent);
 lines.forEach((ln,i)=>{const ts=SV('tspan',{x,dy:i?lh:0},t);ts.textContent=ln});
 return t;
}
function pillAt(parent,x,y,label,o={}){
 const g=SV('g',{class:o.cls||'lbl-pill'},parent),fs=o.size||11.5,w=Math.max(28,String(label).length*fs*.62+(o.icon?34:18)),h=fs+11;
 SV('rect',{class:'shd',x:x-w/2+1.5,y:y-h/2+2.5,width:w,height:h,rx:h/2},g);
 SV('rect',{class:'bg',x:x-w/2,y:y-h/2,width:w,height:h,rx:h/2,fill:o.fill||null},g);
 let tx=x;
 if(o.icon){const i2=iconEl(o.icon,12,o.iconColor||INK);i2.setAttribute('x',x-w/2+8);i2.setAttribute('y',y-6);g.appendChild(i2);tx=x+8}
 const t=SV('text',{x:tx,y:y+.5,'text-anchor':'middle','dominant-baseline':'central','font-size':fs},g);t.textContent=label;
 return g;
}
function shade(hex,f){const n=parseInt(hex.slice(1),16);return '#'+[n>>16,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*f))).toString(16).padStart(2,'0')).join('')}
function gDefs(svg){
 const d=SV('defs',null,svg);
 [['arr','var(--mu)'],['arrA','var(--ink)'],['arrD','var(--rd)']].forEach(([id,c])=>{const m=SV('marker',{id,viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:7,markerHeight:7,orient:'auto-start-reverse'},d);SV('path',{d:'M0,0 L10,5 L0,10 z',style:'fill:'+c},m)});
 const grad=(id,stops,x2,y2)=>{const g=SV('linearGradient',{id,x1:0,y1:0,x2,y2},d);stops.forEach(([o,c])=>SV('stop',{offset:o,'stop-color':c},g))};
 Object.entries(KIND).forEach(([k,c])=>{grad(`k-${k}-t`,[[0,shade(c,1.05)],[1,c]],1,1);grad(`k-${k}-l`,[[0,shade(c,.93)],[1,shade(c,.86)]],0,1);grad(`k-${k}-r`,[[0,shade(c,.83)],[1,shade(c,.76)]],0,1);grad(`k-${k}-c`,[[0,shade(c,.84)],[.32,shade(c,1.03)],[.55,c],[1,shade(c,.74)]],1,0)});
 const s=26,w=s*2,h=s*2*T30,p=SV('pattern',{id:'isoGrid',width:w,height:h,patternUnits:'userSpaceOnUse'},d);
 SV('path',{d:`M0,0 L${w},${h} M0,${h} L${w},0`,class:'grid-line'},p);
 SV('rect',{x:-4000,y:-4000,width:9000,height:9000,fill:'url(#isoGrid)'},svg);
}
const poly=pts=>'M'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' L')+' Z';
const off=(p,dy)=>[p[0],p[1]+dy];
function cubeDims(G){const T=G.h+22,top=G.y-G.h/2-6;let H=Math.max(24,T*.3),D=T-H,W=D/T30;if(W>G.w*.92){W=G.w*.92;D=W*T30;H=T-D}return {W,D,H,top,cx:G.x}}
function cubeFaces(c){const {W,D,H,top,cx}=c,t=[cx,top],r=[cx+W/2,top+D/2],b=[cx,top+D],l=[cx-W/2,top+D/2];return {t,r,b,l,top:[t,r,b,l],left:[l,b,off(b,H),off(l,H)],right:[b,r,off(r,H),off(b,H)],hull:[t,r,off(r,H),off(b,H),off(l,H),l]}}
function haloPath(n){
 const G=nodeGeom(n);let cx=G.x,cy,hw,hh;
 if(G.shape==='box'&&G.h>=64){const c=cubeDims(G);cy=c.top+c.H+c.D/2;hw=c.W/2+14;hh=c.D/2+8}
 else{cy=G.y+G.h/2+4;hw=G.w/2+14;hh=Math.min(34,(G.w/2+14)*T30)}
 return poly([[cx,cy-hh],[cx+hw,cy],[cx,cy+hh],[cx-hw,cy]]);
}
function placeIcon(parent,name,cx,cy,size){const i2=iconEl(name,size,INK);i2.setAttribute('x',cx-size/2);i2.setAttribute('y',cy-size/2);parent.appendChild(i2)}
function drawNode(parent,n){
 const G=nodeGeom(n),k=KIND[n.kind]?n.kind:'neutral',base=KIND[k],F=s=>`url(#k-${k}-${s})`;
 const g=SV('g',{class:'g-node k-'+k,'data-id':n.id},parent),body=SV('g',{class:'body'},g);
 const {x,y,w,h}=G,Lf=x-w/2,T=y-h/2;let mid=[x,y];
 if(G.shape==='cyl'){
  const rx=w/2*.96,ry=rx*.46,y1=T+ry-4,y2=T+h+8-ry;
  SV('ellipse',{class:'shadow',cx:x+4,cy:y2+5,rx:rx+2,ry:ry+1},body);
  SV('path',{class:'face side',d:`M${x-rx},${y1} V${y2} A${rx},${ry} 0 0 0 ${x+rx},${y2} V${y1} Z`,fill:F('c'),stroke:INK,'stroke-width':1.6},body);
  SV('ellipse',{class:'face top',cx:x,cy:y1,rx,ry,fill:F('t'),stroke:INK,'stroke-width':1.6},body);
  SV('path',{d:`M${x-rx*.62},${y1+ry*.32} A${rx*.7},${ry*.55} 0 0 0 ${x+rx*.3},${y1+ry*.62}`,fill:'none',stroke:'#fff','stroke-width':2,opacity:.45,'stroke-linecap':'round'},body);
  const ink=SV('g',{class:'ink'},body),iy=(y1+y2)/2+ry*.55-(n.label?9:0);
  placeIcon(ink,n.icon||'database',x,iy,22);mid=[x,iy];
  if(n.label)textLines(ink,n.label,x,iy+24,{size:12});
 }else if(G.shape==='people'){
  const sw=w,D=Math.min(h*.62,sw*T30),th=11,top=T+h-D-th+4;
  const t=[x,top],r=[x+sw/2,top+D/2],b=[x,top+D],l=[x-sw/2,top+D/2];
  SV('path',{class:'face side',d:poly([l,b,off(b,th),off(l,th)]),fill:F('l'),stroke:INK,'stroke-width':1.5,'stroke-linejoin':'round'},body);
  SV('path',{class:'face side',d:poly([b,r,off(r,th),off(b,th)]),fill:F('r'),stroke:INK,'stroke-width':1.5,'stroke-linejoin':'round'},body);
  SV('path',{class:'face top',d:poly([t,r,b,l]),fill:F('t'),stroke:INK,'stroke-width':1.5,'stroke-linejoin':'round'},body);
  const ink=SV('g',{class:'ink'},body),pal=['#c9b8ee','#f3c58f','#b9dc9c','#a9c4ee','#f2b2a6','#f1dd8a'],N=Math.max(3,Math.min(5,Math.round(sw/34))),spots=[];
  for(let i=0;i<N;i++)for(let j=0;j<2;j++){const a=.2+.6*(i/(N-1)),bb=.32+.36*j;spots.push([t[0]+a*(r[0]-t[0])+bb*(l[0]-t[0]),t[1]+a*(r[1]-t[1])+bb*(l[1]-t[1]),i*2+j])}
  spots.sort((p,q)=>p[1]-q[1]).forEach(([px,py,ci])=>{SV('ellipse',{cx:px,cy:py+1,rx:6,ry:2.6,fill:'#000',opacity:.12},ink);SV('rect',{x:px-5,y:py-15,width:10,height:15,rx:5,fill:pal[ci%pal.length],stroke:INK,'stroke-width':1.3},ink);SV('circle',{cx:px,cy:py-19,r:4.2,fill:'#fff',stroke:INK,'stroke-width':1.3},ink)});
  mid=[x,top+D/2];
  if(n.label)pillAt(ink,x,T+h+26,n.label.replace(/\n/g,' '),{icon:n.icon||'users'});
 }else if(G.shape==='doc'){
  const f=20,page=(ox,oy)=>`M${Lf+ox},${T+oy} h${w-f} l${f},${f} v${h-f} h-${w} z`;
  SV('path',{class:'shadow',d:page(5,7)},body);
  SV('path',{class:'face side',d:page(7,-6),fill:F('r'),stroke:INK,'stroke-width':1.5},body);
  SV('path',{class:'face top',d:page(0,0),fill:F('t'),stroke:INK,'stroke-width':1.6},body);
  SV('path',{d:`M${Lf+w-f},${T} v${f} h${f}`,fill:shade(base,.88),stroke:INK,'stroke-width':1.4,'stroke-linejoin':'round'},body);
  const ink=SV('g',{class:'ink'},body);
  for(let i=0;i<2;i++)SV('rect',{x:Lf+14,y:T+12+i*7,width:(w-f-24)*(i?.6:1),height:3,rx:1.5,fill:INK,opacity:.14},ink);
  placeIcon(ink,n.icon||'file-text',x,T+38,20);mid=[x,T+38];
  if(n.label)textLines(ink,n.label,x,T+h-24,{size:12});
 }else if(G.shape==='chip'||h<64){
  const rx=G.shape==='chip'?h/2:12;
  SV('rect',{class:'shadow',x:Lf+4,y:T+9,width:w,height:h,rx},body);
  SV('rect',{class:'face side',x:Lf,y:T+6,width:w,height:h,rx,fill:F('r'),stroke:INK,'stroke-width':1.5},body);
  SV('rect',{class:'face top',x:Lf,y:T,width:w,height:h,rx,fill:F('t'),stroke:INK,'stroke-width':1.5},body);
  const ink=SV('g',{class:'ink'},body),lbl=G.shape==='chip'?(n.label||'').replace(/\n/g,' '):n.label,fs=G.shape==='chip'?11.5:12.5;
  if(n.icon){placeIcon(ink,n.icon,Lf+20,y,G.shape==='chip'?14:18);textLines(ink,lbl,x+9,y,{size:fs})}else textLines(ink,lbl,x,y,{size:fs});
 }else{
  const c=cubeDims(G),fc=cubeFaces(c);
  SV('path',{class:'shadow',d:poly(fc.hull.map(p=>[p[0]+5,p[1]+6]))},body);
  SV('path',{class:'face side',d:poly(fc.left),fill:F('l')},body);
  SV('path',{class:'face side',d:poly(fc.right),fill:F('r')},body);
  SV('path',{class:'face top',d:poly(fc.top),fill:F('t')},body);
  SV('path',{d:`M${fc.l[0]},${fc.l[1]} L${fc.b[0]},${fc.b[1]} L${fc.r[0]},${fc.r[1]} M${fc.b[0]},${fc.b[1]} V${fc.b[1]+c.H}`,fill:'none',stroke:INK,'stroke-width':1.3,'stroke-linejoin':'round'},body);
  SV('path',{d:poly(fc.hull),fill:'none',stroke:INK,'stroke-width':1.8,'stroke-linejoin':'round'},body);
  SV('path',{d:`M${fc.l[0]+10},${fc.l[1]} L${fc.t[0]},${fc.t[1]+5} L${fc.r[0]-10},${fc.r[1]}`,fill:'none',stroke:'#fff','stroke-width':1.6,opacity:.55,'stroke-linejoin':'round'},body);
  const ink=SV('g',{class:'ink'},body),lines=String(n.label||'').split('\n').length,cy=c.top+c.D/2,iconY=n.label?cy-13-(lines-1)*4:cy;
  if(n.icon)placeIcon(ink,n.icon,x,iconY,22);
  if(n.label)textLines(ink,n.label,x,n.icon?iconY+23+(lines-1)*7.5:cy+(lines-1)*4,{size:13});
  mid=[x,cy];
 }
 const dx=SV('g',{class:'down-x',opacity:0},body);
 SV('path',{d:`M${mid[0]-13},${mid[1]-13} l26,26 M${mid[0]+13},${mid[1]-13} l-26,26`,stroke:'#c4473b','stroke-width':4,'stroke-linecap':'round'},dx);
 if(n.sub&&G.shape!=='people')pillAt(g,x,T+h+(G.shape==='cyl'||G.shape==='chip'?18:26),n.sub,{size:10.5});
 return g;
}
function drawEdge(parent,e,lay,labelLayer,packetLayer){
 if(!lay)return null;
 const g=SV('g',{class:'g-edge'+(e.style==='dashed'?' dashed':''),'data-id':e.id},parent),d=lay.path.d;
 SV('path',{class:'line',d,'marker-end':'url(#arr)'},g);
 const flow=SV('g',{class:'flow'+(e.r?' resp':'')},packetLayer),len=Math.hypot(lay.path.t[0]-lay.path.s[0],lay.path.t[1]-lay.path.s[1]),dur=Math.max(1.1,Math.min(2.4,len/170));
 for(let i=0;i<2;i++){const c=SV('circle',{r:5.5,class:'packet'},flow);SV('animateMotion',{dur:dur+'s',repeatCount:'indefinite',begin:(i*dur/2)+'s',path:d,calcMode:'spline',keyTimes:'0;1',keySplines:'.45 0 .55 1'},c)}
 let lbl=null;if(e.label&&lay.label)lbl=pillAt(labelLayer,lay.label.pt[0],lay.label.pt[1],e.label,{size:10.5});
 return {g,flow,lbl};
}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function Diagram(svg,l){
 svg.innerHTML='';gDefs(svg);
 const geo=DG[l.id]||{nodes:[],edges:[],groups:[]},gt=l.gt||{n:{},e:{},g:{}};
 const dg={nodes:geo.nodes.map(n=>({...n,label:(gt.n[n.id]||[])[0]||'',sub:(gt.n[n.id]||[])[1]||''})),edges:geo.edges.map(e=>({...e,label:gt.e[e.id]||''})),groups:geo.groups.map(g=>({...g,label:gt.g[g.id]||''}))};
 const nodes={};dg.nodes.forEach(n=>{nodes[n.id]=n});
 const Ly=cls=>SV('g',{class:cls},svg),gL=Ly('l-floor'),hL=Ly('l-halo'),eL=Ly('l-links'),nL=Ly('l-ents'),pL=Ly('l-packets'),lL=Ly('l-labels'),bL=Ly('l-over');
 const els={};
 dg.groups.forEach(gr=>{const g=SV('g',{class:'g-group'},gL);SV('rect',{x:gr.x,y:gr.y,width:gr.w,height:gr.h,rx:18},g);if(gr.label){const t=SV('text',{x:gr.x+16,y:gr.y+22},g);t.textContent=gr.label.toUpperCase()}els[gr.id]={el:g,at:gr.at||1,type:'group'}});
 const lay=layoutLabels(dg);
 dg.edges.forEach(e=>{const r=drawEdge(eL,e,lay[e.id],lL,pL);if(r)els[e.id]={el:r.g,flow:r.flow,lbl:r.lbl,at:e.at||1,type:'edge',e}});
 [...dg.nodes].sort((p,q)=>p.y-q.y).forEach(n=>{const halo=SV('path',{class:'halo',d:haloPath(n)},hL);els[n.id]={el:drawNode(nL,n),halo,at:n.at||1,type:'node',n}});
 let vb=null,raf=0,prev=0;
 const setVB=v=>{vb=v;svg.setAttribute('viewBox',v.map(x=>x.toFixed(1)).join(' '))};
 function target(){
  const r=svg.getBoundingClientRect();if(!r.width||!r.height)return null;
  let x1=Infinity,y1=Infinity,x2=-Infinity,y2=-Infinity;
  const add=el=>{try{const b=el.getBBox();if(!b.width&&!b.height)return;x1=Math.min(x1,b.x);y1=Math.min(y1,b.y);x2=Math.max(x2,b.x+b.width);y2=Math.max(y2,b.y+b.height)}catch(e){}};
  Object.values(els).forEach(o=>{if(!o.el.classList.contains('hidden')){add(o.el);if(o.lbl)add(o.lbl)}});
  [...bL.children].forEach(add);
  if(!isFinite(x1)){x1=0;y1=0;x2=1000;y2=560}
  const p=26,bw=x2-x1+p*2,bh=y2-y1+p*2,s=Math.min(r.width/bw,r.height/bh,1.35),w=r.width/s,h=r.height/s;
  return [(x1+x2)/2-w/2,(y1+y2)/2-h/2,w,h];
 }
 function fit(instant){
  const to=target();if(!to)return;cancelAnimationFrame(raf);
  if(instant||!vb||matchMedia('(prefers-reduced-motion: reduce)').matches)return setVB(to);
  const from=vb.slice(),t0=performance.now();
  const tick=now=>{const k=ease(Math.min(1,(now-t0)/750));setVB(from.map((v,i)=>v+(to[i]-v)*k));if(k<1)raf=requestAnimationFrame(tick)};
  raf=requestAnimationFrame(tick);
 }
 const ro=window.ResizeObserver?new ResizeObserver(()=>{if(svg.isConnected)fit(true)}):null;if(ro)ro.observe(svg);
 function show(idx,instant){
  const st=l.steps[idx]||{},gs=st.gs||{},num=(st.n||idx+1);
  const active=new Set(gs.a||[]),down=new Set(gs.d||[]),dim=new Set(gs.m||[]),edgeListed=[...active].some(id=>els[id]&&els[id].type==='edge');
  Object.entries(els).forEach(([id,o])=>{
   const hidden=o.at>num,cl=o.el.classList,was=cl.contains('hidden');
   cl.toggle('hidden',hidden);
   if(o.type==='node'){
    cl.toggle('enter',!hidden&&(was||o.at===num)&&num>prev);cl.toggle('active',active.has(id));cl.toggle('down',down.has(id));cl.toggle('dim',dim.has(id));
    o.halo.classList.toggle('on',!hidden&&active.has(id)&&!down.has(id));
    const dx=o.el.querySelector('.down-x');if(dx)dx.setAttribute('opacity',down.has(id)?1:0);
   }else if(o.type==='edge'){
    const e=o.e,on=active.has(id)||(!edgeListed&&active.has(e.from)&&active.has(e.to)),dn=down.has(id)||down.has(e.from)||down.has(e.to);
    cl.toggle('active',on&&!dn);cl.toggle('down',dn);cl.toggle('dim',dim.has(id)||dim.has(e.from)||dim.has(e.to));
    o.flow.classList.toggle('on',!hidden&&on&&!dn);
    if(o.lbl){o.lbl.classList.toggle('hidden',hidden);o.lbl.classList.toggle('active',on&&!dn);o.lbl.style.opacity=hidden?0:(cl.contains('dim')?.3:1)}
    o.el.querySelector('path.line').setAttribute('marker-end',dn?'url(#arrD)':on?'url(#arrA)':'url(#arr)');
   }
  });
  bL.innerHTML='';
  const bd=Object.assign({},gs.bd||{});down.forEach(id=>{if(nodes[id]&&!bd[id])bd[id]=U.down});
  Object.entries(bd).forEach(([id,txt])=>{
   const n=nodes[id];if(!n||(n.at||1)>num)return;
   const G=nodeGeom(n),c=down.has(id)?'bad':(st.bc||{})[id]||'';
   pillAt(bL,G.x,G.y-G.h/2-24,txt,{cls:'badge-pill'+(c?' '+c:''),icon:c==='bad'?'triangle-alert':c==='ok'?'check':null,iconColor:c==='bad'?'#b23a2e':INK,fill:c==='bad'?'#f7d4cd':c==='ok'?'#d5eac0':'#f9e7c0'});
  });
  fit(instant||prev===0);prev=num;
 }
 return {show,fit,dispose(){if(ro)ro.disconnect();cancelAnimationFrame(raf)}};
}
let GV=null;
function graphView(l){
 const key=LANG+':'+l.id;
 if(!GV||GV.key!==key){
  if(GV)GV.api.dispose();
  const w=document.createElement('div');w.className='gw go';
  w.innerHTML=`<svg class="gsv" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(strip(l.t))}"></svg>`;
  GV={key,el:w,api:Diagram(w.firstChild,l)};
 }
 return GV;
}

/* ---------- learn view ---------- */
function nextLesson(){const i=L.indexOf(cur);return L[i+1]||null}
function renderSide(){
 const done=new Set(S.done);
 $('#tree').innerHTML=MODS.map(m=>{
  const ls=L.filter(l=>l.m===m.n),d=ls.filter(l=>done.has(l.id)).length,op=openMods.has(m.n);
  return `<div class="mod${op?' open':''}"><button class="mh" data-mod="${m.n}" aria-expanded="${op}">${I.car}${folder(m.c)}<span class="nm">${pad(m.n)}. ${m.name}</span><small>${d}/${ls.length}</small></button><div class="ls">${ls.map(l=>`<button class="li${done.has(l.id)?' done':''}" data-l="${l.id}"${view==='learn'&&cur&&cur.id===l.id?' aria-current="true"':''}>${done.has(l.id)?I.ck:I.doc}<span>${l.id==='A'?'':l.id.replace('-','.')+' '}${l.t}</span></button>`).join('')}</div></div>`}).join('');
 const dn=S.done.filter(id=>L.some(l=>l.id===id)).length;
 $('#cnt').textContent=L.length+U.lessons;$('#pg').textContent=dn+' / '+L.length;$('#pgb').style.width=(dn/L.length*100)+'%';
}
function renderLearn(){
 const l=cur,m=MODS[l.m-1],li=L.filter(x=>x.m===l.m);
 $('#main').innerHTML=`<p class="crumb">${pad(m.n)}. ${m.name} / ${U.lessonOf(li.indexOf(l)+1,li.length)}${l.id==='A'?'':' / §'+l.id.replace('-','.')}</p>
 <div class="lh"><h1>${gl(l.t)}</h1><div class="tags"><span class="tag t-am">${I.clock}${l.min} ${U.min}</span><span class="tag t-ae">${I.chart}${l.lv}</span><span class="tag t-pu">${I.list}${l.steps.length} ${U.steps}</span>${l.pg?`<span class="tag t-bl">${I.book}${U.pages(l.pg.replace('-','–'))}</span>`:''}</div></div>
 <p class="sub">${gl(l.sub)}</p>
 <div class="stage"><div class="sbar"><div class="sbar" id="chips"></div><div class="ctl"><button class="btn alt" id="alt" hidden></button><button class="btn" id="rep">${I.rep}${U.replay}</button><button class="btn pri" id="play"></button></div></div>
 <div class="scene" id="scene" aria-live="polite"></div>
 <div class="legend" id="lgd"><span><i style="background:var(--or)"></i>${U.legend[0]}</span><span><i style="background:#8cc76a"></i>${U.legend[1]}</span><span><span class="lg-sq"></span>${U.legend[2]}</span><span><i style="background:var(--rd)"></i>${U.legend[3]}</span></div></div>`;
 $('#learnCard').innerHTML=`<h3>${U.learn}</h3>${l.learn.map((x,i)=>`<label class="ck"><input type="checkbox" data-ck="${i}"${(S.learn[l.id]||[])[i]?' checked':''}><span>${gl(x)}</span></label>`).join('')}`;
 showStep();
}
function updPlay(){const b=$('#play');if(b)b.innerHTML=playT?I.pause+U.pause:I.play+U.play}
function showStep(){
 const l=cur,n=l.steps.length,s=l.steps[si],nx=nextLesson(),sc0=s.s||{sc:'graph'};
 const useG=sc0.sc==='graph'||(alt&&s.gs);
 const scn=$('#scene');
 if(useG){const g=graphView(l);if(g.el.parentNode!==scn){scn.replaceChildren(g.el);g.api.show(si,true)}else g.api.show(si)}
 else scn.innerHTML=gl((R[sc0.sc]||rCards)(sc0))+(sc0.sc==='term'||sc0.sc==='table'?`<button class="btn cpy" id="cpy">${I.copy}<span>${U.copyT}</span></button>`:'');
 $('#lgd').hidden=!useG;
 const ab=$('#alt');ab.hidden=!(sc0.sc!=='graph'&&s.gs);ab.innerHTML=alt?`${I.scene}${U.showS}`:`${I.graph}${U.showG}`;
 // chips: cumulative per-step overrides
 const base=l.chips.map(c=>c[1]);for(let k=0;k<=si;k++)(l.steps[k].cv||[]).forEach((v,j)=>{if(v!=null&&j<base.length)base[j]=v});
 $('#chips').innerHTML=l.chips.map((c,i)=>`<div class="chip">${c[0]}<b>${base[i]}</b></div>`).join('');
 const paras=isSum(s.k)?`<ul>${s.b.map(x=>`<li>${gl(x)}</li>`).join('')}</ul>`:s.b.map(x=>`<p>${gl(x)}</p>`).join('');
 const chg=s.ch&&s.ch.length?`<div class="chg"><small>${U.changes}</small><ul>${s.ch.map(c=>`<li class="c-${c[0]==='+'?'p':c[0]==='-'?'m':'t'}"><b>${c[0]==='-'?'−':c[0]}</b><span>${gl(c[1])}</span></li>`).join('')}</ul></div>`:'';
 const src=s.src&&s.src.length?`<div class="srcs"><small>${U.srcs}</small><ol>${s.src.map((x,i)=>`<li>[${i+1}] <a href="${esc(x[1])}" target="_blank" rel="noopener">${x[0]}</a></li>`).join('')}</ol></div>`:'';
 const nl=si<n-1?U.next+(l.steps[si+1].sh||l.steps[si+1].k):(nx?U.nextLesson+strip(nx.t):U.toPractice);
 $('#stepCard').innerHTML=`<div class="stp"><span>${U.STEP} ${si+1} / ${n}</span><span class="badge" style="color:var(--${kc(s.k)})">${s.k}</span></div><h2>${gl(s.t)}</h2><div class="body">${s.p?`<div class="pbx"><small>${U.problem}</small>${gl(s.p)}</div>`:''}${paras}${chg}${s.key?`<div class="kbx"><small>${U.key}</small>${gl(s.key)}</div>`:''}${src}</div><div class="nav2"><button class="btn" id="back"${si===0?' disabled':''}>${I.l}${U.back}</button><button class="btn pri" id="next"><span>${nl}</span>${I.r}</button></div><div class="hint"><span class="kb">←</span><span class="kb">→</span> ${U.hint}</div>`;
 $('#step').scrollTop=0;
 $('#tl').innerHTML=`<div class="tlh"><span>${U.inLesson}</span><small>${U.Step} ${si+1} / ${n}</small></div><div class="tls" id="tls">${l.steps.map((x,i)=>`<button class="ts${i===si?' on':''}${i<si?' seen':''}" data-s="${i}" aria-label="${U.Step} ${i+1}: ${esc(strip(x.t))}"><span class="n">${i+1}</span><span class="k" style="background:var(--${kc(x.k)})"></span><span>${x.sh||x.k}</span></button>`).join('')}</div>`;
 const tls=$('#tls'),on=tls.querySelector('.on');if(on)tls.scrollLeft+=on.getBoundingClientRect().left-tls.getBoundingClientRect().left-tls.clientWidth/2+on.offsetWidth/2;
 updPlay();
 S.pos[l.id]=si;S.last=l.id;
 if(si===n-1&&!S.done.includes(l.id)){S.done.push(l.id);renderSide()}
 save();
}
function cpText(p){const t=x=>strip(String(x)).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/[\t\n]+/g,' ');
 if(p.sc==='table')return [p.h,...p.r].map(r=>r.map(t).join('\t')).join('\n');
 if(p.sc==='term')return p.lines.map(l=>strip(Array.isArray(l)?l[0]:l).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&')).join('\n');
 return ''}
async function copyScene(){
 const b=$('#cpy'),txt=cpText(cur.steps[si].s);let ok=false;
 try{await navigator.clipboard.writeText(txt);ok=true}catch(e){const ta=document.createElement('textarea');ta.value=txt;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(ta);ta.select();try{ok=document.execCommand('copy')}catch(e2){}ta.remove()}
 if(!ok){const el=$('#scene .term pre, #scene table');if(el){const r=document.createRange();r.selectNodeContents(el);const sel=getSelection();sel.removeAllRanges();sel.addRange(r)}}
 if(!b)return;const sp=b.querySelector('span');sp.textContent=ok?U.copied:U.copyFail;b.classList.toggle('ok',ok);
 clearTimeout(copyScene.t);copyScene.t=setTimeout(()=>{if(b.isConnected){sp.textContent=U.copyT;b.classList.remove('ok')}},2400);
}
function replay(){
 if($('#scene .gw')){if(GV){GV.api.dispose();GV=null}showStep();return}
 const g=$('#scene .go');if(!g)return;g.classList.remove('go');void g.offsetWidth;g.classList.add('go');
}
function stopPlay(){if(playT){clearInterval(playT);playT=null}}
function togglePlay(){
 if(playT){stopPlay();updPlay();return}
 if(si>=cur.steps.length-1)si=0;
 playT=setInterval(()=>{if(si<cur.steps.length-1){si++;alt=false;showStep()}else{stopPlay();updPlay()}},8000);
 alt=false;showStep();
}
function step(d){
 const t=si+d;if(t<0)return;
 if(t>=cur.steps.length){stopPlay();const nx=nextLesson();go(nx?'learn-'+nx.id:'practice');return}
 si=t;alt=false;showStep();
}

/* ---------- practice, cards, summary ---------- */
function qcard(q,i){
 const a=S.quiz[q.id],done=a!=null;
 return `<div class="qz${done?' done':''}" id="qz-${q.id}"><h3><span>${U.qn}${i+1}</span>${gl(q.q)}</h3>${q.o.map((o,j)=>`<button class="op${done&&j===q.a?' ok':''}${done&&j===a&&a!==q.a?' no':''}" data-q="${q.id}" data-o="${j}"${done?' aria-disabled="true"':''}>${'ABCD'[j]}. ${gl(o)}</button>`).join('')}${done?`<div class="ex"><b>${a===q.a?U.right:U.wrong}</b> ${gl(q.e)}</div>`:''}</div>`;
}
function scoreTxt(){const qs=QZ.filter(q=>!pm||q.m===pm),an=qs.filter(q=>S.quiz[q.id]!=null),ok=an.filter(q=>S.quiz[q.id]===q.a);return `${I.cup}${U.score(ok.length,qs.length,an.length)}`}
function renderPractice(){
 const qs=QZ.filter(q=>!pm||q.m===pm),ths=MODS.filter(m=>!pm||m.n===pm).map(m=>[m,TH.filter(t=>t.m===m.n)]).filter(x=>x[1].length);
 $('#main').innerHTML=`<div class="vh"><h1>${U.tab_practice}</h1><p>${U.pracP}</p></div>
 <div class="chips">${[[0,U.all],...MODS.filter(m=>QZ.some(q=>q.m===m.n)||TH.some(t=>t.m===m.n)).map(m=>[m.n,pad(m.n)+'. '+m.name])].map(([n,t])=>`<button class="fc" data-pm="${n}" aria-pressed="${pm===n}">${t}</button>`).join('')}</div>
 <div class="srow"><span class="score" id="score">${scoreTxt()}</span><button class="btn sm" id="qreset">${I.rep}${U.redo}</button></div>
 ${qs.map(qcard).join('')}
 ${ths.length?`<section class="thw"><h2>${U.thH}</h2><p>${U.thP}</p>${ths.map(([m,t])=>`<h3>${pad(m.n)}. ${m.name}</h3><ol class="thq">${t.map(x=>`<li>${gl(x.q)}</li>`).join('')}</ol>`).join('')}</section>`:''}`;
}
function deck(){return order.filter(i=>!fOnly||!S.known.includes(FC[i].id))}
function renderCards(){
 const d=deck();if(fi>=d.length)fi=0;
 const c=d.length?FC[d[fi]]:null,kn=S.known.filter(id=>FC.some(x=>x.id===id)).length,isK=c&&S.known.includes(c.id);
 $('#main').innerHTML=`<div class="vh"><h1>${U.cardsH}</h1><p>${U.cardsP}</p></div>
 <div class="chips"><button class="fc" data-fo="0" aria-pressed="${!fOnly}">${U.all} (${FC.length})</button><button class="fc" data-fo="1" aria-pressed="${fOnly}">${U.notYet} (${FC.length-kn})</button><button class="fc" id="shuf">${I.shuf} ${U.shuffle}</button></div>
 ${c?`<div class="fcw"><div class="flash${flipped?' back':''}" id="flash" role="button" tabindex="0" aria-label="${U.flip}"><span class="fm">${pad(c.m)}. ${MODS[c.m-1].name}</span><span class="fs">${fi+1} / ${d.length}</span>${isK?`<span class="kn">${U.known}</span>`:''}${flipped?`<span class="bk">${gl(c.b)}</span>`:`<h2>${gl(c.f)}</h2>`}<span class="tip">${flipped?U.backTip:U.frontTip}</span></div>
 <div class="fctl"><button class="btn" id="fprev">${I.l}${U.prev}</button><button class="btn" id="fno">${U.notYet}</button><button class="btn pri" id="fyes">${I.ck}${U.known}</button><button class="btn" id="fnext">${U.nextC}${I.r}</button></div>
 <div class="kbar">${U.known} ${kn} / ${FC.length}<div class="bar"><i style="width:${kn/FC.length*100}%"></i></div></div></div>`:`<div class="empty">${U.allKnown}</div>`}`;
}
function refsHtml(){return `<section class="refs" id="refs"><h2>${U.refs}</h2><p>${U.refsP}</p>${MODS.map(m=>{const rs=REFS.filter(r=>r[0]===m.n);return rs.length?`<h3>${pad(m.n)}. ${m.name}</h3><ol>${rs.map(r=>`<li>${r[1]}</li>`).join('')}</ol>`:''}).join('')}</section>`}
function renderSheet(){
 const sh=SHEET||{};
 $('#main').innerHTML=`<div class="vh"><h1>${U.tab_sheet}</h1><p>${U.sheetP}</p></div>
 ${sh.diag?`<div class="diag">${gl(sh.diag)}</div>`:''}
 ${(sh.frames||[]).map(fm=>`<h2 class="eqh2">${fm.h}</h2><div class="frame">${fm.items.map((f,i)=>`<div class="fr"><span class="lnum">${i+1}</span><div><b>${gl(f[0])}</b><p>${gl(f[1])}</p><span class="lks">${(f[2]||[]).map(id=>{const l=L.find(x=>x.id===id);return l?`<a href="#learn-${id}">${id==='A'?'':id.replace('-','.')+' '}${strip(l.t)}</a>`:''}).filter(Boolean).join(' · ')}</span></div></div>`).join('')}${fm.note?`<p class="frn">${gl(fm.note)}</p>`:''}</div>`).join('')}
 <div class="sg">${MODS.map(m=>{const cs=FC.filter(c=>c.m===m.n);return cs.length?`<section class="sc"><h3><i style="background:${m.c}"></i>${pad(m.n)}. ${gl(m.full)}</h3><dl>${cs.map(c=>`<dt>${gl(c.f)}</dt><dd>${gl(c.b)}</dd>`).join('')}</dl></section>`:''}).join('')}</div>${refsHtml()}`;
}

/* ---------- self-check ---------- */
const tLv=v=>v>=80?3:v>=65?2:v>=45?1:0;
const fmtD=t=>new Date(t).toLocaleDateString(U.date,LANG==='en'?{day:'numeric',month:'short',year:'numeric'}:undefined);
let tLock=false;
function tScore(a){
 const s={};
 TD.forEach(Dd=>{
  const sr=TQ.filter(q=>q.p===1&&q.d===Dd.k),sj=TQ.filter(q=>q.p===2&&q.d===Dd.k);
  const x=sr.reduce((t,q)=>t+(q.r?6-a[q.id]:a[q.id]),0),y=sj.reduce((t,q)=>t+q.o[a[q.id]][1],0);
  const r1=Math.round((x-sr.length)/(sr.length*4)*100),r2=Math.round(y/(sj.length*3)*100);
  s[Dd.k]={sr:r1,sj:r2,v:Math.round((r1+r2)/2)};
 });
 return {s,o:Math.round(TD.reduce((t,Dd)=>t+s[Dd.k].v,0)/TD.length)};
}
function tIntro(){
 const last=S.t.res[S.t.res.length-1];
 return `<div class="vh"><h1>${U.testT}</h1><p>${U.introP(TQ.length)}</p></div>
 <div class="eqf"><span class="chip">${U.qCount}<b>${TQ.length}</b></span><span class="chip">${U.time}<b>${U.timeV}</b></span><span class="chip">${U.struct}<b>${U.structV}</b></span><span class="chip">${U.prereq}<b>${U.prereqV}</b></span></div>
 <h2 class="eqh2">${U.measures(TD.length)}</h2>
 <div class="eqg">${TD.map(d=>`<div class="eqd"><h3>${d.n}</h3><p>${gl(d.d)}</p></div>`).join('')}</div>
 <h2 class="eqh2">${U.how}</h2><ol class="eqol">${U.howList(N1,N2)}</ol>
 <div class="eqcta"><button class="btn pri" id="eqStart">${I.play}${U.start}</button>${last?`<button class="btn" id="eqLast">${U.lastRes(last.o)}</button>`:''}</div>
 <p class="eqnote">${TDISC}</p>`;
}
function tQuestion(){
 const i=S.t.q,q=TQ[i],v=S.t.a[q.id],p2=q.p===2;
 const tip=i===0?`<p class="eqtip">${U.tip1}</p>`:i===N1?`<p class="eqtip">${U.tip2(N2)}</p>`:'';
 const opts=p2?`<div role="group" aria-label="${U.aOpts}">${q.o.map((o,j)=>`<button class="op" data-ea="${j}" aria-pressed="${v===j}">${'ABCD'[j]}. ${gl(o[0])}</button>`).join('')}</div>`
  :`<div class="lk" role="group" aria-label="${U.aLk}">${LK.map((x,j)=>`<button data-ea="${j+1}" aria-pressed="${v===j+1}"><b>${j+1}</b><span>${x}</span></button>`).join('')}</div>`;
 return `<div class="eqtop"><span>${p2?U.p2h:U.p1h}</span><span>${U.qOf(i+1,TQ.length)}</span></div><div class="bar"><i style="width:${i/TQ.length*100}%"></i></div>
 <div class="eqcard">${tip}<p class="eqk">${p2?U.sitOf(i-N1+1,N2):U.likeYou}</p><h2 class="eqq" tabindex="-1">${gl(q.q)}</h2>${opts}
 <div class="eqnav"><button class="btn sm" id="eqBack">${I.l}${i===0?U.toIntro:U.prevQ}</button><span class="eqhint">${U.keys(p2?4:5)}</span></div></div>`;
}
function tResult(){
 const res=S.t.res,Rr=res[res.length-1],prev=res[res.length-2],lv=tLv(Rr.o);
 const ds=TD.map(d=>({...d,...(Rr.s[d.k]||{sr:0,sj:0,v:0})})),byV=[...ds].sort((a,b)=>a.v-b.v),low=byV[0],high=byV[byV.length-1],even=high.v-low.v<8;
 const delta=prev?Rr.o-prev.o:null,gaps=ds.filter(d=>Math.abs(d.sr-d.sj)>=25),gapUp=gaps.filter(d=>d.sr>d.sj),gapDn=gaps.filter(d=>d.sj>d.sr);
 const gapList=a=>a.map(d=>U.gapItem(d.n,d.sr,d.sj)).join(', ');
 const tips=d=>`<ul>${d.tips.map(t=>`<li>${gl(t)}</li>`).join('')}</ul><p class="eqls">${U.see}${d.ls.map(id=>{const l=L.find(x=>x.id===id);return l?`<a href="#learn-${id}">${id==='A'?'':id.replace('-','.')+' '}${strip(l.t)}</a>`:''}).filter(Boolean).join(' · ')}</p>`;
 const rv=TQ.filter(q=>q.p===2).map((q,k)=>{const c=Rr.a[q.id],b=q.o.findIndex(o=>o[1]===3),s2=c!=null?q.o[c][1]:0;
  return `<div class="eqri"><h4><span>${LANG==='en'?'S':'T'}${k+1}</span>${gl(q.q)}</h4>${c!=null?`<div class="eqa ${s2===3?'ok':s2===2?'mid':'no'}"><small>${U.youChose} · ${SJL[s2].toUpperCase()}</small>${gl(q.o[c][0])}</div>`:''}${c!==b?`<div class="eqa ok"><small>${U.best}</small>${gl(q.o[b][0])}</div>`:''}<p class="eqex">${gl(q.e)}</p></div>`}).join('');
 return `<div class="vh"><h1>${U.resT}</h1><p>${U.resP(fmtD(Rr.t),TQ.length)}</p></div>
 <div class="eqhero"><div class="eqbig">${Rr.o}<small>/100</small></div><div class="eqsum"><span class="score">${TL[lv]}</span>${delta!=null?`<span class="eqdelta ${delta>0?'up':delta<0?'dn':''}">${U.vsPrev((delta>0?'+':'')+delta,fmtD(prev.t))}</span>`:''}<p>${TS[lv]}</p></div></div>
 <h2 class="eqh2">${U.byArea}</h2>
 <div class="eqm">${ds.map(d=>`<div class="eqmr"><span class="eqmn">${d.n}</span><span class="eqtrack" role="img" aria-label="${d.n}: ${d.v}${U.outOf}"><i style="width:${d.v}%"></i></span><b>${d.v}</b><small>${U.selfL} ${d.sr} · ${U.sitL} ${d.sj}</small></div>`).join('')}</div>
 <p class="eqins">${even?U.even:U.hiLo(high.n,high.v,low.n,low.v)}${U.avgNote}</p>
 ${gaps.length?`<div class="eqgap"><h3>${U.gapH}</h3>${gapUp.length?`<p>${gapList(gapUp)}${U.gapUp}</p>`:''}${gapDn.length?`<p>${gapList(gapDn)}${U.gapDn}</p>`:''}<p>${U.gapEnd}</p></div>`:''}
 <h2 class="eqh2">${U.nextH}</h2>
 <div class="eqds">${ds.map(d=>{const f=!even&&d===low;return `<div class="eqd${f?' focus':''}"><div class="eqdh"><h3>${d.n}</h3><span>${d.v}</span></div>${f?`<span class="kn">${U.startHere}</span>`:''}<p>${gl(d.lv[Math.min(tLv(d.v),2)])}</p>${f?tips(d):`<details><summary>${U.howTrain}</summary>${tips(d)}</details>`}</div>`}).join('')}</div>
 <h2 class="eqh2">${U.reviewH}</h2><details class="eqrv"><summary>${U.reviewS(N2)}</summary>${rv}</details>
 ${res.length>1?`<h2 class="eqh2">${U.attempts}</h2><div class="eqtw"><table class="eqt"><thead><tr><th>${U.dateH}</th><th>${U.total}</th>${TD.map(d=>`<th>${d.s}</th>`).join('')}</tr></thead><tbody>${res.slice().reverse().map(r=>`<tr><td>${fmtD(r.t)}</td><td><b>${r.o}</b></td>${TD.map(d=>`<td>${(r.s[d.k]||{}).v??''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
 <div class="eqcta"><button class="btn pri" id="eqRetake">${I.rep}${U.retake}</button><button class="btn" id="eqHome">${U.home}</button></div>
 <p class="eqnote">${TDISC}</p>`;
}
function renderTest(f){
 const E2=S.t;
 if(!TQ.length){$('#main').innerHTML=`<div class="eq"><div class="vh"><h1>${U.testT}</h1></div></div>`;return}
 if(E2.st==='done'&&!E2.res.length)E2.st='intro';
 if(E2.st==='run')E2.q=Math.max(0,Math.min(E2.q|0,TQ.length-1));
 $('#main').innerHTML=`<div class="eq">${E2.st==='run'?tQuestion():E2.st==='done'?tResult():tIntro()}</div>`;
 $('#main').scrollTop=0;
 const top=$('#main').getBoundingClientRect().top;if(top<0)window.scrollTo(0,window.scrollY+top-12);
 if(f){const h=$('.eqq')||$('.eq h1');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}}
}
function tStart(){S.t.st='run';S.t.q=0;S.t.a={};save();renderTest(true)}
function tBack(){if(tLock)return;const E2=S.t;if(E2.q>0)E2.q--;else E2.st='intro';save();renderTest(true)}
function tAnswer(v){
 const E2=S.t,q=TQ[E2.q];
 if(tLock||E2.st!=='run'||!q)return;
 if(q.p===1?!(v>=1&&v<=5):!(v>=0&&v<q.o.length))return;
 E2.a[q.id]=v;tLock=true;save();
 document.querySelectorAll('[data-ea]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.ea===v)));
 setTimeout(()=>{
  tLock=false;
  if(E2.q<TQ.length-1)E2.q++;
  else{const r=tScore(E2.a);E2.res.push({t:Date.now(),a:{...E2.a},s:r.s,o:r.o});if(E2.res.length>12)E2.res.shift();E2.st='done';E2.a={};E2.q=0}
  save();renderTest(true);
 },180);
}

/* ---------- routing, language, search ---------- */
function render(){
 stopPlay();
 document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-current',b.dataset.v===view?'page':'false'));
 $('#app').classList.toggle('full',view!=='learn');
 $('#app').classList.toggle('solo',view==='test');
 renderSide();
 if(view==='learn')renderLearn();else if(view==='practice')renderPractice();else if(view==='cards')renderCards();else if(view==='test')renderTest();else renderSheet();
 $('#main').scrollTop=0;
}
function route(){
 const h=decodeURIComponent(location.hash.slice(1));
 if(h==='practice'||h==='cards'||h==='sheet'||h==='test')view=h;
 else{
  view='learn';
  const m=h.match(/^learn-([\w-]+)$/);
  cur=(m&&L.find(l=>l.id===m[1]))||L.find(l=>l.id===S.last)||L[0];
  const p=jump!=null?jump:(S.pos[cur.id]||0);
  si=Math.min(p>=cur.steps.length-1&&jump==null?0:p,cur.steps.length-1);
  jump=null;alt=false;openMods.add(cur.m);
 }
 render();
}
function go(h){document.body.classList.remove('drawer');if(location.hash==='#'+h)route();else location.hash=h}
const norm=s=>strip(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
let IDX=[];
function buildIdx(){IDX=[...L.map(l=>({t:l.t,s:U.idxLesson+(l.id==='A'?'':l.id.replace('-','.'))+' · '+l.sub,act:()=>{jump=0;go('learn-'+l.id)}})),...L.flatMap(l=>l.steps.map((x,i)=>({t:x.t,s:strip(l.t)+U.idxStep+(i+1)+' · '+x.k,act:()=>{jump=i;go('learn-'+l.id)}}))),...FC.map(c=>({t:strip(c.f),s:U.idxSheet+MODS[c.m-1].name,act:()=>go('sheet')})),{t:U.refs,s:U.refsSub,act:()=>{go('sheet');setTimeout(()=>{const r=$('#refs');if(r)r.scrollIntoView()},60)}},{t:U.testT,s:U.testSub(TQ.length),act:()=>go('test')}].map(x=>({...x,k:norm(x.t+' '+x.s)}))}
function applyLang(lg){
 LANG=UI[lg]&&C[lg]&&C[lg].L.length?lg:'vi';U=UI[LANG];
 ({MODS,L,QZ,FC,REFS,TH}=C[LANG]);
 const T=D[LANG]||{};
 TD=T.TD||[];LK=T.LK;SJL=T.SJL;TL=T.TL;TS=T.TS;TDISC=T.TDISC||'';SHEET=T.SHEET||null;
 TQ=[...(T.T1||[]).map((x,i)=>({id:'s'+(i+1),p:1,d:x[0],q:x[1],r:x[2]})),...(T.T2||[]).map((x,i)=>({id:'j'+(i+1),p:2,...x}))];
 N1=(T.T1||[]).length;N2=(T.T2||[]).length;
 if(order.length!==FC.length)order=FC.map((_,i)=>i);
 const r=document.documentElement;r.lang=LANG;document.title=U.title;
 document.querySelectorAll('[data-i]').forEach(e=>{e.textContent=U[e.dataset.i]});
 document.querySelectorAll('[data-ia]').forEach(e=>e.setAttribute('aria-label',U['a_'+e.dataset.ia]));
 document.querySelectorAll('[data-ip]').forEach(e=>{e.placeholder=U['p_'+e.dataset.ip]});
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===LANG)));
 if(cur)cur=L.find(l=>l.id===cur.id)||L[0];
 buildIdx();
}
let pres=[],psel=0;
function palRender(){
 const q=norm($('#pq').value.trim());
 pres=(q?IDX.filter(x=>q.split(/\s+/).every(w=>x.k.includes(w))):IDX.slice(0,16)).slice(0,30);
 if(psel>=pres.length)psel=0;
 $('#pres').innerHTML=pres.length?pres.map((x,i)=>`<button class="pr2${i===psel?' sel':''}" data-r="${i}">${esc(strip(x.t))}<small>${esc(strip(x.s))}</small></button>`).join(''):`<div class="pnone">${U.none}</div>`;
}
function openPal(){$('#pal').classList.add('open');$('#pq').value='';psel=0;palRender();$('#pq').focus()}
function closePal(){$('#pal').classList.remove('open')}
function pick(i){const x=pres[i];if(!x)return;closePal();x.act()}

document.addEventListener('click',e=>{
 const t=e.target;
 if(t.id==='pal'){closePal();return}
 const b=t.closest('button,[role=button],#scrim');
 if(!b)return;
 if(b.id==='scrim'||b.id==='menuBtn'){document.body.classList.toggle('drawer',b.id==='menuBtn'&&!document.body.classList.contains('drawer'));return}
 if(b.dataset.v){go(b.dataset.v==='learn'?'learn-'+(S.last||L[0].id):b.dataset.v);return}
 if(b.dataset.mod){const n=+b.dataset.mod;openMods.has(n)?openMods.delete(n):openMods.add(n);renderSide();return}
 if(b.dataset.l){jump=null;go('learn-'+b.dataset.l);return}
 if(b.dataset.s!=null){stopPlay();si=+b.dataset.s;alt=false;showStep();return}
 if(b.dataset.r!=null){pick(+b.dataset.r);return}
 if(b.dataset.pm!=null){pm=+b.dataset.pm;renderPractice();return}
 if(b.dataset.q){const q=QZ.find(x=>x.id===b.dataset.q);if(S.quiz[q.id]!=null)return;S.quiz[q.id]=+b.dataset.o;save();const el=$('#qz-'+q.id),qs=QZ.filter(x=>!pm||x.m===pm);el.outerHTML=qcard(q,qs.indexOf(q));$('#score').innerHTML=scoreTxt();return}
 if(b.dataset.fo!=null){fOnly=b.dataset.fo==='1';fi=0;flipped=false;renderCards();return}
 if(b.dataset.ea!=null){tAnswer(+b.dataset.ea);return}
 if(b.dataset.lang){if(b.dataset.lang!==LANG){applyLang(b.dataset.lang);try{localStorage.setItem('aiad-lang',LANG)}catch(e2){}render()}return}
 switch(b.id){
  case 'cpy':copyScene();break;
  case 'alt':stopPlay();alt=!alt;showStep();break;
  case 'sOpen':openPal();break;
  case 'themeBtn':{const r=document.documentElement,c=r.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');r.dataset.theme=c==='dark'?'light':'dark';try{localStorage.setItem('aiad-theme',r.dataset.theme)}catch(e2){}break}
  case 'rep':replay();break;
  case 'play':togglePlay();break;
  case 'back':stopPlay();step(-1);break;
  case 'next':stopPlay();step(1);break;
  case 'qreset':QZ.filter(q=>!pm||q.m===pm).forEach(q=>delete S.quiz[q.id]);save();renderPractice();break;
  case 'shuf':for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}fi=0;flipped=false;renderCards();break;
  case 'flash':flipped=!flipped;renderCards();$('#flash')&&$('#flash').focus();break;
  case 'fprev':{const n=deck().length;if(n){fi=(fi-1+n)%n;flipped=false;renderCards()}break}
  case 'fnext':{const n=deck().length;if(n){fi=(fi+1)%n;flipped=false;renderCards()}break}
  case 'fyes':{const c=FC[deck()[fi]];if(!c)break;if(!S.known.includes(c.id))S.known.push(c.id);save();if(!fOnly)fi++;flipped=false;renderCards();break}
  case 'fno':{const c=FC[deck()[fi]];if(!c)break;S.known=S.known.filter(x=>x!==c.id);save();fi++;flipped=false;renderCards();break}
  case 'eqStart':case 'eqRetake':tStart();break;
  case 'eqBack':tBack();break;
  case 'eqLast':S.t.st='done';save();renderTest(true);break;
  case 'eqHome':S.t.st='intro';save();renderTest(true);break;
 }
});
document.addEventListener('change',e=>{
 const c=e.target.closest('[data-ck]');if(!c)return;
 const a=S.learn[cur.id]||[];a[+c.dataset.ck]=c.checked;S.learn[cur.id]=a;save();
});
$('#pq').addEventListener('input',()=>{psel=0;palRender()});
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPal();return}
 if($('#pal').classList.contains('open')){
  if(e.key==='Escape')closePal();
  else if(e.key==='ArrowDown'){e.preventDefault();psel=Math.min(psel+1,pres.length-1);palRender()}
  else if(e.key==='ArrowUp'){e.preventDefault();psel=Math.max(psel-1,0);palRender()}
  else if(e.key==='Enter'){e.preventDefault();pick(psel)}
  return;
 }
 if(e.key==='Escape'){document.body.classList.remove('drawer');return}
 const tg=e.target;if(tg.matches('input,textarea,select'))return;
 const onBtn=tg.matches('button');
 if(view==='learn'){
  if(e.key==='ArrowRight'){stopPlay();step(1)}
  else if(e.key==='ArrowLeft'){stopPlay();step(-1)}
  else if(e.key==='r'||e.key==='R'){replay()}
  else if(e.key===' '&&!onBtn){e.preventDefault();togglePlay()}
 }else if(view==='cards'){
  if(e.key===' '&&!onBtn||e.key==='Enter'&&tg.id==='flash'){e.preventDefault();flipped=!flipped;renderCards();$('#flash')&&$('#flash').focus()}
  else if(e.key==='ArrowRight'){const n=deck().length;if(n){fi=(fi+1)%n;flipped=false;renderCards()}}
  else if(e.key==='ArrowLeft'){const n=deck().length;if(n){fi=(fi-1+n)%n;flipped=false;renderCards()}}
 }else if(view==='test'&&S.t.st==='run'&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
  const q=TQ[S.t.q],k=e.key.toLowerCase();if(!q)return;
  if(e.key==='ArrowLeft'){e.preventDefault();tBack()}
  else if(q.p===1&&/^[1-5]$/.test(k))tAnswer(+k);
  else if(q.p===2&&/^[1-4]$/.test(k))tAnswer(+k-1);
  else if(q.p===2&&/^[a-d]$/.test(k))tAnswer('abcd'.indexOf(k));
 }
});
window.addEventListener('hashchange',route);
{try{const th=localStorage.getItem('aiad-theme');if(th)document.documentElement.dataset.theme=th}catch(e){}}
{let lg=null;try{lg=localStorage.getItem('aiad-lang')}catch(e){}applyLang(lg||'vi')}
route();
