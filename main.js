// certifications preview
const overlay = document.querySelector('#overlay');
const previewImg = document.querySelector('#preview-img');
const imgCert = document.querySelectorAll('.img-cert');
const body = document.body;

imgCert.forEach(img => {
    img.onclick = () => {
        overlay.classList.add("active");
        previewImg.src = img.src;
        body.classList.add("no-scroll");
    };
});

// close certifications preview
overlay.onclick = () => {
    overlay.classList.remove("active");
    body.classList.remove("no-scroll");
}

// click - audio
// const clickSound = new Audio("Assets/Audio/click.mp3");

// document.addEventListener("click", () => {
//    clickSound.currentTime = 0
//    clickSound.play()
// });

// mouse glow
const glow = document.querySelector(".mouse-glow");

let mouseX = 0;
let mouseY = 0;
let glowX = 0;
let glowY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateGlow() {
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;

    glow.style.left = `${glowX}px`;
    glow.style.top = `${glowY}px`;

    requestAnimationFrame(animateGlow);
}

animateGlow();

// back to top - scrolled
const topCta = document.querySelector('#top-cta');

window.addEventListener("scroll", () => {
    // if
    if (window.scrollY > 200) {
        topCta.classList.add("scrolled");
    } else {
        topCta.classList.remove("scrolled");
    }
});

topCta.addEventListener("click", () => {
    window.scrollTo({
        behavior: "smooth",
        top: 0
    })
})

// scroll progress indicator
const scrollProgress = document.querySelector('#scroll-progress');

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    scrollProgress.style.width = `${progress}%`;
});

// icons profile — profile card
const profileCardLink = document.querySelector('#profile-card-link');

profileCardLink.addEventListener("click", () => {
    window.location.href = "https://dublonx.github.io/Profile-Card/";
});

// Philippine Local Time
function updateClock() {
    document.querySelector('#profileClock').textContent = new Date().toLocaleTimeString("en-PH", {
        timeZone: "Asia/Manila"
    })
}

updateClock();

setInterval(updateClock, 1000)