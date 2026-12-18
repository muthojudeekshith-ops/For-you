
// OPEN BUTTON

const openBtn = document.getElementById("openBtn");

const scrollScreen = document.getElementById("scrollScreen");

openBtn.addEventListener("click", () => {

    scrollScreen.scrollIntoView({
        behavior: "smooth"
    });

});


// FORGIVE BUTTON

const forgiveBtn = document.getElementById("forgiveBtn");

const heartScreen = document.getElementById("heartScreen");

forgiveBtn.addEventListener("click", () => {

    heartScreen.classList.add("show");

    setTimeout(() => {

        heartScreen.scrollIntoView({
            behavior: "smooth"
        });

        const videos = heartScreen.querySelectorAll("video");

        videos.forEach(video => {
            video.play().catch(() => {});
        });

    }, 150);

});
