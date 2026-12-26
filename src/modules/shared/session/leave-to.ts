// Ends what this tab shows and loads another page as a new document, which starts with an empty
// cache. Every refused request asks for the login page and a second `assign` cancels the first, so
// the tab leaves once. Do not clear the cache before it: the mounted screens would ask again.
let isLeaving = false;

export function leaveTo(path: string) {
  if (isLeaving) return;
  isLeaving = true;
  // The Back button can bring this page back from memory, with the data of the ended session.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) window.location.reload();
  });
  window.location.assign(new URL(path, window.location.origin).href);
}
