//B.1.1 
function twoParamsOnly(a, b) {
  if (arguments.length !== 2) {
    throw new Error('twoParamsOnly expects exactly 2 parameters.');
  }
  return [a, b];
}
//  twoParamsOnly(1);  //will raise error
console.log(twoParamsOnly(1, 2));   ///will return 1,2


//task B.1.2.
function addNumbers() {  
  if (arguments.length === 0) {  
    throw new Error('addNumbers requires at least one number.');  
  }  
 let res=0;
for(let i=0;i<arguments.length;i++){
  if(typeof arguments[i]!=='number'){
    throw new Error('Enter only numbers');
  }
  else{
res+=arguments[i];
  }

}

 return res;
}  
//addNumbers('1',2) //raise error
 console.log(addNumbers(1,2,3)); //will print the sum of nums
