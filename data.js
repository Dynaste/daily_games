// Base de jeux. Une ligne = un élément. Pour enrichir : ajouter des lignes ici
// (et l'image correspondante dans img/ pour les mots et les actions).

// image | article | mot | catégorie | indice
const MOTS = `
red-apple|une|pomme|fruit|Elle est rouge ou verte, on en fait des tartes et du cidre.
banana|une|banane|fruit|Elle est jaune et longue, on l'épluche.
strawberry|une|fraise|fruit|Petit fruit rouge du printemps, délicieux avec de la crème.
cherries|des|cerises|fruit|On les cueille par deux, elles ont un noyau.
grapes|du|raisin|fruit|On en fait du vin.
pear|une|poire|fruit|Elle est plus fine en haut qu'en bas, très juteuse.
peach|une|pêche|fruit|Fruit d'été à la peau toute douce.
lemon|un|citron|fruit|Il est jaune et très acide.
tangerine|une|orange|fruit|On la presse le matin pour faire du jus.
pineapple|un|ananas|fruit|Fruit des pays chauds, avec une couronne de feuilles.
watermelon|une|pastèque|fruit|Gros fruit vert dehors, rouge dedans, plein de pépins.
melon|un|melon|fruit|Fruit rond de l'été, qu'on mange parfois avec du jambon.
kiwi-fruit|un|kiwi|fruit|Petit fruit brun dehors et vert dedans, qu'on mange à la cuillère.
coconut|une|noix de coco|fruit|Elle pousse sur les palmiers, elle est très dure à ouvrir.
blueberries|des|myrtilles|fruit|Petites baies bleues qu'on ramasse en montagne.
carrot|une|carotte|légume|Légume orange que les lapins adorent.
tomato|une|tomate|légume|Rouge et ronde, on la mange en salade l'été.
potato|une|pomme de terre|légume|On en fait des frites et de la purée.
onion|un|oignon|légume|Il fait pleurer quand on le coupe.
garlic|de l'|ail|légume|Il parfume les plats, et l'haleine aussi.
eggplant|une|aubergine|légume|Légume violet qu'on met dans la ratatouille.
cucumber|un|concombre|légume|Long et vert, on le mange cru en rondelles.
broccoli|un|brocoli|légume|Il est vert et ressemble à un petit arbre.
bell-pepper|un|poivron|légume|Il peut être vert, jaune ou rouge, et il ne pique pas.
ear-of-corn|du|maïs|légume|Un épi plein de grains jaunes.
leafy-green|une|salade|légume|Des feuilles vertes qu'on lave et qu'on assaisonne.
brown-mushroom|un|champignon|légume|On le cherche en forêt à l'automne.
pea-pod|des|petits pois|légume|Petites billes vertes rangées dans une cosse.
hot-pepper|un|piment|légume|Il est petit et il pique beaucoup.
avocado|un|avocat|légume|Vert, avec un gros noyau, souvent servi avec des crevettes.
baguette-bread|une|baguette|aliment|On l'achète à la boulangerie, longue et croustillante.
croissant|un|croissant|aliment|Viennoiserie en forme de lune, au beurre.
cheese-wedge|du|fromage|aliment|Camembert, gruyère, comté…
egg|un|œuf|aliment|La poule le pond.
butter|du|beurre|aliment|On l'étale sur les tartines.
honey-pot|du|miel|aliment|Les abeilles le fabriquent.
birthday-cake|un|gâteau|aliment|On y plante des bougies pour un anniversaire.
pizza|une|pizza|aliment|Plat italien, rond, avec de la tomate et du fromage.
french-fries|des|frites|aliment|Bâtonnets de pommes de terre bien dorés.
spaghetti|des|pâtes|aliment|On les cuit dans l'eau bouillante, spaghettis ou macaronis.
soft-ice-cream|une|glace|aliment|Dessert très froid, au chocolat ou à la vanille.
chocolate-bar|du|chocolat|aliment|Il est noir, au lait ou blanc, on le croque en carrés.
candy|un|bonbon|aliment|Petite sucrerie que les enfants aiment.
sandwich|un|sandwich|aliment|Du pain, avec du jambon ou du fromage au milieu.
salt|du|sel|aliment|Il est blanc, on en met dans l'eau des pâtes.
cooked-rice|du|riz|aliment|Petits grains blancs, très mangés en Asie.
pot-of-food|une|soupe|aliment|On la mange bien chaude, avec une cuillère, le soir en hiver.
hot-beverage|un|café|boisson|On le boit chaud le matin, il réveille.
glass-of-milk|du|lait|boisson|Blanc, il vient de la vache.
wine-glass|du|vin|boisson|Rouge, blanc ou rosé, on le sert dans un verre à pied.
beer-mug|une|bière|boisson|Boisson avec de la mousse, à base de houblon.
dog|un|chien|animal|Il aboie et remue la queue.
cat|un|chat|animal|Il miaule et il ronronne.
rabbit|un|lapin|animal|Il a de longues oreilles et aime les carottes.
horse|un|cheval|animal|On le monte avec une selle.
cow|une|vache|animal|Elle donne du lait et fait « meuh ».
pig|un|cochon|animal|Il est rose, avec la queue en tire-bouchon.
ewe|un|mouton|animal|Il donne de la laine.
goat|une|chèvre|animal|Son lait sert à faire de petits fromages ronds.
donkey|un|âne|animal|Il a de grandes oreilles et on le dit têtu.
rooster|un|coq|animal|Il chante au lever du soleil.
duck|un|canard|animal|Il nage sur la mare et fait « coin-coin ».
mouse|une|souris|animal|Toute petite, le chat la chasse, elle aime le fromage.
chipmunk|un|écureuil|animal|Il grimpe aux arbres et cache des noisettes.
hedgehog|un|hérisson|animal|Il est couvert de piquants.
fox|un|renard|animal|Animal roux et rusé, qui aime les poules.
wolf|un|loup|animal|Il hurle la nuit, il fait peur au Petit Chaperon rouge.
bear|un|ours|animal|Gros animal brun qui dort tout l'hiver.
lion|un|lion|animal|Le roi des animaux, avec une crinière.
tiger|un|tigre|animal|Grand félin orange à rayures noires.
elephant|un|éléphant|animal|Énorme, gris, avec une trompe.
giraffe|une|girafe|animal|Elle a un très long cou.
zebra|un|zèbre|animal|Il ressemble à un cheval rayé noir et blanc.
monkey|un|singe|animal|Il grimpe aux arbres et mange des bananes.
kangaroo|un|kangourou|animal|Il saute et porte son petit dans sa poche.
camel|un|dromadaire|animal|Il traverse le désert, avec une seule bosse.
crocodile|un|crocodile|animal|Il a de grandes dents et vit dans les rivières chaudes.
snake|un|serpent|animal|Il n'a pas de pattes et il rampe.
turtle|une|tortue|animal|Très lente, elle porte sa carapace.
frog|une|grenouille|animal|Verte, elle saute et vit près de la mare.
fish|un|poisson|animal|Il nage et respire sous l'eau.
dolphin|un|dauphin|animal|Il saute hors de la mer, il est très intelligent.
whale|une|baleine|animal|Le plus gros animal de la mer.
shark|un|requin|animal|Grand poisson aux dents pointues, qui fait peur aux baigneurs.
crab|un|crabe|animal|Il marche de côté et il a des pinces.
octopus|une|pieuvre|animal|Elle vit dans la mer et elle a huit bras.
penguin|un|manchot|animal|Oiseau noir et blanc qui vit sur la glace et ne vole pas.
owl|un|hibou|animal|Oiseau de nuit aux gros yeux.
swan|un|cygne|animal|Grand oiseau blanc au long cou, sur les lacs.
peacock|un|paon|animal|Oiseau qui fait la roue avec ses plumes.
parrot|un|perroquet|animal|Oiseau coloré qui répète ce qu'on dit.
eagle|un|aigle|animal|Grand oiseau de proie des montagnes.
snail|un|escargot|animal|Il sort quand il pleut, sa maison sur le dos.
butterfly|un|papillon|animal|D'abord chenille, il a ensuite de belles ailes.
honeybee|une|abeille|animal|Elle butine les fleurs et vit dans une ruche.
lady-beetle|une|coccinelle|animal|Petite bête rouge à points noirs.
ant|une|fourmi|animal|Minuscule et travailleuse, elle vit en colonie.
spider|une|araignée|animal|Elle a huit pattes et tisse une toile.
t-shirt|un|tee-shirt|vêtement|Haut léger à manches courtes.
necktie|une|cravate|vêtement|On la noue autour du col de la chemise.
jeans|un|pantalon|vêtement|Il couvre les deux jambes.
dress|une|robe|vêtement|Vêtement féminin d'une seule pièce.
coat|un|manteau|vêtement|On le met pour sortir quand il fait froid.
scarf|une|écharpe|vêtement|On l'enroule autour du cou en hiver.
gloves|des|gants|vêtement|Ils gardent les mains au chaud.
socks|des|chaussettes|vêtement|On les met aux pieds avant les chaussures.
mans-shoe|une|chaussure|vêtement|On la lace avant de sortir.
womans-boot|une|botte|vêtement|Elle monte haut sur la jambe.
high-heeled-shoe|un|escarpin|vêtement|Chaussure élégante à talon.
womans-hat|un|chapeau|vêtement|On le porte sur la tête, il protège du soleil.
billed-cap|une|casquette|vêtement|Sur la tête, avec une visière.
bikini|un|maillot de bain|vêtement|On le met pour aller à la plage.
shorts|un|short|vêtement|Un pantalon très court, pour l'été.
glasses|des|lunettes|accessoire|On les met sur le nez pour mieux voir.
handbag|un|sac à main|accessoire|On y range son portefeuille et ses clés.
watch|une|montre|accessoire|On la porte au poignet pour lire l'heure.
ring|une|bague|accessoire|Bijou qu'on porte au doigt.
umbrella|un|parapluie|accessoire|On l'ouvre quand il pleut.
backpack|un|sac à dos|accessoire|On le porte sur les épaules pour randonner.
luggage|une|valise|accessoire|On la remplit avant de partir en voyage.
lipstick|un|rouge à lèvres|accessoire|Maquillage pour la bouche.
crown|une|couronne|accessoire|La reine la porte sur la tête.
automobile|une|voiture|véhicule|Elle a quatre roues et un volant.
bus|un|bus|véhicule|Transport en commun, on l'attend à l'arrêt.
bicycle|un|vélo|véhicule|Deux roues, un guidon et des pédales.
motorcycle|une|moto|véhicule|Deux roues et un moteur, on y va casqué.
locomotive|un|train|véhicule|Il roule sur des rails et s'arrête à la gare.
airplane|un|avion|véhicule|Il vole et décolle de l'aéroport.
helicopter|un|hélicoptère|véhicule|Il vole grâce à une grande hélice.
sailboat|un|voilier|véhicule|Il avance sur l'eau grâce au vent.
ambulance|une|ambulance|véhicule|Elle emmène les malades à l'hôpital.
fire-engine|un|camion de pompiers|véhicule|Rouge, avec une grande échelle.
tractor|un|tracteur|véhicule|Le fermier le conduit dans les champs.
rocket|une|fusée|véhicule|Elle part dans l'espace.
canoe|un|canoë|véhicule|Petit bateau qu'on fait avancer avec une pagaie.
hammer|un|marteau|outil|On s'en sert pour planter un clou.
carpentry-saw|une|scie|outil|Elle a des dents et coupe le bois.
screwdriver|un|tournevis|outil|On s'en sert pour les vis.
wrench|une|clé plate|outil|Outil pour serrer les écrous.
axe|une|hache|outil|Le bûcheron s'en sert pour fendre le bois.
ladder|une|échelle|outil|On y monte pour atteindre ce qui est haut.
toolbox|une|boîte à outils|outil|On y range le marteau et les tournevis.
flashlight|une|lampe de poche|outil|Elle éclaire quand on sort dans le noir.
chair|une|chaise|maison|On s'assoit dessus pour manger à table.
bed|un|lit|maison|On s'y couche pour dormir.
couch-and-lamp|un|canapé|maison|On s'y installe à plusieurs, dans le salon.
door|une|porte|maison|On l'ouvre pour entrer.
window|une|fenêtre|maison|On l'ouvre pour aérer, elle a des vitres.
bathtub|une|baignoire|maison|On la remplit d'eau chaude pour se laver.
shower|une|douche|maison|L'eau y coule d'en haut pour se laver.
toilet|des|toilettes|maison|Les W.-C.
mirror|un|miroir|maison|On s'y regarde.
light-bulb|une|ampoule|maison|On la change quand la lampe ne s'allume plus.
candle|une|bougie|maison|Elle a une mèche et une flamme.
television|une|télévision|maison|On y regarde les informations et les films.
telephone|un|téléphone|maison|Il sonne, on décroche et on dit « allô ».
radio|une|radio|maison|On y écoute la musique et les nouvelles.
key|une|clé|maison|Elle ouvre la serrure.
alarm-clock|un|réveil|maison|Il sonne le matin.
broom|un|balai|maison|On s'en sert pour nettoyer par terre.
bucket|un|seau|maison|On le remplit d'eau pour laver le sol.
wastebasket|une|poubelle|maison|On y jette les déchets.
basket|un|panier|maison|On le prend pour aller au marché.
toothbrush|une|brosse à dents|maison|On s'en sert matin et soir, dans la bouche.
sponge|une|éponge|maison|Elle absorbe l'eau, on fait la vaisselle avec.
roll-of-paper|du|papier toilette|maison|Un rouleau blanc, dans la salle de bain.
potted-plant|une|plante|maison|Elle vit dans un pot et il faut l'arroser.
framed-picture|un|tableau|maison|On l'accroche au mur pour décorer.
teddy-bear|un|ours en peluche|maison|L'enfant dort avec.
kitchen-knife|un|couteau|cuisine|Il coupe la viande et le pain.
spoon|une|cuillère|cuisine|On mange la soupe avec.
fork-and-knife|des|couverts|cuisine|On les met de chaque côté de l'assiette.
cooking|une|poêle|cuisine|On y fait cuire un œuf au plat.
teapot|une|théière|cuisine|On y laisse infuser le thé.
jar|un|bocal|cuisine|Pot en verre avec un couvercle, pour les conserves.
scissors|des|ciseaux|bureau|On coupe du papier ou du tissu avec.
pencil|un|crayon|bureau|On écrit avec, et on peut gommer.
pen|un|stylo|bureau|On signe avec, à l'encre.
open-book|un|livre|bureau|Il a des pages, on le lit.
newspaper|un|journal|bureau|On y lit les nouvelles du jour.
envelope|une|enveloppe|bureau|On y glisse la lettre et on colle un timbre.
laptop|un|ordinateur|bureau|Il a un écran et un clavier.
straight-ruler|une|règle|bureau|On trace des traits droits avec.
paperclip|un|trombone|bureau|Petit fil de métal qui tient les feuilles ensemble.
spiral-calendar|un|calendrier|bureau|On y voit les jours et les mois.
postbox|une|boîte aux lettres|bureau|Le facteur y passe chaque jour.
printer|une|imprimante|bureau|Elle met sur papier ce qui est à l'écran.
guitar|une|guitare|musique|Six cordes, on en joue autour du feu.
violin|un|violon|musique|On en joue avec un archet, sous le menton.
trumpet|une|trompette|musique|On souffle dedans, elle est dorée.
drum|un|tambour|musique|On tape dessus avec des baguettes.
musical-keyboard|un|piano|musique|Il a des touches noires et blanches.
accordion|un|accordéon|musique|Instrument des bals musette.
flute|une|flûte|musique|Instrument fin dans lequel on souffle doucement.
sun|le|soleil|nature|Il brille et nous réchauffe.
crescent-moon|la|lune|nature|On la voit dans le ciel la nuit.
star|une|étoile|nature|Elle brille la nuit dans le ciel.
cloud|un|nuage|nature|Blanc ou gris, il flotte dans le ciel.
rainbow|un|arc-en-ciel|nature|Il a sept couleurs, après la pluie.
high-voltage|un|éclair|nature|Lumière soudaine pendant l'orage.
snowman|un|bonhomme de neige|nature|Les enfants le font en hiver, avec une carotte pour le nez.
fire|un|feu|nature|Il brûle dans la cheminée.
snow-capped-mountain|une|montagne|nature|On y fait du ski et des randonnées.
deciduous-tree|un|arbre|nature|Il a un tronc, des branches et des feuilles.
evergreen-tree|un|sapin|nature|On le décore à Noël.
palm-tree|un|palmier|nature|Il pousse au bord des plages chaudes.
cactus|un|cactus|nature|Plante du désert, qui pique.
rose|une|rose|fleur|Fleur des amoureux, avec des épines.
tulip|une|tulipe|fleur|Fleur du printemps, célèbre en Hollande.
sunflower|un|tournesol|fleur|Grande fleur jaune qui suit le soleil.
bouquet|un|bouquet|fleur|Plusieurs fleurs ensemble, à offrir.
four-leaf-clover|un|trèfle|fleur|S'il a quatre feuilles, il porte bonheur.
house|une|maison|lieu|On y habite, elle a un toit et une porte.
church|une|église|lieu|Elle a un clocher et des cloches.
castle|un|château|lieu|Les rois y vivaient, avec des tours.
hospital|un|hôpital|lieu|On y soigne les malades.
school|une|école|lieu|Les enfants y apprennent à lire.
fountain|une|fontaine|lieu|L'eau y jaillit, au milieu de la place.
tent|une|tente|lieu|On y dort au camping.
soccer-ball|un|ballon|loisir|On tape dedans pour marquer un but.
tennis|une|raquette|loisir|On frappe la balle avec.
skis|des|skis|loisir|On les chausse pour glisser sur la neige.
fishing-pole|une|canne à pêche|loisir|On attend au bord de l'eau que ça morde.
kite|un|cerf-volant|loisir|Il vole au bout d'un fil quand il y a du vent.
balloon|un|ballon de baudruche|loisir|On le gonfle pour les fêtes.
camera|un|appareil photo|loisir|On s'en sert pour garder des souvenirs en images.
game-die|un|dé|loisir|Petit cube avec des points, pour jouer.
puzzle-piece|un|puzzle|loisir|Jeu dont on assemble les morceaux.
wrapped-gift|un|cadeau|loisir|Emballé avec un ruban, on l'offre.
yarn|une|pelote de laine|loisir|On s'en sert pour tricoter.
sewing-needle|une|aiguille|loisir|Fine et pointue, on y passe le fil pour coudre.
artist-palette|une|palette|loisir|Le peintre y mélange ses couleurs.
trophy|une|coupe|loisir|Le champion la soulève quand il gagne.
eye|un|œil|corps|Il permet de voir.
ear|une|oreille|corps|Elle permet d'entendre.
nose|un|nez|corps|Il permet de sentir.
mouth|une|bouche|corps|On parle et on mange avec.
tooth|une|dent|corps|Blanche et dure, on la brosse matin et soir.
foot|un|pied|corps|On marche dessus, il a cinq orteils.
leg|une|jambe|corps|Entre la hanche et le pied.
red-heart|un|cœur|corps|Il bat dans la poitrine.
pill|un|médicament|santé|Le docteur le prescrit, on l'avale avec de l'eau.
thermometer|un|thermomètre|santé|Il indique la température.
syringe|une|seringue|santé|L'infirmière s'en sert pour faire une piqûre.
adhesive-bandage|un|pansement|santé|On le colle sur une petite blessure.
crutch|une|béquille|santé|Elle aide à marcher quand on s'est cassé la jambe.
euro-banknote|un|billet|achats|De l'argent en papier, de dix ou vingt euros.
credit-card|une|carte bancaire|achats|On la met dans la machine et on tape son code.
shopping-cart|un|chariot|achats|On le pousse au supermarché.
receipt|un|ticket de caisse|achats|On le reçoit après avoir payé.
`;

// image | verbe | complément pour la phrase de réussite
const ACTIONS = `
person-swimming|nager|Elle nage dans la piscine.
person-running|courir|Il court vite.
person-walking|marcher|Il marche dans la rue.
person-biking|faire du vélo|Il fait du vélo.
person-in-bed|dormir|Il dort dans son lit.
person-taking-bath|prendre un bain|Il prend un bain.
woman-dancing|danser|Elle danse.
woman-cook|cuisiner|Elle cuisine.
man-farmer|jardiner|Il jardine.
person-getting-haircut|couper les cheveux|On lui coupe les cheveux.
woman-singer|chanter|Elle chante.
man-artist|peindre|Il peint un tableau.
skier|skier|Il skie sur la neige.
person-surfing|surfer|Il surfe sur la vague.
person-rowing-boat|ramer|Il rame dans la barque.
person-climbing|grimper|Il grimpe.
person-juggling|jongler|Il jongle.
person-lifting-weights|soulever des poids|Il soulève des poids.
person-kneeling|se mettre à genoux|Il se met à genoux.
woman-teacher|enseigner|Elle enseigne à l'école.
person-raising-hand|lever la main|Il lève la main.
person-shrugging|hausser les épaules|Il hausse les épaules.
person-in-lotus-position|méditer|Il médite.
horse-racing|monter à cheval|Il monte à cheval.
snowboarder|faire du surf des neiges|Il descend la piste.
writing-hand|écrire|Elle écrit une lettre.
clapping-hands|applaudir|On applaudit.
handshake|serrer la main|On se serre la main.
crying-face|pleurer|Il pleure.
face-with-tears-of-joy|rire|Il rit aux larmes.
sneezing-face|éternuer|Il éternue. À vos souhaits !
yawning-face|bâiller|Il bâille.
zipper-mouth-face|se taire|Il se tait.
face-blowing-a-kiss|envoyer un baiser|Il envoie un baiser.
`;

// phrase avec ___ | bonne réponse | autres choix
const PHRASES = `
Le matin, je bois un bol de ___.|café|sable|bois
J'ouvre la porte avec une ___.|clé|cuillère|fleur
Quand il pleut, je prends mon ___.|parapluie|oreiller|gâteau
Je me brosse les ___ après le repas.|dents|chaises|murs
À la boulangerie, j'achète du ___.|pain|savon|bois
Je lis le ___ pour avoir les nouvelles.|journal|fromage|balai
La nuit, je dors dans mon ___.|lit|four|panier
Pour voir de près, je mets mes ___.|lunettes|gants|bottes
Le facteur apporte le ___.|courrier|jardin|dîner
En hiver, il fait ___.|froid|chaud|mou
En été, il fait souvent ___.|chaud|dur|froid
Je coupe la viande avec un ___.|couteau|crayon|peigne
Je mange la soupe avec une ___.|cuillère|clé|règle
Je me lave les mains avec du ___.|savon|sel|beurre
Le chat boit du ___.|lait|vin|thé
La poule pond des ___.|œufs|pommes|clous
Les abeilles font du ___.|miel|pain|vin
Pour écrire, je prends un ___.|stylo|marteau|verre
Je mets une lettre dans une ___.|enveloppe|bouteille|chaussure
Au restaurant, le serveur apporte le ___.|menu|tapis|lit
Je paie avec ma ___ bancaire.|carte|robe|porte
Le train arrive à la ___.|gare|plage|cave
L'avion atterrit à l'___.|aéroport|église|école
Quand je suis malade, je vais chez le ___.|médecin|boucher|coiffeur
J'achète mes médicaments à la ___.|pharmacie|piscine|gare
Pour avoir les cheveux courts, je vais chez le ___.|coiffeur|dentiste|boulanger
Le ___ soigne les dents.|dentiste|jardinier|facteur
J'achète de la viande chez le ___.|boucher|coiffeur|libraire
Les enfants apprennent à lire à l'___.|école|hôpital|usine
J'arrose les ___ du jardin.|fleurs|murs|livres
Je mets la table avant de ___.|manger|dormir|partir
Je mets les verres sales dans l'___.|évier|armoire|escalier
Je range les vêtements dans l'___.|armoire|évier|assiette
Le lait se garde au ___.|réfrigérateur|grenier|garage
Je fais cuire le gâteau au ___.|four|jardin|salon
Pour planter un clou, il faut un ___.|marteau|coussin|citron
Au feu rouge, on ___.|s'arrête|chante|accélère
Au passage piéton, je traverse la ___.|rue|maison|table
Je monte au premier étage par l'___.|escalier|évier|armoire
Quand le téléphone sonne, je ___.|réponds|dors|nage
Le soir, j'allume la ___.|lampe|pomme|chaise
Quand j'ai soif, je bois de l'___.|eau|huile|herbe
Quand j'ai faim, je ___.|mange|lis|peins
Quand j'ai sommeil, je me ___.|couche|peigne|maquille
On souffle les bougies le jour de l'___.|anniversaire|élection|orage
À Noël, on décore le ___.|sapin|vélo|frigo
À Pâques, on cherche des œufs en ___.|chocolat|laine|papier
Le muguet s'offre le premier ___.|mai|août|janvier
Après lundi, il y a ___.|mardi|jeudi|dimanche
Après vendredi, il y a ___.|samedi|lundi|mercredi
Une semaine a sept ___.|jours|mois|heures
Une année a douze ___.|mois|jours|minutes
Le ciel est ___ quand il fait beau.|bleu|vert|rose
L'herbe est ___.|verte|bleue|rouge
La neige est ___.|blanche|noire|orange
Le citron est ___.|jaune|bleu|noir
Le sucre est doux, le citron est ___.|acide|salé|mou
L'escargot est lent, le lièvre est ___.|rapide|lourd|vert
La plume est légère, la pierre est ___.|lourde|fine|douce
Le jour il fait clair, la nuit il fait ___.|noir|chaud|jaune
J'écoute de la ___ à la radio.|musique|peinture|cuisine
Je regarde un film au ___.|cinéma|marché|bureau
Le dimanche, je téléphone à ma ___.|famille|voiture|fenêtre
Je mets du beurre sur ma ___.|tartine|chemise|chaise
Je mets un ___ quand il fait froid.|manteau|maillot|short
Avant de sortir, je mets mes ___.|chaussures|assiettes|coussins
Je mets du sel dans l'eau des ___.|pâtes|fleurs|poissons
On nage dans la ___.|piscine|cuisine|forêt
On ramasse des coquillages à la ___.|plage|montagne|gare
On fait du ski à la ___.|montagne|mer|cave
Le jardinier tond la ___.|pelouse|barbe|soupe
Le pêcheur attrape un ___.|poisson|oiseau|chien
Le chien a remué la ___.|queue|soupe|porte
L'oiseau fait son ___ dans l'arbre.|nid|lit|repas
La vache mange de l'___.|herbe|encre|argent
Le boulanger fait cuire le ___.|pain|bois|journal
Je prends une photo avec mon ___.|téléphone|peigne|panier
Je regarde l'heure sur ma ___.|montre|bague|manche
Je repasse ma ___.|chemise|salade|lampe
Je fais mes courses au ___.|marché|musée|grenier
Je mets les courses dans mon ___.|panier|lit|verre
Le soleil se couche le ___.|soir|matin|midi
On prend le petit déjeuner le ___.|matin|soir|minuit
On dit « bonne nuit » avant de ___.|dormir|courir|manger
On dit « merci » quand on reçoit un ___.|cadeau|orage|mur
Je ferme les ___ quand il y a du vent.|fenêtres|livres|pommes
Je mets la poubelle ___ le soir.|dehors|au lit|au four
Il ne faut pas oublier d'éteindre la ___.|lumière|neige|fleur
Je me regarde dans le ___.|miroir|tiroir|couloir
Je couds avec du fil et une ___.|aiguille|assiette|échelle
Je bois mon thé dans une ___.|tasse|poche|boîte
J'ai mal à la ___, je prends un cachet.|tête|table|robe
Il y a de la mousse sur la ___.|bière|clé|route
Je mets une bûche dans la ___.|cheminée|baignoire|valise
Je fais ma ___ avant de partir en voyage.|valise|soupe|barbe
Le bébé dort dans son ___.|berceau|panier|placard
Les ___ tombent des arbres en automne.|feuilles|étoiles|gouttes
Le coq chante le ___.|matin|soir|dimanche
Pour appeler les pompiers, je fais le ___.|18|36|100
Pour appeler le SAMU, je fais le ___.|15|50|4
`;

// deux images qui vont ensemble | explication
const PAIRES = `
key|door|La clé ouvre la porte.
cloud-with-rain|umbrella|Quand il pleut, on ouvre le parapluie.
dog|bone|Le chien ronge un os.
rabbit|carrot|Le lapin mange la carotte.
monkey|banana|Le singe mange la banane.
honeybee|honey-pot|L'abeille fait le miel.
cow|glass-of-milk|La vache donne le lait.
rooster|egg|Le coq et l'œuf viennent du poulailler.
mouse|cheese-wedge|La souris aime le fromage.
spider|spider-web|L'araignée tisse sa toile.
eye|glasses|Les lunettes aident les yeux.
foot|socks|On met la chaussette au pied.
tooth|toothbrush|On se brosse les dents.
wrench|nut-and-bolt|La clé plate serre le boulon.
sewing-needle|thread|On passe le fil dans l'aiguille.
envelope|postbox|On met la lettre dans la boîte aux lettres.
grapes|wine-glass|On fait le vin avec le raisin.
baguette-bread|butter|On étale le beurre sur le pain.
fire|fire-engine|Les pompiers éteignent le feu.
hospital|ambulance|L'ambulance va à l'hôpital.
locomotive|railway-track|Le train roule sur les rails.
fish|fishing-pole|On pêche le poisson.
snowflake|skis|On skie sur la neige.
soccer-ball|goal-net|On envoie le ballon dans le but.
christmas-tree|wrapped-gift|Les cadeaux sont sous le sapin de Noël.
birthday-cake|candle|On met des bougies sur le gâteau.
crown|castle|Le roi vit au château.
tractor|sheaf-of-rice|Le tracteur récolte le blé.
airplane|luggage|On prend sa valise pour l'avion.
artist-palette|paintbrush|On peint avec un pinceau et une palette.
shopping-cart|receipt|Après les courses, on a un ticket.
bathtub|sponge|On se lave avec une éponge.
broom|bucket|Le balai et le seau servent au ménage.
pill|thermometer|Quand on est malade, on prend sa température.
teapot|teacup-without-handle|On verse le thé dans la tasse.
school|backpack|On prend son sac pour l'école.
beach-with-umbrella|bikini|On met son maillot à la plage.
lipstick|mouth|On met du rouge sur les lèvres.
ear|headphone|Le casque se met sur les oreilles.
ring|wedding|On échange les bagues au mariage.
tomato|spaghetti|On met de la sauce tomate sur les pâtes.
pencil|memo|On écrit sur le papier avec un crayon.
tent|camping|On plante la tente au camping.
`;

// titre | étapes dans le bon ordre
const ORDRES = `
Faire un café|Mettre l'eau et le café|Allumer la cafetière|Verser dans la tasse|Boire le café
Se laver les mains|Ouvrir le robinet|Mettre du savon|Rincer|Essuyer
Envoyer une lettre|Écrire la lettre|La mettre dans l'enveloppe|Coller le timbre|Poster la lettre
Se coucher|Se déshabiller|Mettre son pyjama|Se mettre au lit|Éteindre la lumière
Se lever|Le réveil sonne|Sortir du lit|S'habiller|Partir
Cuire des pâtes|Faire bouillir l'eau|Mettre les pâtes|Égoutter|Servir
Prendre le train|Acheter le billet|Aller sur le quai|Monter dans le train|S'asseoir
Aller au marché|Faire la liste|Prendre le panier|Acheter les légumes|Rentrer à la maison
Fêter un anniversaire|Allumer les bougies|Chanter|Souffler les bougies|Couper le gâteau
Planter une fleur|Creuser un trou|Mettre la fleur|Remettre la terre|Arroser
Laver le linge|Remplir la machine|Lancer le lavage|Étendre le linge|Repasser
Faire une omelette|Casser les œufs|Battre les œufs|Les cuire à la poêle|Manger l'omelette
Prendre une douche|Se déshabiller|Se savonner|Se rincer|Se sécher
Aller au restaurant|Lire le menu|Commander|Manger|Payer
Téléphoner|Prendre le téléphone|Composer le numéro|Parler|Raccrocher
Partir en voyage|Faire la valise|Fermer la maison|Aller à la gare|Monter dans le train
Mettre ses chaussures|Mettre les chaussettes|Enfiler les chaussures|Faire les lacets|Sortir
Aller chez le médecin|Prendre rendez-vous|S'asseoir en salle d'attente|Voir le médecin|Aller à la pharmacie
Faire la vaisselle|Remplir l'évier|Laver les assiettes|Les essuyer|Les ranger
Faire une salade|Laver la salade|La couper|Ajouter la sauce|Mélanger
Une journée|Le petit déjeuner|Le déjeuner|Le goûter|Le dîner
Les moments du jour|Le matin|Le midi|L'après-midi|Le soir
Les saisons de l'année|Le printemps|L'été|L'automne|L'hiver
La vie|Le bébé|L'enfant|L'adulte|La personne âgée
La semaine|Lundi|Mercredi|Vendredi|Dimanche
Les fêtes de l'année|Le jour de l'An|Pâques|Le 14 juillet|Noël
Le blé et le pain|Semer le blé|Récolter le blé|Faire la farine|Cuire le pain
La poule|L'œuf est pondu|L'œuf éclot|Le poussin grandit|C'est une poule
Le papillon|L'œuf|La chenille|Le cocon|Le papillon
Du plus petit au plus grand|La fourmi|La souris|Le chien|L'éléphant
Du plus léger au plus lourd|Une plume|Une pomme|Une chaise|Une voiture
Du plus lent au plus rapide|L'escargot|Le marcheur|Le vélo|L'avion
Aller au cinéma|Choisir le film|Acheter la place|S'asseoir|Regarder le film
Faire du feu|Mettre le papier|Ajouter le bois|Allumer|Se réchauffer
Tricoter une écharpe|Acheter la laine|Monter les mailles|Tricoter|Porter l'écharpe
Offrir un cadeau|Choisir le cadeau|L'emballer|Le donner|L'ouvrir
`;

// Familles pour « L'intrus » : nom au pluriel | images. Le niveau 3 oppose des familles proches.
const FAMILLES = `
des fruits|red-apple,banana,strawberry,cherries,grapes,pear,peach,lemon,tangerine,pineapple,watermelon,melon,kiwi-fruit
des légumes|carrot,potato,onion,garlic,cucumber,broccoli,leafy-green,pea-pod,bell-pepper
des oiseaux|rooster,duck,owl,swan,peacock,parrot,eagle,penguin
des insectes|butterfly,honeybee,lady-beetle,ant
des animaux de la mer|dolphin,whale,shark,crab,octopus,fish
des animaux à quatre pattes|dog,cat,rabbit,horse,cow,pig,ewe,goat,donkey,lion,tiger,elephant,giraffe,zebra,camel
des vêtements|t-shirt,jeans,dress,coat,scarf,gloves,socks,shorts
des véhicules|automobile,bus,bicycle,motorcycle,locomotive,airplane,helicopter,tractor
des outils|hammer,carpentry-saw,screwdriver,wrench,axe
des instruments de musique|guitar,violin,trumpet,drum,musical-keyboard,accordion,flute
des fleurs|rose,tulip,sunflower
des parties du corps|eye,ear,nose,mouth,tooth,foot,leg
des meubles|chair,bed,couch-and-lamp
des boissons|hot-beverage,glass-of-milk,wine-glass,beer-mug
des couverts|kitchen-knife,spoon,fork-and-knife
`;
const PROCHES = [[0,1],[2,3],[2,5],[3,5],[4,5],[4,2]];

// Mots trop proches : jamais proposés ensemble dans un même choix.
const CONFUSIONS = `
deciduous-tree|evergreen-tree|palm-tree
soccer-ball|balloon
key|wrench
mans-shoe|womans-boot|high-heeled-shoe
fork-and-knife|kitchen-knife|spoon
bear|teddy-bear
fish|shark|dolphin|whale
bathtub|shower
bouquet|rose|tulip|sunflower
jeans|shorts
foot|leg
bell-pepper|hot-pepper
pen|pencil
`;
// Associations possibles mais non voulues dans « Ce qui va ensemble » : jamais proposées comme leurre.
const EVITER = `
christmas-tree|candle
birthday-cake|wrapped-gift
fire|candle
hospital|thermometer
school|memo
cow|sheaf-of-rice
rooster|sheaf-of-rice
foot|goal-net
teapot|honey-pot|glass-of-milk|butter
airplane|bikini
beach-with-umbrella|luggage|fishing-pole
envelope|memo
artist-palette|memo
shopping-cart|butter|cheese-wedge|carrot|banana|egg|glass-of-milk|spaghetti|honey-pot|wine-glass
crown|wedding
tent|fishing-pole|backpack|luggage
bouquet|wedding
`;

const lignes = t => t.trim().split('\n').map(l => l.split('|'));
const BASE = {
  mots: lignes(MOTS).map(([img, art, mot, cat, ind]) => ({ img, art, mot, cat, ind, nom: art + (art.endsWith("'") ? '' : ' ') + mot })),
  actions: lignes(ACTIONS).map(([img, mot, fin]) => ({ img, mot, fin })),
  phrases: lignes(PHRASES).map(([txt, ...choix]) => ({ txt, choix })),
  paires: lignes(PAIRES).map(([a, b, fin]) => ({ a, b, fin })),
  ordres: lignes(ORDRES).map(([titre, ...etapes]) => ({ titre, etapes })),
  familles: lignes(FAMILLES).map(([nom, l]) => ({ nom, imgs: l.split(',') })),
  proches: PROCHES,
  confusions: lignes(CONFUSIONS),
  eviter: Object.fromEntries(lignes(EVITER).map(([a, ...b]) => [a, b])),
};
