import { createModal } from './modal.js';

const COMMENTS_PER_PAGE = 5;

const bigPicture = document.querySelector('.big-picture');
const image = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const caption = bigPicture.querySelector('.social__caption');
const shownCount = bigPicture.querySelector('.social__comment-shown-count');
const totalCount = bigPicture.querySelector('.social__comment-total-count');
const commentsList = bigPicture.querySelector('.social__comments');
const commentTemplate = document.querySelector('#comment').content.querySelector('.social__comment');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let currentComments = [];
let renderedCount = 0;

const createComment = ({ avatar, name, message }) => {
  const comment = commentTemplate.cloneNode(true);
  const avatarImage = comment.querySelector('.social__picture');

  avatarImage.src = avatar;
  avatarImage.alt = name;
  comment.querySelector('.social__text').textContent = message;

  return comment;
};

const renderNextComments = () => {
  const fragment = document.createDocumentFragment();
  const nextComments = currentComments.slice(renderedCount, renderedCount + COMMENTS_PER_PAGE);
  nextComments.forEach((comment) => {
    fragment.append(createComment(comment));
  });

  commentsList.append(fragment);
  renderedCount += nextComments.length;
  shownCount.textContent = renderedCount;
  commentsLoader.classList.toggle('hidden', renderedCount === currentComments.length);
};

const onCommentsLoaderClick = () => renderNextComments();

const onPictureClose = () => {
  commentsLoader.removeEventListener('click', onCommentsLoaderClick);
  commentsList.replaceChildren();
  currentComments = [];
  renderedCount = 0;
};

const pictureModal = createModal(bigPicture, closeButton, onPictureClose);

const openBigPicture = ({ url, likes, comments, description }, thumbnail) => {
  image.src = url;
  image.alt = description;
  likesCount.textContent = likes;
  caption.textContent = description;
  totalCount.textContent = comments.length;
  currentComments = comments;
  renderNextComments();

  commentsLoader.addEventListener('click', onCommentsLoaderClick);
  pictureModal.open(thumbnail);
};

export { openBigPicture };
