//User enters name in lowercase, website shows it properly.
console.log("file is running");
let username = "kruthika";
let displayName = username.toUpperCase();
console.log(displayName);


let input = "   hello world   ";
let cleanInput = input.trim();
console.log(cleanInput);

//Email validation check
let email = "user@gmail.com";
let isValid = email.includes("@");
console.log(isValid);

let message = "Order is pending";
let updatedMessage = message.replace("pending", "confirmed");
console.log(updatedMessage);

let fullName = "Kruthika Reddy";
let firstName = fullName.slice(0, 9);
console.log(firstName);

let name = "Kruthika";
let greet = `Welcome, ${name}!`;
console.log(greet);

let phone = "98-76-54-32";
let cleanPhone = phone.replaceAll("-", "");
console.log(cleanPhone);




//Convert name to uppercase

function formatName(name) {
  return name.toUpperCase();
}

formatName("kruthika");

//Remove extra spaces
//Function cleans user input.

function cleanText(text) {
  return text.trim();
}

cleanText("   hello world   ");

//Check email validity
//Function checks basic email rule.

function isValidEmail(email) {
  return email.includes("@");
}

isValidEmail("user@gmail.com");

//Replace word in sentence
//Function updates message.

function updateStatus(message) {
  return message.replace("pending", "approved");
}

updateStatus("Your request is pending");

//Get first name
//Function extracts first name.

function getFirstName(fullName) {
  return fullName.slice(0, fullName.indexOf(" "));
}

getFirstName("Kruthika Reddy");

//Create greeting message
//Function returns dynamic message.

function greetUser(name) {
  return `Welcome, ${name}!`;
}

greetUser("Kruthika");

//Clean phone number
//Function removes special characters.

function cleanPhone2(phone) {
  return phone.replaceAll("-", "");
}

cleanPhone2("98-76-54-32");
