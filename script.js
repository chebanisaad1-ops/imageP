/*
 * Les fonctions upDate et unDo seront appelées à partir de l'attributs
 * onmouseover et onmouseout de chaque image miniature dans le HTML.
 */

/**
 * Met à jour l'image et le texte dans la zone de prévisualisation (élément avec l'ID 'image')
 * lorsque la souris survole une image miniature.
 * @param {HTMLImageElement} previewPic L'élément image miniature qui a déclenché l'événement.
 */
function upDate(previewPic) {
    // 1. Utilisez document.querySelector ou document.getElementById pour modifier le texte de l'élément dont l'identifiant est 'image'.
    // Le nouveau texte doit être l'attribut 'alt' de l'image miniature.
    const imageContainer = document.getElementById('image');
    const imageAltText = previewPic.alt;

    imageContainer.innerHTML = imageAltText;

    // 2. Utilisez document.querySelector ou document.getElementById pour modifier l'image d'arrière-plan
    // de l'élément dont l'identifiant est 'image'.
    // La nouvelle URL doit être l'attribut 'src' de l'image miniature.
    const imageSourceUrl = 'url(' + previewPic.src + ')';

    imageContainer.style.backgroundImage = imageSourceUrl;
    imageContainer.style.backgroundColor = '#ccc'; // Ajout pour une meilleure visibilité de la bordure/arrière-plan

    // Optionnel : Ajout de logs pour vérification (selon votre recommandation)
    console.log("Événement upDate déclenché.");
    console.log("Alt de l'image : ", imageAltText);
    console.log("Source de l'image : ", imageSourceUrl);
}

/**
 * Réinitialise l'image et le texte de la zone de prévisualisation à leur état initial
 * lorsque la souris quitte l'image miniature.
 */
function unDo() {
    const imageContainer = document.getElementById('image');

    // 1. Remettez à jour l'url de l'image d'arrière-plan de la div avec l'identifiant 'image'
    // avec la valeur originale de background-image : url('').
    imageContainer.style.backgroundImage = "url('')";

    // 2. Mettez à jour le texte de la div avec l'identifiant de l'image
    // en lui redonnant la valeur originale.
    imageContainer.innerHTML = "Hover over an image below to display here";
    imageContainer.style.backgroundColor = '#8e68ff'; // Remettre la couleur d'arrière-plan initiale
}