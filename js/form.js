import { sendPhoto } from './api.js';
import { createModal } from './modal.js';
import { loadPhoto, setPreview, resetPreview } from './upload-photo.js';
import { initScale, resetScale } from './scale.js';
import { initEffects, resetEffects } from './effect.js';
import { initValidation } from './validation.js';
import { showSuccess, showError } from './message.js';

const form = document.querySelector('.img-upload__form');
const overlay = form.querySelector('.img-upload__overlay');
const cancelButton = form.querySelector('.img-upload__cancel');
const submitButton = form.querySelector('.img-upload__submit');
const fileField = form.querySelector('.img-upload__input');
const pristine = initValidation(form);

let controller;

const onFormClose = () => {
  controller.abort();
  form.reset();
  pristine.reset();
  resetScale();
  resetEffects();
  resetPreview();
  submitButton.disabled = false;
};

const editor = createModal(overlay, cancelButton, onFormClose);

const onFormSubmit = async (evt) => {
  evt.preventDefault();
  if (submitButton.disabled || !pristine.validate()) {
    return;
  }

  const { signal } = controller;
  submitButton.disabled = true;
  try {
    await sendPhoto(new FormData(form), signal);
  } catch (err) {
    if (!signal.aborted) {
      submitButton.disabled = false;
      showError();
    }
    return;
  }

  editor.close();
  showSuccess();
};

const openEditor = (url) => {
  controller = new AbortController();
  const { signal } = controller;
  setPreview(url);
  initScale(signal);
  initEffects(signal);
  form.addEventListener('submit', onFormSubmit, { signal });
  editor.open(fileField);
};

const onFileInputChange = async () => {
  const file = fileField.files[0];
  if (!file) {
    return;
  }

  try {
    const url = await loadPhoto(file);
    if (fileField.files[0] !== file) {
      URL.revokeObjectURL(url);
      return;
    }
    openEditor(url);
  } catch (err) {
    if (fileField.files[0] === file) {
      fileField.value = '';
      showError(err.message);
    }
  }
};

const initForm = () => {
  fileField.addEventListener('change', onFileInputChange);
};

export { initForm };
