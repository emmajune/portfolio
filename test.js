javascript:(()=>{
    const level = prompt("On a scale of 1-3, how much stimulation do u crave?");
    const srcs=['https://emmaj.org/cursoreffects.js', 'https://emmaj.org/bugmarklet.js', 'https://emmaj.org/spidercursor.js', 'https://emmaj.org/neko.js'];srcs.forEach(src=>{const script = document.createElement('script');script.src = src;document.body.appendChild(script);});
    if (+level > 1) {
        const script = document.createElement('script');script.src = 'https://emmaj.org/mouselight.js';document.body.appendChild(script);
    };
    if (level > 2) {
        (_=>{document.querySelector('a').style.display='none';import('https://quinten.github.io/tomato-smash/index.js').then(_=>{new TomatoSmash.Game()})})();
    };
})();