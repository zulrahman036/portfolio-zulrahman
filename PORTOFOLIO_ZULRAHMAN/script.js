// ==========================
// PORTFOLIO ZUL RAHMAN
// script.js
// ==========================

// Navbar Shadow Saat Scroll

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if(window.scrollY > 50){

        nav.style.boxShadow =
        "0 5px 25px rgba(212,175,55,.25)";

    }else{

        nav.style.boxShadow = "none";

    }

});

// Scroll Reveal Animation

const hiddenElements =
document.querySelectorAll(".hidden");

const observer =
new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){
    entry.target.classList.add("show");
    entry.target.classList.remove("hidden");
}

    });

},{
    threshold:0.15
});

hiddenElements.forEach((el) => {
    observer.observe(el);
});

// 3D Card Effect

const cards =
document.querySelectorAll(".card");

cards.forEach((card) => {

    card.addEventListener("mousemove",(e)=>{

        const rect =
        card.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        const centerX =
        rect.width / 2;

        const centerY =
        rect.height / 2;

        const rotateY =
        ((x - centerX) / centerX) * 10;

        const rotateX =
        ((centerY - y) / centerY) * 10;

        card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-10px)
        `;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform = `
        perspective(1000px)
        rotateX(0deg)
        rotateY(0deg)
        translateY(0px)
        `;

    });

});

// Hero Typing Effect

const heroTitle =
document.querySelector(".hero h1");

if(heroTitle){

    const text =
    heroTitle.textContent;

    heroTitle.textContent = "";

    let index = 0;

    function typeWriter(){

        if(index < text.length){

            heroTitle.textContent +=
            text.charAt(index);

            index++;

            setTimeout(typeWriter,100);

        }

    }

    typeWriter();

}

// Smooth Scroll Menu

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click",

    function(e){

        e.preventDefault();

        const target =
        document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});

// Console Message

console.log(
"Portfolio Zul Rahman berhasil dijalankan 🚀"
);

// Portfolio Detail Popup

document.querySelectorAll(".portfolio-item")
.forEach(item => {

    item.addEventListener("click", () => {

        const title =
        item.querySelector("h3").textContent;

        if(title === "Media Visual Wisuda XXV"){

            alert(
`Media Visual Wisuda XXV

Project:
Perancangan media visual wisuda Balindo Paradiso.

Tools:
• Adobe Illustrator
• Adobe Photoshop
• Canva

Kategori:
Branding & Event Design`
            );

        }

        else if(title === "Poster Promosi"){

            alert(
`Poster Promosi

Project:
Desain poster untuk kebutuhan promosi digital dan cetak.

Tools:
• Adobe Photoshop
• Adobe Illustrator

Kategori:
Graphic Design`
            );

        }

        else if(title === "Brand Identity"){

            alert(
`Brand Identity

Project:
Perancangan identitas visual dan branding.

Tools:
• Adobe Illustrator

Kategori:
Branding Design`
            );

        }

        else if(title === "Social Media Design"){

            alert(
`Social Media Design

Project:
Konten media sosial @balindoparadiso untuk kebutuhan promosi digital.

Tools:
• Canva
• Photoshop

Kategori:
Digital Marketing`
            );

        }

    });

});