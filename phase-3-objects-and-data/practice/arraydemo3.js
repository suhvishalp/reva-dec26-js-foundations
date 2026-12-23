
const users = [
    {
        username: 'admin',
        password: 'admin123',
        role: 'manager',
        isActive: true,
        address: {
            city: 'Mumbai',
            pinCode: '400050'
        }
    },

    {
        username: 'admin',
        password: 'admin123',
        role: 'manager',
        isActive: true,
        address: {
            city: 'Pune',
            pinCode: '400050'
        }
    },

    {
        username: 'admin',
        password: 'admin123',
        role: 'manager',
        isActive: false,
        address: {
            city: 'Bangalore',
            pinCode: '400050'
        }
    }

]



//classic for loop 
// for(let i = 0; i<users.length; i++){
//     console.log(users[0])
// }

//for ... of loop 
// for(const user of users){
//     console.log(user)
// }

// const user = users[0];

// for(const key in user){
//     console.log(key + ' : ' + user[key])
// }




 const activeUsers =  users.filter( item => item.isActive )
 console.log('active users ', activeUsers)


 const listCities = users.map( item => item.address.city)

 console.log('listcities ', listCities)