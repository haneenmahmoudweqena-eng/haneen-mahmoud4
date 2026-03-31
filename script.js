const topBtn = document.getElementById("topBtn");
const modeIcon = document.getElementById("modeIcon");

function toggleMode() {
    const isDark = document.body.classList.toggle("dark-mode");
    if (modeIcon) {
        modeIcon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
    localStorage.setItem("darkMode", isDark ? "true" : "false");
}

window.onload = function() {
    if (localStorage.getItem("darkMode") === "true") {
        document.body.classList.add("dark-mode");
        if (modeIcon) {
            modeIcon.className = "fa-solid fa-sun";
        }
    }
    if (topBtn) {
        topBtn.style.display = "none";
    }
};

window.onscroll = function() {
    if (!topBtn) return;
    if (document.documentElement.scrollTop > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

function topFunction() {
    window.scrollTo({top: 0, behavior: 'smooth'});
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name.trim() === "" || email.trim() === "") {
        alert("Please fill all fields 💖");
        return false;
    }
    return true;
}