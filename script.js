var text = document.createElement("h1")
function getUzername() {
    var username = document.getElementById("username").value
    var h = document.getElementById("header")
    h.textContent = username
    h.style.color = "green"

}

function checkSubscribe() {
    
    var color = document.getElementById("color").checked
    var h = document.getElementById("h1")
    if(color) {
        h.textContent = "Какой то текст"
        h.style.backgroundColor = "purple"
        h.style.width = "220px"
    }
    else{
        h.style.backgroundColor = "yellow"
        h.style.width = "220px"
    }


}






document.getElementById("getUzernameButton").addEventListener("click", getUzername)
document.getElementById("checkSubscribeButton").addEventListener("click", checkSubscribe)