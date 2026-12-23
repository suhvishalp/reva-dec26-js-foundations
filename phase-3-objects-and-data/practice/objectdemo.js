
const user = {
    username: 'admin',
    password: 'admin123',
    role: 'manager',
    isActive: true,
    address: {
        city: 'Mumbai',
        pinCode: '400050'
    }
};

const anotherUser = {
     role: 'trainer',
    ...user
}

const config = Object.freeze({
    timeout: 4000,
    retries: 2
})

config.timeout = 43000;
console.log('config ', config)


user.username = 'vishal'
user.role = 'superadmin'

console.log(user.username)
console.log(user['username'])

console.log(user)

user.company = 'revature'
delete user.password;

console.log('after delete ', user)

//check property exists or not
console.log('email' in user )       //true / false 
console.log(Object.hasOwn(user, 'email'))
console.log(user.email == undefined)

console.log('both keys and values of user object : ', Object.entries(user));