export function getStored(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function setStored(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function removeStored(key) {
  localStorage.removeItem(key);
}

export function currentUser() {
  return getStored('foodmate_user', null);
}
