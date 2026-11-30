import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** ScrollToHash puts the page where the address says it should be: at the
 *  section named in the hash, or at the top when there is none. The
 *  sections of the home page are reached with links like /#features, so
 *  they have to be found again once the page is on screen. */
export function ScrollToHash() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const element = document.querySelector(hash);
    if (element) element.scrollIntoView();
  }, [pathname, hash, key]);

  return null;
}
