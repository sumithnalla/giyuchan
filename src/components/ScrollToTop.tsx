import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname, state, hash } = useLocation();

  useEffect(() => {
    const scrollToElement = (elementId: string, retries = 5) => {
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      // If element not found and we have retries left, try again after a delay
      if (retries > 0) {
        setTimeout(() => scrollToElement(elementId, retries - 1), 100);
      }
    };

    // If there's a hash in the URL, scroll to that element
    if (hash) {
      scrollToElement(hash.substring(1));
      return;
    }

    // If there's a scrollTo target in state (used when navigating from other pages)
    if (state && typeof state === 'object' && 'scrollTo' in state) {
      scrollToElement(state.scrollTo as string);
      return;
    }

    // Default: scroll to top
    window.scrollTo(0, 0);
  }, [pathname, hash, state]);

  return null;
};

export default ScrollToTop;

