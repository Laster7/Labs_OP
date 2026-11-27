'use strict';

const sum = (...args) => args.reduce((s, x) => s + x, 0);

module.exports = { sum };
