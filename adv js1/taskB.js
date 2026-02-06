function reversedArgs1() {
    let arr = Array.from(arguments);
    return arr.reverse();
}

console.log(reversedArgs1(-1,'b',9));

function reverseFunc2() {
  return Object.values(arguments).reverse();
}


console.log(reverseFunc2(1, 2, 3, 'a'));

var Generator = {

  getSetGen: function () {
    for (var prop in this) {
      if (typeof this[prop] === "function") continue;
      let capName = prop.charAt(0).toUpperCase() + prop.slice(1);

      let getterName = "get" + capName;
      let setterName = "set" + capName;

      if (!this[getterName]) {
        this[getterName] = function (p) {
          return function () {
            return this[p];
          };
        }(prop);
      }
      if (!this[setterName]) {
        this[setterName] = function (p) {
          return function (value) {
            this[p] = value;
          };
        }(prop);
      }
    }
  }
};
var obj = {
  id: "SD-10",
  location: "SV",
  addr: "123 st.",
  getSetGen: Generator.getSetGen
};

obj.getSetGen();

console.log(obj.getId());      
obj.setLocation("CA");
console.log(obj.getLocation());  
var user = {
  name: "Heba",
  age: 22
};
Generator.getSetGen.call(user);

console.log(user.getName()); 
user.setAge(22);
console.log(user.getAge());  

