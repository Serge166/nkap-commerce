// Carrousel
let slideIndex = 0;
const slides = document.querySelectorAll(".slides");

function showSlides() {
    slides.forEach(slide => slide.classList.remove("active"));
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    slides[slideIndex - 1].classList.add("active");
    setTimeout(showSlides, 5000); // toutes les 5 secondes
}
showSlides();

// Slogans dynamiques
const slogans = [
    "Vos achats en ligne gratuits et fiables",
    "Le marché camerounais, accessible en un clic",
    "Achetez local, vivez moderne",
    "Vos produits essentiels, partout au Cameroun",
    "NKAP-Commerce, la confiance au bout du clic",
    "Simplifiez vos achats, gagnez du temps",
    "Gratuit, simple et proche de vous",
    "L’e-commerce pensé pour l’Afrique Centrale",
    "Vos besoins quotidiens, votre accès gratuit",
    "NKAP-Commerce, gratuit pour tous, partout",
    "Achetez malin, vivez mieux",
    "Le Cameroun connecté au commerce moderne",
    "Vos produits, votre panier, votre Cameroun",
    "La solution locale, gratuite et fiable",
    "NKAP-Commerce, l’innovation au service de vos besoins",
    "La qualité accessible sans frais",
    "Vos produits indispensables, livrés au Cameroun",
    "Gratuité et confiance, vos achats en ligne",
    "Le marché camerounais, sans barrière",
    "Votre boutique digitale des besoins quotidiens",
    "Vos produits essentiels, votre accès gratuit",
    "L’e-commerce qui relie chaque quartier",
    "NKAP-Commerce, gratuit et accessible à tous",
    "Achetez malin, profitez de la gratuité",
    "Vos produits, votre Cameroun, votre confiance",
    "La solution locale pour vos besoins modernes",
    "NKAP-Commerce, gratuit, fiable et proche de vous",
    "Le commerce digital, pensé pour vous",
    "Plus proche de vous, partout en Afrique Centrale",
    "NKAP-Commerce, votre boutique digitale gratuite",
    "Vos achats en ligne, partout au Cameroun",
    "Le Cameroun connecté au commerce gratuit",
    "Vos produits essentiels, sans frais d’accès",
    "NKAP-Commerce, la boutique digitale gratuite pour tous",
    "Vos produits, votre confiance, votre Cameroun",
    "L’e-commerce sans frais, pensé pour l’Afrique Centrale",
    "NKAP-Commerce, gratuit pour tous, partout en Afrique Centrale",
    "Vos besoins quotidiens, livrés sans frais",
    "Le commerce moderne, gratuit et fiable",
    "NKAP-Commerce, la solution digitale sans barrière",
    "Vos produits locaux, accessibles gratuitement",
    "Achetez malin, vivez sans frais",
    "NKAP-Commerce, gratuit et proche de vous",
    "Vos produits essentiels, livrés partout en Afrique Centrale",
    "La gratuité au service de vos besoins",
    "NKAP-Commerce, votre partenaire gratuit et fiable",
    "Vos achats modernes, sans frais cachés",
    "Le Cameroun connecté au commerce gratuit et fiable"
];

// Palette de dégradés (incluant couleurs du Cameroun 🇨🇲 et modernes)
const gradients = [
    "linear-gradient(45deg, #007A5E, #FCD116)", // vert → jaune
    "linear-gradient(45deg, #CE1126, #FCD116)", // rouge → jaune
    "linear-gradient(45deg, #3498db, #9b59b6)", // bleu → violet
    "linear-gradient(45deg, #e67e22, #f1c40f)", // orange → doré
    "linear-gradient(45deg, #1abc9c, #2ecc71)", // turquoise → vert
    "linear-gradient(45deg, #CE1126, #007A5E)", // rouge → vert
    "linear-gradient(45deg, #FCD116, #ffffff)"  // jaune → blanc
];

const animations = ["fromTop", "fromBottom", "fromLeft", "fromRight"];
let sloganIndex = 0;
const sloganElement = document.getElementById("dynamic-slogan");

function changeSlogan() {
    sloganIndex = (sloganIndex + 1) % slogans.length;
    const randomAnim = animations[Math.floor(Math.random() * animations.length)];
    const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
    
    sloganElement.textContent = slogans[sloganIndex];
    sloganElement.style.animation = randomAnim + " 1s ease-in-out";
    
    // Appliquer le dégradé sur le texte
    sloganElement.style.background = randomGradient;
    sloganElement.style.webkitBackgroundClip = "text";
    sloganElement.style.webkitTextFillColor = "transparent";
    sloganElement.style.backgroundClip = "text";
    sloganElement.style.color = "transparent";
}

setInterval(changeSlogan, 10000); // toutes les 10 secondes
