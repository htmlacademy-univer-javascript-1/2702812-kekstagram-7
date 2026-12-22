import { preview } from './upload-photo.js';

const effects = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const effectsList = document.querySelector('.effects__list');
const slider = document.querySelector('.effect-level__slider');
const sliderContainer = document.querySelector('.img-upload__effect-level');
const levelInput = document.querySelector('.effect-level__value');

let currentEffect;

const onSliderUpdate = (values) => {
  const value = Number(values[0]);
  levelInput.value = value;
  preview.style.filter = `${currentEffect.filter}(${value}${currentEffect.unit})`;
};

const resetEffects = () => {
  if (slider.noUiSlider) {
    slider.noUiSlider.destroy();
  }
  sliderContainer.classList.add('hidden');
  preview.style.filter = '';
  levelInput.value = levelInput.defaultValue;
};

const setEffect = (effect) => {
  currentEffect = effect;
  const { min, max, step } = effect;
  const options = { range: { min, max }, step, start: max };

  if (slider.noUiSlider) {
    slider.noUiSlider.updateOptions(options);
    return;
  }

  sliderContainer.classList.remove('hidden');
  noUiSlider.create(slider, { ...options, connect: 'lower' });
  slider.noUiSlider.on('update', onSliderUpdate);
};

const onEffectsChange = (evt) => {
  const effect = effects[evt.target.value];
  if (effect) {
    setEffect(effect);
    return;
  }
  resetEffects();
};

const initEffects = (signal) => {
  effectsList.addEventListener('change', onEffectsChange, { signal });
};

export { initEffects, resetEffects };
