let noBtn = document.getElementById("no");
let yesBtn = document.getElementById("yes");
let text = document.getElementById("text");

noBtn.addEventListener("mouseover", function () {
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * 400 + "px";
    noBtn.style.top = Math.random() * 300 + "px";
});

yesBtn.addEventListener("click", function () {
    text.innerHTML = "Yay! You are my Valentine ❤️😍";
    noBtn.style.display = "none";
});
