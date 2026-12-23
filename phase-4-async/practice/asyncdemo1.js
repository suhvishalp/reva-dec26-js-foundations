function login(name, done) {
  setTimeout(() => {
    if (!name) return done(new Error("Name required"));

    console.log('login successful!')
    done(null, { id: 7, name });
  }, 5000);
}


function loadOrders(id, done) {
  setTimeout(() => done(null, ["ORD-" + id]), 9000);
}


login("David", (error, user)=>{

    if(error) return console.log(error.message)

    loadOrders(user.id, (error, orders)=>{
        if(error) return console.log(error.message)

        console.log('Orders loaded ', orders[0])
    })
})

console.log('login fn is called...')

