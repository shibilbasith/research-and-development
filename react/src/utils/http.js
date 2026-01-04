import API from '../api/apiConfig';

const request = async (method, url, body) => {
  try {
    const res = await API[method](url, body);
    return res.data;
  } catch (err) {
    throw err;
  }
};

export const getAPI = url => request('get', url);

export const postAPI = (url, body) => request('post', url, body);

export const putAPI = (url, body) => request('put', url, body);

export const patchAPI = (url, body) => request('patch', url, body);

export const delAPI = url => request('delete', url);
