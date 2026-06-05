const inp = document.querySelector(".ser");
const ul = document.querySelector(".ul");

let ndata = [];
let timer;
const myfun = async () => {
  const data = await fetch("https://jsonplaceholder.typicode.com/users");
  ndata = await data.json();
};

myfun();

inp.addEventListener("input", () => {
  clearTimeout(timer);
  setTimeout(() => {
    const vl = inp.value.toLowerCase();
    ul.innerHTML = "";
    const dt = ndata.filter((val) => val.name.toLowerCase().includes(vl));
    console.log("manish here ", dt);
    dt.forEach((value) => {
      const li = document.createElement("li");
      li.textContent = `name is ${value.name}`;
      ul.appendChild(li);
    });
  }, 1000);
});
