import React from 'react';
import { triggerPageTransition, scrollToHash } from './src/motion';
import { captureHistoryMedia, captureMedia, playMediaTransition } from './src/motion/media-transition';
import { ThemeProvider } from './src/theme/theme-provider';

export const wrapRootElement = ({ element }) => (
  <ThemeProvider>{element}</ThemeProvider>
);

export const onClientEntry = () => {
  window.addEventListener('popstate', captureHistoryMedia, { capture: true });
};

export const onPreRouteUpdate = captureMedia;

export const onRouteUpdate = ({ location, prevLocation }) => {
  // The initial page is already visible before Gatsby hydrates it.
  if (prevLocation && location.pathname !== prevLocation.pathname) {
    if (!playMediaTransition()) triggerPageTransition();
  }
  scrollToHash(location, prevLocation);
};
