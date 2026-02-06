let data=window.location.search;
let dataSep=data.split("&")
console.log(dataSep);
let name=dataSep[0].split("=")[1];
console.log(name);
let phone=dataSep[1].split("=")[1];
console.log(phone);
let address=dataSep[2].split("=")[1];
console.log(address);
let email=dataSep[3].split("=")[1];
console.log(email);
let gender=dataSep[4].split("=")[1];
console.log(gender);

document.getElementById("username").innerHTML="Name: " + name;
document.getElementById("phone").innerHTML="Phone: " + phone;
document.getElementById("address").innerHTML="Address: " + address;
document.getElementById("email").innerHTML="Email: " +decodeURIComponent(email);
document.getElementById("gender").innerHTML="Gender: " + gender

    const browser = navigator.userAgent;
    const isChromeLike = /Chrome\/|Chromium\/|CriOS\//.test(browser) ;

    if (!isChromeLike) {
      document.getElementById('browser').textContent = 'Please install Chrome Browser';
    } else {
      document.getElementById('browser').textContent = 'Chrome/Chromium-based browser detected';
    }