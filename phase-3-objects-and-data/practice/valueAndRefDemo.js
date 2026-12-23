//objects, arrays, function

const user1 = {
  username: 'standard_user',
  password: 'secret_sauce',
  isActive: true,
  'favourite-color': 'blue',   // keys with special characters need quotes
};


const user3 = {
  username: 'admin_user',
  password: 'secret_sauce',
  isActive: true,
  'favourite-color': 'yellow',   // keys with special characters need quotes
};



const user2 = {
  username: 'standard_user',
  password: 'secret_sauce',
  isActive: true,
  'favourite-color': 'blue',   // keys with special characters need quotes
};

if(user1 == user2){
    console.log('equal')
}else
    console.log('not equal')


const processUsers = function (someVar){
    console.log('inside processUser fn')
    // someVar['favourite-color'] = 'red'
    someVar = user3;
    console.log('someVar ', someVar)
}

const process = processUsers;

const temp = {...user1}
const temp1 = structuredClone(user1)
processUsers(temp1)

console.log('after processing, user1 ', user1)

process(user2);


//compare two objects 

function isEqual(object1, object2){

   const keys1 =  Object.keys(object1)
   const keys2 = Object.keys(object2)

   if(keys1.length !== keys2.length){
    return false;
   }

   return keys1.every( key =>  Object.hasOwn(object2, key) && object1[key] === object2[key])

}


if(isEqual(user1, user2))
    console.log('both objects are same')
else 
    console.log('not same')