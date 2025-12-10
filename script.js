fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {

        // appeler afficherProduits
        //  afficherProduits(data)

                
afficherProduits(data)

document.getElementById("button3").addEventListener("click", (e) =>{afficherProduits(data)})

document.getElementById("button1").addEventListener("click", (e) =>{afficherProduitsMens(data)})

document.getElementById("button2").addEventListener("click", (e) =>{afficherProduitsWomens(data)})
    }

    
    );


// rôle: afficher dans la page web les cartes des produits
// parametre des produits -> tableau d'objets
// return : rien
function afficherProduits(tableaudeproduits) {
    console.log(tableaudeproduits)

    document.getElementById("section1").innerHTML = "";

    tableaudeproduits.forEach(produit => {
        let titre = produit.title
        let price = produit.price
        let description = produit.description
        let category = produit.category
        let image = produit.image
        let rate=  produit.rating.rate
       let count=  produit.rating.count
  
            document.getElementById("section1").innerHTML += `<div class="card flex align-center">
                                        
        
                                        <img class="w-23"src="${image}"></p>     
                                         <div class="w-48">
                                        <h2>${titre}</h2>
                                       <p>${category}</p>          
                                <div class="flex>  <p class="prix w-23"> <i class="ph-fill ph-star"></i>${rate} (${count} avis) </p> </div></div>
                                        <p class="prix w-23">${price} €</p>
                             


                                                  </div>        
                                                   `
    });

}

function afficherProduitsMens(tableaudeproduits) {
    console.log(tableaudeproduits)

    document.getElementById("section1").innerHTML = "";

    tableaudeproduits.forEach(produit => {
        let titre = produit.title
        let price = produit.price
        let description = produit.description
        let category = produit.category
        let image = produit.image
        let rate=  produit.rating.rate
       let count=  produit.rating.count
  
        if (produit.category === "men's clothing"){
            document.getElementById("section1").innerHTML +=  `<div class="card flex align-center">
                                        
        
                                        <img class="w-23"src="${image}"></p>     
                                         <div class="w-48">
                                        <h2>${titre}</h2>
                                       <p>${category}</p>          
                                <div class="flex>  <p class="prix w-23"> <i class="ph-fill ph-star"></i>${rate} (${count} avis) </p> </div></div>
                                        <p class="prix w-23">${price} €</p>
                             


                                                  </div>        
                                                   `}
    });

}
 

function afficherProduitsWomens(tableaudeproduits) {
    console.log(tableaudeproduits)

    document.getElementById("section1").innerHTML = "";


    tableaudeproduits.forEach(produit => {
        let titre = produit.title
        let price = produit.price
        let description = produit.description
        let category = produit.category
        let image = produit.image
        let rate=  produit.rating.rate
       let count=  produit.rating.count
        if (produit.category === "women's clothing"){
            document.getElementById("section1").innerHTML +=  `<div class="card flex align-center">
                                        
        
                                        <img class="w-23"src="${image}"></p>     
                                         <div class="w-48">
                                        <h2>${titre}</h2>
                                       <p>${category}</p>          
                                <div class="flex>  <p class="prix w-23"> <i class="ph-fill ph-star"></i>${rate} (${count} avis) </p> </div></div>
                                        <p class="prix w-23">${price} €</p>
                             


                                                  </div>        
                                                   `}
    });

}
 