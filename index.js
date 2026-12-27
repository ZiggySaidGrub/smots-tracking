function makeid(length) {
    var result           = '';
    var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;
    for ( var i = 0; i < length; i++ ) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}

document.getElementById("shareButton").addEventListener("click", ()=>{
    navigator.clipboard.writeText(`https://tracking.smots.gay?sm=${makeid(16)}`);
    showPopup();
});

const popup = document.getElementById("clipboardPopup");
let popupTimer = -1;

function showPopup() {
    popup.classList.add("anim");
    popupTimer = 3000;
}

setInterval(()=>{
    if (popupTimer > 0) {
        popupTimer -= 10;
        if (popupTimer <= 0) {
            popup.classList.remove("anim");
        }
    }
}, 10)