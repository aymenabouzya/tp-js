/*var x = 5
let y = 10
const z = 15

x = 20;  
y = 30;  
z = 40;  // "Assignment to constant variable."



function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
  }
  console.log(a); // Affiche "var visible partout"
  console.log(b); // ❌ Erreur : b n'est pas défini
}
testScope();



// Fonction classique
function sayHello(name) {
  return `Bonjour ${name}`;
}

// Fonction fléchée
const sayHelloArrow = (name) => `Bonjour ${name}`;

const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();      
person.sayHelloArrow();  


*/

import message, { PI, carre } from "./mathUtils.js";

message(); // 📘 Module mathUtils chargé !
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));



const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");  // ajoute "kiwi" à la fin
fruits.pop();          // retire le dernier élément ("kiwi")
console.log(fruits);   // ["pomme", "banane", "orange"]


const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2));  // [2, 4, 6, 8, 10]

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0));  // [2, 4]

// Calcule la somme totale
console.log(nums.reduce((sum, n) => sum + n, 0));  // 15


console.log(nums.find(n => n > 3));   // 4 -> trouve le premier nombre > 3
console.log(nums.some(n => n < 0));   // faux il n'existe pas un nombre < 0 
console.log(nums.every(n => n > 0));  //vai tous les nombres sont > 0 


const user = { id: 1, name: "Ali", city: "Rabat" };

// Déstructuration
const { name, city } = user;
console.log(`${name} habite à ${city}`);  // Ali habite à Rabat

// Renommage et rest operator
const { name: fullName, ...rest } = user;
console.log(fullName);  // Ali
console.log(rest);      // { id: 1, city: "Rabat" }

const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});

p.then(result => console.log(result));  // Affiche "Opération terminée !" après 2s



async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();
//async/await rend le code asynchrone plus lisible.

//await attend la résolution d’une Promise.

//try/catch permet de gérer les erreurs.


const name = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name}, il est ${hour}h`);



const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2);  // [1, 2, 3, 4]

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));  // 10

//Spread ... : "déplie" un tableau ou objet dans un autre.
//Rest ... : rassemble les arguments restants dans un tableau.



const settings = { theme: null };
console.log(settings.theme ?? "light"); // light

const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); // x@y.com
console.log(user2.address?.city);  // undefined
//?? : retourne la valeur de droite si la gauche est null ou undefined.

//?. : permet d’accéder à une propriété d’un objet sans provoquer d’erreur si elle n’existe pas.



const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];

const aujourdHui = new Date();

const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
const total = valides.reduce((s, p) => s + p.prix, 0);

console.log("Produits valides :", valides);
console.log("Total :", total, "DH");

//filter() : garde seulement les produits dont la date d’expiration est supérieure à aujourd’hui.

//reduce() : calcule la somme des prix des produits valides.

//console.log : affiche les résultats formatés.
