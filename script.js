const sections = document.querySelectorAll("section");

window.addEventListener("scroll", function(){

    sections.forEach(section => {

        const position = section.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if(position < screenHeight - 100){
            section.classList.add("show");
        }

    });

});

const text = "Web Developer | Designer | Problem Solver";
let index = 0;

function typingEffect(){

    if(index < text.length){
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typingEffect, 80);
    }

}

typingEffect();

