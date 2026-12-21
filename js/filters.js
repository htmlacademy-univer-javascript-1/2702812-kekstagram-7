const RANDOM_PHOTOS_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const FilterId = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersContainer = document.querySelector('.img-filters');
const filtersForm = filtersContainer.querySelector('.img-filters__form');

const shufflePhotos = (photos) => {
  const copy = photos.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, RANDOM_PHOTOS_COUNT);
};

const sortByCommentsDesc = (photos) =>
  photos.slice().sort((a, b) => b.comments.length - a.comments.length);

const getFilteredPhotos = (photos, filterId) => {
  switch (filterId) {
    case FilterId.RANDOM:
      return shufflePhotos(photos);
    case FilterId.DISCUSSED:
      return sortByCommentsDesc(photos);
    case FilterId.DEFAULT:
    default:
      return photos.slice();
  }
};

export const showFilters = () => {
  filtersContainer.classList.remove('img-filters--inactive');
};

export const initFilters = (photos, debounceFn, onFilterChange) => {
  const activeButton = filtersForm.querySelector('.img-filters__button--active');
  let activeFilterId = activeButton ? activeButton.id : FilterId.DEFAULT;

  const debouncedRender = debounceFn((filterId) => {
    onFilterChange(getFilteredPhotos(photos, filterId));
  }, DEBOUNCE_DELAY);

  filtersForm.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button || button.id === activeFilterId) {
      return;
    }

    activeFilterId = button.id;
    const currentActive = filtersForm.querySelector('.img-filters__button--active');
    if (currentActive) {
      currentActive.classList.remove('img-filters__button--active');
    }
    button.classList.add('img-filters__button--active');

    debouncedRender(button.id);
  });
};
