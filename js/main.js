// Detalles editables de la celebración
const EVENT_DATE = new Date("2027-02-20T19:00:00-05:00");

const $ = (id) => document.getElementById(id);
function updateCountdown(){
  const now = new Date();
  let diff = Math.max(0, EVENT_DATE - now);
  const days = Math.floor(diff / 86400000); diff %= 86400000;
  const hours = Math.floor(diff / 3600000); diff %= 3600000;
  const minutes = Math.floor(diff / 60000); diff %= 60000;
  const seconds = Math.floor(diff / 1000);
  $("days").textContent = String(days).padStart(2,"0");
  $("hours").textContent = String(hours).padStart(2,"0");
  $("minutes").textContent = String(minutes).padStart(2,"0");
  $("seconds").textContent = String(seconds).padStart(2,"0");
}
updateCountdown();
setInterval(updateCountdown,1000);

const modal = $("rsvpModal");
$("rsvpBtn").addEventListener("click",()=>{modal.classList.add("show");modal.setAttribute("aria-hidden","false");});
function closeModal(){modal.classList.remove("show");modal.setAttribute("aria-hidden","true");}
$("closeModal").addEventListener("click",closeModal);
modal.addEventListener("click",(e)=>{if(e.target===modal)closeModal();});
$("sendRsvp").addEventListener("click",()=>{
  const name = $("guestName").value.trim();
  if(!name){$("guestName").focus();return;}
  const message = `¡Hola! Soy ${name}. Confirmo mi asistencia a los XV años de Estefanía Valentina. ¡Muchas gracias por la invitación!`;
  // Número de ejemplo: reemplázalo por el WhatsApp de la familia.
  const phone = "51987654321";
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,"_blank");
});

// Partículas luminosas en Canvas
const canvas = $("particles");
const ctx = canvas.getContext("2d");
let particles = [];
let width = 0, height = 0;
function resize(){
  const dpr = Math.min(window.devicePixelRatio || 1,2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width*dpr; canvas.height = height*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  particles = Array.from({length:Math.min(75,Math.floor(width/15))},()=>({
    x:Math.random()*width,y:Math.random()*height,
    r:Math.random()*1.7+.4,s:Math.random()*.35+.12,
    a:Math.random()*.65+.15,phase:Math.random()*Math.PI*2
  }));
}
function animate(t){
  ctx.clearRect(0,0,width,height);
  for(const p of particles){
    p.y-=p.s;
    if(p.y<-5){p.y=height+5;p.x=Math.random()*width;}
    const alpha=p.a*(.55+.45*Math.sin(t*.001+p.phase));
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(248,224,177,${alpha})`;ctx.shadowBlur=10;ctx.shadowColor="#e8c98b";
    ctx.fill();
  }
  ctx.shadowBlur=0;
  requestAnimationFrame(animate);
}
window.addEventListener("resize",resize);
resize();requestAnimationFrame(animate);
