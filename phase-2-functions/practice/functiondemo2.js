const user = {

    fname: 'vishal',
    companyName:'revature',

    display:  (a, b) => {
        console.log('name: ', this.fname)   //'this' keyword refers to user object 
        console.log(arguments.length)
    }

}

user.display(10);
console.log(this)


console.log(a)  //undefined 
var a = 10;

greet();

var greet = () => {
    console.log('greeting....')
}