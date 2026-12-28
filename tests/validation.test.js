const test = require("node:test");
const assert = require("node:assert");
const {
  validateUsername,
  validateEmail,
  validatePassword,
} = require("../src/validation");

test("username must contain at least 3 characters", () => {
  assert.strictEqual(validateUsername("Dickson"), true);
  assert.strictEqual(validateUsername("ab"), false);
});

test("email must have a valid format", () => {
  assert.strictEqual(validateEmail("user@gmail.com"), true);
  assert.strictEqual(validateEmail("invalid-email"), false);
});

test("password must contain at least 8 characters", () => {
  assert.strictEqual(validatePassword("password123"), true);
  assert.strictEqual(validatePassword("12345"), false);
});

test("username must not contain only spaces", () => {
  assert.strictEqual(validateUsername("   "), false);
});

test("password must not be empty", () => {
  assert.strictEqual(validatePassword(""), false);
});
