//using var keyword 

console.log(' value of a : ', a)

var a = 10;



function login(){


    var username = 'john';          //function scope

}

if(a >= 10){
    // var x = 40;         
}

var a = 'weclome';


// console.log('outside login function, username : ', username)

//using let keyword 
    //block scoped 
    //cannot redeclare the variable 

    let b = 10;

    let x = 30;         //number 
    console.log('type of x : ', typeof(x))
    x = 'welcome'       //string
    console.log('type of x : ', typeof(x))

//using const keyword   
    //block scoped 


    const user = { name: 'admin' };

    user.name = 'superadmin'


    let someVar = null;

    console.log('typeof someVar : ', typeof(someVar))