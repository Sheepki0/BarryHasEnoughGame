introHide.addEventListener("click", () => {
    document.getElementById("intro").classList.remove("introBoxShow");
    document.getElementById("intro").classList.add("introBoxHidden");
});


JarryFriend.addEventListener("click", () => {
    document.getElementById("JarryText").classList.remove("JarryTextHidden");
    document.getElementById("JarryText").classList.add("JarryTextShow");
})

JarryTextEnd.addEventListener("click", () => {
    document.getElementById("JarryText").classList.remove("JarryTextShow");
    document.getElementById("JarryText").classList.add("JarryTextHidden");
});

LarryFriend.addEventListener("click", () => {
    document.getElementById("LarryText").classList.remove("LarryTextHidde");
    document.getElementById("LarryText").classList.add("LarryTextShow");
});

LarryTextEnd.addEventListener("click", () => {
    document.getElementById("LarryText").classList.remove("LarryTextShow");
    document.getElementById("LarryText").classList.add("LarryTextHidde");
});


GarryEnemy.addEventListener("click", () => {
    document.getElementById("GarryText").classList.remove("GarryTextHidde");
    document.getElementById("GarryText").classList.add("GarryTextShow");
});

GarryTextEnd.addEventListener("click", () => {
        document.getElementById("GarryText").classList.remove("GarryTextShow");
        document.getElementById("GarryText").classList.add("GarryTextHidde");
});


