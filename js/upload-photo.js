const FILE_TYPES = ['jpg', 'jpeg', 'png'];

const fileChooser = document.querySelector('#upload-file');
const previewImage = document.querySelector('.img-upload__preview img');
const effectsPreviews = document.querySelectorAll('.effects__preview');

const initPhotoUpload = () => {
  if (!fileChooser || !previewImage) {
    return;
  }

  fileChooser.addEventListener('change', () => {
    const file = fileChooser.files[0];
    if (!file) {
      return;
    }

    const fileName = file.name.toLowerCase();
    const matches = FILE_TYPES.some((type) => fileName.endsWith(type));

    if (!matches) {
      return;
    }

    const reader = new FileReader();

    reader.addEventListener('load', () => {
      const resultUrl = reader.result;
      previewImage.src = resultUrl;

      effectsPreviews.forEach((preview) => {
        preview.style.backgroundImage = `url("${  resultUrl  }")`;
      });
    });

    reader.readAsDataURL(file);
  });
};

export { initPhotoUpload };
