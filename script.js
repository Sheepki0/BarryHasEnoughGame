QuitButton.addEventListener("click", () => {
    alert("damn okay...");
 });

StartButton.addEventListener("click", () => {
    document.getElementById("alertbox").classList.remove("hiddenthing");
    document.getElementById("alertbox").classList.add("showthing");
});

