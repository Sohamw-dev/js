//1. What is a String?
//A String is a data type used to store text or characters.

//For example:
let name = "Soham";
let city = "Pune";
let course = "JavaScript";

console.log(name);
console.log(city);
console.log(course);


//There are three ways to create strings in JavaScript.
let name = "Soham";  // Double quotes
let city = 'Pune';   // Single quotes
let course = `MERN`; // Backticks


//All three create strings.


//2. String concatenation
//Concatenation means joining two or more strings together.

//Example:
let firstName = "Soham";
let lastName = "Wagh";
let fullName = firstName + " " + lastName;
console.log(fullName);


//- + joins strings.
//- " " adds a space between the names.
//Another example:
let a = "Hello";
let b = "World";
console.log(a + " " + b);


//3. Template literals (Important)
//Template literals allow you to insert variables directly inside a string.

//We use backticks () and $`.

//Example:
let name = "Soham";
let age = 20;
console.log(`My name is $DIL1 and my age is $DIL2`);


//Compare these two approaches:

//Without template literals:
let name = "Soham";
console.log("My name is " + name);

let name = "Soham";
console.log(`My name is $DIL3`);


//The second approach is easier to read.
//You will frequently use template literals in backend development.

//4. String length
//The length property tells you how many characters are present in a string.

//Example:
let name = "Soham";
console.log(name.length);


//Another example:
let language = "JavaScript";
console.log(language.length);



//Remember:
//- Spaces are also counted.
//- Each character is counted.
//- length is a property, not a function.
//5. Accessing characters using index
//Every character in a string has an index (position).

//JavaScript indexing starts from 0, not 1.

//Example:
let name = "SOHAM";



//Example:
let name = "SOHAM";
console.log(name[0]);
console.log(name[1]);
console.log(name[4]);


//You can also use:
console.log(name.charAt(0));

//6. Important JavaScript String Methods
//String methods are built-in functions that help you work with strings.
//Let's understand the important ones.


//A. toUpperCase()
//Converts all characters into uppercase.
let name = "soham";
console.log(name.toUpperCase());

//B. toLowerCase()
//Converts all characters into lowercase.
let name = "SOHAM";
console.log(name.toLowerCase());

//C. trim()
//Removes spaces from the beginning and end of a string.
let name = "   Soham   ";

console.log(name.trim());

//Useful when handling user input in forms.

//D. includes()
//Checks whether a particular word or character exists in a string.
//It returns true or false.
let course = "JavaScript Programming";
console.log(course.includes("JavaScript"));
console.log(course.includes("Python"));

//E. indexOf()
//Returns the index of the first occurrence of a particular character or substring.
let name = "JavaScript";
console.log(name.indexOf("S"));
//If the value doesn't exist, it returns -1.


//F. slice()
//Extracts a part of a string.

//Syntax:
//string.slice(start, end);


//Example:
let language = "JavaScript";
console.log(language.slice(0, 4));

//Replaces a matching part of a string.
let message = "I love Java";
console.log(message.replace("Java", "JavaScript"));


//H. split()
//Splits a string into an array.
let skills = "HTML,CSS,JavaScript";

console.log(skills.split(","));


//7. Strings are immutable
//This is an important JavaScript concept.
//Immutable means you cannot directly change the original string.

//Example:
let name = "Soham";
name[0] = "R";
console.log(name);


let name = "Soham";
name = "R" + name.slice(1);
console.log(name);
