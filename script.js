const button = document.getElementById("themeBtn");

button.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        button.textContent = "☀️ Light Mode";
    }else{
        button.textContent = "🌙 Dark Mode";
    }

});

const cards = document.querySelectorAll(".card");

window.addEventListener("load", () => {

    cards.forEach((card, index) => {

        setTimeout(() => {

            card.classList.add("show");

        }, index * 250);

    });

});