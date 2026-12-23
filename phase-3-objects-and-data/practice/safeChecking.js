const user1 = {
  username: 'standard_user',
  password: 'secret_sauce',
  isActive: true,
  'favourite-color': 'blue',   // keys with special characters need quotes
  address: {
    city: "Mumbai"
  }
};

console.log(user1?.address?.country)

const country = user1.address.country ?? 'India';

const config = {
    retries: 0
}

const retries = config.retries ?? 2;
console.log('retries : ', retries)