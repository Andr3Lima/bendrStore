export default function renderCards(posts) {
  return posts.map(post => {
    const card = document.createElement("div");
    card.className = "card";

    const cardImg = document.createElement("img");
    cardImg.src = post.path;
    cardImg.alt = post.title;

    const title = document.createElement("h3");
    title.textContent = post.title;

    const caption = document.createElement("p");
    caption.className = "caption";
    caption.textContent = post.caption;

    const feelings = document.createElement("ul");
    feelings.className = "feelings";

    post.feelings.forEach(f => {
      const li = document.createElement("li");
      li.textContent = f;
      feelings.appendChild(li);
    });

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = post.price;

    card.append(
      cardImg,
      title,
      caption,
      feelings,
      price
    );

    return card;
  });
}

