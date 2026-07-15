function switchoff() {
    document.getElementById("BulbImage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-off-img.png";
    document.getElementById("CatImage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-eyes-img.png";
    document.getElementById("SwitchStatus").textContent = "Switched Off";
    document.getElementById("Switchon").style.backgroundColor = "#ced2ce";
    document.getElementById("Switchon").style.color = "black";
    document.getElementById("Switchoff").style.backgroundColor = "rgb(232, 17, 17)"; 
    document.getElementById("Switchoff").style.color = "white"; 

}
function switchon() {
    document.getElementById("BulbImage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-on-img.png";
    document.getElementById("CatImage").src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-img.png";
    document.getElementById("SwitchStatus").textContent = "Switched On";
    document.getElementById("Switchon").style.backgroundColor = "#4CAF50";
    document.getElementById("Switchoff").style.backgroundColor = "#ced2ce"; 
    document.getElementById("Switchoff").style.color = "black"; 
    document.getElementById("Switchon").style.color = "white"; 
    
}