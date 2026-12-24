/* Remembers where the visitor came from, so lists can return to the right project. */
export const navigation = { path: null, viaHistory: false, settledAt: 0 };

/*
 * For opening a project from the list. React drops the fade between whole pages when
 * it thinks only named parts moved; naming the page explicitly keeps it.
 */
export function startOpening() {
  document.documentElement.style.viewTransitionName = "root";
}

/* Called once the new page is in place. `settledAt` is when its transition has ended. */
export function arrive(path) {
  const { style } = document.documentElement;
  const opening = style.viewTransitionName === "root";
  if (navigation.path) navigation.settledAt = performance.now() + (opening ? 1300 : 900);
  style.viewTransitionName = "";
  navigation.path = path;
  navigation.viaHistory = false;
}
