const users = [
  { name: "Amisha Rathore", pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg", bio: "Silent chaos in a loud world — not for everyone." },
  { name: "Kiara Mehta", pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg", bio: "Main character energy | coffee > everything." },
  { name: "Isha Oberoi", pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg", bio: "Walking through dreams in Doc Martens — late night thinker." },
  { name: "Ojin Oklawa", pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg", bio: "Too glam to give a damn ✨ | Twitter tree soul 🌙" }
];

// Function to render users
function showUsers(arr) {
  const container = document.querySelector(".cards");
  container.innerHTML = ""; // Clear previous cards

  const fragment = document.createDocumentFragment();

  arr.forEach(({ name, pic, bio }) => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = pic;
    img.className = "bg-img";

    const blurLayer = document.createElement("div");
    blurLayer.className = "blurred-layer";
    blurLayer.style.backgroundImage = `url(${pic})`;

    const content = document.createElement("div");
    content.className = "content";

    const title = document.createElement("h3");
    title.textContent = name;

    const para = document.createElement("p");
    para.textContent = bio;

    content.append(title, para);
    card.append(img, blurLayer, content);
    fragment.appendChild(card);
  });

  container.appendChild(fragment);
}

// Initial render
showUsers(users);

// Search functionality
const inp = document.querySelector(".inp");
inp.addEventListener("input", () => {
  const query = inp.value.toLowerCase();
  const filtered = users.filter(user => user.name.toLowerCase().includes(query));
  showUsers(filtered);
});
