import { isEscapeKey } from './util.js';

const backgroundSections = document.querySelectorAll('.img-filters, .img-upload__start, .pictures__list, .page-footer');

const setModalState = (modal, isOpen) => {
  modal.classList.toggle('hidden', !isOpen);
  document.body.classList.toggle('modal-open', isOpen);
  backgroundSections.forEach((section) => {
    section.inert = isOpen;
  });
};

const createModal = (modal, closeButton, onClose) => {
  let previousFocus;

  const onCloseButtonClick = () => close();

  const onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt) && !document.activeElement.matches('.text__hashtags, .text__description')) {
      evt.preventDefault();
      close();
    }
  };

  function close() {
    document.removeEventListener('keydown', onDocumentKeydown);
    closeButton.removeEventListener('click', onCloseButtonClick);
    setModalState(modal, false);
    onClose();
    previousFocus.focus({ preventScroll: true });
  }

  const open = (trigger) => {
    previousFocus = trigger;
    setModalState(modal, true);
    modal.scrollTop = 0;
    closeButton.focus({ preventScroll: true });
    document.addEventListener('keydown', onDocumentKeydown);
    closeButton.addEventListener('click', onCloseButtonClick);
  };

  return { open, close };
};

export { createModal };
