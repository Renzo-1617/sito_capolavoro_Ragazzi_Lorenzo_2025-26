/* PROGRESS BAR */

window.addEventListener("scroll", () => {

    const scroll =
        document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percent =
        (scroll / height) * 100;

    const bar =
        document.getElementById("progress-bar");

    if(bar){
        bar.style.width = percent + "%";
    }

});

/* ANIMAZIONI */

const observer =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document
.querySelectorAll(".fade-in")
.forEach(el => observer.observe(el));

/* MENU ATTIVO */

const links =
document.querySelectorAll("nav a");

links.forEach(link => {

    if(
        link.href ===
        window.location.href
    ){

        link.classList.add("active");
    }

});

/* GALLERIA */

const images = [

    "img/foto1.jpg",
    "img/foto2.jpg",
    "img/foto3.jpg",
    "img/foto4.jpg",
    "img/foto5.jpg",
    "img/foto6.jpg"

];

const captions = [

    "Prime attività del laboratorio teatrale.",
    "Esercizi di improvvisazione.",
    "Preparazione delle scene.",
    "Prove generali dello spettacolo.",
    "Momenti dietro le quinte.",
    "Lo spettacolo finale."
];

let index = 0;

function showImage(){

    const image =
        document.getElementById("mainImage");

    const caption =
        document.getElementById("caption");

    if(image){

        image.src = images[index];

    }

    if(caption){

        caption.textContent =
        captions[index];

    }

}

function nextImage(){

    index++;

    if(index >= images.length){

        index = 0;
    }

    showImage();
}

function prevImage(){

    index--;

    if(index < 0){

        index = images.length - 1;
    }

    showImage();
}

function setImage(i){

    index = i;

    showImage();
}

/* AUTOPLAY */

if(document.getElementById("mainImage")){

    setInterval(nextImage, 5000);

}