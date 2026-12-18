// Opens the browser print dialog so the page can be saved as a PDF.
document.querySelectorAll('[data-print]').forEach((button) => {
  button.addEventListener('click', () => window.print());
});
