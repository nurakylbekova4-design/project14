const API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/advertisement"
const list = document.querySelector(".list");

async function getVas() {
  try {
    const res = await fetch(API);
    const data = await res.json();
    console.log(data);
    

    list.innerHTML = data.map(item => `
      <div class="card">
        <img src="${item.imageUrl}" alt="${item.title}" />
        <div class="bot">
          <h4>${item.title}</h4>
          <h3>$${item.price}</h3>
        </div>
      </div>
    `).join("");
  } catch (error) {
    console.log(error);
    list.innerHTML = "<p class='error'>Not found</p>";
  }
}

getVas();