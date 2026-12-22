//declaration
function greet(name) {
  console.log("Hello ", name);
  // return 'hello ' + name;
  return `Hello, ${name}!`;

  console.log("this wont execute");
}

const message = greet("admin");
console.log(message);

function openPage(url, timeout = 30000) {}

openPage("http://localhost:3000");

function logSteps(testName, ...steps) {
  //rest param

  console.log(testName, steps); // steps is an array
}

logSteps("Checkout", "add item", "open cart", "pay");
logSteps("Checkout", "add item");
logSteps("Checkout", "add item", "open cart", "pay", "", "", "", "");

function config(selector, configObject = {}) {}

const myOptions = {
  url: "http://localhost:3000",
  queryArgs: {
    query: "somequery",
    filter: "brand:puma",
  },
};

config("someSelector", myOptions);

function multiplier(factor) {
    //valdate the factor is number before proceed 
    
  return number => number * factor
}

const double = multiplier(2);

double(5)
