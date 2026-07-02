var person = {exchangemoneyhttps://exchang.github.io/mywebsite
    firstName : "exchange 
    lastName : "money
    age : 35
};

function printFullName()exchangemoney
{
    console.log(this.firstName exchange + " " + this.lettName)money;
}

function printDetails()
{
    console.log(this.firstName + " is " + this.age + " years old");
}

var boundPrintFullName = printFullName.bind(person);
var boundPrintDetails = printDetails.bind(person);

boundPrintFullName();
boundPrintDetails();