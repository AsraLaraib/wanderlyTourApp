// ScrollToTop — tiny helper that scrolls to the top of the page on every
// route change. React Router does NOT do this automatically, so without this
// navigating to a new page leaves you at the old scroll position.
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
