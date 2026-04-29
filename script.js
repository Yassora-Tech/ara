// DARK MODE
function toggleMode(){
    document.body.classList.toggle("dark");
}

// SCROLL EFFECT
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(sec=>{
        if(sec.getBoundingClientRect().top < window.innerHeight - 100){
            sec.classList.add("show");
        }
    });

    document.querySelector(".topBtn").style.display =
        window.scrollY > 200 ? "block" : "none";
});

// TOP BUTTON
function scrollTopPage(){
    window.scrollTo({top:0, behavior:"smooth"});
}

// LIGHTBOX
function openImg(src){
    document.querySelector(".lightbox").style.display="flex";
    document.getElementById("bigImg").src=src;
}

function closeImg(){
    document.querySelector(".lightbox").style.display="none";
}