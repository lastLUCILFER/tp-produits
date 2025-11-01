
import { PRODUCTS } from "./data/products.js";
import { isExpired } from "./utils/date.js";

// Parcourt de la liste des produits et affichage de chaque produit 
PRODUCTS.forEach(p => console.log(p));

// Parcourt de la liste des produits et affichage du nom de chaque produit 
PRODUCTS.forEach(p => console.log(p.name));

// filtre les produits expirés en utilisant la fonction importé   
const ProdExpired = PRODUCTS.filter(p => isExpired(p.expiryDate));

//affichage
console.log("Produits expiré: ", ProdExpired);


// calculer la valeur total du stock en utilisant reduce 
// reduce ajoute le prix de chaque element de liste sur sum 
// 0 signifie que l'ajout commence à partir de T+0 
const Total = PRODUCTS.reduce((sum, p) => sum + p.price * p.quantity,0);
console.log("Valeur totale du stock :", Total, "MAD");

// filtre les produits qui ont le tag promo   
const promo = PRODUCTS.filter( p => p.tags.includes("promo") );
console.log("Produits en promo :", promo.map(p => p.name));


// sort donne un tri croissant de table des produits 
// l'utilisation de [...PRODUCTS] est pour preserver les données original dans la table des produits sans changement d'ordre
const sorted = [...PRODUCTS].sort((a,b) => a.price - b.price);
console.log("Tri par prix croissant :", sorted.map(p=>p.name));



// creation d'une promesse qui se résout apres un delai de ms spécifié 
const delay = (ms) => new Promise(res => setTimeout(res,ms));


// Ajoute un produit après un délai de 300 ms et lui attribue un ID égal au maximum des IDs existants + 1
const addProduct= async (list, newP) =>{
  await delay(300);

  const id = Math.max(...list.map(p=> p.id)) +1;
  return [...list, {id, ...newP}];
};

// creation d'une nouvelle liste de produits avec le produit ajouté en utilisant addProduct
const newList = await addProduct(PRODUCTS,{
    name: "Savon",
  category: "Hygiène",
  price: 5,
  quantity: 10,
  expiryDate: "2026-01-01",
  tags: ["hygiene"]

});


