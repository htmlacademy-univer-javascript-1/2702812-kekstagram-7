const preview = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');
const defaultImage = preview.src;

const loadPhoto = async (file) => {
  if (!file.type.startsWith('image/')) {
    throw new Error('Выберите файл с изображением');
  }

  const image = new Image();
  image.src = URL.createObjectURL(file);
  try {
    await image.decode();
    return image.src;
  } catch (err) {
    URL.revokeObjectURL(image.src);
    throw new Error('Не удалось открыть изображение');
  }
};

const setPreview = (url) => {
  preview.src = url;
  const background = url === defaultImage ? '' : `url("${url}")`;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = background;
  });
};

const resetPreview = () => {
  URL.revokeObjectURL(preview.src);
  setPreview(defaultImage);
};

export { preview, loadPhoto, setPreview, resetPreview };
