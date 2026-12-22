import { getPhotos } from './api.js';
import { initThumbnails } from './thumbnails.js';
import { initFilters } from './filters.js';
import { initForm } from './form.js';
import { showDataError } from './message.js';

const onPhotosLoad = (photos) => {
  const onFilterChange = initThumbnails(photos);
  initFilters(photos, onFilterChange);
};

initForm();
getPhotos().then(onPhotosLoad).catch(showDataError);
