import { isEscapeKey } from './util.js';

const dataError = document.querySelector('.data-error');
const successTemplate = document.querySelector('#success').content.querySelector('.success');
const errorTemplate = document.querySelector('#error').content.querySelector('.error');

const showDataError = () => {
  dataError.classList.remove('hidden');
};

const showMessage = (template, title) => {
  const message = template.cloneNode(true);
  const button = message.querySelector('button');

  if (title) {
    message.querySelector('h2').textContent = title;
    button.textContent = 'Понятно';
  }

  const onMessageClick = (evt) => {
    if (evt.target === message || evt.target === button) {
      message.close();
    }
  };

  const onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      message.close();
    }
  };

  const onMessageClose = () => {
    message.removeEventListener('click', onMessageClick);
    document.removeEventListener('keydown', onDocumentKeydown, true);
    message.remove();
  };

  document.addEventListener('keydown', onDocumentKeydown, true);
  message.addEventListener('click', onMessageClick);
  message.addEventListener('close', onMessageClose, { once: true });
  document.body.append(message);
  message.showModal();
};

const showSuccess = () => showMessage(successTemplate);
const showError = (title) => showMessage(errorTemplate, title);

export { showDataError, showSuccess, showError };
