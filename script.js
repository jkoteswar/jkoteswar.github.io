const roles=['Generative AI Analytics Systems','Business Intelligence Dashboards','Automated Data Pipelines','Decision-Ready Insights'];
let role=0,char=0,deleting=false;const typed=document.getElementById('typed');
function type(){const word=roles[role];typed.textContent=word.slice(0,char);if(!deleting&&char<word.length){char++;setTimeout(type,55)}else if(!deleting){deleting=true;setTimeout(type,1300)}else if(char>0){char--;setTimeout(type,28)}else{deleting=false;role=(role+1)%roles.length;setTimeout(type,250)}}type();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const canvas=document.getElementById('particles'),ctx=canvas.getContext('2d');let points=[];
function resize(){canvas.width=innerWidth;canvas.height=innerHeight;points=Array.from({length:85},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+.4}))}
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);points.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>canvas.width)p.vx*=-1;if(p.y<0||p.y>canvas.height)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(125,211,252,.75)';ctx.fill()});requestAnimationFrame(draw)}
addEventListener('resize',resize);resize();draw();

const eshvikaOrb=document.getElementById('eshvikaOrb'),eshvikaPanel=document.getElementById('eshvikaPanel'),eshvikaMessages=document.getElementById('eshvikaMessages'),eshvikaText=document.getElementById('eshvikaText');
let eshvikaGreeted=false;

function eshvikaFemaleVoice(lang){const voices=speechSynthesis.getVoices();const female=/female|shruti|neerja|zira|aria|jenny|samantha|veena|lekha|kajal|priya|ananya/i;const male=/male|david|ravi|hemant|george|daniel|alex|fred|thomas/i;return voices.find(v=>v.lang.toLowerCase().startsWith(lang)&&female.test(v.name))||voices.find(v=>female.test(v.name)&&!male.test(v.name))||voices.find(v=>v.lang.toLowerCase().startsWith(lang)&&!male.test(v.name))||voices.find(v=>!male.test(v.name))}
if('speechSynthesis'in window){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices()}
function eshvikaSay(text,who='bot',speak=false){const div=document.createElement('div');div.className='eshvika-msg '+who;div.textContent=text;eshvikaMessages.appendChild(div);eshvikaMessages.scrollTop=eshvikaMessages.scrollHeight;if(speak&&'speechSynthesis'in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=/[\u0c00-\u0c7f]/.test(text)?'te-IN':'en-IN';u.rate=.95;u.pitch=1.15;const v=eshvikaFemaleVoice(u.lang.slice(0,2));if(v)u.voice=v;speechSynthesis.speak(u)}}
function eshvikaOpen(){eshvikaPanel.classList.add('open');if(!eshvikaGreeted){eshvikaGreeted=true;eshvikaSay('Hello, I am Eshvika. I can guide you through Koteswarrao Jamalapuram’s skills, experience, projects, resume, and contact details. How may I assist you?', 'bot', true)}eshvikaText.focus()}
function eshvikaGo(id){document.querySelector(id)?.scrollIntoView({behavior:'smooth'})}
function eshvikaAnswer(raw){const q=raw.toLowerCase();eshvikaSay(raw,'user');
 if(q.includes('skill')){eshvikaSay('His core skills are Python, SQL, Power BI, Tableau, Excel, AWS, Azure, Snowflake, ETL, data modeling, data quality, and dashboard development.','bot',true);eshvikaGo('#skills')}
 else if(q.includes('healthcare')||q.includes('claim')){eshvikaSay('Healthcare Claims Analytics analyzed 6,000 synthetic claims. The denial rate was 13.48%, and Missing Prior Authorization caused 30.28% of denials.','bot',true);eshvikaGo('#projects')}
 else if(q.includes('churn')){eshvikaSay('Customer Churn Analytics analyzed 5,000 synthetic customers. Churn was 21.36%, with $83,702.98 monthly revenue at risk.','bot',true);eshvikaGo('#projects')}
 else if(q.includes('retail')||q.includes('forecast')){eshvikaSay('Retail Sales Forecasting Analytics analyzed 8,000 synthetic orders, with $2,713,416.92 in sales and a $116,967.72 next-month forecast.','bot',true);eshvikaGo('#projects')}
 else if(q.includes('fraud')){eshvikaSay('Financial Fraud Risk Analytics analyzed 10,000 synthetic transactions. The fraud rate was 1.88%, and the Online channel had the highest risk.','bot',true);eshvikaGo('#projects')}
 else if(q.includes('project')){eshvikaSay('He has four portfolio projects: Healthcare Claims Analytics, Customer Churn Analytics, Retail Sales Forecasting Analytics, and Financial Fraud Risk Analytics.','bot',true);eshvikaGo('#projects')}
 else if(q.includes('experience')||q.includes('work')){eshvikaSay('He has 4+ years of Data Analyst experience across Publicis Groupe, Lumen Technologies, and Coforge, working with healthcare finance, logistics, and e-commerce data.','bot',true);eshvikaGo('#experience')}
 else if(q.includes('education')||q.includes('degree')){eshvikaSay('He holds a Master of Science in Computer Science from Florida Atlantic University and a Bachelor of Technology in Computer Science from Sai Spurthi Institute of Technology.','bot',true);eshvikaGo('#about')}
 else if(q.includes('resume')){eshvikaSay('Opening his resume now.','bot',true);window.open('assets/Koteswarrao-Jamalapuram-Resume.pdf','_blank')}
 else if(q.includes('github')){eshvikaSay('Opening his GitHub profile now.','bot',true);window.open('https://github.com/jkoteswar','_blank')}
 else if(q.includes('linkedin')){eshvikaSay('Opening his LinkedIn profile now.','bot',true);window.open('https://www.linkedin.com/in/koteswarrao-jamalapuram-84065b313','_blank')}
 else if(q.includes('contact')||q.includes('email')||q.includes('hire')){eshvikaSay('You can contact him at Jkoteswar01@gmail.com. He is based in Delray Beach, Florida, and is open to Data Analyst and Business Analyst opportunities.','bot',true);eshvikaGo('#contact')}
 else if(q.includes('hello')||q.includes('hi')){eshvikaSay('Hello. I am Eshvika, ready to assist you.','bot',true)}
 else{eshvikaSay('I can help with his skills, experience, education, projects, resume, GitHub, LinkedIn, and contact details. Please ask me about one of those.','bot',true)}}
eshvikaOrb.addEventListener('click',eshvikaOpen);
eshvikaOrb.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')eshvikaOpen()});
document.getElementById('eshvikaClose').addEventListener('click',()=>{speechSynthesis.cancel();if(eshvikaRecognition){eshvikaRecognition.onend=null;try{eshvikaRecognition.stop()}catch(e){}eshvikaListening=false}eshvikaPanel.classList.remove('open')});
document.getElementById('eshvikaSend').addEventListener('click',()=>{const v=eshvikaText.value.trim();if(v){eshvikaText.value='';eshvikaAnswer(v)}});
eshvikaText.addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('eshvikaSend').click()});
document.querySelectorAll('[data-eshvika]').forEach(b=>b.addEventListener('click',()=>eshvikaAnswer(b.dataset.eshvika)));
document.getElementById('eshvikaMic').addEventListener('click',()=>{const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Recognition){eshvikaSay('Voice input is not supported in this browser. Please type your question.');return}const rec=new Recognition();rec.lang='en-US';rec.interimResults=false;eshvikaSay('Listening...');rec.onresult=e=>eshvikaAnswer(e.results[0][0].transcript);rec.onerror=()=>eshvikaSay('I could not hear that clearly. Please try again or type your question.');rec.start()});

let eshvikaRecognition=null,eshvikaListening=false;
function eshvikaListen(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R||eshvikaListening)return;eshvikaRecognition=new R();eshvikaRecognition.lang='en-IN';eshvikaRecognition.continuous=true;eshvikaRecognition.interimResults=false;eshvikaRecognition.onstart=()=>{eshvikaListening=true};eshvikaRecognition.onresult=e=>{const text=e.results[e.results.length-1][0].transcript.trim();if(text)eshvikaAnswer(text)};eshvikaRecognition.onerror=()=>{eshvikaListening=false};eshvikaRecognition.onend=()=>{eshvikaListening=false;if(eshvikaPanel.classList.contains('open'))setTimeout(eshvikaListen,700)};try{eshvikaRecognition.start()}catch(e){eshvikaListening=false}}
const eshvikaOriginalOpen=eshvikaOpen;eshvikaOpen=function(){eshvikaOriginalOpen();setTimeout(eshvikaListen,500)};
document.getElementById('eshvikaMic').addEventListener('click',eshvikaListen);

window.closeEshvikaPanel=function(){try{speechSynthesis.cancel()}catch(e){}try{if(eshvikaRecognition){eshvikaRecognition.onend=null;eshvikaRecognition.stop()}}catch(e){}eshvikaListening=false;eshvikaPanel.classList.remove('open');eshvikaPanel.style.display='none'};
eshvikaOrb.addEventListener('click',()=>{eshvikaPanel.style.display='flex';setTimeout(eshvikaListen,500)});
