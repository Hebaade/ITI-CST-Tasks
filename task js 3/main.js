const n=Number(prompt("Enter number of Elements: "));
const arr=[];
for(let i=0;i<n;i++){
    arr[i] = Number(prompt("Enter Element " + (i + 1) + ": "));
}
console.log("Array Elements are: ",arr);
arr.sort(function(a,b){return a-b});
console.log("Sorted Array Elements are: ",arr);
arr.sort(function(a,b){return b-a});
console.log("Sorted Array Elements are: ",arr);


// A negative value indicates that a should come before b.
// A positive value indicates that a should come after b.
// Zero or NaN indicates that a and b are considered equal.