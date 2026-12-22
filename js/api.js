const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const request = async (url, options) => {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status}`);
  }
  return response;
};

const getPhotos = async () => {
  const response = await request(`${BASE_URL}/data`);
  return response.json();
};

const sendPhoto = (body, signal) => request(BASE_URL, { method: 'POST', body, signal });

export { getPhotos, sendPhoto };
