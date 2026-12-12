const $ = (id) => document.getElementById(id);
const money = (n) => n.toLocaleString("en-IN", { style: "currency", currency: "INR" });
let items = [];
try { items = JSON.parse(localStorage.getItem("expenses")) || []; } catch {}

function render() {
  $("list").replaceChildren(...items.map((item, i) => {
    const li = document.createElement("li");
    li.className = item.amount < 0 ? "out" : "";
    const name = document.createElement("span");
    name.textContent = item.name;
    const value = document.createElement("strong");
    value.textContent = money(item.amount);
    const del = document.createElement("button");
    del.textContent = "×";
    del.setAttribute("aria-label", "Delete " + item.name);
    del.onclick = () => { items.splice(i, 1); save(); };
    li.append(name, value, del);
    return li;
  }));
  $("balance").textContent = money(items.reduce((sum, x) => sum + x.amount, 0));
}

function save() {
  try { localStorage.setItem("expenses", JSON.stringify(items)); } catch {}
  render();
}

$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("name").value.trim();
  const amount = Number($("amount").value);
  if (!name || !amount) return;
  items.push({ name, amount });
  e.target.reset();
  save();
});

render();
