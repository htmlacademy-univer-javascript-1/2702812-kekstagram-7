const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const MAX_HASHTAG_LENGTH = 20;
const VALID_HASHTAG = /^#[\p{L}\p{Nd}]+$/u;

const ErrorText = {
  INVALID_COUNT: `Можно указать не больше ${MAX_HASHTAG_COUNT} хэш-тегов`,
  NOT_UNIQUE: 'Хэш-теги не должны повторяться',
  INVALID_PATTERN: `Начните хэш-тег с # и добавьте от 1 до ${MAX_HASHTAG_LENGTH - 1} букв или цифр`,
  INVALID_COMMENT: `Сократите комментарий до ${MAX_COMMENT_LENGTH} символов`,
};

const getHashtagError = (value) => {
  const tags = value.match(/[^ ]+/g) || [];
  if (tags.length > MAX_HASHTAG_COUNT) {
    return ErrorText.INVALID_COUNT;
  }

  const uniqueTags = new Set();
  const hasInvalidTag = tags.some((tag) => {
    if (Array.from(tag).length > MAX_HASHTAG_LENGTH || !VALID_HASHTAG.test(tag)) {
      return true;
    }
    uniqueTags.add(tag.toLowerCase());
    return false;
  });

  if (hasInvalidTag) {
    return ErrorText.INVALID_PATTERN;
  }
  return uniqueTags.size === tags.length ? '' : ErrorText.NOT_UNIQUE;
};

const validateComment = (value) => value.length <= MAX_COMMENT_LENGTH;

const initValidation = (form) => {
  const hashtagField = form.querySelector('.text__hashtags');
  const commentField = form.querySelector('.text__description');
  const pristine = new Pristine(form, {
    classTo: 'img-upload__field-wrapper',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextClass: 'img-upload__field-wrapper--error',
  });

  let hashtagError = '';
  const validateHashtags = (value) => {
    hashtagError = getHashtagError(value);
    return !hashtagError;
  };

  pristine.addValidator(hashtagField, validateHashtags, () => hashtagError);
  pristine.addValidator(commentField, validateComment, ErrorText.INVALID_COMMENT);

  return pristine;
};

export { initValidation };
