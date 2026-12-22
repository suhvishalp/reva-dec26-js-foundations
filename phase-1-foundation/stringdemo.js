let url ='     http://dummyjson.com     ';

console.log('before trim :', url)


console.log('after trim :', url.trim())

let logLine = 'GET http://dummyjson.com 200 OK'

const results  = logLine.split(' ')
console.log(results)