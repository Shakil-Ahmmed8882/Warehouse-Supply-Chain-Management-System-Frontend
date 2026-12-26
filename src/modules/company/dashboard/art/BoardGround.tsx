// The dashboard is one white board, while other pages have a grey ground between their panels. It
// belongs to the page, so it leaves with it, also when Next keeps the page hidden for "back".
export function BoardGround() {
  return <div aria-hidden="true" className="fixed inset-0 -z-10 bg-canvas" />;
}
