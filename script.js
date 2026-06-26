const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ----------------------
// Stars
// ----------------------

const stars = [];

for(let i=0;i<250;i++){

    stars.push({

        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        r:Math.random()*2+1,
        a:Math.random(),
        d:(Math.random()*0.02)+0.005

    });

}

// ----------------------
// Hearts
// ----------------------

const hearts=[];

function createHeart(){

    hearts.push({

        x:Math.random()*canvas.width,

        y:canvas.height+20,

        size:10+Math.random()*20,

        speed:1+Math.random()*2,

        alpha:1

    });

}

setInterval(createHeart,300);

// ----------------------
// Animation
// ----------------------

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    // Stars

    stars.forEach(s=>{

        s.a+=s.d;

        if(s.a>=1 || s.a<=0){

            s.d*=-1;

        }

        ctx.beginPath();

        ctx.fillStyle=`rgba(255,255,255,${s.a})`;

        ctx.arc(s.x,s.y,s.r,0,Math.PI*2);

        ctx.fill();

    });

    // Hearts

    hearts.forEach((h,index)=>{

        h.y-=h.speed;

        h.alpha-=0.003;

        ctx.save();

        ctx.translate(h.x,h.y);

        ctx.rotate(-Math.PI/4);

        ctx.fillStyle=`rgba(255,80,140,${h.alpha})`;

        ctx.fillRect(-h.size/2,-h.size/2,h.size,h.size);

        ctx.beginPath();

        ctx.arc(-h.size/2,0,h.size/2,0,Math.PI*2);

        ctx.arc(0,-h.size/2,h.size/2,0,Math.PI*2);

        ctx.fill();

        ctx.restore();

        if(h.alpha<=0){

            hearts.splice(index,1);

        }

    });

    requestAnimationFrame(animate);

}

animate();

// ----------------------
// Confetti
// ----------------------

const btn=document.getElementById("btn");

btn.onclick=()=>{

    for(let i=0;i<150;i++){

        const c=document.createElement("div");

        c.style.position="fixed";

        c.style.width="8px";

        c.style.height="8px";

        c.style.background=`hsl(${Math.random()*360},100%,60%)`;

        c.style.left=Math.random()*100+"vw";

        c.style.top="-20px";

        c.style.borderRadius="50%";

        c.style.zIndex="999";

        c.style.transition="4s linear";

        document.body.appendChild(c);

        setTimeout(()=>{

            c.style.transform=`translateY(${window.innerHeight+100}px) rotate(720deg)`;

        },20);

        setTimeout(()=>{

            c.remove();

        },4000);

    }

    alert("🎉 Happy Birthday Body ❤️");
};

window.onresize=()=>{

    canvas.width=window.innerWidth;

    canvas.height=window.innerHeight;

};