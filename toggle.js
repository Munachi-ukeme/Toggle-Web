const togglebtn = document.getElementById("toggleBtn");
const body = document.body;

togglebtn.addEventListener("click", () =>{
    body.classList.toggle("dark-mode");
    body.classList.toggle("light-mode");

    if (body.classList.contains("dark-mode")) {
        togglebtn.textContent = "Switch to Light Mode";
    } else{
        togglebtn.textContent = "Switch to Dark Mode"
    }
});

body.classList.add("light-mode");