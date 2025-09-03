// backend/createUsers.js
const db = require("./db");
const bcrypt = require("bcryptjs");

const users = [
  { email: "tech@example.com", password: "password123", role: "Technician" },
  { email: "dentist@example.com", password: "password123", role: "Dentist" },
];

users.forEach(({ email, password, role }) => {
  bcrypt.hash(password, 10, (err, hash) => {
    if (err) throw err;
    db.run(
      "INSERT OR IGNORE INTO users (email, password, role) VALUES (?, ?, ?)",
      [email, hash, role],
      (err) => {
        if (err) console.error(err);
        else console.log(`User  ${email} created`);
      }
    );
  });
});
