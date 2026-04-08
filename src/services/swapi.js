const BASE_URL = "https://www.swapi.tech/api";

export const getPeople = async () => {
  const res = await fetch(`${BASE_URL}/people`);
  const data = await res.json();
  return data.results;
};

export const getPlanets = async () => {
  const res = await fetch(`${BASE_URL}/planets`);
  const data = await res.json();
  return data.results;
};

export const getVehicles = async () => {
  const res = await fetch(`${BASE_URL}/vehicles`);
  const data = await res.json();
  return data.results;
};

export const getSingle = async (type, id) => {
  const res = await fetch(`${BASE_URL}/${type}/${id}`);
  const data = await res.json();
  return data.result.properties;
};