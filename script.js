// question 2

var matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

for (var i = 0; i < matrix.length; i++) {
  console.log(matrix[i]);
}


// question 3

for (var i = 1; i <= 10; i++) {
  console.log(i);
}



// question 4

var table = prompt("Enter your first number")
var tableLenght = prompt("Enter your table lenght")


for (var i = 1; i <= tableLenght; i++){
    document.write(table + "*" + i + "=" + table * i + "<br>")
}


// question 5

var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}


// question 8

var A = [24, 53, 78, 91, 12];

var largest = A[0];

for (var i = 1; i < A.length; i++) {
  if (A[i] > largest) {
    largest = A[i];
  }
}

console.log("The largest number is: " + largest);


// question 9

var A = [24, 53, 78, 91, 12];

var smallest = A[0];

for (var i = 1; i < A.length; i++) {
  if (A[i] < smallest) {
    smallest = A[i];
  }
}

console.log("The smallest number is: " + smallest);


// question 10

var A = [24, 53, 78, 91, 12];

var smallest = A[0];

for (var i = 1; i < A.length; i++) {
  if (A[i] < smallest) {
    smallest = A[i];
  }
}

console.log("The smallest number is: " + smallest);
