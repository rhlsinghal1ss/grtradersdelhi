console.log("Welcome to G.R. Traders Website");

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("mouseover", function () {

        this.style.opacity = "0.8";

    });

    link.addEventListener("mouseout", function () {

        this.style.opacity = "1";

    });

});