import axios from "axios";
const baseUrl = "http://localhost:3001/api/notes";

const getAll = () => {
  const response = axios.get(baseUrl);
  return response.then(function (res) {
    return res.data;
  });
};

const create = (newObject) => {
  const response = axios.post(baseUrl, newObject);
  return response.then((res) => res.data);
};

const update = (id, newObject) => {
  const response = axios.put(`${baseUrl}/${id}`, newObject);
  return response.then((res) => res.data);
};

export default { getAll, create, update };
