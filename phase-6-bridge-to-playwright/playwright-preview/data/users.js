// Test data module: arrays of objects (24) + named exports (57)
export const validUser = { username: 'standard_user', password: 'secret_sauce' };

export const invalidUsers = [
  { username: 'locked_out_user', password: 'secret_sauce', error: /locked out/ },
  { username: 'standard_user', password: 'wrong_password', error: /do not match/ },
  { username: '', password: 'secret_sauce', error: /Username is required/ },
];
