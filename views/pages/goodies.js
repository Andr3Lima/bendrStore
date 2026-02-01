import renderCards from "/views/components/cards.js";

export default function render(weather, posts) {

  const main = document.getElementById("main-content");
  main.innerHTML = "";

  const gallery = document.createElement("div");
  gallery.id = "gallery";

  const cards = renderCards(posts);
  cards.forEach(card => gallery.appendChild(card));

  const localWeather = document.createElement("p");
  localWeather.id = "weatherAPI";
  localWeather.textContent =
    `Now the weather is ${weather.temperature}°C, so it is perfect to have new experiences`;

  main.append(gallery, localWeather);
}
