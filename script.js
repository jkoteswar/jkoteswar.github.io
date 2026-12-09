const roles=['Generative AI Analytics Systems','Business Intelligence Dashboards','Automated Data Pipelines','Decision-Ready Insights'];
let role=0,char=0,deleting=false;const typed=document.getElementById('typed');
function type(){const word=roles[role];typed.textContent=word.slice(0,char);if(!deleting&&char<word.length){char++;setTimeout(type,55)}else if(!deleting){deleting=true;setTimeout(type,1300)}else if(char>0){char--;setTimeout(type,28)}else{deleting=false;role=(role+1)%roles.length;setTimeout(type,250)}}type();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const canvas=document.getElementById('particles'),ctx=canvas.getContext('2d');let points=[];
function resize(){canvas.width=innerWidth;canvas.height=innerHeight;points=Array.from({length:85},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+.4}))}
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);points.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>canvas.width)p.vx*=-1;if(p.y<0||p.y>canvas.height)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(56,189,248,.9)';ctx.fill()});requestAnimationFrame(draw)}
addEventListener('resize',resize);resize();draw();

const stage=document.getElementById('stormStage');
if(stage){addEventListener('pointermove',e=>{const x=(e.clientX/innerWidth-.5)*14,y=(e.clientY/innerHeight-.5)*-10;stage.style.transform=`rotateY(${x}deg) rotateX(${y}deg)`});}
