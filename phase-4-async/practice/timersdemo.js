const handler = () => {
  console.log("reminder after 10 sec");
}

const timer = setTimeout(handler, 10000);


let count = 0;

const poll = setInterval(() => {
    
    count++;
    console.log('this interval callback is excuted...')

    if(count == 3){
        clearTimeout(timer)
        console.log('timer is cancelled')
    }

    if(count == 10)
        clearInterval(poll)

}, 1000);
