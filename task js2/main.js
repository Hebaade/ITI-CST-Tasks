//task 1.1 count char
// let str = prompt("Enter a string:");
// let char = prompt("Enter a character to search for:");
// const kindOfSearch = Number(prompt("Enter '1' for case-sensitive search or '2' for case-insensitive search:"));

// if (kindOfSearch === 2) {
//     str = str.toLowerCase();
//     char = char.toLowerCase();
// }

// let count = 0;
// for (let i = 0; i < str.length; i++) {
//     if (str[i] === char) {
//         count++;
//     }
// }
// let message = 'The character "' + char + '" occurs ' + count + ' times in the string.';

// console.log(message);
// alert(message);
/////////
//task 1.3 take string print largest word
// function largestWord(str) {
//     let words = str.split(" ");
//     let largestWord = "";
    
//     for (let i = 0; i < words.length; i++) {
//         if (words[i].length > largestWord.length) {
//             largestWord = words[i];
//         }
//     }

//     let resultMessage = 'The largest word is: "' + largestWord + '"';

//     console.log(resultMessage);
//     alert(resultMessage);
// }

// let str = prompt("Enter a string:");
// largestWord(str);
///////////
//task 1.4
// let usrname;
// const namePattern = /^[A-Za-z\s]+$/;
// while (true) {
//     usrname = prompt("Enter your Name:");
//     if (namePattern.test(usrname)) {
//         break;
//     } else {
//         alert("Invalid Name, letters only.");
//     }
// }
// let email;
// const emailPattern = /^[a-zA-Z]+[0-9]+@[a-zA-Z0-9]+\.[a-zA-Z]{2,}$/;

// while (true) {
//     email = prompt("Enter your Email:");
//     if (emailPattern.test(email)) {
//         break;
//     } else {
//         alert("Invalid Email, try again.");
//     }
// }
// let phone;
// const phonePattern = /^\d{8}$/;
// while (true) {
//     phone = prompt("Enter your Phone Number (8 digits):");
//     if (phonePattern.test(phone)) {
//         break;
//     } else {
//         alert("Invalid Phone Number.");
//     }
// }
// let mobile;
// const mobilePattern = /^(010|011|012)\d{8}$/;

// while (true) {
//     mobile = prompt("Enter your Mobile Number:");
//     if (mobilePattern.test(mobile)) {
//         break;
//     } else {
//         alert("Invalid Mobile Number.");
//     }
// }
// let color;

// while (true) {
//     color = prompt("Enter your Favorite Color (red, green, blue):").toLowerCase();
//     if (color === "red" || color === "green" || color === "blue") {
//         break;
//     } else {
//         alert("Invalid Color.");
//     }
// }
// console.log(
//     "%c Welcome " + usrname +
//     " , Today is " + new Date().toLocaleString().slice(0, 10) +
//     " , Your Email is " + email +
//     " , Your Phone Number is " + phone +
//     " , Your Mobile Number is " + mobile,
//     "color:" + color
// );

///////////
//task 1.5
// Calculate the area of a circle based on user-input radius
// const radius = parseFloat(prompt("Enter the radius of the circle:"));

// if (isNaN(radius) || radius <= 0) {
//     alert("Please enter a valid positive number for the radius.");
// } else {
//     const area = Math.PI * Math.pow(radius, 2);
//     let resultMessage = "The area of the circle with radius " + radius + " is " + area.toFixed(2);

//     console.log(resultMessage);
//     alert(resultMessage);
// }
//sqrt
// const number = parseFloat(prompt("Enter a number to find its square root:"));

// if (isNaN(number) || number < 0) {
//     alert("Please enter a valid non-negative number.");
// } else {
//     const sqrt = Math.sqrt(number);
//     let resultMessage = "The square root of " + number + " is " + sqrt.toFixed(2);

//     console.log(resultMessage);
//     alert(resultMessage);
// }
//cos
const angle = parseFloat(prompt("Enter an angle in degrees to find its cosine:"));

if (isNaN(angle)) {
    alert("Please enter a valid number for the angle.");
} else {
    const radians = angle * (Math.PI / 180);
    const cosine = Math.cos(radians);
    let resultMessage = "The cosine of " + angle + " degrees is " + cosine.toFixed(2);

    console.log(resultMessage);
    alert(resultMessage);
}

//task 1.2 palindrome 
// let str = prompt("Enter a string:");
// let considerCase = confirm("OK = consider case, Cancel = ignore case");

// let text = considerCase ? str : str.toLowerCase();

// let isPalindrome = true;

// for (let i = 0; i < text.length / 2; i++) {
//     if (text[i] !== text[text.length - 1 - i]) {
//         isPalindrome = false;
//         break;
//     }
// }
// if (isPalindrome ) {
//     alert("The string \"" + str + "\" is a palindrome.");
// } else {
//     alert("The string \"" + str + "\" is NOT a palindrome.");
// }



//2026-01-13T07:55:12.345Z  ==>YYYY-MM-DDTHH:mm:ss.sssZ
//.toLocaleString() method converts the Date object into a human-readable string
// 1/13/2026, 9:55:12 AM