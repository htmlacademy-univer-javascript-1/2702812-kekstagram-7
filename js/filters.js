import { debounce } from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const FilterId = {
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersContainer = document.querySelector('.img-filters');
const filtersForm = filtersContainer.querySelector('.img-filters__form');

const getRandomPhotos = (photos) => {
  const remainingPhotos = photos.slice();
  const count = Math.min(RANDOM_PHOTOS_COUNT, photos.length);

  return Array.from({ length: count }, () => {
    const index = Math.floor(Math.random() * remainingPhotos.length);
    const photo = remainingPhotos[index];
    remainingPhotos[index] = remainingPhotos[remainingPhotos.length - 1];
    remainingPhotos.pop();
    return photo;
  });
};

const comparePhotos = (firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length;

const initFilters = (photos, onFilterChange) => {
  const discussedPhotos = photos.slice().sort(comparePhotos);
  let activeButton = filtersForm.querySelector('.img-filters__button--active');

  const getFilteredPhotos = () => {
    switch (activeButton.id) {
      case FilterId.RANDOM:
        return getRandomPhotos(photos);
      case FilterId.DISCUSSED:
        return discussedPhotos;
      default:
        return photos;
    }
  };

  const updatePhotos = debounce(() => {
    onFilterChange(getFilteredPhotos());
  }, DEBOUNCE_DELAY);

  const onFiltersClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button || button === activeButton) {
      return;
    }

    activeButton.classList.remove('img-filters__button--active');
    button.classList.add('img-filters__button--active');
    activeButton = button;
    updatePhotos();
  };

  filtersForm.addEventListener('click', onFiltersClick);
  filtersContainer.classList.remove('img-filters--inactive');
};

export { initFilters };
