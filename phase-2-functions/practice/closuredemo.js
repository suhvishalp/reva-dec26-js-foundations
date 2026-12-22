function outer(){

    let count  = 0;
    
    return function inner(){
        count = count + 1;
        console.log('count ' , count);
    } 
}


const counter = outer();
counter();
counter();
counter();
counter();
counter();