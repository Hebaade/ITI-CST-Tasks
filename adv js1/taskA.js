var linkedList = {
  arr: [],
  enqueue: function (val) {
    if (typeof val !== "number") throw "value must be number";
    for (var i = 0; i < this.arr.length; i++) {
      if (this.arr[i].value === val) throw "duplicate value";
    }
    if (this.arr.length > 0) {
      if (val > this.arr[this.arr.length - 1].value) {
        this.arr.push({ value: val });
      } else {
        console.log("must be bigger");
      }
    } else {
      this.arr.push({ value: val });
    }
  },
 insertAt: function (index, val) {
  if (typeof val !== "number")
    throw "value must be number";

  if (index < 0 || index > this.arr.length)
    throw "invalid index";
  for (var i = 0; i < this.arr.length; i++) {
    if (this.arr[i].value === val)
      throw "duplicate value";
  }
  if (index > 0 && val <= this.arr[index - 1].value){    
  throw "choose another value";
  }
   if (index < this.arr.length && val >= this.arr[index].value)
    throw "choose another value";

   this.arr.splice(index, 0, { value: val });
}
  ,
  pop: function () {
    if (this.arr.length === 0) throw "array is empty";
    return this.arr.pop();
  },
  dequeue: function () {
    if (this.arr.length === 0) throw "array is empty";
    return this.arr.shift();
  },
  remove: function (index) {
    if (index < 0 || index >= this.arr.length) throw "data not found";
    this.arr.splice(index, 1);
  },
  display: function () {
    var result = "";
    for (var i = 0; i < this.arr.length; i++) {
      result += this.arr[i].value;
      if (i < this.arr.length - 1) result += " -> ";
    }
    return result;
  },
};
// console.log(linkedList.arr);
// linkedList.enqueue(1);
// linkedList.enqueue(6);
// console.log(linkedList.display());
// linkedList.pop();
// console.log(linkedList.display());
// linkedList.dequeue();
// console.log(linkedList.display());
// linkedList.enqueue(10);
// linkedList.insertAt(0, 12);
// console.log(linkedList.display());
// // linkedList.remove(2)
// // linkedList.insertAt(19,3)
// // linkedList.enqueue("heba")
// console.log(linkedList.display());