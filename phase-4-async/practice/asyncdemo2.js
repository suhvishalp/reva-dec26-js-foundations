
function login(){
    return new Promise((resolve, reject)=>{
        console.log('login started...http request started')
        setTimeout(() => {
            // resolve({id: 1, name: 'Vishal'})
            reject(new Error('something went wrong'))
    }, 5000);
})
}

// login()
//     .then((data)=>{
//         console.log('promise is fullfilled')
//         console.log('login is successful', data)
//     })
//     .catch((error)=>{
//         console.log(error.message)
//     })

async function loginDemo(){
    try{
        const data = await login();
        console.log('Login Successful!')
        console.log('data ', data)
    }catch(error){
        console.log(error.message)
    }
}

loginDemo();

console.log('end of the program')