'use strict';

const compose = (...fns) => {
  const handlers = [];
  const composed = (x) => {
    let value = x;
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        value = fns[i](value);
      }
      return value;
    } catch (error) {
      for (const handler of handlers) handler(error);
      return undefined;
    }
  };
  composed.on = (name, handler) => {
    if (name === 'error') handlers.push(handler);
  };
  return composed;
};

module.exports = { compose };