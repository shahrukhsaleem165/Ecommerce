const bcrypt = require('bcryptjs');

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123', // Will be hashed by pre-save hook
    role: 'admin',
  },
  {
    name: 'John Doe',
    email: 'user@example.com',
    password: 'password123',
    role: 'user',
  },
];

module.exports = users;
