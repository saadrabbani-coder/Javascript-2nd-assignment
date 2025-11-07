// chapter 1

//Question  01

alert("First Name : Saad");
alert("Last Name : Rabbani");
alert("Email : saad55767545#@gmai.com");
alert("Phone # 012345687854");
alert("Password : killer470#");

//Question  02

alert ("You're learning JavaScript!");

alert ("Welcome Future Developers 2026");

// chapter  02

//Question  01

var userName;

//Question  02

var countryName;
countryName="Pakistan";
console.log(countryName);


//Question  03

var teamName="Developer 2026";
alert(teamName);

//Question  04

var bestMan = "Charlie";
bestMan ="Morgan";
console.log(bestMan);

// Chapter 03

//Question  01

var caseQty;

//Question  02

caseQty = 144;
console.log(caseQty);

//Question  03

var nums =9;
console.log(nums);

//Question  04
var Sum ;
Sum = 10+30;
console.log(Sum);
//Question  05

var merchTotal = 100;
var shippingCharge = 10;
var orderTotal = merchTotal + shippingCharge;
console.log("orderTotal = " + orderTotal);

//Question  06

var amount = 10;
amount = amount + 5;
console.log(amount);

// Chapter 04
// 1. Declare 3 variables in one statement
var firstName, lastName, age;

// 2. 

// Legal variable names
var userName;
var $price;
var _total;
var myAge;
var countryName;

// Illegal variable names :

// var 1name;
// var user-name;
// var full name;
// var @value;
// var alert;

// 3. 

document.write("<h2>Rules for naming JS variables</h2>");
document.write("Variable names can only contain letters, numbers, $ and _. <br>");
document.write("For example: $my_1stVariable <br><br>");
document.write("Variables must begin with a letter, $ or _. <br>");
document.write("For example: $name, _name or name <br><br>");
document.write("Variable names are case sensitive. <br><br>");
document.write("Variable names should not be JS keywords.<br><br>");

// Chapter 05
document.write("<h2>Chapter 05</h2>");

// question 01

let num_1=55;
let num_2=25;
Sum= num_1 + num_2;
document.write("Sum of "+num_1 +"  "+"and" +" " + num_2 +  "  "+   "is"+"  " + Sum +"<br>");

// question 02

var num1 = 55;
var num2 = 25;

var subtraction = num1 - num2;
var multiplication = num1 * num2;
var division = num1 / num2;
var modulus = num1 % num2;

document.write("Subtraction of " + num1 + " and " + num2 + "is" + subtraction + "<br>");
document.write("Multiplication of " + num1 + " and " + num2 + "is" + multiplication + "<br>");
document.write("Division of " + num1 + " and " + num2 + "is" + division + "<br>");
document.write("Modulus of " + num1 + " and " + num2 + "is" + modulus +"<br>");

// question 3

// a. 
var num;

// b. 
document.write("Value after variable declaration is: " + num + "<br><br>");

// c. 
num = 5;

// d.
document.write("Initial value: " + num + "<br>");

// e. 
num++;

// f. 
document.write("Value after increment is: " + num + "<br>");

// g. 
num = num + 7;

// h. 
document.write("Value after addition is: " + num + "<br>");

// i. 
num--;

// j.
document.write("Value after decrement is: " + num + "<br>");

// k. 
var remainder = num % 3;

// l. 
document.write("The remainder is: " + remainder +"<br><br>");
// question 4

var ticketPrice = 600;
var totalCost = ticketPrice * 5;
document.write("Total cost to buy 5 tickets to a movie is " + totalCost + " PKR");



//question 5
document.write("<h2>Table of 4</h2>");

var num =4
for(i=1;i<=10;i++){
   document.write("<br>"+num +"  *  "+i+"  =  "+ num*i +"<br>");
}
// Question 6: 
document.write("<h2>Temperature Converter:</h2>");

// Celsius to Fahrenheit
let celsius = 25;
let fahrenheit = (celsius * 9 / 5) + 32;

document.write(celsius + "C is " + fahrenheit + "F"+"<br>");

// Fahrenheit to Celsius
let fahren = 70;
let cels = (fahren - 32) * 5 / 9;
document.write(fahren + "F is " + cels + "C");


// Question 7: 

document.write("<h2>Shopping Cart</h2>");


var priceItem1 = 650;
var priceItem2 = 100;
var quantityItem1 = 3;
var quantityItem2 = 7;
var shippingCharges = 100;

var totalCost = (priceItem1 * quantityItem1) + (priceItem2 * quantityItem2) + shippingCharges;

document.write("Price of item 1 is " + priceItem1 + "<br>");
document.write("Quantity of item 1 is " + quantityItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + "<br>");
document.write("Quantity of item 2 is " + quantityItem2 + "<br>");
document.write("Shipping Charges " + shippingCharges + "<br><br>");
document.write("Total cost of your order is " + totalCost +"<br>");

//Question 8:

document.write("<h2>Percentage Calculator</h2>");


let totalMarks = 980;
let obtainedMarks = 804;

let percentage = (obtainedMarks / totalMarks) * 100;

document.write("Total Marks: " + totalMarks+"<br>" );
document.write("Marks Obtained: " + obtainedMarks+"<br>");
document.write("Percentage: " + percentage + "%");

// Question 9:

document.write("<h2> Currency Converter</h2>");



let totalPKR = (10 * 104.80) + (25 * 28);

document.write("<h4>Currency in PKR</h4> ");
document.write("Total Currency in PKR: " + totalPKR);


// Question 10: 
document.write("<h2>Arithematic Operation :</h2> ");

var number = 8;
var result = ((number + 5) * 10) / 2;

document.write("Initial number: " + number + "<br>");
document.write("Result after (add 5, multiply by 10, divide by 2) is " + result);

// Question 11: 
document.write("<h2>Age Calculator :</h2> ");

var currentYear = 2025;
var birthYear = 2006;

var age1 = currentYear - birthYear;
var age2 = age1 - 1;

document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("They are either " + age1 + " or " + age2 + " years old.");


// Question 12: 
document.write("<h2>The Geometrizer</h2>");

let radius = 20;
let pi = 3.142;

let circumference = 2 * pi * radius;

let area = pi * radius * radius;

document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is: " + circumference + "<br>");
document.write("The area is: " + area + "<br>");

// Question 13:
document.write("<h2>The Lifetime Supply Calculator</h2>");

// a.
var favoriteSnack = "chocolate chip";

// b.
var currentAge = 15;

// c. 
var maxAge = 65;

// d.
let perDay = 3;

// e. 
let totalNeeded = (maxAge - currentAge) * 365 * perDay;

document.write("Favourite Snack: " + favoriteSnack + "<br>");
document.write("Current age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + perDay + "<br>");
document.write("You will need " + totalNeeded + " " + favoriteSnack + " to last you until the ripe old age of " + maxAge );

// chapter 6-9

// Question 1
document.write("<h2>Chapter 6 - 9</h2>");

var a = 10;

document.write("<h3>Result:</h3>");
document.write("The value of a is: " + a + "<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br>");


// Question 2
document.write("<h3>Question 2:</h3>");

var x = 2, y = 1;

var  result = --x - --y + ++y + y--;

document.write("x is: " + x + "<br>");
document.write("y is: " + y + "<br>");
document.write("result is: " + result + "<br>");


// Question 3
document.write("<h3>Question 3:</h3>");

var userName = prompt("Enter your name:");
if ( userName===""||  userName=== null){ 
     userName="Saad"
}
document.write("<br> Hello " + userName + "! Welcome to Developers Group.");


// Question 5

var numb = prompt("Enter a number and see the multiplication table:");

if (numb === "" || numb === null) {
    numb = 5; 
}

document.write("<h3>Multiplication Table of " + numb + "</h3>");

for (var i = 1; i <= 10; i++) {
    document.write(numb + " x " + i + " = " + (numb * i) + "<br>");
}



//Question 6


document.write("<h3>Question 6:</h3>");


let subject1 = prompt("Enter first subject name:");
let subject2 = prompt("Enter second subject name:");
let subject3 = prompt("Enter third subject name:");

let totalMarksEach = 100;

let obtained1 = +prompt("Enter obtained marks for " + subject1 + ":");
let obtained2 = +prompt("Enter obtained marks for " + subject2 + ":");
let obtained3 = +prompt("Enter obtained marks for " + subject3 + ":");

let totalMark = totalMarksEach * 3;
let totalObtained = obtained1 + obtained2 + obtained3;
let percentag = (totalObtained / totalMark) * 100;

document.write("<table border='1' cellspacing='0' cellpadding='5'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");

document.write("<tr><td>" + subject1 + "</td><td>" + totalMarksEach + "</td><td>" + obtained1 + "</td><td>" + (obtained1 / totalMarksEach) * 100 + "%</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + totalMarksEach + "</td><td>" + obtained2 + "</td><td>" + (obtained2 / totalMarksEach) * 100 + "%</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + totalMarksEach + "</td><td>" + obtained3 + "</td><td>" + (obtained3 / totalMarksEach) * 100 + "%</td></tr>");

document.write("<tr><th>Total</th><th>" + totalMark + "</th><th>" + totalObtained + "</th><th>" + percentag + "%</th></tr>");
document.write("</table>");






