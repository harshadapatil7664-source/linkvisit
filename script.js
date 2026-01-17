if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
    document.getElementById("status").innerText = "Status: Stuck on Localhost 🏠";
    document.getElementById("status").style.color = "orange";
} else {
    document.getElementById("status").innerText = "Status: LIVE on the Cloud ☁️🚀";
    document.getElementById("status").style.color = "#00ff00"; 
}