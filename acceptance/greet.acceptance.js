import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greet } from '../../src/greet.js';

test('验收：greet(name) 返回 "Hello, <name>!"', () => {
  assert.equal(greet('Ada'), 'Hello, Ada!');
  assert.equal(greet('Grace'), 'Hello, Grace!');
});
