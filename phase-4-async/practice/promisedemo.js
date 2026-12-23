/*Promise is an object, that represents an async task
//states 

pending     - no outcome yet 
Fullfilled  - promise is resolved, returns a value
Rejected    - promise is failed, with an error

*/

const promise = new Promise((resolve, reject)=>{
    console.log('login started...http request started')
    
    setTimeout(() => {
        
        resolve({id: 1, name: 'Vishal'})

        // reject(new Error('something went wrong'))

    }, 5000);
})

promise
    .then((data)=>{
        console.log('promise is fullfilled')
        console.log('login is successful', data)
    })
    .catch((error)=>{
        console.log(error.message)
    })

console.log('end of the program')