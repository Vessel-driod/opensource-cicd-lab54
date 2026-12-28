function validateUsername(username) {
  return typeof username === "string" && username.trim().length >= 3;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
  return typeof password === "string" && password.length >= 8;
}

module.exports = {
  validateUsername,
  validateEmail,
  validatePassword,
};
