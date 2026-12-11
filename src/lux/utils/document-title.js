export function setDocumentTitle(title) {
  if (typeof document === 'undefined') return;
  document.title = title;
}
