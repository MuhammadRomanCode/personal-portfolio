let next_btn = document.getElementById("next");
let showcase = document.getElementById("showcase");
let cards = document.querySelectorAll(".showcase-cards .card")
let i = 0;


next_btn.addEventListener("click", () => {
    showcase.classList.remove("animate");

    void showcase.offsetWidth;

    switch (i) {
        case 0:
            showcase.style.backgroundImage = "url('/Assets/anon responsive wide.png')";
            showcase.classList.add("animate");
            cards.forEach(card => {
                card.style.transform = "translate(0)";
                card.style.transition = "1s";
            });
            i++;
            break;

        case 1:
            showcase.style.backgroundImage = "url('/Assets/dashboard wide.png')";
            showcase.classList.add("animate");
            cards.forEach(card => {
                card.style.transform = "translate(-100%)";
                card.style.transition = "1s";
            });
            i++;
            break;

        case 2:
            showcase.style.backgroundImage = "url('/Assets/Homeverse wide.png')";
            showcase.classList.add("animate");
            cards.forEach(card => {
                card.style.transform = "translate(-200%)";
                card.style.transition = "1s";
            });
            i++;
            break;

        case 3:
            showcase.style.backgroundImage = "url('/Assets/netflix wide.png')";
            showcase.classList.add("animate");
            cards.forEach(card => {
                card.style.transform = "translate(-300%)";
                card.style.transition = "1s";
            });
            i++;
            break;

        case 4:
            showcase.style.backgroundImage = "url('/Assets/Travel Website wide.png')";
            showcase.classList.add("animate");
            cards.forEach(card => {
                card.style.transform = "translate(-400%)";
                card.style.transition = "1s";
            });
            i = 0;
            break;
    }

    showcase.style.backgroundSize = "cover";
    showcase.style.backgroundPosition = "center";
    showcase.style.backgroundRepeat = "no-repeat";
});

