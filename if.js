// If Statements
// check if a number is positive 
let num = 5;
if (num > 0) {
  console.log("Number is positive");
}

//check if user is eligible to vote 
let age = 20;

if (age >= 18) {
  console.log("Eligible to vote");
}

//check if a string is empty
let name = "";

if (name === "") {
  console.log("Name is empty");
}

//to a check if a person paased an exam
let marks = 45;

if (marks >= 35) {
  console.log("Pass");
}

//check if temperature is high
let temp = 38;

if (temp > 35) {
  console.log("High temperature");
}

//check if password length is strong
let password = "mypassword123";

if (password.length >= 8) {
  console.log("Strong password");
}

//check if a file is a pdf
let fileName = "report.pdf";

if (fileName.endsWith(".pdf")) {
  console.log("PDF file");
}

//if-else statements
let balance = 500;
let withdraw = 800;

if (withdraw <= balance) {
  console.log("Withdraw successful");
} else {
  console.log("Insufficient balance");
}

//internet connection check
let isConnected = false;

if (isConnected) {
  console.log("Internet is connected");
} else {
  console.log("No internet connection");
}

//ATM balance check
let battery = 15;

if (battery > 20) {
  console.log("Battery is sufficient");
} else {
  console.log("Low battery");
}

//Discount eligibility
let totalAmount = 1200;

if (totalAmount >= 1000) {
  console.log("Discount applied");
} else {
  console.log("No discount");
}

//Traffic signal
let signal = "red";

if (signal === "green") {
  console.log("Go");
} else {
  console.log("Stop");
}

//phone screenlock
let pin = 1234;

if (pin === 1234) {
  console.log("Phone unlocked");
} else {
  console.log("Wrong PIN");
}

//laptop charge status
let battery1 = 80;

if (battery1 <= 20) {
  console.log("Charge the laptop");
} else {
  console.log("Battery is sufficient");
}

//else-if statements
//Internet signal strength
let signal1 = 3;

if (signal1 >= 5) {
  console.log("Excellent signal");
} else if (signal1 >= 3) {
  console.log("Good signal");
} else if (signal1 >= 1) {
  console.log("Weak signal");
} else {
  console.log("No signal");
}

//bus ticket price based on distance
let distance = 18;

if (distance <= 5) {
  console.log("₹10 ticket");
} else if (distance <= 15) {
  console.log("₹20 ticket");
} else {
  console.log("₹30 ticket");
}

//App user level
let points = 850;

if (points >= 1000) {
  console.log("Platinum user");
} else if (points >= 500) {
  console.log("Gold user");
} else {
  console.log("Silver user");
}

//water level indicator
let level = 40;

if (level >= 80) {
  console.log("Tank full");
} else if (level >= 40) {
  console.log("Medium level");
} else {
  console.log("Low water");
}

//exam performance
let score = 55;

if (score >= 75) {
  console.log("Distinction");
} else if (score >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}

//e-commerce delivery speed
let hours = 6;

if (hours <= 2) {
  console.log("Fast delivery");
} else if (hours <= 6) {
  console.log("Normal delivery");
} else {
  console.log("Delayed delivery");
}

//Temperature alert
let temperature = 10;

if (temperature > 35) {
  console.log("Heat alert");
} else if (temperature >= 15) {
  console.log("Normal weather");
} else {
  console.log("Cold alert");
}

//NESTED if-else statements
//College admission
let markss = 85;
let sportsQuota = true;

if (markss >= 80) {
  console.log("Admission confirmed");
} else {
  if (sportsQuota) {
    console.log("Admission via sports quota");
  } else {
    console.log("Admission denied");
  }
}

//online order payment
let orderPlaced = true;
let paymentDone = false;

if (orderPlaced) {
  if (paymentDone) {
    console.log("Order confirmed");
  } else {
    console.log("Complete payment");
  }
} else {
  console.log("Place an order first");
}

//driving license check
let age1 = 22;
let testPassed = true;

if (age1 >= 18) {
  if (testPassed) {
    console.log("License issued");
  } else {
    console.log("Test not passed");
  }
} else {
  console.log("Underage");
}

//Mobile app login
let username = "user";
let password1 = "pass";

if (username === "user") {
  if (password1 === "pass") {
    console.log("Login success");
  } else {
    console.log("Wrong password");
  }
} else {
  console.log("Invalid username");
}

//train ticket booking
let seatsAvailable = true;
let payment = true;

if (seatsAvailable) {
  if (payment) {
    console.log("Ticket confirmed");
  } else {
    console.log("Payment pending");
  }
} else {
  console.log("No seats available");
}

//website subscription access
let isSubscribed = true;
let planActive = false;

if (isSubscribed) {
  if (planActive) {
    console.log("Access granted");
  } else {
    console.log("Renew your plan");
  }
} else {
  console.log("Please subscribe");
}

//Mobile data usage
let dataLeft = 0;
let nightPack = true;

if (dataLeft > 0) {
  console.log("Internet available");
} else {
  if (nightPack) {
    console.log("Night pack active");
  } else {
    console.log("No internet");
  }
}

//Switch statements
//Mobile recharge plan
let plan = "199";

switch (plan) {
  case "199":
    console.log("1.5GB/day for 28 days");
    break;
  case "299":
    console.log("2GB/day for 56 days");
    break;
  case "499":
    console.log("3GB/day for 84 days");
    break;
  default:
    console.log("Invalid plan");
}

//lift elevator floor selection
let floor = 5;

switch (floor) {
  case 0:
    console.log("Ground floor");
    break;
  case 1:
    console.log("Parking");
    break;
  case 5:
    console.log("Office floor");
    break;
  default:
    console.log("Floor not available");
}

//food order menu
let item = "dosa";

switch (item) {
  case "idli":
    console.log("Idli ordered");
    break;
  case "dosa":
    console.log("Dosa ordered");
    break;
  case "poori":
    console.log("Poori ordered");
    break;
  default:
    console.log("Item not available");
}

// online Payment method
let payment1 = "upi";

switch (payment1) {
  case "card":
    console.log("Paying by card");
    break;
  case "upi":
    console.log("Paying via UPI");
    break;
  case "cash":
    console.log("Cash on delivery");
    break;
  default:
    console.log("Payment method not available");
}

//Course selection
let course = "js";

switch (course) {
  case "html":
    console.log("HTML selected");
    break;
  case "css":
    console.log("CSS selected");
    break;
  case "js":
    console.log("JavaScript selected");
    break;
  default:
    console.log("Course not found");
}

//Fan speed Control
let speed = 3;

switch (speed) {
  case 1:
    console.log("Low speed");
    break;
  case 2:
    console.log("Medium speed");
    break;
  case 3:
    console.log("High speed");
    break;
  default:
    console.log("Invalid speed");
}

//Petrol pump fuel type
let fuel = "diesel";

switch (fuel) {
  case "petrol":
    console.log("Petrol selected");
    break;
  case "diesel":
    console.log("Diesel selected");
    break;
  case "cng":
    console.log("CNG selected");
    break;
  default:
    console.log("Fuel not available");
}