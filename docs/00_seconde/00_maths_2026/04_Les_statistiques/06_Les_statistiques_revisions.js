// Petite fonction utilitaire : la bonne réponse est toujours construite à partir de "good",
// ce qui garantit qu'elle figure bien dans la liste des options (elles sont mélangées ensuite).
const Q = (q, good, bads, expl) => ({ q: q, options: [good, ...bads], correct: good, expl: expl });

// Rappels de données utilisés dans plusieurs énoncés
const TRANSPORT = "Dans une enquête auprès de 250 élèves sur leur mode de transport et leur régime : 90 prennent le bus et sont demi-pensionnaires (D), 30 prennent le bus et sont externes, 20 viennent en voiture et sont D, 50 en voiture et externes, 25 à vélo ou à pied et D, 35 à vélo ou à pied et externes. Il y a donc 120 élèves en bus, 135 demi-pensionnaires et 115 externes.";
const TRAJET = "Les temps de trajet de 100 élèves sont regroupés en classes d'amplitude 10 minutes : [0 ; 10[ : 12 élèves, [10 ; 20[ : 28, [20 ; 30[ : 35, [30 ; 40[ : 17, [40 ; 50[ : 8.";
const COLIS = "On a pesé 50 colis, regroupés en classes de masse (en kg) : [0 ; 5[ : 4 colis, [5 ; 10[ : 11, [10 ; 15[ : 18, [15 ; 20[ : 12, [20 ; 25[ : 5.";

const questionsData = [

    // =====================================================
    // --- VOCABULAIRE ---
    // =====================================================
    Q("En statistique, une population est :",
      "l'ensemble des individus étudiés, d'effectif total \\( N \\)",
      ["l'ensemble des valeurs possibles d'un caractère", "uniquement un ensemble de personnes", "la liste des fréquences"],
      "Définition n°1 : une population est l'ensemble des individus étudiés. Ce n'est pas forcément un groupe de personnes (ce peuvent être des pays, des plantes, des colis…)."),

    Q("Que désignent les modalités d'un caractère ?",
      "Les valeurs possibles de ce caractère",
      ["Les individus de la population", "Les effectifs de chaque valeur", "Les fréquences de chaque valeur"],
      "Le caractère (ou variable) est la propriété observée ; ses valeurs possibles sont les modalités."),

    Q("Les groupes sanguins (A, B, AB, O) des élèves d'un lycée constituent un caractère :",
      "qualitatif nominal",
      ["qualitatif ordinal", "quantitatif discret", "quantitatif continu"],
      "Les modalités ne sont pas des nombres et on ne peut pas les ranger de façon naturelle : c'est un caractère qualitatif nominal."),

    Q("La mention obtenue au baccalauréat (passable, assez bien, bien, très bien) est un caractère :",
      "qualitatif ordinal",
      ["qualitatif nominal", "quantitatif discret", "quantitatif continu"],
      "Les modalités ne sont pas des nombres, mais on peut les ranger du moins bon au meilleur : qualitatif ordinal."),

    Q("Le nombre de frères et sœurs de chaque élève d'une classe est un caractère :",
      "quantitatif discret",
      ["quantitatif continu", "qualitatif ordinal", "qualitatif nominal"],
      "Les modalités sont des nombres, et ce sont des valeurs isolées (0, 1, 2, 3…) : quantitatif discret."),

    Q("La durée (en minutes) du trajet domicile-lycée est un caractère :",
      "quantitatif continu",
      ["quantitatif discret", "qualitatif ordinal", "qualitatif nominal"],
      "Une durée peut prendre toutes les valeurs d'un intervalle : quantitatif continu (souvent regroupé en classes)."),

    Q("Dans une classe de 32 élèves, 8 sont externes. Quelle est la fréquence des externes ?",
      "\\( 0{,}25 \\), soit 25 %",
      ["\\( 0{,}8 \\), soit 80 %", "\\( 4 \\), soit 400 %", "\\( 0{,}33 \\), soit 33 %"],
      "f = 8 / 32 = 0,25 = 25 %."),

    Q("Quelles propriétés vérifient toujours les fréquences \\( f_i \\) d'une série ?",
      "\\( 0 \\leq f_i \\leq 1 \\) et la somme des fréquences vaut 1",
      ["\\( f_i \\geq 1 \\) et la somme des fréquences vaut \\( N \\)", "\\( 0 \\leq f_i \\leq 1 \\) et la somme des fréquences vaut \\( N \\)", "\\( f_i \\) est toujours un entier"],
      "Une fréquence est un effectif divisé par N : elle est entre 0 et 1, et les fréquences de toutes les modalités s'additionnent pour faire 1."),

    Q("En statistique, quelle est la question essentielle à se poser devant un pourcentage ?",
      "« Pourcentage de quoi ? », c'est-à-dire quel est l'ensemble de référence",
      ["« Pourcentage de combien d'individus au total ? »", "« Le pourcentage est-il supérieur à 50 % ? »", "« Le pourcentage est-il arrondi ? »"],
      "Remarque n°1 : un pourcentage n'a de sens que par rapport à son ensemble de référence."),

    // =====================================================
    // --- MOYENNE, MÉDIANE, QUARTILES ---
    // =====================================================
    Q("Pour une série de \\( N \\) valeurs rangées par ordre croissant avec \\( N \\) impair, la médiane est :",
      "la valeur de rang \\( \\dfrac{N+1}{2} \\)",
      ["la valeur de rang \\( \\dfrac{N}{2} \\)", "la moyenne de toutes les valeurs", "la valeur de rang \\( N - 1 \\)"],
      "Définition n°2 : si N est impair, la médiane est la valeur centrale, de rang (N+1)/2. Si N est pair, c'est la moyenne des valeurs de rang N/2 et N/2 + 1."),

    Q("Pour une série de \\( N \\) valeurs avec \\( N \\) pair, la médiane est :",
      "la moyenne des valeurs de rang \\( \\dfrac{N}{2} \\) et \\( \\dfrac{N}{2} + 1 \\)",
      ["la valeur de rang \\( \\dfrac{N+1}{2} \\)", "la valeur de rang \\( \\dfrac{N}{2} \\) uniquement", "la moyenne de la plus petite et de la plus grande valeur"],
      "Avec un nombre pair de valeurs, il n'y a pas de valeur centrale : on prend le milieu des deux valeurs centrales."),

    Q("Le premier quartile \\( Q_1 \\) d'une série de \\( N \\) valeurs est :",
      "la valeur de rang \\( \\left\\lceil \\dfrac{N}{4} \\right\\rceil \\)",
      ["la valeur de rang \\( \\dfrac{N}{4} \\) arrondi à l'entier inférieur", "la moyenne des \\( \\dfrac{N}{4} \\) plus petites valeurs", "la valeur de rang \\( \\dfrac{N}{2} \\)"],
      "Définition n°2 : Q₁ est la valeur de rang ⌈N/4⌉ (le plus petit entier supérieur ou égal à N/4). Ainsi au moins 25 % des valeurs lui sont inférieures ou égales."),

    Q("Pour une série de 25 valeurs, quels sont les rangs de \\( Q_1 \\) et de \\( Q_3 \\) ?",
      "Rang 7 pour \\( Q_1 \\) et rang 19 pour \\( Q_3 \\)",
      ["Rang 6 pour \\( Q_1 \\) et rang 18 pour \\( Q_3 \\)", "Rang 6,25 pour \\( Q_1 \\) et rang 18,75 pour \\( Q_3 \\)", "Rang 8 pour \\( Q_1 \\) et rang 20 pour \\( Q_3 \\)"],
      "25/4 = 6,25 donc rang 7 (on arrondit à l'entier supérieur) ; 3×25/4 = 18,75 donc rang 19."),

    Q("Pour une série de 20 valeurs, quels sont les rangs de \\( Q_1 \\) et de \\( Q_3 \\) ?",
      "Rang 5 pour \\( Q_1 \\) et rang 15 pour \\( Q_3 \\)",
      ["Rang 6 pour \\( Q_1 \\) et rang 16 pour \\( Q_3 \\)", "Rang 4 pour \\( Q_1 \\) et rang 14 pour \\( Q_3 \\)", "Rang 5 pour \\( Q_1 \\) et rang 16 pour \\( Q_3 \\)"],
      "20/4 = 5 est déjà un entier : rang 5. 3×20/4 = 15 : rang 15."),

    Q("Comment calcule-t-on l'étendue et l'écart interquartile d'une série ?",
      "Étendue = maximum − minimum ; écart interquartile = \\( Q_3 - Q_1 \\)",
      ["Étendue = \\( Q_3 - Q_1 \\) ; écart interquartile = maximum − minimum", "Étendue = maximum + minimum ; écart interquartile = \\( Q_1 + Q_3 \\)", "Étendue = médiane − moyenne ; écart interquartile = \\( Q_3 \\)"],
      "L'étendue mesure la dispersion de toute la série ; l'écart interquartile celle de la moitié centrale. Ce dernier est toujours inférieur ou égal à l'étendue."),

    Q("Notes sur 20 de 25 élèves : 6 (2 élèves), 8 (3), 10 (5), 12 (7), 14 (5), 16 (3). Quelle est la médiane ?",
      "\\( 12 \\)",
      ["\\( 11{,}52 \\)", "\\( 10 \\)", "\\( 13 \\)"],
      "N = 25 est impair : rang 13. Les effectifs cumulés sont 2, 5, 10, 17… la 13ᵉ valeur est 12. (11,52 est la moyenne.)"),

    Q("Notes sur 20 de 25 élèves : 6 (2 élèves), 8 (3), 10 (5), 12 (7), 14 (5), 16 (3). Quels sont \\( Q_1 \\) et \\( Q_3 \\) ?",
      "\\( Q_1 = 10 \\) et \\( Q_3 = 14 \\)",
      ["\\( Q_1 = 8 \\) et \\( Q_3 = 16 \\)", "\\( Q_1 = 10 \\) et \\( Q_3 = 12 \\)", "\\( Q_1 = 6{,}25 \\) et \\( Q_3 = 18{,}75 \\)"],
      "Q₁ est la 7ᵉ valeur (cumul : 2, 5, 10) soit 10. Q₃ est la 19ᵉ valeur (cumul : …, 17, 22) soit 14. L'écart interquartile vaut 4."),

    Q("Notes sur 20 de 25 élèves : 6 (2 élèves), 8 (3), 10 (5), 12 (7), 14 (5), 16 (3). Quelle est la moyenne ?",
      "\\( 11{,}52 \\)",
      ["\\( 11 \\)", "\\( 12 \\)", "\\( 12{,}5 \\)"],
      "(6×2 + 8×3 + 10×5 + 12×7 + 14×5 + 16×3) / 25 = 288 / 25 = 11,52."),

    Q("Une moyenne se calcule à partir des effectifs avec la formule :",
      "\\( \\bar{x} = \\dfrac{n_1 x_1 + n_2 x_2 + \\dots + n_p x_p}{N} \\)",
      ["\\( \\bar{x} = \\dfrac{x_1 + x_2 + \\dots + x_p}{N} \\)", "\\( \\bar{x} = \\dfrac{n_1 + n_2 + \\dots + n_p}{p} \\)", "\\( \\bar{x} = n_1 x_1 \\times n_2 x_2 \\times \\dots \\)"],
      "Chaque valeur xᵢ doit être comptée nᵢ fois, puis on divise par l'effectif total N. C'est aussi f₁x₁ + … + fₚxₚ."),

    Q("20 élèves ont lu le nombre de livres suivant pendant l'été : 0 (3 élèves), 1 (4), 2 (5), 3 (4), 4 (3), 5 (1). Quelle est la moyenne ?",
      "\\( 2{,}15 \\)",
      ["\\( 2 \\)", "\\( 2{,}5 \\)", "\\( 43 \\)"],
      "(0×3 + 1×4 + 2×5 + 3×4 + 4×3 + 5×1) / 20 = 43 / 20 = 2,15."),

    Q("20 élèves ont lu : 0 livre (3 élèves), 1 (4), 2 (5), 3 (4), 4 (3), 5 (1). Quels sont la médiane et les quartiles ?",
      "\\( Me = 2 \\), \\( Q_1 = 1 \\), \\( Q_3 = 3 \\)",
      ["\\( Me = 2{,}5 \\), \\( Q_1 = 1 \\), \\( Q_3 = 3 \\)", "\\( Me = 2 \\), \\( Q_1 = 2 \\), \\( Q_3 = 4 \\)", "\\( Me = 2{,}15 \\), \\( Q_1 = 1 \\), \\( Q_3 = 3 \\)"],
      "Cumuls : 3, 7, 12, 16, 19, 20. La médiane est la moyenne des 10ᵉ et 11ᵉ valeurs (2 et 2) soit 2. Q₁ est la 5ᵉ valeur : 1. Q₃ est la 15ᵉ valeur : 3."),

    Q("Pour cette série (20 élèves, livres lus de 0 à 5, avec \\( Q_1 = 1 \\) et \\( Q_3 = 3 \\)), peut-on affirmer qu'« au moins 75 % des élèves ont lu au plus 3 livres » ?",
      "Oui : 16 élèves sur 20 (80 %) ont lu au plus 3 livres",
      ["Non : seulement 60 % des élèves ont lu au plus 3 livres", "Non : il faudrait que 75 % aient lu exactement 3 livres", "Oui : car la moyenne est 2,15"],
      "Q₃ = 3 signifie qu'au moins 75 % des valeurs sont inférieures ou égales à 3. Ici, l'effectif cumulé à 3 livres est 16 sur 20, soit 80 %."),

    // =====================================================
    // --- BOÎTES À MOUSTACHES ---
    // =====================================================
    Q("Dans une boîte à moustaches, la boîte s'étend :",
      "de \\( Q_1 \\) à \\( Q_3 \\), coupée par un trait à la médiane",
      ["du minimum au maximum, coupée par un trait à la moyenne", "de la moyenne à la médiane", "de \\( Q_1 \\) à la médiane"],
      "Définition n°3 : la boîte va de Q₁ à Q₃ et un trait marque la médiane ; les moustaches vont jusqu'au minimum et au maximum."),

    Q("Dans une boîte à moustaches, la longueur de la boîte représente :",
      "l'écart interquartile",
      ["l'étendue", "la moyenne", "l'effectif de la population"],
      "Remarque n°2 : la longueur de la boîte est Q₃ − Q₁. La longueur totale (moustaches comprises) est l'étendue."),

    Q("Que peut-on lire sur une boîte à moustaches ?",
      "Le minimum, \\( Q_1 \\), la médiane, \\( Q_3 \\) et le maximum, mais ni la moyenne ni les effectifs",
      ["La moyenne et l'écart type", "L'effectif de la population et sa moyenne", "Toutes les valeurs de la série"],
      "Remarque n°2 : une boîte à moustaches ne donne pas la moyenne et ne dit rien des effectifs, donc on ne peut pas comparer des tailles de populations avec elle."),

    Q("Dans une boîte à moustaches, quelle proportion approximative des valeurs contient chacune des quatre parties (moustache gauche, moitié gauche de la boîte, moitié droite, moustache droite) ?",
      "Environ 25 % des valeurs",
      ["Environ 50 % des valeurs", "Environ 10 % des valeurs", "Cela dépend de la longueur de chaque partie"],
      "Quartiles et médiane partagent la série en quatre groupes de taille à peu près égale, quelle que soit la longueur des parties dessinées."),

    Q("Quelle représentation est adaptée pour étudier l'évolution d'une grandeur au cours du temps ?",
      "Une courbe",
      ["Un diagramme circulaire", "Un histogramme", "Une boîte à moustaches"],
      "Remarque n°3 : courbe pour une évolution dans le temps, nuage de points pour deux variables quantitatives, histogramme pour un caractère continu regroupé en classes, barres ou circulaire pour des données qualitatives."),

    Q("Quelle représentation est adaptée à un caractère quantitatif continu regroupé en classes ?",
      "Un histogramme",
      ["Un diagramme circulaire", "Un nuage de points", "Un diagramme en barres représentant la moyenne"],
      "Remarque n°3 : l'histogramme convient aux données quantitatives continues regroupées en classes."),

    Q("Quelle représentation est adaptée pour résumer et comparer deux séries quantitatives ?",
      "Des boîtes à moustaches côte à côte sur le même axe",
      ["Un diagramme circulaire", "Une courbe", "Un nuage de points"],
      "Remarque n°3 : les boîtes à moustaches permettent de comparer position et dispersion de plusieurs séries."),

    Q("Les temps de trajet de deux lycées sont représentés par des boîtes à moustaches. Pour L₁ : minimum 5, \\( Q_1 = 15 \\), médiane 25, \\( Q_3 = 40 \\), maximum 60. Quels sont l'étendue et l'écart interquartile de L₁ ?",
      "Étendue 55 ; écart interquartile 25",
      ["Étendue 25 ; écart interquartile 55", "Étendue 60 ; écart interquartile 40", "Étendue 55 ; écart interquartile 15"],
      "Étendue = 60 − 5 = 55 min. Écart interquartile = 40 − 15 = 25 min."),

    Q("Pour le lycée L₂ : minimum 5, \\( Q_1 = 10 \\), médiane 15, \\( Q_3 = 20 \\), maximum 35. Quels sont l'étendue et l'écart interquartile ?",
      "Étendue 30 ; écart interquartile 10",
      ["Étendue 35 ; écart interquartile 20", "Étendue 10 ; écart interquartile 30", "Étendue 30 ; écart interquartile 5"],
      "Étendue = 35 − 5 = 30 min. Écart interquartile = 20 − 10 = 10 min."),

    Q("Dans le lycée L₁ (\\( Q_3 = 40 \\)), quelle proportion minimale des élèves met au moins 40 minutes ?",
      "Au moins 25 %",
      ["Au moins 75 %", "Exactement 40 %", "Au moins 50 %"],
      "Q₃ = 40 signifie qu'au moins 75 % des élèves ont un trajet inférieur ou égal à 40 min, donc au moins 25 % ont un trajet supérieur ou égal à 40 min."),

    Q("Un élève affirme : « Le lycée L₁ a plus d'élèves que le lycée L₂, car sa boîte à moustaches est plus grande. » Que répondre ?",
      "C'est faux : une boîte à moustaches ne renseigne pas sur les effectifs",
      ["C'est vrai : la longueur de la boîte est proportionnelle à l'effectif", "C'est vrai : l'étendue donne le nombre d'élèves", "C'est faux : L₂ a forcément plus d'élèves"],
      "Remarque n°2 : une boîte à moustaches ne dit rien des effectifs. Sa taille mesure la dispersion des temps de trajet, pas le nombre d'élèves."),

    Q("Dans le lycée L₂, la médiane vaut 15 minutes. Vrai ou faux : « Au moins la moitié des élèves de L₂ ont un trajet d'au plus 15 minutes » ?",
      "Vrai, par définition de la médiane",
      ["Faux : seulement 25 % ont un trajet d'au plus 15 minutes", "Faux : il faudrait que la moyenne soit 15", "On ne peut pas savoir"],
      "Au moins 50 % des valeurs sont inférieures ou égales à la médiane."),

    // =====================================================
    // --- PROPORTIONS ---
    // =====================================================
    Q("Soit \\( A \\) une sous-population d'une population \\( E \\). La proportion de \\( A \\) dans \\( E \\) est :",
      "\\( p = \\dfrac{\\mathrm{Card}(A)}{\\mathrm{Card}(E)} \\)",
      ["\\( p = \\dfrac{\\mathrm{Card}(E)}{\\mathrm{Card}(A)} \\)", "\\( p = \\mathrm{Card}(A) - \\mathrm{Card}(E) \\)", "\\( p = \\mathrm{Card}(A) \\times \\mathrm{Card}(E) \\)"],
      "Définition n°4. On a 0 ≤ p ≤ 1, et on retrouve Card(A) = p × Card(E)."),

    Q("Dans une classe de 28 élèves, 7 jouent d'un instrument. Quelle est la proportion de musiciens ?",
      "\\( 0{,}25 \\), soit 25 %",
      ["\\( 4 \\), soit 400 %", "\\( 0{,}75 \\), soit 75 %", "\\( 0{,}2 \\), soit 20 %"],
      "7 / 28 = 1/4 = 0,25."),

    Q("Un lycée compte 1 200 élèves, dont 35 % sont en seconde. Combien y a-t-il d'élèves de seconde ?",
      "\\( 420 \\)",
      ["\\( 35 \\)", "\\( 342 \\)", "\\( 1\\,165 \\)"],
      "Card(A) = p × Card(E) = 0,35 × 1 200 = 420."),

    Q("Dans un groupe, 45 personnes sont des adultes, ce qui représente 60 % du groupe. Combien de personnes compte le groupe ?",
      "\\( 75 \\)",
      ["\\( 27 \\)", "\\( 105 \\)", "\\( 60 \\)"],
      "Card(E) = Card(A) / p = 45 / 0,6 = 75."),

    Q("Dans un lycée, 40 % des élèves sont internes. Parmi les internes, 30 % sont en première. Quelle proportion des élèves du lycée représente les internes de première ?",
      "\\( 12 \\) %",
      ["\\( 70 \\) %", "\\( 34 \\) %", "\\( 10 \\) %"],
      "Pourcentage de pourcentage : 0,40 × 0,30 = 0,12."),

    Q("Un candidat affirme : « 20 % de 30 %, ça fait 50 %. » A-t-il raison ?",
      "Non : les pourcentages de pourcentages se multiplient, 20 % de 30 % font 6 %",
      ["Oui : on additionne les pourcentages", "Non : 20 % de 30 % font 10 %", "Non : 20 % de 30 % font 600 %"],
      "Propriété n°1 : p(A/E) = p(A/B) × p(B/E). Ici 0,2 × 0,3 = 0,06 = 6 %."),

    Q("Dans un lycée de 1 200 élèves, 60 % sont demi-pensionnaires. Parmi eux, 25 % sont en seconde. Quelle proportion des élèves du lycée est à la fois demi-pensionnaire et en seconde ?",
      "\\( 15 \\) %, soit 180 élèves",
      ["\\( 85 \\) %, soit 1 020 élèves", "\\( 35 \\) %, soit 420 élèves", "\\( 25 \\) %, soit 300 élèves"],
      "0,60 × 0,25 = 0,15. Vérification : 60 % de 1 200 = 720 élèves et 25 % de 720 = 180."),

    Q("Que dit la propriété sur le « pourcentage de pourcentage » pour \\( A \\subset B \\subset E \\) ?",
      "\\( p_{A/E} = p_{A/B} \\times p_{B/E} \\)",
      ["\\( p_{A/E} = p_{A/B} + p_{B/E} \\)", "\\( p_{A/E} = p_{A/B} - p_{B/E} \\)", "\\( p_{A/E} = \\dfrac{p_{A/B}}{p_{B/E}} \\)"],
      "Propriété n°1 : Card(A)/Card(E) = Card(A)/Card(B) × Card(B)/Card(E)."),

    // =====================================================
    // --- ÉVOLUTIONS ---
    // =====================================================
    Q("Quelle est la différence entre la variation absolue et la variation relative (taux d'évolution) ?",
      "Variation absolue : \\( V_2 - V_1 \\) ; taux d'évolution : \\( \\dfrac{V_2 - V_1}{V_1} \\)",
      ["Variation absolue : \\( \\dfrac{V_2 - V_1}{V_1} \\) ; taux d'évolution : \\( V_2 - V_1 \\)", "Variation absolue : \\( \\dfrac{V_2}{V_1} \\) ; taux d'évolution : \\( V_2 + V_1 \\)", "Ce sont deux noms pour la même quantité"],
      "Définition n°5. La variation absolue est dans l'unité de la grandeur ; le taux d'évolution est un nombre sans unité."),

    Q("Quel est le lien entre le coefficient multiplicateur \\( CM \\) et le taux d'évolution \\( t \\) ?",
      "\\( CM = 1 + t \\)",
      ["\\( CM = t \\)", "\\( CM = 1 - t \\)", "\\( CM = \\dfrac{1}{t} \\)"],
      "Propriété n°2 : CM = V₂ / V₁ = 1 + t."),

    Q("Un article passe de 80 € à 92 €. Quels sont son coefficient multiplicateur et son taux d'évolution ?",
      "\\( CM = 1{,}15 \\) ; \\( t = +15 \\) %",
      ["\\( CM = 0{,}15 \\) ; \\( t = +15 \\) %", "\\( CM = 1{,}12 \\) ; \\( t = +12 \\) %", "\\( CM = 1{,}15 \\) ; \\( t = +12 \\) %"],
      "CM = 92 / 80 = 1,15. Taux : 12 / 80 = 0,15, soit +15 %."),

    Q("Par quel nombre faut-il multiplier une quantité pour la diminuer de 5 % ?",
      "\\( 0{,}95 \\)",
      ["\\( 0{,}05 \\)", "\\( 1{,}05 \\)", "\\( -0{,}95 \\)"],
      "CM = 1 + t = 1 − 0,05 = 0,95."),

    Q("Quel est le coefficient multiplicateur associé à une hausse de 120 % ?",
      "\\( 2{,}2 \\)",
      ["\\( 1{,}2 \\)", "\\( 0{,}8 \\)", "\\( 120 \\)"],
      "CM = 1 + 1,20 = 2,2."),

    Q("Quel est le taux d'évolution associé à un coefficient multiplicateur de 0,6 ?",
      "Une baisse de 40 %",
      ["Une baisse de 60 %", "Une hausse de 60 %", "Une baisse de 6 %"],
      "t = CM − 1 = 0,6 − 1 = −0,4, soit −40 %."),

    Q("Un article passe de 45 € à 54 €. Quelle est la variation absolue, le coefficient multiplicateur et le taux d'évolution ?",
      "+ 9 € ; \\( CM = 1{,}2 \\) ; \\( t = +20 \\) %",
      ["+ 9 € ; \\( CM = 1{,}09 \\) ; \\( t = +9 \\) %", "+ 9 € ; \\( CM = 1{,}2 \\) ; \\( t = +9 \\) %", "+ 20 € ; \\( CM = 1{,}2 \\) ; \\( t = +20 \\) %"],
      "54 − 45 = 9 ; 54 / 45 = 1,2 ; 9 / 45 = 0,2."),

    Q("La population d'une ville passe de 24 000 à 23 280 habitants. Quel est le taux d'évolution ?",
      "\\( -3 \\) %",
      ["\\( +3 \\) %", "\\( -720 \\) %", "\\( -0{,}3 \\) %"],
      "(23 280 − 24 000) / 24 000 = −720 / 24 000 = −0,03."),

    Q("Après une hausse de 12,5 %, une action vaut 45 €. Quelle était sa valeur avant la hausse ?",
      "\\( 40 \\) €",
      ["\\( 39{,}375 \\) €", "\\( 50{,}625 \\) €", "\\( 45 \\) €"],
      "Méthode n°1 : V₁ = V₂ / CM = 45 / 1,125 = 40 €. Retrancher 12,5 % de 45 € (39,375 €) serait faux : le pourcentage porte sur la valeur initiale."),

    Q("Un article soldé à −20 % coûte 64 €. Quel était son prix initial ?",
      "\\( 80 \\) €",
      ["\\( 76{,}80 \\) €", "\\( 51{,}20 \\) €", "\\( 84 \\) €"],
      "V₁ = 64 / 0,80 = 80 €. Ajouter 20 % de 64 € (soit 76,80 €) est une erreur : les 20 % portent sur le prix initial."),

    Q("Une grandeur subit deux évolutions successives de coefficients multiplicateurs \\( CM_1 \\) puis \\( CM_2 \\). Le coefficient global est :",
      "\\( CM_1 \\times CM_2 \\)",
      ["\\( CM_1 + CM_2 \\)", "\\( \\dfrac{CM_1}{CM_2} \\)", "\\( CM_1 + CM_2 - 1 \\)"],
      "Propriété n°3 : les coefficients se multiplient, les taux ne s'additionnent pas."),

    Q("Un prix subit une hausse de 20 % puis une baisse de 20 %. Que se passe-t-il ?",
      "Le prix baisse globalement de 4 %",
      ["Le prix revient exactement à sa valeur initiale", "Le prix augmente globalement de 4 %", "Le prix baisse globalement de 40 %"],
      "CM = 1,20 × 0,80 = 0,96, soit −4 %. Avec 100 € : 100 → 120 → 96."),

    Q("Un prix augmente de 10 % puis baisse de 10 %. Quel est le taux d'évolution global ?",
      "\\( -1 \\) %",
      ["\\( 0 \\) %", "\\( +1 \\) %", "\\( -10 \\) %"],
      "CM = 1,1 × 0,9 = 0,99, donc t = −1 %."),

    Q("Une boutique propose −20 % sur un article, puis −15 % supplémentaires sur le prix soldé. Quelle est la remise totale ?",
      "\\( 32 \\) %",
      ["\\( 35 \\) %", "\\( 68 \\) %", "\\( 5 \\) %"],
      "CM = 0,80 × 0,85 = 0,68, soit un prix multiplié par 0,68 : une remise de 32 %."),

    Q("Un loyer augmente de 2 % chaque année pendant 3 ans. Quel est le taux d'évolution global (arrondi à 0,01 %) ?",
      "\\( +6{,}12 \\) %",
      ["\\( +6 \\) %", "\\( +6{,}06 \\) %", "\\( +2{,}04 \\) %"],
      "CM = 1,02³ ≈ 1,0612, soit +6,12 % (et non 3 × 2 % = 6 %)."),

    Q("Trois évolutions successives de +10 %, +10 % et −5 % donnent un coefficient multiplicateur de :",
      "\\( 1{,}1 \\times 1{,}1 \\times 0{,}95 = 1{,}1495 \\), soit +14,95 %",
      ["\\( 1{,}1 + 1{,}1 + 0{,}95 = 3{,}15 \\)", "\\( 1{,}15 \\), soit +15 %", "\\( 1{,}1495 \\), soit +1,1495 %"],
      "Exemple n°4 : CM = 1,10 × 1,10 × 0,95 = 1,1495, soit une hausse globale de 14,95 %."),

    Q("Quel est le coefficient multiplicateur de l'évolution réciproque d'une évolution de coefficient \\( CM \\) ?",
      "\\( \\dfrac{1}{CM} \\)",
      ["\\( -CM \\)", "\\( 1 - CM \\)", "\\( CM - 1 \\)"],
      "Propriété n°4 : CM × CM_r = 1, donc CM_r = 1/CM."),

    Q("Après une hausse de 25 %, quelle baisse permet de revenir au prix de départ ?",
      "Une baisse de 20 %",
      ["Une baisse de 25 %", "Une baisse de 15 %", "Une baisse de 30 %"],
      "CM_r = 1/1,25 = 0,8, soit une baisse de 20 %."),

    Q("Après une baisse de 50 %, quelle hausse permet de revenir à la valeur de départ ?",
      "Une hausse de 100 %",
      ["Une hausse de 50 %", "Une hausse de 25 %", "Une hausse de 200 %"],
      "CM_r = 1/0,5 = 2, soit +100 %."),

    Q("Un salaire augmente de 5 %. Quelle baisse permet de retrouver le salaire initial (arrondie à 0,01 %) ?",
      "Environ \\( -4{,}76 \\) %",
      ["\\( -5 \\) %", "\\( -4{,}5 \\) %", "\\( -5{,}25 \\) %"],
      "CM_r = 1/1,05 ≈ 0,9524, soit environ −4,76 %."),

    Q("Un téléviseur est soldé à −30 %, puis un code promo accorde −10 % sur le prix soldé. On paie 189 €. Quel était le prix initial ?",
      "\\( 300 \\) €",
      ["\\( 264{,}60 \\) €", "\\( 270 \\) €", "\\( 315 \\) €"],
      "CM global = 0,70 × 0,90 = 0,63. V₁ = 189 / 0,63 = 300 €."),

    Q("Un produit coûte 80 € hors taxes. La TVA est de 5,5 %. Quel est le prix TTC ?",
      "\\( 84{,}40 \\) €",
      ["\\( 80{,}55 \\) €", "\\( 85{,}50 \\) €", "\\( 75{,}60 \\) €"],
      "80 × 1,055 = 84,40 €."),

    Q("Un produit coûte 120 € TTC, avec une TVA de 20 %. Quel est son prix hors taxes ?",
      "\\( 100 \\) €",
      ["\\( 96 \\) €", "\\( 144 \\) €", "\\( 124 \\) €"],
      "TTC = HT × 1,2 donc HT = 120 / 1,2 = 100 €. (Retirer 20 % de 120 € donnerait 96 €, ce qui est faux.)"),

    Q("Le nombre d'abonnés d'une chaîne passe de 80 000 à 92 000 en un an, puis diminue de 5 % l'année suivante. Quel est le taux d'évolution global sur les deux années ?",
      "\\( +9{,}25 \\) %",
      ["\\( +10 \\) %", "\\( +9{,}5 \\) %", "\\( +15 \\) %"],
      "Première année : 92 000/80 000 = 1,15. Puis 1,15 × 0,95 = 1,0925, soit +9,25 %."),

    // =====================================================
    // --- LINÉARITÉ DE LA MOYENNE ---
    // =====================================================
    Q("Si une série de moyenne \\( \\bar{x} \\) subit la transformation \\( x_i \\mapsto a x_i + b \\), sa nouvelle moyenne est :",
      "\\( a \\cdot \\bar{x} + b \\)",
      ["\\( a \\cdot (\\bar{x} + b) \\)", "\\( \\bar{x} + a + b \\)", "\\( a + b \\cdot \\bar{x} \\)"],
      "Propriété n°5 : la moyenne est linéaire. Elle se transforme comme les valeurs."),

    Q("La moyenne des tailles d'un groupe est de 1,68 m. Chaque élève porte des chaussures dont la semelle mesure 3 cm. Quelle est la moyenne des tailles avec chaussures ?",
      "\\( 171 \\) cm",
      ["\\( 168{,}03 \\) cm", "\\( 504 \\) cm", "\\( 1{,}71 \\) cm²"],
      "1,68 m = 168 cm, et on ajoute 3 cm : 171 cm."),

    Q("Les notes d'un devoir ont pour moyenne 9,6 sur 20. Le professeur remplace chaque note \\( x \\) par \\( 1{,}25x + 1 \\). Quelle est la nouvelle moyenne ?",
      "\\( 13 \\)",
      ["\\( 12 \\)", "\\( 10{,}85 \\)", "\\( 11{,}25 \\)"],
      "1,25 × 9,6 + 1 = 12 + 1 = 13."),

    Q("Dans une entreprise, le salaire mensuel moyen est de 2 100 €. Tous les salaires augmentent de 3 %, puis chaque salarié reçoit une prime de 50 €. Quel est le nouveau salaire moyen ?",
      "\\( 2\\,213 \\) €",
      ["\\( 2\\,163 \\) €", "\\( 2\\,150 \\) €", "\\( 2\\,266{,}50 \\) €"],
      "2 100 × 1,03 + 50 = 2 163 + 50 = 2 213 €. (La prime se rajoute après la hausse, elle n'est pas augmentée de 3 %.)"),

    Q("La température moyenne d'une semaine est de 15 °C. Sachant que \\( F = 1{,}8 \\cdot C + 32 \\), quelle est la moyenne en degrés Fahrenheit ?",
      "\\( 59 \\) °F",
      ["\\( 27 \\) °F", "\\( 47 \\) °F", "\\( 15 \\) °F"],
      "1,8 × 15 + 32 = 27 + 32 = 59 °F."),

    Q("Dans une série de notes sur 20 de moyenne 11,52, on multiplie toutes les notes par 0,5 (notes sur 10) puis on ajoute 1 point à chaque note. Quelle est la nouvelle moyenne ?",
      "\\( 6{,}76 \\)",
      ["\\( 5{,}76 \\)", "\\( 12{,}52 \\)", "\\( 6{,}26 \\)"],
      "0,5 × 11,52 + 1 = 5,76 + 1 = 6,76. (5,76 est la moyenne avant l'ajout du point, 12,52 correspond à un bonus sans changement d'échelle.)"),

    Q("Si on multiplie toutes les valeurs d'une série par 2 puis qu'on ajoute 3, comment évolue la moyenne ?",
      "Elle est multipliée par 2 puis augmentée de 3",
      ["Elle est seulement augmentée de 3", "Elle est multipliée par 2 + 3 = 5", "Elle ne change pas"],
      "Linéarité : nouvelle moyenne = 2 x̄ + 3. Pour la série 1 ; 2 ; 6, x̄ = 3 et la série 5 ; 7 ; 15 a pour moyenne 9 = 2×3 + 3."),

    // =====================================================
    // --- ÉCART TYPE ---
    // =====================================================
    Q("La variance d'une série est :",
      "la moyenne des carrés des écarts à la moyenne",
      ["le carré de la moyenne", "la moyenne des écarts à la moyenne", "la différence entre le maximum et le minimum"],
      "Définition n°6 : V = (n₁(x₁ − x̄)² + … + nₚ(xₚ − x̄)²) / N. L'écart type est σ = √V."),

    Q("Comment définit-on l'écart type \\( \\sigma \\) à partir de la variance \\( V \\) ?",
      "\\( \\sigma = \\sqrt{V} \\)",
      ["\\( \\sigma = V^2 \\)", "\\( \\sigma = \\dfrac{V}{2} \\)", "\\( \\sigma = V - \\bar{x} \\)"],
      "Définition n°6."),

    Q("Quelle est la moyenne et l'écart type de la série 2 ; 4 ; 4 ; 4 ; 5 ; 5 ; 7 ; 9 ?",
      "Moyenne 5 ; écart type 2",
      ["Moyenne 5 ; écart type 4", "Moyenne 4,5 ; écart type 2", "Moyenne 5 ; écart type 32"],
      "x̄ = 40/8 = 5. La somme des carrés des écarts vaut 32, donc V = 32/8 = 4 et σ = √4 = 2. (V = 4 est la variance, pas l'écart type.)"),

    Q("Calculer l'écart type de la série 3 ; 5 ; 5 ; 7 ; 10 (arrondi au centième).",
      "\\( 2{,}37 \\)",
      ["\\( 5{,}6 \\)", "\\( 2{,}65 \\)", "\\( 6 \\)"],
      "x̄ = 6. Les écarts sont −3, −1, −1, 1, 4 ; la somme des carrés vaut 28, donc V = 5,6 et σ = √5,6 ≈ 2,37."),

    Q("Calculer l'écart type de la série : 8 (2 fois), 10 (3 fois), 12 (3 fois), 14 (2 fois) (arrondi au centième).",
      "\\( 2{,}05 \\)",
      ["\\( 4{,}2 \\)", "\\( 1{,}84 \\)", "\\( 11 \\)"],
      "x̄ = 110/10 = 11. Somme des carrés des écarts : 2×9 + 3×1 + 3×1 + 2×9 = 42, donc V = 4,2 et σ ≈ 2,05."),

    Q("Les séries S₁ : 4 ; 4 ; 4 ; 4 ; 4 et S₂ : 0 ; 4 ; 4 ; 4 ; 8 ont la même moyenne (4). Laquelle est la plus dispersée ?",
      "S₂, dont l'écart type est environ 2,53 (celui de S₁ est nul)",
      ["S₁, dont l'écart type est nul", "Elles sont aussi dispersées l'une que l'autre, car elles ont la même moyenne", "S₁, car toutes ses valeurs sont égales"],
      "σ(S₁) = 0. Pour S₂, V = (16 + 16)/5 = 6,4 et σ ≈ 2,53."),

    Q("L'écart type d'une série peut-il être négatif ? Peut-il être nul ?",
      "Il ne peut pas être négatif ; il est nul si et seulement si toutes les valeurs sont égales",
      ["Il peut être négatif ; il n'est jamais nul", "Il ne peut pas être négatif ; il n'est jamais nul", "Il peut être négatif si la moyenne est négative"],
      "σ est la racine carrée d'une somme de carrés : il est positif ou nul. Il est nul exactement quand tous les écarts à la moyenne sont nuls."),

    Q("Dans quelle unité s'exprime l'écart type d'une série de durées en minutes ?",
      "En minutes",
      ["En minutes au carré", "Sans unité", "En pourcentage"],
      "Remarque n°5 : σ s'exprime dans la même unité que les valeurs. La variance, elle, est dans l'unité au carré."),

    Q("Sur la calculatrice, on obtient deux écarts types : \\( \\sigma_x \\) et \\( s_x \\). Lequel utilise-t-on dans le cours ?",
      "\\( \\sigma_x \\), calculé avec une division par \\( N \\)",
      ["\\( s_x \\), calculé avec une division par \\( N - 1 \\)", "\\( \\sigma_x \\), calculé avec une division par \\( N - 1 \\)", "Les deux, indifféremment"],
      "Remarque n°5 : s_x (division par N − 1) n'est pas au programme de seconde."),

    Q("Plus l'écart type d'une série est grand, plus :",
      "les valeurs sont dispersées autour de la moyenne",
      ["la moyenne est grande", "la série comporte de nombreuses valeurs", "les valeurs sont proches de la moyenne"],
      "L'écart type mesure la dispersion des valeurs autour de la moyenne."),

    Q("Que renvoie <code>moyenne([2, 6, 10])</code> avec la fonction <code>moyenne(L)</code> du cours ?",
      "<code>6.0</code>",
      ["<code>18</code>", "<code>2</code>", "<code>10.0</code>"],
      "La fonction additionne les valeurs (18) puis divise par len(L) = 3 : 18 / 3 = 6.0."),

    Q("Que renvoie <code>variance([1, 5])</code> ? (la variance est la moyenne des carrés des écarts à la moyenne)",
      "<code>4.0</code>",
      ["<code>8.0</code>", "<code>2.0</code>", "<code>3.0</code>"],
      "La moyenne est 3. Les carrés des écarts valent 4 et 4, leur somme 8, divisée par len(L) = 2 : 4.0. L'écart type est donc √4 = 2."),

    Q("Quelle expression Python renvoie l'écart type à partir de la variance ?",
      "<code>variance(L) ** 0.5</code>",
      ["<code>variance(L) / 2</code>", "<code>variance(L) ** 2</code>", "<code>len(L) ** 0.5</code>"],
      "Élever à la puissance 0,5 revient à prendre la racine carrée."),

    Q("Quelle fonction Python renvoie l'étendue de la liste <code>L</code> ?",
      "<code>def etendue(L): return max(L) - min(L)</code>",
      ["<code>def etendue(L): return max(L) + min(L)</code>", "<code>def etendue(L): return moyenne(L)</code>", "<code>def etendue(L): return len(L)</code>"],
      "L'étendue est la différence entre la plus grande et la plus petite valeur."),

    // =====================================================
    // --- COMPARER DEUX SÉRIES ---
    // =====================================================
    Q("Comment compare-t-on correctement deux séries statistiques ?",
      "On compare un indicateur de position et un indicateur de dispersion, puis on conclut par une phrase dans le contexte",
      ["On compare uniquement leurs moyennes", "On compare uniquement leurs effectifs", "On compare leurs maximums"],
      "Méthode n°2 : couple (moyenne ; écart type) ou (médiane ; écart interquartile)."),

    Q("Deux classes ont pour moyennes 11,52 et 11,60 et pour écarts types 2,84 et 1,44. Que peut-on conclure ?",
      "Les résultats sont comparables, mais la seconde classe est plus homogène",
      ["La seconde classe est bien meilleure que la première", "La première classe est plus homogène", "Les deux classes ont exactement le même niveau et la même dispersion"],
      "Les moyennes sont presque égales (position comparable) mais un écart type deux fois plus petit signifie des notes plus regroupées autour de la moyenne."),

    Q("Deux athlètes ont couru huit fois le 100 m. Athlète A : moyenne 12,2 s, écart type environ 0,14 s, étendue 0,4 s. Athlète B : moyenne 12,2 s, écart type environ 0,37 s, étendue 1,2 s. Lequel choisir pour une épreuve où la régularité est essentielle ?",
      "L'athlète A : même moyenne, mais temps beaucoup plus réguliers",
      ["L'athlète B : son écart type est plus grand", "L'athlète B : son étendue est plus grande", "On ne peut pas choisir car les moyennes sont égales"],
      "Quand les moyennes sont égales, on choisit la plus régulière, celle dont l'écart type (et l'étendue) est le plus petit."),

    // =====================================================
    // --- AJOUT / SUPPRESSION D'UNE VALEUR ---
    // =====================================================
    Q("On ajoute une valeur \\( v \\) à une série de \\( N \\) valeurs de moyenne \\( \\bar{x} \\). La nouvelle moyenne est :",
      "\\( \\dfrac{N \\bar{x} + v}{N + 1} \\)",
      ["\\( \\dfrac{\\bar{x} + v}{2} \\)", "\\( \\dfrac{N \\bar{x} + v}{N} \\)", "\\( \\bar{x} + v \\)"],
      "Propriété n°6 : la somme des N valeurs est N·x̄ ; avec v, on a N + 1 valeurs."),

    Q("On ajoute à une série une valeur \\( v \\) strictement supérieure à sa moyenne. Que devient la moyenne ?",
      "Elle augmente",
      ["Elle diminue", "Elle ne change pas", "On ne peut pas savoir"],
      "x̄ₐ − x̄ = (v − x̄)/(N + 1), qui est positif quand v > x̄."),

    Q("On ajoute à une série une valeur égale à sa moyenne. Que deviennent la moyenne et l'écart type ?",
      "La moyenne ne change pas et l'écart type diminue (sauf si la série est constante)",
      ["La moyenne et l'écart type ne changent pas", "La moyenne diminue et l'écart type augmente", "La moyenne ne change pas et l'écart type augmente"],
      "x̄ₐ − x̄ = 0. La somme des carrés des écarts est inchangée (le nouvel écart est nul) mais elle est divisée par N + 1 au lieu de N."),

    Q("Dans une classe de 24 élèves, la moyenne d'un devoir est 11,5. Un élève absent compose et obtient 17. Quelle est la nouvelle moyenne de la classe (25 élèves) ?",
      "\\( 11{,}72 \\)",
      ["\\( 14{,}25 \\)", "\\( 11{,}5 \\)", "\\( 12{,}08 \\)"],
      "(24 × 11,5 + 17) / 25 = (276 + 17) / 25 = 293 / 25 = 11,72."),

    Q("Dans une classe de 25 élèves de moyenne 11,2, on annule une copie notée 3. Quelle est la moyenne des 24 notes restantes (arrondie au centième) ?",
      "\\( 11{,}54 \\)",
      ["\\( 11{,}2 \\)", "\\( 12{,}5 \\)", "\\( 11{,}34 \\)"],
      "(25 × 11,2 − 3) / 24 = 277 / 24 ≈ 11,54. La moyenne augmente car on a supprimé une valeur inférieure à la moyenne."),

    Q("On supprime une valeur \\( v \\) d'une série de \\( N \\) valeurs de moyenne \\( \\bar{x} \\). Quand la moyenne diminue-t-elle ?",
      "Lorsque \\( v > \\bar{x} \\)",
      ["Lorsque \\( v < \\bar{x} \\)", "Toujours", "Jamais"],
      "x̄ₛ − x̄ = (x̄ − v)/(N − 1), qui est négatif quand v > x̄."),

    Q("On supprime une valeur \\( v \\) d'une série de \\( N \\) valeurs de moyenne \\( \\bar{x} \\). Quelle est la somme des \\( N - 1 \\) valeurs restantes ?",
      "\\( N \\bar{x} - v \\)",
      ["\\( (N - 1) \\bar{x} \\)", "\\( N \\bar{x} + v \\)", "\\( \\bar{x} - v \\)"],
      "La somme initiale est N·x̄ ; on retire v. La nouvelle moyenne est donc x̄ₛ = (N·x̄ − v)/(N − 1)."),

    Q("Cinq salariés gagnent 1 500, 1 600, 1 700, 1 800 et 2 000 €. On ajoute le directeur qui gagne 9 000 €. Quelle est la nouvelle médiane ?",
      "\\( 1\\,750 \\) €",
      ["\\( 1\\,700 \\) €", "\\( 2\\,933 \\) €", "\\( 5\\,350 \\) €"],
      "Il y a 6 valeurs : la médiane est la moyenne des 3ᵉ et 4ᵉ valeurs : (1 700 + 1 800)/2 = 1 750 €. La moyenne, elle, passe à environ 2 933 €."),

    Q("Cinq salariés gagnent 1 500, 1 600, 1 700, 1 800 et 2 000 € (moyenne 1 720 €). On ajoute le directeur qui gagne 9 000 €. Quelle est la nouvelle moyenne (arrondie à l'euro) ?",
      "\\( 2\\,933 \\) €",
      ["\\( 1\\,750 \\) €", "\\( 1\\,720 \\) €", "\\( 4\\,860 \\) €"],
      "(8 600 + 9 000) / 6 ≈ 2 933 €. La moyenne augmente de plus de 1 200 € à cause d'une seule valeur."),

    Q("Quel indicateur est le plus sensible aux valeurs extrêmes (ou aberrantes) ?",
      "La moyenne (et l'écart type)",
      ["La médiane", "L'écart interquartile", "Les quartiles"],
      "Remarque n°8 : la moyenne et l'écart type tiennent compte de toutes les valeurs. La médiane et l'écart interquartile ne dépendent que de la position dans la série ordonnée."),

    Q("Pour une série de salaires contenant quelques valeurs très élevées, quel couple d'indicateurs préfère-t-on ?",
      "(médiane ; écart interquartile)",
      ["(moyenne ; écart type)", "(minimum ; maximum)", "(moyenne ; étendue)"],
      "Remarque n°8 : pour des séries avec valeurs aberrantes ou très dissymétriques (salaires, patrimoines…), on préfère la médiane et l'écart interquartile."),

    Q("On ajoute à une série ordonnée une valeur supérieure à toutes les autres. La médiane dépend-elle de la valeur exacte ajoutée (9 000 ou 90 000 par exemple) ?",
      "Non, seule sa position (la plus grande) compte",
      ["Oui, elle augmente avec la valeur ajoutée", "Oui, elle double si on multiplie la valeur par 10", "Non, car la médiane ne change jamais"],
      "Remarque n°8 : la médiane ne dépend que du rang des valeurs. 9 000 ou 90 000 donnent la même médiane."),

    // =====================================================
    // --- DONNÉES EN CLASSES, HISTOGRAMME ---
    // =====================================================
    Q("Quel est le centre de la classe \\( [20\\,;\\,30[ \\) ?",
      "\\( 25 \\)",
      ["\\( 20 \\)", "\\( 30 \\)", "\\( 10 \\)"],
      "Le centre d'une classe [a ; b[ est (a + b)/2 = (20 + 30)/2 = 25."),

    Q("Dans un histogramme dont les classes ont la même amplitude, la hauteur d'un rectangle est :",
      "proportionnelle à l'effectif de la classe",
      ["égale à l'amplitude de la classe", "proportionnelle au centre de la classe", "toujours la même"],
      "Définition n°8 : avec des classes de même amplitude, l'aire d'un rectangle est proportionnelle à l'effectif de la classe."),

    Q("Le polygone des fréquences cumulées croissantes part du point :",
      "(borne inférieure de la première classe ; 0 %)",
      ["(0 ; 0 %) quelle que soit la série", "(centre de la première classe ; 100 %)", "(borne supérieure de la dernière classe ; 0 %)"],
      "Définition n°8 : l'abscisse est la borne supérieure d'une classe, l'ordonnée la fréquence cumulée croissante, et on part de (borne inférieure de la première classe ; 0 %)."),

    Q(`${TRAJET} Quelle proportion des élèves met moins de 30 minutes ?`,
      "\\( 75 \\) %",
      ["\\( 35 \\) %", "\\( 40 \\) %", "\\( 92 \\) %"],
      "Effectifs cumulés croissants : 12, 40, 75, 92, 100. Il y a 75 élèves sur 100 avec moins de 30 minutes."),

    Q(`${TRAJET} Quelle est la moyenne estimée du temps de trajet ?`,
      "\\( 23{,}1 \\) minutes",
      ["\\( 25 \\) minutes", "\\( 20 \\) minutes", "\\( 22{,}9 \\) minutes"],
      "On utilise les centres 5, 15, 25, 35, 45 : (12×5 + 28×15 + 35×25 + 17×35 + 8×45) / 100 = 2 310 / 100 = 23,1 min. C'est une estimation (répartition supposée uniforme dans chaque classe)."),

    Q(`${TRAJET} Quelle est la classe médiane ?`,
      "\\( [20\\,;\\,30[ \\)",
      ["\\( [10\\,;\\,20[ \\)", "\\( [30\\,;\\,40[ \\)", "\\( [0\\,;\\,10[ \\)"],
      "N/2 = 50. Les effectifs cumulés passent de 40 à 75 dans la classe [20 ; 30[ : c'est la première classe dont le cumul dépasse 50."),

    Q(`${TRAJET} Quelle est la médiane estimée ?`,
      "Environ \\( 22{,}9 \\) minutes",
      ["Environ \\( 25 \\) minutes", "Environ \\( 23{,}1 \\) minutes", "Exactement \\( 20 \\) minutes"],
      "Me ≈ a + (b − a) × (N/2 − C)/n = 20 + 10 × (50 − 40)/35 ≈ 22,9 min."),

    Q("Que dit-on de la classe médiane ?",
      "C'est la première classe dont l'effectif cumulé croissant est supérieur ou égal à \\( \\dfrac{N}{2} \\)",
      ["C'est la classe de plus grand effectif", "C'est la classe qui contient la moyenne", "C'est la classe du milieu de la liste"],
      "Définition n°9. La classe de plus grand effectif s'appelle plutôt la classe modale (hors programme ici)."),

    Q("Sur le polygone des fréquences cumulées croissantes, comment lit-on la médiane (graphiquement) ?",
      "En cherchant l'abscisse du point d'ordonnée 50 %",
      ["En cherchant l'ordonnée du point d'abscisse 50", "En cherchant l'abscisse du point d'ordonnée 100 %", "En lisant la moyenne des deux premières classes"],
      "Remarque n°9 : on lit aussi les quartiles aux ordonnées 25 % et 75 %. Ce sont des estimations."),

    Q("Une classe A de 20 élèves a pour moyenne 12 et une classe B de 30 élèves a pour moyenne 9. Quelle est la moyenne des 50 élèves ?",
      "\\( 10{,}2 \\)",
      ["\\( 10{,}5 \\)", "\\( 9{,}8 \\)", "\\( 21 \\)"],
      "(20×12 + 30×9) / 50 = 510 / 50 = 10,2. Ce n'est pas (12 + 9)/2 = 10,5 : la classe B, plus nombreuse, pèse plus."),

    Q("L'atelier A emploie 15 salariés au salaire moyen de 1 900 € et l'atelier B emploie 25 salariés au salaire moyen de 2 300 €. Quel est le salaire moyen de l'entreprise ?",
      "\\( 2\\,150 \\) €",
      ["\\( 2\\,100 \\) €", "\\( 2\\,200 \\) €", "\\( 4\\,200 \\) €"],
      "(15 × 1 900 + 25 × 2 300) / 40 = 86 000 / 40 = 2 150 €. La moyenne simple (2 100 €) ignorerait les effectifs."),

    Q("Dans un groupe de 30 élèves, la moyenne à un devoir est 10,4. Les 12 filles ont pour moyenne 11. Quelle est la moyenne des 18 garçons ?",
      "\\( 10 \\)",
      ["\\( 9{,}8 \\)", "\\( 10{,}7 \\)", "\\( 9{,}4 \\)"],
      "Somme totale : 30 × 10,4 = 312. Somme des filles : 12 × 11 = 132. Somme des garçons : 180, soit 180/18 = 10."),

    Q(`${COLIS} Quelle proportion des colis pèse moins de 15 kg ?`,
      "\\( 66 \\) %",
      ["\\( 36 \\) %", "\\( 30 \\) %", "\\( 90 \\) %"],
      "Effectifs cumulés : 4, 15, 33, 45, 50. Moins de 15 kg : 33 colis sur 50, soit 66 %."),

    Q(`${COLIS} Quelle est la moyenne estimée des masses ?`,
      "\\( 12{,}8 \\) kg",
      ["\\( 12{,}5 \\) kg", "\\( 10 \\) kg", "\\( 640 \\) kg"],
      "Centres : 2,5 ; 7,5 ; 12,5 ; 17,5 ; 22,5. Somme : 4×2,5 + 11×7,5 + 18×12,5 + 12×17,5 + 5×22,5 = 640. Moyenne : 640 / 50 = 12,8 kg."),

    Q(`${COLIS} Quelle est la classe médiane et la médiane estimée ?`,
      "Classe [10 ; 15[ ; médiane estimée environ 12,8 kg",
      ["Classe [10 ; 15[ ; médiane estimée environ 12,5 kg", "Classe [5 ; 10[ ; médiane estimée environ 8 kg", "Classe [15 ; 20[ ; médiane estimée environ 17 kg"],
      "N/2 = 25 : le cumul passe de 15 à 33 dans [10 ; 15[ (n = 18, C = 15). Me ≈ 10 + 5 × (25 − 15)/18 ≈ 12,8 kg."),

    Q("Les 200 participants d'une course sont répartis en classes d'âge [10 ; 20[, [20 ; 30[, [30 ; 40[, [40 ; 50[, [50 ; 60[ d'effectifs 24, 56, 60, 40 et 20. Quelle est la médiane estimée de l'âge ?",
      "Environ \\( 33{,}3 \\) ans",
      ["Environ \\( 30 \\) ans", "Environ \\( 35 \\) ans", "Environ \\( 33{,}8 \\) ans"],
      "N/2 = 100. Cumuls : 24, 80, 140… La classe médiane est [30 ; 40[ (n = 60, C = 80). Me ≈ 30 + 10 × (100 − 80)/60 ≈ 33,3 ans."),

    Q("Pour cette course (classes d'âge de 10 à 60 ans, effectifs 24, 56, 60, 40 et 20), quelle est l'estimation de l'âge moyen ?",
      "\\( 33{,}8 \\) ans",
      ["\\( 35 \\) ans", "\\( 33{,}3 \\) ans", "\\( 40 \\) ans"],
      "Avec les centres 15, 25, 35, 45, 55 : (24×15 + 56×25 + 60×35 + 40×45 + 20×55) / 200 = 6 760 / 200 = 33,8 ans."),

    Q("Pour cette course, la fréquence cumulée croissante vaut 70 % à 40 ans et 90 % à 50 ans. Quelles proportions de participants ont moins de 40 ans et plus de 50 ans ?",
      "70 % ont moins de 40 ans et 10 % ont plus de 50 ans",
      ["30 % ont moins de 40 ans et 10 % ont plus de 50 ans", "70 % ont moins de 40 ans et 90 % ont plus de 50 ans", "40 % ont moins de 40 ans et 50 % ont plus de 50 ans"],
      "Moins de 40 ans : 70 %. Plus de 50 ans : 100 % − 90 % = 10 %."),

    // =====================================================
    // --- TABLEAUX CROISÉS ET FRÉQUENCES CONDITIONNELLES ---
    // =====================================================
    Q("Que représentent les effectifs marginaux d'un tableau croisé ?",
      "Les totaux de chaque ligne et de chaque colonne",
      ["Les effectifs de chaque case", "Les fréquences de chaque case", "L'effectif des individus présents dans toutes les cases"],
      "Définition n°10. Le total général est l'effectif N de la population."),

    Q("Que désigne la fréquence marginale d'une modalité ?",
      "Sa proportion dans la population entière : effectif marginal / \\( N \\)",
      ["Sa proportion dans une autre modalité", "Son effectif", "La somme des fréquences de sa ligne"],
      "Définition n°11."),

    Q("La fréquence conditionnelle de \\( A \\) dans \\( B \\) (notée \\( f_B(A) \\)) est :",
      "\\( \\dfrac{\\mathrm{Card}(A \\cap B)}{\\mathrm{Card}(B)} \\)",
      ["\\( \\dfrac{\\mathrm{Card}(A \\cap B)}{\\mathrm{Card}(A)} \\)", "\\( \\dfrac{\\mathrm{Card}(A \\cap B)}{N} \\)", "\\( \\dfrac{\\mathrm{Card}(B)}{\\mathrm{Card}(A)} \\)"],
      "Définition n°12 : « A sachant B » — l'ensemble de référence est B, donc le dénominateur est Card(B)."),

    Q("Les fréquences \\( f_D(B) \\) et \\( f_B(D) \\) sont-elles égales en général ?",
      "Non, car ce ne sont pas les mêmes ensembles de référence",
      ["Oui, car elles ont le même numérateur", "Oui, car \\( B \\cap D = D \\cap B \\)", "Non, car l'une est toujours plus petite"],
      "Remarque n°10 : f_D(B) = Card(B∩D)/Card(D) et f_B(D) = Card(B∩D)/Card(B)."),

    Q("Dans la phrase « 75 % des usagers du bus sont demi-pensionnaires », quel est l'ensemble de référence ?",
      "Les usagers du bus",
      ["Les demi-pensionnaires", "Tous les élèves", "Les externes"],
      "L'ensemble de référence est celui qui suit « des » ou « parmi » : ici les usagers du bus (120 élèves)."),

    Q(`${TRANSPORT} Quelle est la fréquence marginale des élèves qui prennent le bus ?`,
      "\\( 0{,}48 \\)",
      ["\\( 0{,}36 \\)", "\\( 0{,}75 \\)", "\\( 0{,}667 \\)"],
      "120 / 250 = 0,48 : 48 % des élèves prennent le bus."),

    Q(`${TRANSPORT} Quelle est la proportion des élèves qui sont à la fois en bus et demi-pensionnaires, dans la population entière ?`,
      "\\( 0{,}36 \\)",
      ["\\( 0{,}75 \\)", "\\( 0{,}667 \\)", "\\( 0{,}54 \\)"],
      "90 / 250 = 0,36, soit 36 %."),

    Q(`${TRANSPORT} Parmi les demi-pensionnaires, quelle est la fréquence de ceux qui prennent le bus ?`,
      "\\( \\dfrac{90}{135} \\approx 0{,}667 \\)",
      ["\\( \\dfrac{90}{120} = 0{,}75 \\)", "\\( \\dfrac{90}{250} = 0{,}36 \\)", "\\( \\dfrac{120}{250} = 0{,}48 \\)"],
      "L'ensemble de référence est « les demi-pensionnaires » (135) : f_D(B) = 90/135 ≈ 66,7 %."),

    Q(`${TRANSPORT} Parmi les usagers du bus, quelle est la fréquence de ceux qui sont demi-pensionnaires ?`,
      "\\( \\dfrac{90}{120} = 0{,}75 \\)",
      ["\\( \\dfrac{90}{135} \\approx 0{,}667 \\)", "\\( \\dfrac{90}{250} = 0{,}36 \\)", "\\( \\dfrac{135}{250} = 0{,}54 \\)"],
      "L'ensemble de référence est « les usagers du bus » (120) : f_B(D) = 90/120 = 75 %."),

    Q("On a interrogé 400 lycéens sur leur pratique sportive. Sportifs : 70 en seconde, 60 en première, 45 en terminale (175 au total). Total par niveau : 120 en seconde, 140 en première, 140 en terminale. Quelle est la fréquence des sportifs parmi les élèves de seconde ?",
      "\\( \\dfrac{70}{120} \\approx 0{,}583 \\)",
      ["\\( \\dfrac{70}{175} = 0{,}4 \\)", "\\( \\dfrac{70}{400} = 0{,}175 \\)", "\\( \\dfrac{175}{400} \\approx 0{,}44 \\)"],
      "L'ensemble de référence est « les élèves de seconde » (120)."),

    Q("Dans la même enquête (175 sportifs dont 70 en seconde), quelle est la fréquence des élèves de seconde parmi les sportifs ?",
      "\\( \\dfrac{70}{175} = 0{,}4 \\)",
      ["\\( \\dfrac{70}{120} \\approx 0{,}583 \\)", "\\( \\dfrac{70}{400} = 0{,}175 \\)", "\\( \\dfrac{120}{400} = 0{,}3 \\)"],
      "L'ensemble de référence est « les sportifs » (175) : 70/175 = 40 %."),

    Q("Dans la même enquête, les sportifs sont 70 sur 120 en seconde, 60 sur 140 en première, 45 sur 140 en terminale. Dans quel niveau la proportion de sportifs est-elle la plus élevée ?",
      "En seconde (environ 58 %)",
      ["En première (environ 43 %)", "En terminale (environ 32 %)", "En seconde et en première à égalité"],
      "70/120 ≈ 0,58 ; 60/140 ≈ 0,43 ; 45/140 ≈ 0,32. Il faut comparer des fréquences conditionnelles, pas des effectifs."),

    Q("Dans cette enquête, comment interpréter le nombre \\( \\dfrac{60}{140} \\) ?",
      "Parmi les élèves de première, environ 43 % pratiquent un sport régulièrement",
      ["Parmi les sportifs, environ 43 % sont en première", "Environ 43 % des lycéens sont des sportifs de première", "Environ 43 % des lycéens sont en première"],
      "60 est l'effectif des sportifs de première et 140 le nombre d'élèves de première : l'ensemble de référence est « les élèves de première »."),

    Q("Une MJC compte 150 adhérents, dont 40 % de mineurs. Parmi les mineurs, 70 % pratiquent le théâtre. Combien de mineurs font du théâtre et combien font de la musique ?",
      "42 mineurs font du théâtre et 18 font de la musique",
      ["42 mineurs font du théâtre et 63 font de la musique", "60 mineurs font du théâtre et 18 font de la musique", "105 mineurs font du théâtre et 45 font de la musique"],
      "Mineurs : 0,40 × 150 = 60. Théâtre : 0,70 × 60 = 42. Musique : 60 − 42 = 18."),

    Q("Dans cette MJC (150 adhérents, 60 mineurs dont 42 font du théâtre), 63 adhérents font du théâtre en tout. Quelle est la fréquence du théâtre parmi les majeurs ?",
      "\\( \\dfrac{21}{90} \\approx 0{,}233 \\)",
      ["\\( \\dfrac{21}{63} \\approx 0{,}333 \\)", "\\( \\dfrac{63}{150} = 0{,}42 \\)", "\\( \\dfrac{42}{60} = 0{,}7 \\)"],
      "Majeurs : 150 − 60 = 90. Majeurs au théâtre : 63 − 42 = 21. 21/90 ≈ 23,3 %, bien moins que chez les mineurs (70 %)."),

    Q("Dans cette MJC, 87 adhérents font de la musique, dont 18 mineurs. Quelle est la fréquence des mineurs parmi les adhérents qui font de la musique ?",
      "\\( \\dfrac{18}{87} \\approx 0{,}207 \\)",
      ["\\( \\dfrac{18}{60} = 0{,}3 \\)", "\\( \\dfrac{18}{150} = 0{,}12 \\)", "\\( \\dfrac{87}{150} = 0{,}58 \\)"],
      "L'ensemble de référence est « les adhérents qui font de la musique » (87)."),

    Q("Quelle formule permet de retrouver un effectif d'une case à partir d'une fréquence conditionnelle ?",
      "\\( \\mathrm{Card}(A \\cap B) = f_B(A) \\times \\mathrm{Card}(B) \\)",
      ["\\( \\mathrm{Card}(A \\cap B) = f_B(A) + \\mathrm{Card}(B) \\)", "\\( \\mathrm{Card}(A \\cap B) = \\dfrac{\\mathrm{Card}(B)}{f_B(A)} \\)", "\\( \\mathrm{Card}(A \\cap B) = f_B(A) \\times N \\)"],
      "Propriété n°10 : c'est la définition de la fréquence conditionnelle lue dans l'autre sens."),

    Q("Une salle compte 200 abonnés, dont 55 % de femmes. 60 % des femmes suivent des cours collectifs. Combien de femmes suivent des cours collectifs ?",
      "\\( 66 \\)",
      ["\\( 120 \\)", "\\( 110 \\)", "\\( 60 \\)"],
      "Femmes : 0,55 × 200 = 110. Femmes en cours collectifs : 0,60 × 110 = 66."),

    Q("Dans cette salle (200 abonnés, 110 femmes dont 66 en cours collectifs), 100 abonnés suivent des cours collectifs en tout. Quelle est la fréquence des cours collectifs parmi les hommes (arrondie au dixième de %) ?",
      "\\( 37{,}8 \\) %",
      ["\\( 34 \\) %", "\\( 60 \\) %", "\\( 50 \\) %"],
      "Hommes : 200 − 110 = 90. Hommes en cours collectifs : 100 − 66 = 34. 34 / 90 ≈ 37,8 %."),

    Q("Un article de presse affirme : « 80 % des vélos volés étaient protégés par un antivol de mauvaise qualité ». Sur 1 000 vélos : 40 volés avec antivol de mauvaise qualité (400 vélos au total), 10 volés avec antivol de bonne qualité (600 vélos au total). Cette affirmation est-elle exacte ?",
      "Oui : 40 vélos volés sur 50 avaient un antivol de mauvaise qualité",
      ["Non : seulement 10 % l'étaient", "Non : il faudrait que 80 % des vélos mal protégés soient volés", "Oui : car 400 vélos sur 1 000 sont mal protégés"],
      "Parmi les 50 vélos volés, 40 étaient mal protégés : 40/50 = 80 %. L'ensemble de référence est « les vélos volés »."),

    Q("Dans l'étude des vélos (40 volés sur 400 mal protégés ; 10 volés sur 600 bien protégés), un lecteur en conclut que « 80 % des vélos mal protégés sont volés ». Quelle est son erreur ?",
      "Il confond deux ensembles de référence : en réalité, 10 % des vélos mal protégés sont volés",
      ["Il a raison, c'est la même chose", "Il se trompe : 50 % des vélos mal protégés sont volés", "Il se trompe : 1 % des vélos mal protégés sont volés"],
      "f_volés(mal protégés) = 40/400 = 10 %, alors que f_mal protégés(volés) = 40/50 = 80 %."),

    Q("Dans l'étude des vélos (40 volés sur 400 mal protégés ; 10 volés sur 600 bien protégés), combien de fois plus souvent un vélo mal protégé est-il volé qu'un vélo bien protégé ?",
      "6 fois plus souvent",
      ["8 fois plus souvent", "4 fois plus souvent", "40 fois plus souvent"],
      "Mal protégés : 40/400 = 10 %. Bien protégés : 10/600 ≈ 1,67 %. Le rapport est 10 / 1,67 = 6."),

    Q("Si l'on tire au sort un élève parmi les 250 de l'enquête avec équiprobabilité, que devient la fréquence conditionnelle \\( f_D(B) \\) ?",
      "Une probabilité conditionnelle \\( P_D(B) \\)",
      ["Une probabilité \\( P(B) \\)", "Un effectif marginal", "Une moyenne pondérée"],
      "Remarque n°12 : proportion → probabilité, fréquence conditionnelle → probabilité conditionnelle. C'est le sujet du chapitre suivant."),

    Q("Soient <code>transport = ['bus', 'velo', 'bus', 'voiture', 'bus', 'velo']</code> et <code>regime = ['D', 'E', 'D', 'D', 'E', 'E']</code>. Avec la fonction <code>effectif(L1, L2, m1, m2)</code> du cours, que renvoie <code>effectif(transport, regime, 'bus', 'D')</code> ?",
      "<code>2</code>",
      ["<code>3</code>", "<code>1</code>", "<code>6</code>"],
      "La fonction compte les indices i où L1[i] vaut 'bus' ET L2[i] vaut 'D' : ce sont les indices 0 et 2. Le résultat est 2."),

    Q("Dans la fonction <code>effectif(L1, L2, m1, m2)</code>, quel mot-clé Python traduit le fait que l'individu doit satisfaire les deux critères à la fois ?",
      "<code>and</code>",
      ["<code>or</code>", "<code>not</code>", "<code>in</code>"],
      "La condition est <code>L1[i] == m1 and L2[i] == m2</code>. Pour « l'un ou l'autre », on utiliserait or ; pour la négation, not."),

    Q("Avec ces listes (<code>transport</code> : bus, velo, bus, voiture, bus, velo ; <code>regime</code> : D, E, D, D, E, E), que renvoie une fonction <code>freq_cond(transport, regime, 'bus', 'D')</code> qui calcule la fréquence de 'bus' parmi les individus dont le régime est 'D' ?",
      "Environ <code>0.667</code> (soit 2/3)",
      ["<code>0.5</code>", "<code>0.333</code>", "<code>2</code>"],
      "Il y a 3 élèves demi-pensionnaires (indices 0, 2, 3) dont 2 en bus : 2/3 ≈ 0,667."),

    // =====================================================
    // --- ÉVOLUTIONS ET CAPITAL (E07) ---
    // =====================================================
    Q("On place 2 000 € à intérêts composés au taux annuel de 3 %. Quel est le capital au bout de 2 ans (arrondi au centime) ?",
      "\\( 2\\,121{,}80 \\) €",
      ["\\( 2\\,120 \\) €", "\\( 2\\,060 \\) €", "\\( 2\\,180{,}90 \\) €"],
      "C₁ = 2 000 × 1,03 = 2 060 puis C₂ = 2 060 × 1,03 = 2 121,80 €."),

    Q("On place un capital \\( C_0 = 2\\,000 \\) € à intérêts composés au taux annuel de 3 %. Quelle est l'expression de \\( C_n \\) ?",
      "\\( C_n = 2\\,000 \\times 1{,}03^n \\)",
      ["\\( C_n = 2\\,000 \\times 0{,}03 \\times n \\)", "\\( C_n = 2\\,000 + 1{,}03n \\)", "\\( C_n = 2\\,000 \\times 1{,}03 \\times n \\)"],
      "Chaque année, le capital est multiplié par 1,03."),

    Q("Quel est le taux d'évolution global d'un capital placé 10 ans à intérêts composés de 3 % par an (arrondi à 0,01 %) ?",
      "\\( +34{,}39 \\) %",
      ["\\( +30 \\) %", "\\( +3 \\) %", "\\( +34{,}13 \\) %"],
      "CM = 1,03¹⁰ ≈ 1,3439, soit +34,39 % (et non 10 × 3 % = 30 %)."),

    Q("Un prix baisse de 10 % chaque année pendant 5 ans. Quel est le taux d'évolution global (arrondi à 0,01 %) ?",
      "\\( -40{,}95 \\) %",
      ["\\( -50 \\) %", "\\( -59{,}05 \\) %", "\\( -45 \\) %"],
      "CM = 0,9⁵ ≈ 0,5905, soit −40,95 %."),

    Q("Quelle fonction Python renvoie le capital au bout de \\( n \\) années pour un capital initial <code>c0</code> et un taux annuel <code>t</code> écrit sous forme décimale (0.03 pour 3 %) ?",
      "<code>def capital(c0, t, n): return c0 * (1 + t) ** n</code>",
      ["<code>def capital(c0, t, n): return c0 * t * n</code>", "<code>def capital(c0, t, n): return c0 + t * n</code>", "<code>def capital(c0, t, n): return c0 * (1 + t * n)</code>"],
      "Chaque année multiplie par (1 + t), donc n années multiplient par (1 + t) puissance n. Les autres formules correspondent à des intérêts simples ou à d'autres erreurs."),

    Q("À 3 % par an, au bout de combien d'années (entières) un capital placé à intérêts composés a-t-il doublé ?",
      "\\( 24 \\) ans",
      ["\\( 23 \\) ans", "\\( 33 \\) ans", "\\( 34 \\) ans"],
      "1,03²³ ≈ 1,97 < 2 et 1,03²⁴ ≈ 2,03 > 2. Il faut donc 24 ans (et non 100/3 ≈ 33 ans, qui serait valable pour des intérêts simples)."),

    Q("Un club compte 150 licenciés dont 40 % jouent au tennis. Parmi eux, 30 % sont des jeunes (moins de 18 ans). Quelle est la probabilité de tirer au hasard un jeune joueur de tennis ?",
      "\\( 0{,}12 \\)",
      ["\\( 0{,}7 \\)", "\\( 0{,}34 \\)", "\\( 0{,}3 \\)"],
      "Tennis : 60 licenciés ; jeunes au tennis : 18. 18/150 = 0,12 = 0,4 × 0,3 (pourcentage de pourcentage)."),

    Q("Dans ce club (150 licenciés ; 60 au tennis dont 18 jeunes), il y a 54 jeunes en tout. Quelle est la fréquence des jeunes parmi les licenciés de badminton ?",
      "\\( \\dfrac{36}{90} = 0{,}4 \\)",
      ["\\( \\dfrac{36}{54} \\approx 0{,}667 \\)", "\\( \\dfrac{54}{150} = 0{,}36 \\)", "\\( \\dfrac{18}{60} = 0{,}3 \\)"],
      "Badminton : 150 − 60 = 90 licenciés. Jeunes au badminton : 54 − 18 = 36. 36/90 = 40 %. (36/54 est la fréquence du badminton parmi les jeunes.)"),

    // =====================================================
    // --- SYNTHÈSE : DEUX ENTREPRISES ET VRAI/FAUX ---
    // =====================================================
    Q("Salaires mensuels de 10 salariés de l'entreprise E₁ : 1 400 ; 1 500 ; 1 500 ; 1 600 ; 1 600 ; 1 600 ; 1 700 ; 1 700 ; 1 800 ; 2 600. Quelles sont la moyenne et la médiane ?",
      "Moyenne 1 700 € ; médiane 1 600 €",
      ["Moyenne 1 600 € ; médiane 1 700 €", "Moyenne 1 700 € ; médiane 1 700 €", "Moyenne 1 650 € ; médiane 1 600 €"],
      "Somme : 17 000 donc moyenne 1 700 €. N = 10 est pair : médiane = moyenne des 5ᵉ et 6ᵉ valeurs (1 600 et 1 600) = 1 600 €."),

    Q("Pour l'entreprise E₁ (10 salaires : 1 400 ; 1 500 ; 1 500 ; 1 600 ; 1 600 ; 1 600 ; 1 700 ; 1 700 ; 1 800 ; 2 600), quels sont les quartiles et l'écart interquartile ?",
      "\\( Q_1 = 1\\,500 \\) ; \\( Q_3 = 1\\,700 \\) ; écart interquartile 200 €",
      ["\\( Q_1 = 1\\,500 \\) ; \\( Q_3 = 1\\,800 \\) ; écart interquartile 300 €", "\\( Q_1 = 1\\,600 \\) ; \\( Q_3 = 1\\,700 \\) ; écart interquartile 100 €", "\\( Q_1 = 1\\,400 \\) ; \\( Q_3 = 2\\,600 \\) ; écart interquartile 1 200 €"],
      "N = 10 : Q₁ est de rang ⌈2,5⌉ = 3 (1 500), Q₃ est de rang ⌈7,5⌉ = 8 (1 700). Écart interquartile : 200 €."),

    Q("Salaires de l'entreprise E₂ : 1 500 ; 1 600 ; 1 600 ; 1 700 ; 1 700 ; 1 700 ; 1 700 ; 1 800 ; 1 800 ; 1 900. Quels sont la moyenne, la médiane, \\( Q_1 \\) et \\( Q_3 \\) ?",
      "Moyenne 1 700 € ; médiane 1 700 € ; \\( Q_1 = 1\\,600 \\) € ; \\( Q_3 = 1\\,800 \\) €",
      ["Moyenne 1 700 € ; médiane 1 750 € ; \\( Q_1 = 1\\,600 \\) € ; \\( Q_3 = 1\\,800 \\) €", "Moyenne 1 650 € ; médiane 1 700 € ; \\( Q_1 = 1\\,500 \\) € ; \\( Q_3 = 1\\,900 \\) €", "Moyenne 1 700 € ; médiane 1 700 € ; \\( Q_1 = 1\\,700 \\) € ; \\( Q_3 = 1\\,800 \\) €"],
      "Somme : 17 000 donc moyenne 1 700 €. Médiane : moyenne des 5ᵉ et 6ᵉ valeurs (1 700 et 1 700). Q₁ : rang 3 (1 600). Q₃ : rang 8 (1 800)."),

    Q("Pour E₁ (moyenne 1 700 €, 10 salaires dont le plus élevé est 2 600 €), que devient la moyenne si l'on supprime le salaire le plus élevé ?",
      "Elle diminue de 100 € : elle devient 1 600 €",
      ["Elle augmente de 100 €", "Elle ne change pas", "Elle diminue de 900 €"],
      "(17 000 − 2 600)/9 = 1 600 €. Avec la formule : (x̄ − v)/(N − 1) = (1 700 − 2 600)/9 = −100. Une seule valeur extrême tire la moyenne vers le haut."),

    Q("Les deux entreprises ont la même moyenne (1 700 €) mais E₁ a un écart type d'environ 319 € contre environ 110 € pour E₂. Que peut-on conclure ?",
      "Les salaires de E₂ sont plus regroupés autour de la moyenne, ceux de E₁ plus dispersés (à cause d'un salaire élevé)",
      ["Les salaires de E₁ sont plus regroupés autour de la moyenne", "Les salaires de E₂ sont plus élevés que ceux de E₁", "Les deux entreprises ont des salaires identiques"],
      "Même position (moyenne), mais dispersion différente : plus σ est grand, plus les salaires sont dispersés."),

    Q("Vrai ou faux : « Une hausse de 20 % suivie d'une baisse de 20 % ramène à la valeur initiale. »",
      "Faux : on obtient une baisse globale de 4 %",
      ["Vrai : les deux évolutions se compensent", "Faux : on obtient une hausse globale de 4 %", "Vrai si la valeur initiale est positive"],
      "CM = 1,2 × 0,8 = 0,96 ≠ 1."),

    Q("Vrai ou faux : « La moyenne d'une série est toujours comprise entre son minimum et son maximum. »",
      "Vrai",
      ["Faux : elle peut être supérieure au maximum", "Faux : elle peut être inférieure au minimum", "Faux : seulement si l'effectif est impair"],
      "La moyenne est un « équilibre » des valeurs : elle ne peut pas être plus petite que la plus petite ni plus grande que la plus grande."),

    Q("Vrai ou faux : « Si 30 % des élèves externes font du sport, alors 30 % des sportifs sont externes. »",
      "Faux : les deux pourcentages n'ont pas le même ensemble de référence",
      ["Vrai : c'est la même chose", "Vrai si les externes sont majoritaires", "Faux : ce serait 70 %"],
      "Le premier est f_externes(sportifs), le second f_sportifs(externes) : ils ne sont égaux que dans des cas très particuliers."),

    Q("Vrai ou faux : « L'écart interquartile est toujours inférieur ou égal à l'étendue. »",
      "Vrai",
      ["Faux : il peut être plus grand que l'étendue", "Faux : seulement pour les séries symétriques", "Vrai seulement si N est pair"],
      "Q₃ − Q₁ est calculé sur une partie des valeurs, comprise entre le minimum et le maximum : il est inférieur ou égal à max − min."),

    Q("Vrai ou faux : « Deux séries qui ont la même moyenne et la même médiane ont le même écart type. »",
      "Faux : la dispersion peut être très différente",
      ["Vrai : moyenne et médiane déterminent la dispersion", "Vrai si les deux séries ont le même effectif", "Faux : elles ont forcément le même écart interquartile"],
      "Par exemple, 4 ; 4 ; 4 ; 4 ; 4 et 0 ; 4 ; 4 ; 4 ; 8 ont la même moyenne et la même médiane (4), mais des écarts types 0 et environ 2,53."),

    // =====================================================
    // --- UN PEU D'HISTOIRE ---
    // =====================================================
    Q("Qui a popularisé la boîte à moustaches dans les années 1970 ?",
      "John Tukey",
      ["Karl Pearson", "Adolphe Quetelet", "Gottfried Achenwall"],
      "Un peu d'histoire : Tukey l'a popularisée pour explorer et comparer des séries de données."),

    Q("À qui est dû le terme « écart type » (en anglais « standard deviation ») ?",
      "Karl Pearson, en 1893",
      ["John Tukey, en 1970", "Adolphe Quetelet, au XIXᵉ siècle", "Gottfried Achenwall, en 1749"],
      "Un peu d'histoire : Pearson a introduit le terme en 1893."),

    Q("Qui a étudié des moyennes sur de grandes populations pour définir « l'homme moyen » ?",
      "Adolphe Quetelet",
      ["Karl Pearson", "John Tukey", "Gottfried Achenwall"],
      "Un peu d'histoire : au XIXᵉ siècle, Quetelet fut l'un des premiers à étudier des moyennes sur de grandes populations."),

    Q("D'où vient le mot « statistique » ?",
      "De l'allemand « Statistik », popularisé vers 1749 pour décrire les États",
      ["De l'anglais « statistic », inventé au XXᵉ siècle pour décrire les moyennes", "Du grec « statos », qui signifie « moyenne »", "De l'italien « statista », qui signifie « écart »"],
      "Un peu d'histoire : le mot vient de l'allemand Statistik (Achenwall, vers 1749), lui-même issu du latin « status »."),
];

// --- LOGIQUE DE TIRAGE ALÉATOIRE ---

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// On mélange toutes les questions et on en prend 10
const selectedQuestions = shuffleArray([...questionsData]).slice(0, 10);

// --- AFFICHAGE ---

const quizContainer = document.getElementById('quiz');

selectedQuestions.forEach((item, index) => {
    // ON MÉLANGE AUSSI LES OPTIONS POUR CETTE QUESTION
    const shuffledOptions = shuffleArray([...item.options]);

    const qDiv = document.createElement('div');
    qDiv.className = 'question-block';
    qDiv.innerHTML = `
        <p><strong>Question ${index + 1} :</strong> ${item.q}</p>
        <ul class="options-list">
            ${shuffledOptions.map(opt => `
                <li>
                    <label>
                        <input type="radio" name="q${index}" value="${opt.replace(/"/g, '&quot;')}"> ${opt}
                    </label>
                </li>
            `).join('')}
        </ul>`;
    quizContainer.appendChild(qDiv);
});

if (window.MathJax) {
    MathJax.typesetPromise();
}

// --- SCORE ---

function calculateScore() {
    let score = 0;
    let correctionHtml = "<h3>Détails de la correction :</h3>";

    selectedQuestions.forEach((item, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        const isCorrect = selected && selected.value === item.correct;

        if (isCorrect) score++;

        correctionHtml += `
            <div style="margin-bottom: 10px; padding: 10px; border: 1px solid #ddd; border-radius: 5px; text-align: left;">
                <p><strong>Question ${index + 1} :</strong> ${isCorrect ? '✅' : '❌'}</p>
                <p>Réponse attendue : <em>${item.correct}</em></p>
                <p style="font-size: 0.9em; color: #555;">${item.expl}</p>
            </div>
        `;
    });

    document.getElementById('score-display').innerText = score;
    document.getElementById('detailed-correction').innerHTML = correctionHtml;
    document.getElementById('results').classList.remove('hidden');
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });

    if (window.MathJax) {
        MathJax.typesetPromise();
    }
}
