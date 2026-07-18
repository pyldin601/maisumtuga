/**
 * Keeps the --app-height CSS variable in sync with the visual viewport so the
 * layout stays stable when mobile keyboards or browser chrome resize the view.
 */
export function observeAppHeight(): void {
  const setAppHeight = (): void => {
    const height = window.visualViewport?.height ?? window.innerHeight;
    document.documentElement.style.setProperty('--app-height', `${height}px`);
  };

  setAppHeight();
  window.visualViewport?.addEventListener('resize', setAppHeight);
  window.visualViewport?.addEventListener('scroll', setAppHeight);
  window.addEventListener('resize', setAppHeight);
}
