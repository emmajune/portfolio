const toggleTapestryMode = () => {
    var tapestryMode = localStorage.getItem("tapestryMode");
    if (tapestryMode === "on") {
        tapestryMode = "off";
    } else {
        tapestryMode = "on";
    }
    localStorage.setItem("tapestryMode", tapestryMode)
    tapestryToggle.innerHTML = `toggle tapestry mode (${tapestryMode})`
}

tapestryToggle.innerHTML = `toggle tapestry mode (${localStorage.getItem("tapestryMode") || "off"})`
tapestryToggle.onclick = toggleTapestryMode;

const toggleMoreOptions = () => {
    const moreOptionsElem = document.getElementById("moreOptions");
    localStorage.setItem("moreOptions", !moreOptionsElem.open);
    if (mOSum.innerHTML === 'show less') {
        mOSum.innerHTML = 'more options';
    } else {
        mOSum.innerHTML = "show less";
    }
}

if (localStorage.getItem("moreOptions") === "true") {
    moreOptions.open = true;
    mOSum.innerHTML = 'show less';
} else if (localStorage.getItem("moreOptions") === null) {
    moreOptions.open = true;
    mOSum.innerHTML = 'show less';
} else {
    moreOptions.open = false;
    mOSum.innerHTML = 'more options';
}
moreOptions.onclick = toggleMoreOptions;


function showModal(modalName) {
    modalDict = {
        "about":

`This website models 1 million points of 2-7D* strange attractors and chaotic systems, which I'm calling 'tractors for fun. It uses the DeckGL library for efficient GPU-based visualization and the Runge-Kutta 4 (RK4)** method to integrate the systems.

But, what do the systems model, you might ask? You can learn more about each system by following its respective link in the first dropdown menu. Though they often don't model anything.....


*The fourth dimension is line-width/point-size, the fifth is color (which otherwise just conveys plotting order), the sixth replaces points with normalized alphanumeric characters, and the seventh is conveyed through rotation of these characters.
            
**Because the RK4 method isn't dynamic or symplectic, it fails to integrate most stiff and Hamiltonian systems.

(Learn more about strange attractors here: <a href="https://katelovesmath.com/the-complex-sensitivity-of-a-strange-attractor)">The Complex Sensitivity of a Strange Attractor</a>).
            
TIP: If you can\'t see an attractor, please zoom in or zoom out until you can. You also might need to click "draw tractor" again.`
        

        , "license": 

`All code is licensed under the <a href="https://firstdonoharm.dev/version/3/0/full.html">Hippocratic License (HL3-FULL)</a>, except where specified otherwise. While this license does an amazing job at regulating unethical usage of my code overall, there are cases in which its scope seems too restrictive. For instance, sections that prohibit relationships with authoritarian regimes may incidentally restrict people the regime harm. Further, while I understand the purpose and utility of clause 7.3, convictions of serious crimes issued by courts that are themselves authoritarian should be taken with many grains of salt.

In that vein, if I'm concerned you're using my code or a derivative thereof unethically, I'll contact you to seek clarity on the ethics of your situation when appropriate and, when necessary, pursue remediation <em>before I consider</em> legal action.

If you believe this license may affect you unjustly, if you want to include a clause like the above in a fork of my code, or if you just have a question, please reach out! My email is emmaknisbacher@gmail.com.


This website utilizes <a href="https://deck.gl/">Deck.gl</a>, the most performant open-source visualization library, to render each attractor and chaotic system. It also uses <a href="https://randojs.com/">Rando.js</a> to generate evenly-distributed psuedorandom numbers and "merge-images" to combine multiple rendered systems into a downloadable image. Each of these packages use the MIT License. Specific sections of my code which are taken from or inspired by other sources are labelled as such in comments on github.

Lastly, it uses the font, <a href="https://www.brailleinstitute.org/freefont/">Atkinson Hyperlegible Next</a>, which was designed by the Braille Institute to be as visually accessible as possible.`, 
    }
    dialog_text.innerHTML = modalDict[modalName].replaceAll('\n', '<br/>');
    reusable_dialog.showModal();
}