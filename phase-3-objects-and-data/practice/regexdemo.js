const pattern = /^[A-Za-z]{4}$/

console.log(pattern.test("ABCD"))

//ORDER-3423

const orderPattern = /^ORDER-\d{4}-\d{4}$/

const value = 'ORDER-29228-2026';

value.match(orderPattern)