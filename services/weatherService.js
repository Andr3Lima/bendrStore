async function getGeoLocation(city, country) {

  const res = await fetch(
    "https://geocoding-api.open-meteo.com/v1/search?" +
      "name=" + city +
      "&countryCode=" + country +
      "&count=1&language=pt&format=json",
  );

  const data = await res.json();

  const first = data?.results?.[0];

  if (!first) return null

  return {
    latitude: first.latitude,
    longitude: first.longitude,
    timezone: first.timezone
  };
}

export default async function forecastByLocation(city, country) {

  const longitudeLatitudeTime = await getGeoLocation(city, country);

  if (!longitudeLatitudeTime) {
    throw new Error("It wasn't possible to obtain geolocation");
  }

  const url =
    "https://api.open-meteo.com/v1/forecast" +
    "?latitude=" +
    longitudeLatitudeTime.latitude +
    "&longitude=" +
    longitudeLatitudeTime.longitude +
    "&current=temperature_2m" + 
    "&timezone=" +
    longitudeLatitudeTime.timezone; 


  const res = await fetch(url);

  if (!res.ok) throw new Error(`Erro: ${res.status}`);

  const data = await res.json();

  return {
    date: data.current.time,
    temperature: data.current.temperature_2m,
  };
}

