const { createInitialData } = require('./mockData');

const state = createInitialData();

function getCollection(name) {
  return state[name];
}

function nextId(name, idField) {
  const items = getCollection(name);
  return items.length ? Math.max(...items.map((item) => Number(item[idField]) || 0)) + 1 : 1;
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function reset() {
  const fresh = createInitialData();
  Object.keys(state).forEach((key) => {
    state[key] = fresh[key];
  });
}

module.exports = {
  state,
  getCollection,
  nextId,
  clone,
  reset,
};
