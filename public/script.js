let selectedCategory = "";

function setCategory(cat, btn) {
    selectedCategory = cat;

    document.querySelectorAll(".categories button")
        .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");
}

async function searchProduct() {
    const input = document.getElementById("searchInput").value.trim();
    const query = `${input} ${selectedCategory}`.trim();
    if (!query) return;

    const results = document.getElementById("results");
    const loader = document.getElementById("loader");

    results.innerHTML = "";
    loader.classList.remove("hidden");

    const res = await fetch(`/search?q=${encodeURIComponent(query)}`);
    const data = await res.json();

    loader.classList.add("hidden");

    if (!data.items.length) {
        results.innerHTML = "<p>შედეგი ვერ მოიძებნა</p>";
        return;
    }

    data.items.forEach(item => {
        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <img src="${item.image}">
            <h3>${item.title}</h3>
            <a href="${item.link}" target="_blank">გადასვლა</a>
        `;

        results.appendChild(div);
    });
}
document.getElementById("searchInput")
  .addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      searchProduct();
    }
  });

  if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js");
  });
}
