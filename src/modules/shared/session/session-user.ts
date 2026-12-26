// Who is signed in to this browser. Tabs share one login, so the others learn from it when somebody
// else logs in, and a page that ended with a session is only reopened for the same person. It holds
// the id alone and proves nothing: the backend checks every request.
const KEY = "stockflow.session-user";

export function readSessionUser(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    // Storage can be switched off; every tab then finds out with its next request.
    return null;
  }
}

export function rememberSessionUser(userId: string) {
  try {
    if (window.localStorage.getItem(KEY) !== userId) window.localStorage.setItem(KEY, userId);
  } catch {
    // As above.
  }
}

// Runs when another tab logs in as somebody else. Browsers never tell the tab that wrote the value.
export function onOtherSessionUser(listener: (userId: string) => void) {
  const handle = (event: StorageEvent) => {
    if (event.key === KEY && event.newValue) listener(event.newValue);
  };
  window.addEventListener("storage", handle);
  return () => window.removeEventListener("storage", handle);
}
