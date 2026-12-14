const books = [
  { title: "Zumrad va Qimmat", author: "O‘zbek xalq ertagi", genre: "Ertak", free: true },
  { title: "Uch og‘a-ini botirlar", author: "O‘zbek xalq ertagi", genre: "Ertak", free: true },
  { title: "Sariq devni minib", author: "Xudoyberdi To‘xtaboyev", genre: "Bolalar adabiyoti", free: true },
  { title: "Shum bola", author: "G‘afur G‘ulom", genre: "Qissa", free: false },
  { title: "Susambil", author: "O‘zbek xalq ertagi", genre: "Ertak", free: true },
  { title: "Boburnoma", author: "Zahiriddin Muhammad Bobur", genre: "Tarix", free: true },
  { title: "Xamsa", author: "Alisher Navoiy", genre: "She’riyat", free: true },
  { title: "Qutadg‘u bilig", author: "Yusuf Xos Hojib", genre: "Tarix", free: false },
  { title: "Algebra asoslari", author: "Al-Xorazmiy", genre: "Ilmiy", free: true },
];

const $ = (id) => document.getElementById(id);
let selected = null;

let saved = [];
try { saved = JSON.parse(localStorage.getItem("band")) || []; } catch (e) {}
books.forEach((b) => { if (saved.includes(b.title)) b.free = false; });

$("genre").length = 1;
[...new Set(books.map((b) => b.genre))].forEach((g) => $("genre").add(new Option(g, g)));

const normalize = (s) => s.toLowerCase().replace(/['‘’ʻʼ`]/g, "");

const colors = ["#7a2e2e", "#1f4e5f", "#b7791f", "#3f6b3a", "#5b3a70", "#8a4b2a", "#2b4c80", "#6b2d4f", "#2f5d50"];

function render() {
  const q = normalize($("search").value.trim());
  const genre = $("genre").value;
  const status = $("status").value;

  const list = books.filter((b) =>
    normalize(b.title + " " + b.author).includes(q) &&
    (!genre || b.genre === genre) &&
    (!status || (status === "free") === b.free)
  );

  $("books").innerHTML = list.map((b) => `
    <article class="card book">
      <div class="book__top">
        <span class="mini" style="--c: ${colors[books.indexOf(b) % colors.length]}"></span>
        <div>
          <span class="book__genre">${b.genre}</span>
          <h3>${b.title}</h3>
          <span class="book__author">${b.author}</span>
        </div>
      </div>
      <div class="book__bottom">
        <span class="status ${b.free ? "" : "status--busy"}">${b.free ? "Mavjud" : "Qo‘lda"}</span>
        <button class="btn btn--primary" data-id="${books.indexOf(b)}" ${b.free ? "" : "disabled"}>Band qilish</button>
      </div>
    </article>`).join("");

  $("empty").hidden = list.length > 0;
}

$("search").addEventListener("input", render);
$("genre").addEventListener("change", render);
$("status").addEventListener("change", render);

$("books").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  selected = books[btn.dataset.id];
  $("modalBook").textContent = `“${selected.title}” — ${selected.author}`;
  $("form").reset();
  $("modal").showModal();
});

$("cancel").addEventListener("click", () => $("modal").close());

$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("name").value.trim();
  selected.free = false;
  saved.push(selected.title);
  try { localStorage.setItem("band", JSON.stringify(saved)); } catch (err) {}
  $("modal").close();
  render();
  alert(`${name}, “${selected.title}” band qilindi. 3 kun ichida olib keting.`);
});

render();
