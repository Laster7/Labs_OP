'use strict';

const sum = (...args) => {
  let s = 0;
  for (const x of args) {
    s += x;
  }
  return s;
};

module.exports = { sum };
