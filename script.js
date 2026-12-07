// ---------- Langue ----------
let lang = "en"; // langue par défaut : "en" ou "fr"
const t = o => (typeof o === "string" ? o : o[lang]);

// Textes de l'interface
const ui = {
  crest:       { en: "✦ Académie de Magie Beauxbatons ✦", fr: "✦ Académie de Magie Beauxbatons ✦" },
  title:       { en: "Which Familiar Awaits You?", fr: "Quel familier vous attend ?" },
  intro:       { en: "Ten questions. Four creatures of the Beauxbatons grounds. One will choose you.",
                 fr: "Dix questions. Quatre créatures des terres de Beauxbatons. Une seule vous choisira." },
  start:       { en: "Begin the Quiz", fr: "Commencer le quiz" },
  next:        { en: "Next", fr: "Suivant" },
  see:         { en: "See my familiar", fr: "Découvrir mon familier" },
  counter:     { en: "Question {n} of {t}", fr: "Question {n} sur {t}" },
  resultCrest: { en: "Your familiar is…", fr: "Votre familier est…" },
  restart:     { en: "Take the quiz again", fr: "Refaire le quiz" }
};

const animals = {
  cat: {
    name: { en: "Winged White Cat", fr: "Chat blanc ailé" },
    latin: "Felis pennatus nivalis",
    img: "https://i.pinimg.com/736x/37/5a/54/375a54a898602b1247517e548cff91a3.jpg",
    video: "https://github.com/BambieStudio/beauxbatons-quiz-familier/raw/refs/heads/main/assets/chatail%C3%A9_video.mp4",
    desc: {
      en: "This familiar chose you because you are graceful, independent and quietly elegant. You love beauty and comfort, you choose your companions carefully, and when you finally spread your wings, everyone stops to watch.",
      fr: "Ce familier vous a choisit parce-que vous êtes gracieux, indépendant et discrètement élégant. Vous aimez la beauté et le confort, vous choisissez vos compagnons avec soin, et quand vous déployez enfin vos ailes, tout le monde s'arrête pour regarder."
    }
  },
  fawn: {
    name: { en: "Unicorn Fawn", fr: "Faon licorne" },
    latin: "Capreolus monoceros lucidus",
    img: "https://i.pinimg.com/736x/55/6f/a1/556fa1d17beb9365150bf5d33ca4ddb3.jpg",
    video: "https://github.com/BambieStudio/beauxbatons-quiz-familier/raw/refs/heads/main/assets/paonlicorne_video.mp4",
    desc: {
      en: "This familiar chose you because you are gentle, pure-hearted and deeply empathetic. You bring calm wherever you go, and your kindness is a quiet kind of magic that heals the people around you.",
      fr: "Ce familier vous a choisit parce-que vous êtes doux, au cœur pur et profondément empathique. Vous apportez le calme partout où vous allez, et votre bonté est une magie discrète qui soigne ceux qui vous entourent."
    }
  },
  peacock: {
    name: { en: "Ice Peacock", fr: "Paon de glace" },
    latin: "Pavo cryophoenix glacialis",
    img: "https://i.pinimg.com/736x/9c/f5/f4/9cf5f44d84cdb850e2e7329412ab7f1e.jpg",
    video: "https://github.com/BambieStudio/beauxbatons-quiz-familier/raw/refs/heads/main/assets/paonblanc_video.mp4",
    desc: {
      en: "This familiar chose you because you are poised, brilliant and unshakeable. Where the phoenix burns, you shine cold and flawless. You value perfection and grace, and nothing rattles you.",
      fr: "Ce familier vous a choisit parce-que vous êtes posé, brillant et inébranlable. Là où le phénix brûle, vous brillez, froid et sans défaut. Vous appréciez la perfection, la grâce, et rien ne vous trouble."
    }
  },
  owlfox: {
    name: { en: "Owl-Fox", fr: "Renard-hibou" },
    latin: "Vulpostrix sapiens argentea",
    img: "https://i.pinimg.com/736x/17/c1/b9/17c1b95a2bfc6533ee733b9f4533bf65.jpg",
    video: "https://github.com/BambieStudio/beauxbatons-quiz-familier/raw/refs/heads/main/assets/hibourenard_video.mp4",
    desc: {
      en: "This familiar chose you because you are clever, curious and a little mischievous. You see what others miss, you love a good secret, and your sharp mind always finds the hidden path.",
      fr: "Ce familier vous a choisit parce-que vous êtes malin, curieux et un brin espiègle. Vous voyez ce que les autres ne voient pas, vous adorez les petits secrets, et votre esprit vif trouve toujours un chalenge a relever."
    }
  }
};

// Chaque question : q (texte), cover (image avant le choix), a (réponses)
// Chaque réponse : [texte, animal, image]
const questions = [
  { q: { en: "Which wand chose you?", fr: "Quelle baguette vous a choisi ?" },
    cover: "https://i.pinimg.com/736x/2c/81/d3/2c81d3fc3e219d652649f8c465ae1a83.jpg", a: [
    [{ en: "Pale willow ,light as a feather", fr: "Saule pâle, léger comme une plume" }, "cat", "https://i.pinimg.com/736x/dc/b2/d7/dcb2d74772c518163ebe7736057c802b.jpg"],
    [{ en: "Soft cherry wood, with a unicorn-hair core", fr: "Cerisier tendre ✧ au cœur de crin de licorne" }, "fawn", "https://i.pinimg.com/736x/80/e1/c5/80e1c54ccc8c0a6ee4328a0f4c764aaa.jpg"],
    [{ en: "Polished ice-blue ash, cool to the touch", fr: "Frêne bleu glacé poli, frais au toucher" }, "peacock", "https://i.pinimg.com/736x/fe/ac/28/feac288fcfe2e20b5b560955679c0e40.jpg"],
    [{ en: "Twisty walnut, hiding a secret compartment", fr: "Noyer tortueux, cachant un compartiment secret" }, "owlfox", "https://i.pinimg.com/736x/a7/0a/fc/a70afc20959c03a2a9ae069c28545c00.jpg"]]},

  { q: { en: "What is your favourite subject?", fr: "Quelle est votre matière préférée ?" },
    cover: "https://i.pinimg.com/736x/2d/ee/cf/2deecf70dc8086e3d84bbbf0e74a3332.jpg", a: [
    [{ en: "Charms, elegance in every flick of the wrist", fr: "Sortilèges, l'élégance dans chaque mouvement du poignet" }, "cat", "https://i.pinimg.com/736x/f8/b5/dd/f8b5ddee4621a2565bf22951182be2aa.jpg"],
    [{ en: "Herbology & Magical Creatures", fr: "Botanique et Soins aux créatures magiques" }, "fawn", "https://i.pinimg.com/736x/60/84/6b/60846b55a5df705c1c9d860cd490b505.jpg"],
    [{ en: "Transfiguration, the art of perfect change", fr: "Métamorphose, l'art du changement d'apparence parfait" }, "peacock", "https://i.pinimg.com/736x/dd/ce/a2/ddcea259f08961fe137efd12a19da336.jpg"],
    [{ en: "Ancient Runes & Divination", fr: "Runes anciennes et Divination" }, "owlfox", "https://i.pinimg.com/736x/75/2a/9e/752a9ec401026c408e8b9ab7b323ba51.jpg"]]},

  { q: { en: "Which perfume do you wear?", fr: "Quel parfum portez-vous ?" },
    cover: "https://i.pinimg.com/736x/11/12/be/1112be74f0c63dd48d2252505bafe2b6.jpg", a: [
    [{ en: "White jasmine and warm cream", fr: "Jasmin blanc et crème tiède" }, "cat", "https://i.pinimg.com/736x/14/a4/6f/14a46fa221c6efa18c788e98bb3a42d3.jpg"],
    [{ en: "Fresh meadow, dew and wild roses", fr: "Prairie fraîche, rosée et roses sauvages" }, "fawn", "https://i.pinimg.com/736x/da/a6/07/daa60725ec6a137a04afcbe104b16a09.jpg"],
    [{ en: "Frozen mint and winter lavender", fr: "Menthe glacée et lavande d'hiver" }, "peacock", "https://i.pinimg.com/736x/47/74/1f/47741f8f12eee74bec87426effb72f5d.jpg"],
    [{ en: "Smoked cedar, old parchment and amber", fr: "Cèdre fumé, vieux parchemin et ambre" }, "owlfox", "https://i.pinimg.com/736x/3f/7c/7c/3f7c7ca33a076fb5e044dbd7ba10d7d4.jpg"]]},

  { q: { en: "What do you order at the tavern?", fr: "Que commandez-vous à la taverne ?" },
    cover: "https://i.pinimg.com/736x/93/16/4e/93164e5549ffd02644e614319f84560d.jpg", a: [
    [{ en: "A cup of warm milk with honey and vanilla", fr: "Une tasse de lait chaud au miel et à la vanille" }, "cat", "https://i.pinimg.com/736x/d2/08/bc/d208bc60df496c07531a9bf9733f617d.jpg"],
    [{ en: "Elderflower cordial", fr: "Un sirop de fleur de sureau" }, "fawn", "https://i.pinimg.com/736x/5c/7e/a3/5c7ea3e4d84f6fab66a6f8988eb7361b.jpg"],
    [{ en: "Iced silver-leaf champagne", fr: "Du champagne glacé aux feuilles d'argent" }, "peacock", "https://i.pinimg.com/736x/a1/e9/e1/a1e9e195976f973e777003457ca46b7b.jpg"],
    [{ en: "A mysterious brew you've never tried before", fr: "Un breuvage mystérieux que vous n'avez jamais goûté" }, "owlfox", "https://i.pinimg.com/736x/16/73/0c/16730c6b236ab7dd75389b6cfe31ffea.jpg"]]},

  { q: { en: "What is your best friend like?", fr: "Comment est votre meilleur(e) ami(e) ?" },
    cover: "https://i.pinimg.com/736x/62/29/ef/6229ef3e1ece45bddefc9f6393c6d3a5.jpg", a: [
    [{ en: "Loyal, but loves their own space", fr: "Quelqu'un de loyal, mais qui aime son espace" }, "cat", "https://i.pinimg.com/736x/5d/a2/a8/5da2a8198318a470dde058ae7d9a8e1e.jpg"],
    [{ en: "Soft-hearted, always there to listen", fr: "Quelqu'un de tendre, toujours là pour vous écouter" }, "fawn", "https://i.pinimg.com/736x/5c/85/9d/5c859dc984f1c427c16f64a017065882.jpg"],
    [{ en: "Ambitious, glamorous and effortlessly stylish", fr: "Quelqu'un d'ambitieux, de glamour et naturellement stylé" }, "peacock", "https://i.pinimg.com/736x/01/ec/74/01ec745406af789b54853a654c9cb54c.jpg"],
    [{ en: "Witty, sharp and full of surprises", fr: "Quelqu'un de drôle, de vif et plein de surprises" }, "owlfox", "https://i.pinimg.com/736x/65/03/74/650374759883a74ac47536a627f99e77.jpg"]]},

  { q: { en: "What do you wear to the ball?", fr: "Que portez-vous au bal ?" },
    cover: "https://i.pinimg.com/736x/63/e6/b8/63e6b89fc3e87760edc44c781002c90f.jpg", a: [
    [{ en: "A flowing gown with feather-light sleeves", fr: "Une robe fluide aux manches légères comme des plumes" }, "cat", "https://i.pinimg.com/736x/95/c1/dd/95c1ddf2a49abce8445dbf1a2d0d31e5.jpg"],
    [{ en: "A pastel dress embroidered with flowers", fr: "Une robe pastel brodée de fleurs" }, "fawn", "https://i.pinimg.com/736x/85/4d/92/854d92e123fc80f039ab4ab254910cb3.jpg"],
    [{ en: "A crystal gown that sparkles like frost", fr: "Une robe blanc cristal qui scintille comme le givre" }, "peacock", "https://i.pinimg.com/736x/6c/9c/20/6c9c2057194d6238c6b7ebf0f3482399.jpg"],
    [{ en: "A rich copper robe with a cloak", fr: "Une robe cuivrée somptueuse avec une cape" }, "owlfox", "https://i.pinimg.com/736x/00/07/66/000766a4a8bd3fe7ddb4d04e9bb478c1.jpg"]]},

  { q: { en: "How is your bedroom decorated?", fr: "Comment est décorée votre chambre ?" },
    cover: "https://i.pinimg.com/736x/45/b8/94/45b8947f49dba1ac0ca5b8f733d79706.jpg", a: [
    [{ en: "Cloud-soft cushions and a sunny window seat", fr: "Des coussins moelleux et une banquette ensoleillée près de la fenêtre" }, "cat", "https://i.pinimg.com/736x/bd/95/3f/bd953fb75a8194dcf39e753595f39fb2.jpg"],
    [{ en: "Plants everywhere and a window open to the garden", fr: "Des plantes partout et une fenêtre ouverte sur le jardin" }, "fawn", "https://i.pinimg.com/736x/29/07/95/2907951890e15ad7ef08dab534d3d10e.jpg"],
    [{ en: "Mirrors, chandeliers and gleaming silver", fr: "Des miroirs, des lustres et de l'argent étincelant" }, "peacock", "https://i.pinimg.com/736x/81/54/32/815432b5c3292d61349ab3aed759bfc1.jpg"],
    [{ en: "Towers of books, maps and curious trinkets", fr: "Des tours de livres, des cartes et de curieux bibelots" }, "owlfox", "https://i.pinimg.com/736x/59/9f/ed/599fedb4365afddad3affff739646942.jpg"]]},

  { q: { en: "Your partner gives you a bouquet. It is…", fr: "Votre partenaire vous offre un bouquet. Il est…" },
    cover: "https://i.pinimg.com/736x/81/7f/95/817f95b14d1eb0db8c1f9621d65bee49.jpg", a: [
    [{ en: "White lilies tied with a silk ribbon", fr: "De lys blancs noués d'un ruban de soie" }, "cat", "https://i.pinimg.com/736x/53/34/7e/53347e1b23c61d12cb115da499897c79.jpg"],
    [{ en: "Wildflowers picked that very morning", fr: "De fleurs sauvages cueillies le matin même" }, "fawn", "https://i.pinimg.com/736x/de/64/d2/de64d2d00f450f09f42c5305eac70009.jpg"],
    [{ en: "Frosted blue delphiniums and silver thistle", fr: "De delphiniums bleu givré et de chardons argentés" }, "peacock", "https://i.pinimg.com/736x/db/a7/19/dba719c5a77147ace63d52bbd88fbc35.jpg"],
    [{ en: "Odd, rare blooms, each with a hidden meaning", fr: "De fleurs rares et étranges, chacune au sens caché" }, "owlfox", "https://i.pinimg.com/736x/5c/ea/44/5cea444a5804b34453e254327cbaacfe.jpg"]]},

  { q: { en: "Where do you prefer to study?", fr: "Où préférez-vous étudier ?" },
    cover: "https://i.pinimg.com/736x/c7/78/9e/c7789e792e73556a76507fb1156a2888.jpg", a: [
    [{ en: "Curled up in a sunny corner of the castle", fr: "Blotti dans un coin ensoleillé du château" }, "cat", "https://i.pinimg.com/736x/6d/90/8c/6d908c5038fae15c042d28712f82405c.jpg"],
    [{ en: "Under a tree in the gardens", fr: "Sous un arbre dans les jardins" }, "fawn", "https://i.pinimg.com/736x/a3/48/12/a3481277c4268fca1213335a6ca80fdc.jpg"],
    [{ en: "The grand library, at the best table", fr: "Dans la grande bibliothèque, à la meilleure table" }, "peacock", "https://i.pinimg.com/736x/ff/ab/e5/ffabe5371641f4bebb5fa0be837a4d81.jpg"],
    [{ en: "At the tavern, talking with people at the same time", fr: "À la taverne, en discutant avec plusieurs personnes" }, "owlfox", "https://i.pinimg.com/736x/58/58/4f/58584f97c0836caf11c2227d767b0ba5.jpg"]]},

  { q: { en: "A spell backfires in class. What do you do?", fr: "Un sortilège tourne mal en classe. Que faites-vous ?" },
    cover: "https://i.pinimg.com/736x/ea/90/bb/ea90bbc459a548064e31983fad37be08.jpg", a: [
    [{ en: "Pretend it was exactly what you meant to do", fr: "Faire comme si c'était exactement ce que vous vouliez faire" }, "cat", "https://i.pinimg.com/736x/62/23/b2/6223b27f90d197e10e5674e4617f2d67.jpg"],
    [{ en: "Check that everyone is okay first", fr: "Vérifier d'abord que tout le monde va bien" }, "fawn", "https://i.pinimg.com/736x/cf/87/44/cf8744657996d1fc28455eea8aab160c.jpg"],
    [{ en: "Fix it flawlessly before anyone notices", fr: "Le réparer sans faute avant que personne ne le remarque" }, "peacock", "https://i.pinimg.com/736x/87/bd/91/87bd91cbd4779849353f1b19035f9da7.jpg"],
    [{ en: "Study what went wrong; it's fascinating", fr: "Étudier ce qui n'a pas marché ; c'est fascinant" }, "owlfox", "https://i.pinimg.com/736x/63/4e/b9/634eb9570ad167a19761bc1a5f7403ea.jpg"]]}
];

// ---------- Outils ----------
const $ = id => document.getElementById(id);
const screens = document.querySelectorAll(".screen");
let current = 0, scores, selected = null;

function show(id){ screens.forEach(s => s.classList.toggle("active", s.id === id)); }
function shuffle(arr){ return [...arr].sort(() => Math.random() - 0.5); }

// Remplit une boîte avec une image (no-referrer aide les images Pinterest à se charger)
function setPicture(box, src, alt){
  box.innerHTML = "";
  const img = new Image();
  img.alt = alt;
  img.referrerPolicy = "no-referrer";
  img.onerror = () => console.warn("Image not found:", src);
  img.src = src;
  box.appendChild(img);
}

// Applique la langue aux textes fixes de la page (ceux qui ont data-i18n)
function applyLang(){
  document.documentElement.lang = lang;
  document.title = lang === "fr" ? "Quiz du familier de Beauxbatons" : "Beauxbatons Familiar Quiz";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(ui[el.dataset.i18n]);
  });
  document.querySelectorAll(".lang button").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
}

// ---------- Quiz ----------
function start(){
  current = 0;
  scores = { cat: 0, fawn: 0, peacock: 0, owlfox: 0 };
  show("quiz");
  render();
}

function render(){
  const item = questions[current];
  selected = null;
  $("counter").textContent = t(ui.counter).replace("{n}", current + 1).replace("{t}", questions.length);
  $("bar").style.width = `${(current / questions.length) * 100}%`;
  $("question").textContent = t(item.q);
  if (item.cover) setPicture($("preview"), item.cover, "");
  else $("preview").innerHTML = "";
  $("nextBtn").disabled = true;
  $("nextBtn").textContent = current === questions.length - 1 ? t(ui.see) : t(ui.next);
  $("answers").innerHTML = "";

  shuffle(item.a).forEach(([text, key, url]) => {
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.textContent = t(text);
    btn.addEventListener("click", () => {
      document.querySelectorAll(".answer").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selected = key;
      setPicture($("preview"), url || `images/q${current + 1}-${key}.png`, t(text));
      $("preview").classList.remove("pop"); void $("preview").offsetWidth; $("preview").classList.add("pop");
      $("nextBtn").disabled = false;
    });
    $("answers").appendChild(btn);
  });
}

function next(){
  if (!selected) return;
  scores[selected]++;
  current++;
  current < questions.length ? render() : showResult();
}

function setVideo(el, src, poster){
  el.pause();
  el.src = src;
  if (poster) el.poster = poster;
  el.muted = true;
  el.loop = true;
  el.load();
  el.play().catch(() => {});
}

function showResult(){
  const max = Math.max(...Object.values(scores));
  const winners = Object.keys(scores).filter(k => scores[k] === max);
  const key = winners[Math.floor(Math.random() * winners.length)]; // égalité : tirage au sort
  const a = animals[key];

  setPicture($("portrait"), a.img, t(a.name));
  setVideo($("wide"), a.video, a.img);
  $("animalName").textContent = t(a.name);
  $("latin").textContent = a.latin;
  $("desc").textContent = t(a.desc);

  show("result");
}

// ---------- Démarrage ----------
Object.values(animals).forEach(a => {
  const box = document.createElement("div");
  box.className = "familiar";
  setPicture(box, a.img, t(a.name));
  $("familiars").appendChild(box);
});

document.querySelectorAll(".lang button").forEach(b => {
  b.addEventListener("click", () => { lang = b.dataset.lang; applyLang(); });
});

$("startBtn").addEventListener("click", start);
$("nextBtn").addEventListener("click", next);
$("restartBtn").addEventListener("click", start);

applyLang();
