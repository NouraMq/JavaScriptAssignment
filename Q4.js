let numbers = [5, 33, 47, 103, 12]; 

let max = numbers[0]; 

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) {   
    max = numbers[i];       
  }
}

console.log("the heighest Number is" + max);
