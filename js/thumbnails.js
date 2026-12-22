import { openBigPicture } from './full-picture.js';

const picturesContainer = document.querySelector('.pictures__list');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

const createThumbnail = ({ url, description, likes, comments }, index) => {
  const thumbnail = pictureTemplate.cloneNode(true);
  const image = thumbnail.querySelector('.picture__img');

  thumbnail.dataset.index = index;
  image.src = url;
  image.alt = description;
  thumbnail.querySelector('.picture__likes').textContent = likes;
  thumbnail.querySelector('.picture__comments').textContent = comments.length;

  return thumbnail;
};

const initThumbnails = (photos) => {
  const thumbnails = new Map();
  photos.forEach((photo, index) => {
    thumbnails.set(photo, createThumbnail(photo, index));
  });

  const onPicturesClick = (evt) => {
    const thumbnail = evt.target.closest('.picture');
    if (thumbnail) {
      evt.preventDefault();
      openBigPicture(photos[thumbnail.dataset.index], thumbnail);
    }
  };

  const onFilterChange = (filteredPhotos) => {
    picturesContainer.replaceChildren(...filteredPhotos.map((photo) => thumbnails.get(photo)));
  };

  picturesContainer.replaceChildren(...thumbnails.values());
  picturesContainer.addEventListener('click', onPicturesClick);
  return onFilterChange;
};

export { initThumbnails };
