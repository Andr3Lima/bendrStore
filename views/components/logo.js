export default function home() {
  const home = document.createElement("div");

  const link = document.createElement("a");
  link.href = "/";

  const logo = document.createElement("img");
  logo.src = "/resources/logo.png";
  logo.alt = "logo";
  
  link.appendChild(logo);
  home.appendChild(link);

  return home;
}
