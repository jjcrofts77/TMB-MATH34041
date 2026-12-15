/* Fix for the "Toggle primary sidebar" (☰) button next to the download button.
 *
 * sphinx-book-theme 1.3.0 attaches its sidebar handler to document.querySelector(".primary-toggle"), i.e. the
 * FIRST such button. pydata-sphinx-theme 0.17 put a phone-only ☰ button earlier in the page, so the visible
 * button in the article header got no handler and did nothing. Here every other .primary-toggle button
 * passes its click on to the one the theme wired up, which hides the sidebar on wide screens and opens the
 * navigation panel on narrow ones. Safe to delete once the theme is fixed (if the first button is the
 * article-header one, this script does nothing).
 */
document.addEventListener("DOMContentLoaded", function () {
  var wired = document.querySelector(".primary-toggle");
  if (!wired) return;
  document.querySelectorAll(".primary-toggle").forEach(function (button) {
    if (button === wired) return;
    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      wired.click();
    });
  });
});
