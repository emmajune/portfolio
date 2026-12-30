/* 
 * Party parrot gifs from http://cultofthepartyparrot.com
 * Circular mouse trail logic from Tim Tilton on Dynamic Drive http://dynamicdrive.com/dynamicindex13/circletext.htm
 */

//from https://codepen.io/Mryosojmlf/pen/bKvxMe


const allParrots = ["6-7parrot", "mergetrainparrot", "60fpsparrot", "metalparrot", "African_Grey", "michaeljacksonparrot", "Cinnamon_Cockatiel", "middleparrot", "Cinnamon_Conure", "minionparrot", "Galah_Cockatoo", "mongodbparrot", "Great_Black_Cockatoo", "moonparrot", "Grey_Cockatiel", "moonwalkingparrot", "Lutino_Cockatiel", "mustacheparrot", "Macaw", "nextparrot", "Pink_Cockatoo", "nodeparrot", "Sulphur-Crested_Cockatoo", "norwegianblueparrot", "Sun_Conure", "notedparrot", "Turquoise_Green_Cheek_Conure", "nyanparrot", "White_Cockatoo", "old-man-yells-at-parrot", "White_Faced_Cockatiel", "oldtimeyparrot", "accessibleparrot", "opensourceparrot", "angelparrot", "originalparrot", "angryparrot", "oriolesparrot", "astronautparrot", "papalparrot", "asyncparrot", "parrot", "aussiecongaparrot", "parrotnotfound", "aussieparrot", "parrotparrot", "aussiereversecongaparrot", "parrotpoop", "autonomousparrot", "party-11ty", "backwardsparrot", "party-k8s", "badparrot", "party-wizard", "balconyparrot", "partyannoyedbird", "bananaparrot", "partyblob", "batparrot", "partyblobcat", "beerparrot", "partycage", "beltparrot", "partyfieri", "beretparrot", "partyfsjal", "bikerparrot", "partygeeko", "biparrot", "partygfm", "birthdaypartyparrot", "partygopher", "blondesassyparrot", "partygritty", "bluescluesparrot", "partykeanu", "bluntparrot", "partymoogle", "blurryparrot", "partyoriole", "bobaparrot", "partyowl", "bobrossparrot", "partyparrot", "boomparrot", "partypear", "bootlegparrot", "partypicard", "boredparrot", "partyrocket", "bouncingparrot", "partysloth", "braveheartparrot", "partytux", "brazilianfanparrot", "partywumpus", "brazilianplayerparrot", "pear-parrots", "brideparrot", "phparrot", "bugparrot", "picassoparrot", "bunnyparrot", "pingpongparrot", "cakeparrot", "pirateparrot", "calvinist_parrot", "pizzaparrot", "capsparrot", "playcatchleftparrot", "catparrot", "playcatchrightparrot", "ceilingparrot", "pokeparrot", "chefkissparrot", "popcornparrot", "chefparrot", "popcornparrotofdarkness", "chicoparrot", "portalblueparrot", "chillparrot", "portalorangeparrot", "christmasparrot", "portalparrot", "clownparrot", "preetjusticeparrot", "coffeeparrot", "pumpkinparrot", "confusedparrot", "pythonparrot", "congadoge", "quadparrot", "congaparrot", "quantumparrot", "congapartyparrot", "raceconditionparrot", "copparrot", "reactparrot", "covid19parrot", "redbullparrot", "croissantparrot", "redenvelopeparrot", "cryingjordanparrot", "redhatparrot", "cryptoparrot", "resonatingredparrot", "cursedparrot", "reversecongaparrot", "dabparrot", "reverseparrot", "dadparrot", "reverseportalblueparrot", "daftpunkparrot", "reverseportalorangeparrot", "dailyparrot", "revertitparrot", "darkbeerparrot", "revolutionparrot", "darkmodeparrot", "richpartyparrot", "databaseparrot", "ripparrot", "dealwithitnowparrot", "rotatingparrot", "dealwithitparrot", "rubyparrot", "deletedparrot", "ryangoslingparrot", "deployparrot", "rythmicalparrot", "discoduck", "sadparrot", "discoparrot", "sassyparrot", "dizzyparrot", "schnitzelparrot", "docparrot", "scienceparrot", "dogeparrot", "sherlockholmesparrot", "donutparrot", "shipitparrot", "dreidelparrot", "shortparrot", "drupal_parrot", "shufflefurtherparrot", "espressomartiniparrot", "shuffleparrot", "ethparrot", "shufflepartyparrot", "everythingsfineparrot", "sidewaysparrot", "evilparrot", "sintparrot", "exceptionallyfastparrot", "sithparrot", "explodyparrot", "skiparrot", "fadingparrot", "sleepingparrot", "fastparrot", "slomoparrot", "fasttwinsparrot", "slowparrot", "fidgetparrot", "sneezyparrot", "fiestaparrot", "soccerparrot", "fixparrot", "sombreroparrot", "flowerparrot", "sovjetparrot", "flyingmoneyparrot", "spinningparrot", "flyingspaghettiparrot", "spyparrot", "footballparrot", "stableparrot", "frenchparrot", "stalkerparrot", "gentlemanparrot", "standupparrot", "giftparrot", "stayhomeparrot", "githubparrot", "stayhomeparrotcloser", "glimpseparrot", "stayhomeparrotwindow", "googlyeyesparrot", "staytfhomeparrot", "gothparrot", "stubparrot", "groomparrot", "sushiparrot", "grouchoparrot", "svelteparrot", "gumiparrot", "tacoparrot", "hackerparrot", "temporaltableparrot", "halalparrot", "tennisparrot", "hamburgerparrot", "thankyouparrot", "hanamiparrot", "thefastestparrot", "hardhatparrot", "thegrokeparrot", "haroldparrot", "thisisfineparrot", "harpoparrot", "threadparrot", "harrypotterparrot", "thumbsupparrot", "hdrparrot", "tiedyeparrot", "headbangingparrot", "tinfoilhatparrot", "headingparrot", "tpparrot", "headsetparrot", "transparront", "hmmparrot", "tripletsparrot", "horizontalparrot", "trollparrot", "hypnoparrot", "turndownforwatchparrot", "hypnoparrotdark", "twinsparrot", "hypnoparrotlight", "ultrafastparrot", "icecreamparrot", "unicornparrot", "illuminatiparrot", "uparrowparrot", "imposterparrot", "upvoteparrot", "innersourceparrot", "vacationparrot", "inverseparrot", "vaccineparrot", "invisibleparrot", "verticalparrot", "jediparrot", "vibepartycat", "jumpingparrot", "vikingparrot", "jumpingparrotjr", "vueparrot", "kindasusparrot", "wave1parrot", "krakenparrot", "wave2parrot", "laptop_parrot", "wave3parrot", "levitationparrot", "wave4parrot", "loadingparrot", "wave5parrot", "loveparrot", "wave6parrot", "luckyparrot", "wave7parrot", "mailparrot", "wave8parrot", "maracasparrot", "wave9parrot", "mardigrasparrot", "wendyparrot", "margaritaparrot", "wfhparrot", "marshmallowparrot", "whitewalkerparrot", "maskparrot", "wholepizzaparrot", "mateparrot", "wineparrot", "matrixparrot", "witnessprotectionparrot", "meldparrot", "yeetparrot", "mergeconflictparrot", "yosemitesamparrot", "mergedparrot", "zombieparrot", "mergeimmediatelyparrot", "zoukparrot"];

function randomParrotUrl() {
    return 'parrots/' + allParrots[Math.round(Math.random() * (allParrots.length - 1))] + '.gif'
}

const stylesheet = new CSSStyleSheet();

stylesheet.replaceSync(`
  [class*='parrot'] {
    position: absolute;
    height: 35px; 
    width: 35px;
    background-repeat: no-repeat;
    background-size: 100% auto;
    z-index: 999999;
  }

  .parrot-1 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-2 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-3 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-4 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-5 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-6 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-7 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-8 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-9 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-10 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-11 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-12 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-13 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-14 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-15 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-16 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-17 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-18 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-19 {
    background-image: url('${randomParrotUrl()}');
  }

  .parrot-20 {
    background-image: url('${randomParrotUrl()}');
  }
`)

document.adoptedStyleSheets.push(stylesheet);

const PARROTS = 25,
      SIZE = 30,
      SPACING = 4,
      DIAMETER = 30,
      ROTATION = 0.1,
      SPEED = 0.3,
      OFFSET = 20;

let parrots = [],
    a = Math.round(SIZE * DIAMETER * 0.208333),
    current = OFFSET,
    mouse = {
      x: a + OFFSET,
      y: a + OFFSET
    };

// populate parrots
for (let i = 0; i < PARROTS; i++) {
  parrots[i] = new Parrot(i);
}

function Parrot(i) {
  this.x = 0;
  this.y = 0;
  this.X = 0;
  this.Y = 0;
  this.div = document.createElement('div');
  this.div.id = 'parrot-' + i;
  this.div.className = 'parrot-' + getRandom(1,20);
  document.body.appendChild(this.div);
  console.log(this.div);
};

function placeParrot(parrot, x, y) {
  parrot.x = x;
  parrot.y = y;
  parrot.div.style.left = parrot.x + 'px';
  parrot.div.style.top = parrot.y + 'px';
}

function makeCircle() {
  let parrot;
  current -= ROTATION;
  for (let i = PARROTS - 1; i > -1; --i) {
    parrot = parrots[i];
    parrot.div.style.top = Math.round(parrot.y + a * Math.sin((current + i) / SPACING) - 15) + 'px';
    parrot.div.style.left = Math.round(parrot.x + a * Math.cos((current + i) / SPACING)) + 'px';
  }
}

addEventListener("mousemove", function(e) {
  mouse.x = e.pageX;
  mouse.y = e.pageY;
});

function getRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function draw() {
  let parrot = parrots[0];
  let prevParrot = parrots[0];
  parrot.x = parrot.X += (mouse.x - parrot.X) * SPEED;
  parrot.y = parrot.Y += (mouse.y - parrot.Y) * SPEED;
  for (let i = PARROTS - 1; i > 0; --i) {
    parrot = parrots[i];
    prevParrot = parrots[i-1];
    parrot.x = parrot.X += (prevParrot.x - parrot.X) * SPEED;
    parrot.y = parrot.Y += (prevParrot.y - parrot.Y) * SPEED;
  }
  makeCircle();
  requestAnimationFrame(draw);
}

draw();


`
["6-7parrot", "mergetrainparrot", 60fpsparrot", "metalparrot", "African_Grey", "michaeljacksonparrot", "Cinnamon_Cockatiel", "middleparrot", "Cinnamon_Conure", "minionparrot", "Galah_Cockatoo", "mongodbparrot", "Great_Black_Cockatoo", "moonparrot", "Grey_Cockatiel", "moonwalkingparrot", "Lutino_Cockatiel", "mustacheparrot", "Macaw", "nextparrot", "Pink_Cockatoo", "nodeparrot", "Sulphur-Crested_Cockatoo", "norwegianblueparrot", "Sun_Conure", "notedparrot", "Turquoise_Green_Cheek_Conure", "nyanparrot", "White_Cockatoo", "old-man-yells-at-parrot", "White_Faced_Cockatiel", "oldtimeyparrot", "accessibleparrot", "opensourceparrot", "angelparrot", "originalparrot", "angryparrot", "oriolesparrot", "astronautparrot", "papalparrot", "asyncparrot", "parrot", "aussiecongaparrot", "parrotnotfound", "aussieparrot", "parrotparrot", "aussiereversecongaparrot", "parrotpoop", "autonomousparrot", "party-11ty", "backwardsparrot", "party-k8s", "badparrot", "party-wizard", "balconyparrot", "partyannoyedbird", "bananaparrot", "partyblob", "batparrot", "partyblobcat", "beerparrot", "partycage", "beltparrot", "partyfieri", "beretparrot", "partyfsjal", "bikerparrot", "partygeeko", "biparrot", "partygfm", "birthdaypartyparrot", "partygopher", "blondesassyparrot", "partygritty", "bluescluesparrot", "partykeanu", "bluntparrot", "partymoogle", "blurryparrot", "partyoriole", "bobaparrot", "partyowl", "bobrossparrot", "partyparrot", "boomparrot", "partypear", "bootlegparrot", "partypicard", "boredparrot", "partyrocket", "bouncingparrot", "partysloth", "braveheartparrot", "partytux", "brazilianfanparrot", "partywumpus", "brazilianplayerparrot", "pear-parrots", "brideparrot", "phparrot", "bugparrot", "picassoparrot", "bunnyparrot", "pingpongparrot", "cakeparrot", "pirateparrot", "calvinist_parrot", "pizzaparrot", "capsparrot", "playcatchleftparrot", "catparrot", "playcatchrightparrot", "ceilingparrot", "pokeparrot", "chefkissparrot", "popcornparrot", "chefparrot", "popcornparrotofdarkness", "chicoparrot", "portalblueparrot", "chillparrot", "portalorangeparrot", "christmasparrot", "portalparrot", "clownparrot", "preetjusticeparrot", "coffeeparrot", "pumpkinparrot", "confusedparrot", "pythonparrot", "congadoge", "quadparrot", "congaparrot", "quantumparrot", "congapartyparrot", "raceconditionparrot", "copparrot", "reactparrot", "covid19parrot", "redbullparrot", "croissantparrot", "redenvelopeparrot", "cryingjordanparrot", "redhatparrot", "cryptoparrot", "resonatingredparrot", "cursedparrot", "reversecongaparrot", "dabparrot", "reverseparrot", "dadparrot", "reverseportalblueparrot", "daftpunkparrot", "reverseportalorangeparrot", "dailyparrot", "revertitparrot", "darkbeerparrot", "revolutionparrot", "darkmodeparrot", "richpartyparrot", "databaseparrot", "ripparrot", "dealwithitnowparrot", "rotatingparrot", "dealwithitparrot", "rubyparrot", "deletedparrot", "ryangoslingparrot", "deployparrot", "rythmicalparrot", "discoduck", "sadparrot", "discoparrot", "sassyparrot", "dizzyparrot", "schnitzelparrot", "docparrot", "scienceparrot", "dogeparrot", "sherlockholmesparrot", "donutparrot", "shipitparrot", "dreidelparrot", "shortparrot", "drupal_parrot", "shufflefurtherparrot", "espressomartiniparrot", "shuffleparrot", "ethparrot", "shufflepartyparrot", "everythingsfineparrot", "sidewaysparrot", "evilparrot", "sintparrot", "exceptionallyfastparrot", "sithparrot", "explodyparrot", "skiparrot", "fadingparrot", "sleepingparrot", "fastparrot", "slomoparrot", "fasttwinsparrot", "slowparrot", "fidgetparrot", "sneezyparrot", "fiestaparrot", "soccerparrot", "fixparrot", "sombreroparrot", "flowerparrot", "sovjetparrot", "flyingmoneyparrot", "spinningparrot", "flyingspaghettiparrot", "spyparrot", "footballparrot", "stableparrot", "frenchparrot", "stalkerparrot", "gentlemanparrot", "standupparrot", "giftparrot", "stayhomeparrot", "githubparrot", "stayhomeparrotcloser", "glimpseparrot", "stayhomeparrotwindow", "googlyeyesparrot", "staytfhomeparrot", "gothparrot", "stubparrot", "groomparrot", "sushiparrot", "grouchoparrot", "svelteparrot", "gumiparrot", "tacoparrot", "hackerparrot", "temporaltableparrot", "halalparrot", "tennisparrot", "hamburgerparrot", "thankyouparrot", "hanamiparrot", "thefastestparrot", "hardhatparrot", "thegrokeparrot", "haroldparrot", "thisisfineparrot", "harpoparrot", "threadparrot", "harrypotterparrot", "thumbsupparrot", "hdrparrot", "tiedyeparrot", "headbangingparrot", "tinfoilhatparrot", "headingparrot", "tpparrot", "headsetparrot", "transparront", "hmmparrot", "tripletsparrot", "horizontalparrot", "trollparrot", "hypnoparrot", "turndownforwatchparrot", "hypnoparrotdark", "twinsparrot", "hypnoparrotlight", "ultrafastparrot", "icecreamparrot", "unicornparrot", "illuminatiparrot", "uparrowparrot", "imposterparrot", "upvoteparrot", "innersourceparrot", "vacationparrot", "inverseparrot", "vaccineparrot", "invisibleparrot", "verticalparrot", "jediparrot", "vibepartycat", "jumpingparrot", "vikingparrot", "jumpingparrotjr", "vueparrot", "kindasusparrot", "wave1parrot", "krakenparrot", "wave2parrot", "laptop_parrot", "wave3parrot", "levitationparrot", "wave4parrot", "loadingparrot", "wave5parrot", "loveparrot", "wave6parrot", "luckyparrot", "wave7parrot", "mailparrot", "wave8parrot", "maracasparrot", "wave9parrot", "mardigrasparrot", "wendyparrot", "margaritaparrot", "wfhparrot", "marshmallowparrot", "whitewalkerparrot", "maskparrot", "wholepizzaparrot", "mateparrot", "wineparrot", "matrixparrot", "witnessprotectionparrot", "meldparrot", "yeetparrot", "mergeconflictparrot", "yosemitesamparrot", "mergedparrot", "zombieparrot", "mergeimmediatelyparrot", "zoukparrot"]
`