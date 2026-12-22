const isEscapeKey = (evt) => evt.key === 'Escape';

const debounce = (callback, delay) => {
  let timeoutId;

  return (...parameters) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...parameters), delay);
  };
};

export { debounce, isEscapeKey };
