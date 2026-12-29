/** A press outside a window closes it: the backdrop belongs to the <dialog> itself, and its content does not. */
export function closeOutside(dialog) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
