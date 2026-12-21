import { getData } from './api.js';
import { renderThumbnails } from './thumbnails.js';
import { showDataErrorMessage } from './message.js';
import './form.js';

getData()
  .then((photos) => {
    renderThumbnails(photos);
  })
  .catch((err) => {
    showDataErrorMessage(err.message);
  });
