//arrays 

//Set  - unique collection of elements 

const array =[10,20,30,10,30,4,32]
const numbers = new Set(array);

numbers.add(54);

//add
//has(value)
//delete(value)
//clear()
//values()



for(let num of numbers){
    console.log(num)
}

//Map   - key-value pair 

const userMap = new Map();

userMap.add('vishal', { name: 'vishal', city:'Mumbai'})
userMap.add('key1', { name: 'key1', city:'Mumbai'})
userMap.add('key2', { name: 'key2', city:'Mumbai'})

userMap.get('vishal')