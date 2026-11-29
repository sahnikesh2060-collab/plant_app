const HISTORY_KEY = "plant-disease-prediction-history";
const MAX_ITEMS = 30;

export function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

export function savePrediction(entry) {
  let nextHistory = [entry, ...getHistory()].slice(0, MAX_ITEMS);
  // If the browser storage is full, drop the oldest entries until it fits.
  while (nextHistory.length > 0) {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
      break;
    } catch {
      nextHistory = nextHistory.slice(0, -1);
    }
  }
  return nextHistory;
}

/** Replace fields of a saved check (used when the online double-check refines the answer). */
export function updatePrediction(id, changes) {
  const items = getHistory().map((item) => (item.id === id ? { ...item, ...changes } : item));
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
  } catch {
    // Keeping the earlier answer in the history is acceptable.
  }
}

export function clearHistory() {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Nothing to clear if storage is unavailable.
  }
}

/** crypto.randomUUID only exists on https/localhost; phones on Wi-Fi use plain http. */
export function newId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
