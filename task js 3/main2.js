
function showAddr(addrObj){
   let today=new Date();
   let day=today.getDate();
    let month=today.getMonth()+1;
    let year=today.getFullYear();
     return addrObj.buildingNum + " " +
           addrObj.street + ", " +
           addrObj.city + " city registered in " +
           day + "/" + month + "/" + year;
}
let addrObj = {
    street: "abc st.",
    buildingNum: 15,
    city: "xyz"
};

console.log(showAddr(addrObj));


function dispVal(myobj,str){
    if (str === "age") {
        return  myobj[str] + " years old";
    } else if (str === "nm") {
        return "Name: " + myobj[str];
    } else {
        return "Invalid property";
    }
}
let myobj = {
    nm: "ali",
    age: 30
};
console.log(dispVal(myobj, "age"));
console.log(dispVal(myobj, "nm"));