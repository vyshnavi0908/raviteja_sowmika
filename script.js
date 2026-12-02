const weddingDate = new Date('2026-12-18T20:04:00+05:30').getTime();

function tick(){
  const d=Math.max(0,weddingDate-Date.now());
  const s=Math.floor(d/1000);
  const days=document.querySelector('#days');
  const hours=document.querySelector('#hours');
  const mins=document.querySelector('#mins');
  const secs=document.querySelector('#secs');
  if(!days||!hours||!mins||!secs)return;
  days.textContent=String(Math.floor(s/86400)).padStart(2,'0');
  hours.textContent=String(Math.floor(s%86400/3600)).padStart(2,'0');
  mins.textContent=String(Math.floor(s%3600/60)).padStart(2,'0');
  secs.textContent=String(s%60).padStart(2,'0');
}
tick(); setInterval(tick,1000);

const translations={
  entryBrideName:['Sowmika','సౌమిక'], entryGroomName:['Raviteja','రవితేజ'], brideName:['Sowmika','సౌమిక'], groomName:['Raviteja','రవితేజ'], footerDate:['18 DECEMBER 2026 · TIRUMALA','18 డిసెంబర్ 2026 · తిరుమల'], skyland:['Svarg Retreat, Kusuma Satya Function Hall, Kakinada','స్వర్గ్ రిట్రీట్, కుసుమ సత్య ఫంక్షన్ హాల్, కాకినాడ'], weddingAddress:['Karnataka Guest House, Tirumala','కర్ణాటక గెస్ట్ హౌస్, తిరుమల'],
  entryMantra:['OM NAMO VENKATESAYA','ఓం నమో వెంకటేశాయ'], enter:['ENTER WEBSITE','వెబ్‌సైట్‌లోకి ప్రవేశించండి'],
  navHome:['HOME','హోమ్'],navWelcome:['WELCOME','స్వాగతం'],navBlessings:['BLESSINGS','ఆశీస్సులు'],navFamilies:['FAMILIES','కుటుంబాలు'],navGallery:['GALLERY','చిత్రాలు'],navCeremonies:['CEREMONIES','వేడుకలు'],navInvited:['INVITED','ఆహ్వానం'],
  playMusic:['PLAY MUSIC','సంగీతం వినండి'],pauseMusic:['PAUSE MUSIC','సంగీతం ఆపండి'],
  blessingLine:['WITH THE BLESSINGS OF LORD VENKATESWARA SWAMY','శ్రీ వెంకటేశ్వర స్వామి వారి ఆశీస్సులతో'],gettingMarried:['WE ARE GETTING MARRIED','మేము వివాహ బంధంలోకి అడుగుపెడుతున్నాము'],saveDate:['SAVE THE DATE','తేదీని గుర్తుంచుకోండి'],scratchTitle:['— SCRATCH TO REVEAL —','— స్క్రాచ్ చేసి చూడండి —'],muhurtham:['18 DECEMBER 2026 · MUHURTHAM 8:04 PM','18 డిసెంబర్ 2026 · ముహూర్తం రాత్రి 8:04'],muhurthamSub:['THE AUSPICIOUS WEDDING MUHURTHAM','శుభ ముహూర్తం'],days:['DAYS','రోజులు'],hours:['HRS','గం.'],mins:['MINS','ని.'],secs:['SECS','సె.'],forever:['ॐ Until our forever begins ॐ','ॐ మా శాశ్వత ప్రయాణం ప్రారంభమయ్యే వరకు ॐ'],scratchHelp:['CLICK & DRAG · SWIPE TO REVEAL','క్లిక్ చేసి లాగండి · స్వైప్ చేయండి'],
  noteFromUs:['A NOTE FROM US','మా నుండి ఒక సందేశం'],welcomeTitle:['WELCOME','స్వాగతం'],welcomeText:['With hearts full of joy and gratitude, we invite you to celebrate the beginning of a beautiful new chapter. Your presence, blessings and love will make these precious moments even more special.','ఆనందం మరియు కృతజ్ఞతతో నిండిన హృదయాలతో, మా జీవితంలోని అందమైన కొత్త అధ్యాయానికి మీరు సాక్షులుగా రావాలని ఆహ్వానిస్తున్నాము. మీ సమక్షం, ఆశీస్సులు మరియు ప్రేమ ఈ మధుర క్షణాలను మరింత ప్రత్యేకంగా చేస్తాయి.'],signature:['With love & gratitude,<br><strong>Sowmika &<br>Raviteja</strong>','ప్రేమతో మరియు కృతజ్ఞతలతో,<br><strong>సౌమిక &<br>రవితేజ</strong>'],govinda:['“Govinda! Govinda! Venkata Ramana Govinda!”','“గోవిందా! గోవిందా! వెంకట రమణ గోవిందా!”'],invocation:['A traditional invocation to Lord Venkateswara','శ్రీ వెంకటేశ్వర స్వామివారికి సంప్రదాయ ప్రార్థన'],
  seekingGrace:['SEEKING HIS GRACE','ఆయన కృపను కోరుతూ'],blessingsTitle:['BLESSINGS FROM TIRUMALA','తిరుమల నుండి ఆశీస్సులు'],blessingQuote:['“May the divine blessings of Lord Venkateswara from the sacred hills of Tirumala fill this union with love, peace, prosperity and devotion, and guide the couple throughout their beautiful journey together.”','“పవిత్రమైన తిరుమల కొండల శ్రీ వెంకటేశ్వర స్వామి వారి దివ్య ఆశీస్సులు ఈ దాంపత్యాన్ని ప్రేమ, శాంతి, ఐశ్వర్యం మరియు భక్తితో నింపి, వారి అందమైన జీవన ప్రయాణమంతా వారికి మార్గదర్శకంగా నిలవాలని కోరుకుంటున్నాము.”'],withFaith:['With faith in Sri Venkateswara Swamy','శ్రీ వెంకటేశ్వర స్వామి వారిపై విశ్వాసంతో'],
  twoHearts:['TWO HEARTS · ONE PROMISE','రెండు హృదయాలు · ఒక వాగ్దానం'],meetCouple:['MEET THE COUPLE','వధూవరులను కలుసుకోండి'],bride:['BRIDE','వధువు'],groom:['GROOM','వరుడు'],brideParents:['D/O Sri Nagumalli Polayya Setti (Raju) &<br>Smt. Sudharani','శ్రీ నాగుమల్లి పోలయ్యశెట్టి (రాజు) &<br>శ్రీమతి సుధారాణి గారి కుమార్తె'],
  moments:['MOMENTS WE TREASURE','మేము మదిలో దాచుకున్న మధుర క్షణాలు'],galleryTitle:['GALLERY','చిత్రాల సమాహారం'],swipe:['SWIPE OR USE THE ARROWS','స్వైప్ చేయండి లేదా బాణాలను ఉపయోగించండి'],presence:['YOUR PRESENCE IS OUR BLESSING','మీ సమక్షమే మా ఆశీర్వాదం'],ceremoniesTitle:['SCHEDULE OF SACRED CEREMONIES','శుభ కార్యక్రమాల వివరాలు'],swipeCeremonies:['SWIPE OR USE THE ARROWS','స్వైప్ చేయండి లేదా బాణాలను ఉపయోగించండి'],engagementTitle:['ENGAGEMENT MOMENTS','నిశ్చితార్థ క్షణాలు'],engagementSubtitle:['A beautiful beginning to our forever','మన శాశ్వత ప్రయాణానికి ఒక అందమైన ఆరంభం'],
  cordially:['WE CORDIALLY INVITE YOU TO CELEBRATE THE WEDDING OF','మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము'],invitedTitle:['SOWMIKA & RAVITEJA','సౌమిక & రవితేజ'],invitedText:['Join us as we celebrate every ritual, every smile and every blessing that leads to our forever.','మా శాశ్వత బంధానికి దారితీసే ప్రతి ఆచారం, ప్రతి చిరునవ్వు మరియు ప్రతి ఆశీర్వాదాన్ని మాతో కలిసి జరుపుకోండి.'],preWedding:['HALDI & SANGEET','హల్దీ & సంగీత్'],weddingVenue:['WEDDING VENUE','వివాహ వేదిక'],directions:['📍 GET DIRECTIONS','📍 మార్గం చూడండి'],scanVenue:['SCAN FOR WEDDING VENUE','వివాహ వేదిక కోసం స్కాన్ చేయండి'],
  twoSouls:['Two souls, one beautiful journey.','రెండు హృదయాలు, ఒక అందమైన జీవన ప్రయాణం.'],thankYou:['With love and gratitude, thank you for being part of our story.','ప్రేమతో మరియు కృతజ్ఞతలతో, మా కథలో భాగమైనందుకు ధన్యవాదాలు.'],seekingBlessings:['SEEKING YOUR BLESSINGS','మీ ఆశీస్సులను కోరుకుంటూ'],seekingText:['As we begin this beautiful new chapter, we warmly seek your love, prayers, and blessings.','మా జీవితంలోని ఈ అందమైన కొత్త అధ్యాయాన్ని ప్రారంభిస్తున్న వేళ, మీ ప్రేమ, ప్రార్థనలు మరియు ఆశీస్సులను మనస్ఫూర్తిగా కోరుకుంటున్నాము.'],invitedBy:['INVITED BY','ఆహ్వానిస్తున్నవారు'],invitedByText:['Family & loved ones of<br>Sowmika &<br>Raviteja','సౌమిక, రవితేజల కుటుంబ సభ్యులు మరియు ఆత్మీయులు'],revealedTitle:['MUHURTHAM REVEALED!','ముహూర్తం వెల్లడైంది!'],revealedText:['The auspicious wedding moment is revealed.','శుభ వివాహ ముహూర్తం వెల్లడైంది.']
};

let telugu=false;
function setText(el,value){ if(value.includes('<')) el.innerHTML=value; else el.textContent=value; }
function applyLanguage(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(translations[key]) setText(el,translations[key][telugu?1:0]);});
  document.documentElement.lang=telugu?'te':'en';
  document.querySelector('#teluguBtn').textContent=telugu?'English':'తెలుగు';
  const play=document.querySelector('#musicBtn span'); if(play) play.textContent=audio && !audio.paused ? (telugu?'సంగీతం ఆపండి':'PAUSE MUSIC') : (telugu?'సంగీతం వినండి':'PLAY MUSIC');
  if(!document.body.classList.contains('locked')) renderEvents();
  resizeScratch();
}

const entryScreen=document.querySelector('#entryScreen');
const enterBtn=document.querySelector('#enterBtn');
enterBtn.addEventListener('click',()=>{entryScreen.classList.add('hide');document.body.classList.remove('locked');entered=true;syncMusic();setTimeout(()=>entryScreen.remove(),900);});
document.body.classList.add('locked');

document.querySelector('#teluguBtn').addEventListener('click',()=>{telugu=!telugu;applyLanguage();});

const canvas=document.querySelector('#scratchCanvas');
const card=document.querySelector('#scratchCard');
const ctx=canvas.getContext('2d',{willReadFrequently:true});
let scratching=false,revealed=false,scratched=0,lastPoint=null;
function resizeScratch(){
  if(!card||!canvas)return;
  const rect=card.getBoundingClientRect(); const dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);canvas.style.width=rect.width+'px';canvas.style.height=rect.height+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.globalCompositeOperation='source-over';
  const g=ctx.createLinearGradient(0,0,rect.width,rect.height);g.addColorStop(0,'#f1cf7b');g.addColorStop(.5,'#d7a74e');g.addColorStop(1,'#a96f28');ctx.fillStyle=g;ctx.fillRect(0,0,rect.width,rect.height);
  ctx.fillStyle='rgba(55,22,8,.82)';ctx.font='600 18px Cinzel';ctx.textAlign='center';ctx.fillText(telugu?'స్క్రాచ్ చేసి చూడండి':'SCRATCH TO REVEAL',rect.width/2,rect.height/2-4);ctx.font='13px Cinzel';ctx.fillStyle='rgba(55,22,8,.68)';ctx.fillText(telugu?'క్లిక్ చేసి లాగండి':'CLICK & DRAG · SWIPE',rect.width/2,rect.height/2+28);
  revealed=false;scratched=0;lastPoint=null;card.classList.remove('revealed');canvas.style.pointerEvents='auto';
}
function scratchAt(e){if(revealed)return;const rect=canvas.getBoundingClientRect();const points=e.getCoalescedEvents?.()||[e];ctx.globalCompositeOperation='destination-out';ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=56;for(const pointEvent of points){const point={x:pointEvent.clientX-rect.left,y:pointEvent.clientY-rect.top};ctx.beginPath();if(lastPoint){ctx.moveTo(lastPoint.x,lastPoint.y);}else{ctx.moveTo(point.x,point.y);}ctx.lineTo(point.x,point.y);ctx.stroke();lastPoint=point;scratched++;}if(scratched>35)revealScratch();}
function revealScratch(){if(revealed)return;revealed=true;card.classList.add('revealed');ctx.clearRect(0,0,canvas.width,canvas.height);canvas.style.pointerEvents='none';showCelebration();}
canvas.addEventListener('pointerdown',e=>{scratching=true;lastPoint=null;canvas.setPointerCapture?.(e.pointerId);scratchAt(e)});canvas.addEventListener('pointermove',e=>{if(scratching)scratchAt(e)});canvas.addEventListener('pointerup',()=>{scratching=false;lastPoint=null});canvas.addEventListener('pointercancel',()=>{scratching=false;lastPoint=null});window.addEventListener('resize',()=>{if(!revealed)resizeScratch()});

function showCelebration(){
  const wrap=document.querySelector('#celebration'),conf=document.querySelector('#confetti');
  conf.innerHTML='';
  for(let i=0;i<30;i++){
    const paper=document.createElement('span');
    paper.style.setProperty('--x',`${Math.cos(i/30*Math.PI*2)*(120+Math.random()*190)}px`);
    paper.style.setProperty('--y',`${Math.sin(i/30*Math.PI*2)*(90+Math.random()*150)}px`);
    paper.style.setProperty('--r',`${Math.random()*720-360}deg`);
    paper.style.animationDelay=`${Math.random()*.18}s`;
    conf.appendChild(paper);
  }
  wrap.classList.add('show');setTimeout(()=>wrap.classList.remove('show'),3200);
}

function updateInviteCountdowns(){
  document.querySelectorAll('.invite-countdown').forEach(box=>{
    const target=new Date(box.dataset.target).getTime();
    const diff=Math.max(0,target-Date.now());
    const total=Math.floor(diff/1000);
    const vals=[Math.floor(total/86400),Math.floor((total%86400)/3600),Math.floor((total%3600)/60),total%60];
    [...box.querySelectorAll('strong')].forEach((el,i)=>el.textContent=String(vals[i]).padStart(2,'0'));
  });
}
updateInviteCountdowns();
setInterval(updateInviteCountdowns,1000);

const eventData=[["💛", "HALDI", "5 DECEMBER 2026 · 10:00 AM", "Svarg Retreat, Kusuma Satya Function Hall, Kakinada", "Followed by lunch.", "తదుపరి భోజనం.", "https://maps.app.goo.gl/TNKdxZhroaxqBTB56"], ["💃", "SANGEET", "5 DECEMBER 2026 · 7:30 PM", "Svarg Retreat, Kusuma Satya Function Hall, Kakinada", "Followed by dinner.", "తదుపరి విందు.", "https://maps.app.goo.gl/TNKdxZhroaxqBTB56"], ["🙏", "PELLIKODUKU", "16 DECEMBER 2026 · 8:05 AM", "Yeluguri's Nilayam, W6XM+X75, Buddhavarapu Vari St, Kakinada, Andhra Pradesh 533001", "Traditional Pellikoduku ceremony.", "పెళ్లికొడుకు కార్యక్రమం.", "https://www.google.com/maps/search/?api=1&query=W6XM%2BX75%2C+Buddhavarapu+Vari+St%2C+Kakinada%2C+Andhra+Pradesh+533001"], ["💍", "KALYANA MAHOTSAVAM", "18 DECEMBER 2026 · MUHURTHAM 8:04 PM", "Karnataka Guest House, Tirumala", "Followed by dinner.", "తదుపరి విందు.", "https://maps.app.goo.gl/s7Ff6Huv8uc6QME98?g_st=ac"], ["✨", "GRAND RECEPTION", "22 DECEMBER 2026 · 5:30 PM", "Padmanabha Function Hall, Kakinada", "Snacks & dinner at 8:00 PM.", "స్నాక్స్ మరియు రాత్రి 8:00 గంటలకు విందు.", "https://www.google.com/maps/search/?api=1&query=Padmanabha+Function+Hall%2C+Kakinada"]];
const eventTitlesTe={"HALDI": "హల్దీ", "SANGEET": "సంగీత్", "PELLIKODUKU": "పెళ్లికొడుకు", "KALYANA MAHOTSAVAM": "కల్యాణ మహోత్సవం", "GRAND RECEPTION": "రిసెప్షన్"};
const eventDatesTe={"HALDI": "5 డిసెంబర్ 2026 · ఉదయం 10:00", "SANGEET": "5 డిసెంబర్ 2026 · సాయంత్రం 7:30", "PELLIKODUKU": "16 డిసెంబర్ 2026 · ఉదయం 8:05", "KALYANA MAHOTSAVAM": "18 డిసెంబర్ 2026 · ముహూర్తం రాత్రి 8:04", "GRAND RECEPTION": "22 డిసెంబర్ 2026 · సాయంత్రం 5:30"};
const eventPlacesTe={"Svarg Retreat, Kusuma Satya Function Hall, Kakinada": "స్వర్గ్ రిట్రీట్, కుసుమ సత్య ఫంక్షన్ హాల్, కాకినాడ", "Yeluguri's Nilayam, W6XM+X75, Buddhavarapu Vari St, Kakinada, Andhra Pradesh 533001": "యెలుగూరి నిలయం, బుద్ధవరపు వారి వీధి, కాకినాడ", "Karnataka Guest House, Tirumala": "కర్ణాటక గెస్ట్ హౌస్, తిరుమల", "Padmanabha Function Hall, Kakinada": "పద్మనాభ ఫంక్షన్ హాల్, కాకినాడ"};
function renderEvents(){
  document.querySelector('#eventTrack').innerHTML=eventData.map(e=>`<article class="event-card"><div class="icon">ॐ</div><h3>${telugu?(eventTitlesTe[e[1]]||e[1]):e[1]}</h3><div class="date">${telugu?(eventDatesTe[e[1]]||e[2]):e[2]}</div><p><strong>${telugu?(eventPlacesTe[e[3]]||e[3]):e[3]}</strong><br>${telugu?e[5]:e[4]}</p><a href="${e[6]}" target="_blank" rel="noopener">${telugu?'📍 మార్గం చూడండి':'📍 GET DIRECTIONS'}</a></article>`).join('');
}
renderEvents();

const gallery=["HANI1828.JPG.webp", "HANI1701.JPG.webp", "HANI1378.JPG.webp", "0H6A2156.JPG.webp", "0H6A1624.JPG.webp", "0H6A1647.JPG.webp", "0H6A1876.JPG.webp", "0H6A2101.JPG.webp", "0H6A2138.JPG.webp", "0H6A2183.JPG.webp", "HANI1366.JPG.webp", "HANI1818.JPG.webp", "0H6A1479.JPG.webp", "0H6A1468.JPG.webp", "0H6A1309.JPG.webp", "0H6A1288.JPG.webp", "0H6A1103.JPG.webp", "0H6A1021.JPG.webp"];
const track=document.querySelector('#galleryTrack');track.innerHTML=gallery.map((f,i)=>`<figure class="gallery-item" data-src="assets/${f}"><img src="assets/${f}" alt="Wedding photograph ${i+1}" loading="lazy"></figure>`).join('');
let idx=0;const items=[...track.children];
function moveGallery(dir){if(window.innerWidth<951){track.scrollBy({left:dir*280,behavior:'smooth'});return;}idx=Math.max(0,Math.min(items.length-3,idx+dir));track.scrollTo({left:idx*325,behavior:'smooth'});}
document.querySelector('.prev').onclick=()=>moveGallery(-1);document.querySelector('.next').onclick=()=>moveGallery(1);

const eventTrack=document.querySelector('#eventTrack');
function moveCeremony(dir){eventTrack.scrollBy({left:dir*340,behavior:'smooth'});}
document.querySelector('.ceremony-prev').onclick=()=>moveCeremony(-1);document.querySelector('.ceremony-next').onclick=()=>moveCeremony(1);

const lb=document.querySelector('#lightbox'),lbImg=document.querySelector('#lightboxImg');track.addEventListener('click',e=>{const fig=e.target.closest('.gallery-item');if(!fig)return;lbImg.src=fig.dataset.src;lb.classList.add('open')});document.querySelector('#closeLightbox').onclick=()=>lb.classList.remove('open');lb.onclick=e=>{if(e.target===lb)lb.classList.remove('open')};

const audio=document.querySelector('#music'),btn=document.querySelector('#musicBtn');
let youtubePlaying=false, musicWanted=true, entered=false;
audio.volume=.45;
function markMusicPlaying(){btn.classList.add('playing');btn.innerHTML=`🔊 <span data-i18n="pauseMusic">${telugu?'సంగీతం ఆపండి':'PAUSE MUSIC'}</span>`;}
function markMusicPaused(){btn.classList.remove('playing');btn.innerHTML=`♫ <span data-i18n="playMusic">${telugu?'సంగీతం వినండి':'PLAY MUSIC'}</span>`;}
audio.addEventListener('play',markMusicPlaying);audio.addEventListener('pause',markMusicPaused);
function syncMusic(){if(entered && musicWanted && !youtubePlaying){audio.muted=false;audio.play().then(()=>{if(youtubePlaying||!musicWanted)audio.pause();}).catch(markMusicPaused);}else audio.pause();}
btn.onclick=()=>{musicWanted=youtubePlaying?!musicWanted:audio.paused;syncMusic();};
const engagementVideo=document.querySelector('#engagementPlayer');
if(location.protocol==='https:'||location.protocol==='http:'){const u=new URL(engagementVideo.src);u.searchParams.set('origin',location.origin);engagementVideo.src=u.href;}
function videoState(event){const state=event.data;if(state===YT.PlayerState.PLAYING||state===YT.PlayerState.BUFFERING){youtubePlaying=true;syncMusic();}else if(state===YT.PlayerState.PAUSED||state===YT.PlayerState.ENDED||state===YT.PlayerState.CUED){youtubePlaying=false;syncMusic();}}
window.onYouTubeIframeAPIReady=()=>{new YT.Player('engagementPlayer',{events:{onStateChange:videoState,onError:()=>{youtubePlaying=false;syncMusic();}}});};
const youtubeApi=document.createElement('script');youtubeApi.src='https://www.youtube.com/iframe_api';document.head.appendChild(youtubeApi);

const sections=[...document.querySelectorAll('main section[id]')],dots=[...document.querySelectorAll('.side-dots span')];const navLinks=[...document.querySelectorAll('.nav nav a')];
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=sections.indexOf(e.target);dots.forEach((d,n)=>d.classList.toggle('active',n===i));navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}}),{threshold:.45});sections.forEach(s=>observer.observe(s));

resizeScratch();
