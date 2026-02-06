function generateCard() {

    let radios = document.getElementsByName("card");
    let selectedImg = "";

    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            selectedImg = radios[i].value;
            break;
        }
    }
    let message = document.getElementById("msg").value;

    if (selectedImg === "" || message === "") {
        alert("Please select a card and write a message");
        return;
    }
    let win = window.open("", "", "width=500,height=500");
    let img = win.document.createElement("img");
    img.src = selectedImg;
    img.style.width = "300px";
    img.style.height = "300px";
    let p = win.document.createElement("p");
    p.innerText = message;
    p.style.fontSize = "20px";
    p.style.textAlign = "center";
    win.document.body.style.textAlign = "center";
    let closeBtn=document.createElement("button");
let closeWrd=document.createTextNode("close")
closeBtn.append(closeWrd)
    win.document.body.appendChild(img);
    win.document.body.appendChild(p);
    p.style.color="blue"
    p.style.fontSize="24"
    win.document.body.appendChild(closeBtn)
    closeBtn.addEventListener("click",function(){
        win.close()
    })
}
