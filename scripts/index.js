function affiche(choix){ 
let afficheHtml='';
choix.forEach( livre=> {
        afficheHtml+=`
        <div class="boite">
        <div><img src="${livre.image}" class="css-image"></div>
        <div> <h3>${livre.titre}</h3>
        ${livre.parole}<br><br>
        <button class="button-telecharger"> ⬇️Télécharger</button> <br><br>
        </div>
        </div>
        `;
});
document.getElementById("produit").innerHTML = afficheHtml ;
};

function afficheCategori(cat){
        const btt= document.querySelector('.btt');
        const choix = livres.filter(livre => livre.categorie === cat);
         affiche(choix);
         
};

function afficheTout(){
        affiche(livres);
};
function recherche(){
        const motRecherche = document.getElementById("recherche").value.toLowerCase();
        const choix = livres.filter(livre => livre.titre.toLowerCase().includes(motRecherche));
        affiche(choix);
}

afficheTout();