const conversationMemory = new Map(); // Map userID -> form data

function getUserState(userId) {
  if (!conversationMemory.has(userId)) {
    conversationMemory.set(userId, { step: 0, data: {} });
  }
  return conversationMemory.get(userId);
}

function updateUserState(userId, key, value) {
  const state = getUserState(userId);
  state.data[key] = value;
  conversationMemory.set(userId, state);
}

function resetUserState(userId) {
  conversationMemory.delete(userId);
}

module.exports = { getUserState, updateUserState, resetUserState };
