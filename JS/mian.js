let para = new URLSearchParams(window.location.search);

document.getElementById("name").innerHTML = para.get("name");

document.getElementById("email").innerHTML = para.get("email");

document.getElementById("feedback").innerHTML = para.get("feedback");
document.getElementById("category").innerHTML = para.get("category");
