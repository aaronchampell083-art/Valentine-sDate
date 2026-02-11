// Tombol NO lari-lari
const noBtn = document.getElementById("noBtn");
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

// Tombol YES pindah ke page2
const yesBtn = document.getElementById("yesBtn");
yesBtn.addEventListener("click", () => {
    document.getElementById("page1").style.display = "none";
    document.getElementById("page2").style.display = "block";
});

// Tombol tanggal pindah ke page3
const dateBtn = document.getElementById("dateBtn");
dateBtn.addEventListener("click", () => {
    document.getElementById("page2").style.display = "none";
    document.getElementById("page3").style.display = "block";
});

// Tombol Break up lucu
const breakupBtn = document.getElementById("breakupBtn");
breakupBtn.addEventListener("click", () => {
    alert("Haha, you can't do that 😆❤️");
});

// Fungsi pindah ke page4
function goToPage4() {
    document.getElementById("page3").style.display = "none";
    document.getElementById("page4").style.display = "block";
    launchConfetti();
}

// Dari halaman 3: pilih aktivitas → langsung ke page4
const activityButtons = document.querySelectorAll("#page3 button");
activityButtons.forEach(btn => {
    if(btn.id !== "breakupBtn"){ // semua selain break up
        btn.addEventListener("click", goToPage4);
    }
});

// Confetti sederhana
function launchConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confetti = [];
    for(let i=0; i<150; i++){
        confetti.push({
            x: Math.random()*canvas.width,
            y: Math.random()*canvas.height,
            r: Math.random()*6 + 4,
            d: Math.random()*50,
            color: `hsl(${Math.random()*360}, 100%, 50%)`,
            tilt: Math.random()*10 - 10
        });
    }

    function drawConfetti(){
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confetti.forEach((c, i) => {
            ctx.beginPath();
            ctx.lineWidth = c.r;
            ctx.strokeStyle = c.color;
            ctx.moveTo(c.x + c.tilt + c.r/2, c.y);
            ctx.lineTo(c.x + c.tilt, c.y + c.d);
            ctx.stroke();

            c.y += 2;
            c.tilt += 0.1;
            if(c.y > canvas.height){ 
                c.y = -10; 
                c.x = Math.random()*canvas.width;
            }
        });
        requestAnimationFrame(drawConfetti);
    }

    drawConfetti();
}