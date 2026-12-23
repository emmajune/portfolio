import jdenticon from './jdenticon.min.js';
import {rando} from './rando.min.js'
window.jdenticon_config = {
    lightness: {
        color: [.7, .8],
        grayscale: [.7, .8]
    },
    saturation: {
        color: 1.00,
        grayscale: 1.00
    },
    backColor: '#00000000'
};
function generateFavicon() {
    const baseLogoSvg = `<clipPath><path d="m0 0h64v64h-64v-64z"/></clipPath><path d="m0 0v64h64v-64h-64zm14.455078 8.1523438 26.00586 8.8437502-2.263672 6.673828-18.386719-6.253906-2.333985 6.880859 11.775391 4.005859-2.277344 6.716797-11.77539-4.003906-2.669922 7.871094 18.595703 6.324219-2.263672 6.673828-26.2128905-8.914063 11.8066405-34.8183592zm38.648438 1.1210937 3.61914 26.2675785c0.561371 4.07611-0.072199 7.348759-1.898437 9.816406-1.817338 2.455917-4.810817 3.967819-8.980469 4.537109-3.694888 0.504466-6.851097-0.126549-9.470703-1.892578-2.610708-1.777756-4.160438-4.429794-4.646485-7.958984l-0.484374-3.513672 7.52539-1.027344 0.197266 1.439453c0.348192 2.528222 0.994774 4.20547 1.939453 5.033203 0.94326 0.817411 2.220013 1.116308 3.830078 0.896485 1.455248-0.198688 2.501622-0.741232 3.136719-1.626953 0.633672-0.89604 0.786921-2.520254 0.46289-4.873047l-3.574218-25.958985 8.34375-1.1386715zm9.40039 40.9394535 0.660156 4.789062-29.59375 4.041016-0.658203-4.789063 29.591797-4.041015z" fill="#000000" fill-rule="evenodd"/>`;
    const jdenticonSvg = jdenticon.toSvg(rando(), 64);
    const logoSvg = `
        <svg id="logo" width="64" height="64" fill="none" stroke-linecap="square" stroke-miterlimit="10" version="1.1" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <rect width="64" height="64" fill="white"></rect>
            ${jdenticonSvg}
            ${baseLogoSvg}
        </svg>
    `;
    favicon.href = 'data:image/svg+xml,' + encodeURIComponent(logoSvg);
    // console.log(favicon.href)
}

const directChildren = document.body.children;

for (let directChild of directChildren) {
    directChild.onfocus = generateFavicon;
}


function randInterval(f, range) {
    setTimeout(
        ()=>{
            f(),
            randInterval(f, range);
        },
        rando(...range, "float")
    )
}


randInterval(generateFavicon, [800, 1400])


// document.body.onpointerdown = chaos;
// document.body.onpointerover = chaos;
// document.body.onpointermove = chaos
// document.body.oncontextmenu = chaos;
// document.body.onfocus = chaos;
// document.body.onblur = chaos;

