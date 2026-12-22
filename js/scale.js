import { preview } from './upload-photo.js';

const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;

const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const scaleInput = document.querySelector('.scale__control--value');

let scale = MAX_SCALE;

const setScale = (value) => {
  scale = value;
  preview.style.transform = `scale(${scale / MAX_SCALE})`;
  scaleInput.value = `${scale}%`;
};

const onSmallerButtonClick = () => setScale(Math.max(scale - SCALE_STEP, MIN_SCALE));
const onBiggerButtonClick = () => setScale(Math.min(scale + SCALE_STEP, MAX_SCALE));

const initScale = (signal) => {
  smallerButton.addEventListener('click', onSmallerButtonClick, { signal });
  biggerButton.addEventListener('click', onBiggerButtonClick, { signal });
};

const resetScale = () => setScale(MAX_SCALE);

export { initScale, resetScale };
