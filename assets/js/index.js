const mahasiswa = {
    npm: "2428240038",
    nama: "Davin Wijaya",
};

console.log(mahasiswa);
console.log(mahasiswa.npm);
console.log(mahasiswa.nama);

const hobi = ["Berenang", "Makan", "Tidur", 1, true];
console.log(hobi);
console.log(hobi[1]);
console.log(hobi[0]);

const data = [
    {
        "npm" : "2428240038",
        "nama" : "Davin Wijaya",
        "list nilai" : [
            "B+",
            "A",
            "A-"
        ]
    },
    {
        "npm" : "2428240039",
        "nama" : "Wijaya Davin",
        "list nilai" : [
            "A",
            "B+",
            "A"
        ]
    }

];

console.log(data);
console.log(data[0].nama);
console.log(data[0].npm);
console.log(data[0]["list nilai"][0]);
console.log(data[0]["list nilai"][1]);
console.log(data[0]["list nilai"][2]);
console.log(data[1].nama);
console.log(data[1].npm);
console.log(data[1]["list nilai"][0]);
console.log(data[1]["list nilai"][1]);
console.log(data[1]["list nilai"][2]);

//--------------------------------------//DOM Manipulation
const heroElement = document.getElementById("hero-element");
const subHeroElement = document.getElementById("subhero-element");
const clickSaya = document.getElementById("click-saya");


console.log(heroElement);
console.log(subHeroElement);
console.log(clickSaya);

heroElement.innerText = "Hello, Javascript";
subHeroElement.innerHTML = "<i>CSS</i>";

clickSaya.addEventListener("click", () => {
    heroElement.innerText = "Hello, Dunia!";
});

//--------------------------------------//
//Local Storage

const formMahasiswa = document.getElementById("form-mahasiswa");

formMahasiswa.addEventListener("submit", (event) => {
    event.preventDefault();

    const form = new FormData(formMahasiswa);
    const data = Object.fromEntries(form.entries(form));

    console.log(data);
    localStorage.setItem("mahasiswa_data", JSON.stringify(data));
});