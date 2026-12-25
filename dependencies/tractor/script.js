// constants
import localTractors from "./localTractors.js";
import { rando } from "../rando.min.js"
import { Deck, LineLayer, PointCloudLayer, ScatterplotLayer, TextLayer, OrbitView, MapView } from "./deck.min.js";
import { getTractorLocal, flatXYZ } from "./tractorGen.js";
import { cmaps, fancyCmaps } from "./cmaps.js";
import { mergeImages } from "./merge-images.js";

const nSteps = 1000000

var plot = undefined
var isEmpty = true
// utility functions
function capitalize(str) {
    return str[0].toUpperCase() + str.slice(1)
}
function min(arr) {
    var minval = arr[0]                
    for (let i = 0; i<arr.length; i++) {
        let num = arr[i]
        if (num < minval) {
            minval = num
        }
    }
    return minval
}
function max(arr) {
    var maxval = arr[0]                
    for (let i = 0; i<arr.length; i++) {
        let num = arr[i]
        if (num > maxval) {
            maxval = num
        }
    }
    return maxval
}

function quantize(range, n) {
    const qVals = new Float64Array(n)
    let n2 = n/(range.length - 1)
    for (let i = 0; i < range.length - 1; i++) {
        const step = (range[i+1] - range[i])/n2
        const start = range[i]
        for (let j = 0; j < n2; j++) {
        const interm = start + step*j
        qVals[i*Math.floor(n2) + j] = Math.floor(interm)
        }
        qVals[n-1] = range[range.length-1]
        qVals[n-2] = Math.floor((qVals[n-1] + qVals[n-3])/2)
        
    }
        return qVals
}
function quantizeRGB(colors, n) {
    const reds = new Float64Array(colors.length);
    const greens = new Float64Array(colors.length);
    const blues = new Float64Array(colors.length);
    // const flatRGB = new Float64Array(colors.length*3);
    for (let i = 0; i < colors.length; i++) {
        let color = colors[i]
        reds[i] = (color[0])
        greens[i] = (color[1])
        blues[i] = (color[2])
    }
    return {
        r: quantize(reds, n),
        g: quantize(greens, n),
        b: quantize(blues, n)
    }
}
function interpRGB(nVals, colors) {
    const mLength = colors.length
    const rMap = new Float64Array(mLength)
    const gMap= new Float64Array(mLength)
    const bMap = new Float64Array(mLength)
    for (let i = 0; i<colors.length; i++) {
        rMap[i] = colors[i][0]
        gMap[i] = colors[i][1]
        bMap[i] = colors[i][2]
    }
    const nVLen = nVals.length
    const r = new Float64Array(nVLen)
    const g = new Float64Array(nVLen)
    const b = new Float64Array(nVLen)
    for (let i = 0; i<nVLen; i++) {
        const nVal = nVals[i]
        if (nVal===0) {
            r[i] = rMap[0]
            g[i] = gMap[0]
            b[i] = bMap[0]
        }
        else {
            const pos = Math.abs(nVal*mLength - 1)
            const roughPos = Math.floor(pos)
            if (roughPos===mLength-1) {
                r[i] = rMap[roughPos]
                g[i] = gMap[roughPos]
                b[i] = bMap[roughPos]
            }
            else {
                const prevR = rMap[roughPos]
                const nextR = rMap[roughPos + 1]
                r[i] = Math.round(prevR + (nextR - prevR)*nVal)
                const prevG = gMap[roughPos]
                const nextG = gMap[roughPos + 1]
                g[i] = Math.round(prevG + (nextG - prevG)*nVal)
                const prevB = bMap[roughPos]
                const nextB = bMap[roughPos + 1]
                b[i] = Math.round(prevB + (nextB - prevB)*nVal)
            }
        }
    }
    return {r,g,b}
}
function midpoint(Tractor) {
    const x = Tractor.Xs
    const y = Tractor.Ys
    const z = Tractor?.Zs
    const u = Tractor?.Ws
    const point = []
    point.push((min(x) + max(x))/2)
    point.push((min(y) + max(y))/2)
    if (z) {
        point.push((min(z) + max(z))/2)
    }
    if (u) {
        point.push((min(u) + max(u))/2)
    }
    return point
}
function getColor(colors, i) {
    return [colors.r[i], colors.g[i], colors.b[i]]
}

function normalize(coords, minval, maxval, ratio = 1) {
    var maxval = max(coords)
    var minval = min(coords)
    const spread = maxval - minval
    for (var i = 0; i < coords.length; i++) {
        const coord = coords[i]
        coords[i] = (coord - minval)/spread * ratio
    }
}




function moveToBg() {
    var bgLayer = new Image();
    bgLayer.src = plot.canvas.toDataURL('image/png', 1);
    deckgl_container.insertBefore(bgLayer, plot.canvas)
    plot.setProps({layers: []})
}
// window.isTapestryMode = false;




function condishMoveToBg() {
    const tapestryMode = localStorage.getItem('tapestryMode');
    if (!isEmpty && tapestryMode == "on") {
        moveToBg();
    }
}
// function erase() {
//     bgLayers = document.querySelectorAll('#deckgl_container img')
//     for (i = 0; i < bgLayers.length; i++) {
//         bgLayers[i].remove()
//     }
//     plot.setProps({layers: []})
//     isEmpty = true
// }
async function getMergedImg() {
    if (!isEmpty) {
        moveToBg()
    }
    const srcs = []
    const imgs = document.querySelectorAll('#deckgl_container img')
    
    for (let i = 0; i < imgs.length; i++) {
        srcs.push(imgs[i].src)
    }
    return await mergeImages(srcs)
}







var center;
// drawing attractors
function draw(Tractor, colors, options) {
    var {zoom, opacity, width, pointSize} = options
    width = width || 1
    opacity = (opacity || .2) //+ .1
    zoom = (zoom || 7)
    center = midpoint(Tractor)
    pointSize = pointSize || 1
    var layer
    const dim = 2 + Object.hasOwn(Tractor, 'Zs') + Object.hasOwn(Tractor, 'Us') + Object.hasOwn(Tractor, 'Vs') + Object.hasOwn(Tractor, 'Ws') +  Object.hasOwn(Tractor, 'Ss') 
    const length = Tractor.Xs.length
    let i = -1
    let j = -1
    const layerConfig = {
        id: 'theTractor',
        opacity: opacity,
        width: width,
        data: {
            'length': length,
            attributes: {
                // getColor: interleaveTypedArrs(Object.values(colors))
            }
        },
        getColor: d => {
            if (j < nSteps - 1) {j++}
            try {
                let color = getColor(colors, j)
                return color
            }
            catch {
                return [255,0,0]
            }
        },
    }
    const deckConfig = {
        useDevicePixels: true,
        container: 'deckgl_container',
        controller: true,
        layers: [layer],
        views: [new OrbitView()],
        parent: deckgl_container,
    } 
    if (dim===2) {
        if (['stochastic_web', 'hopalong', 'modifizierte', 'wallpaper', 'chirikov'].includes(Tractor.Name)) {
            const xMin = min(Tractor.Xs)
            const xMax = max(Tractor.Xs)
            const xSpread = xMax - xMin
            normalize(Tractor.Xs, xMin, xMax)
            const yMin = min(Tractor.Ys)
            const yMax = max(Tractor.Ys)
            const ySpread = yMax - yMin
            normalize(Tractor.Ys, yMin, yMax, ySpread/xSpread)
        }
        else if(Tractor.Name === 'popcorn') {
            const xMin = min(Tractor.Xs)
            normalize(Tractor.Xs, xMin)
            const yMin = min(Tractor.Ys)
            const yMax = max(Tractor.Ys)
            normalize(Tractor.Ys, yMin, yMax)
        }
        layerConfig.id = 'ScatterplotLayer'
        layerConfig.getPosition = ()=>{
            if (i < nSteps - 1) {i++}
            return [Tractor.Xs[i], Tractor.Ys[i]]
        }
        // layerConfig.radiusMinPixels = width
        layerConfig.radiusMaxPixels = width
        layerConfig.radiusScale = 400
        deckConfig.layers = [new ScatterplotLayer(layerConfig)]
        deckConfig.initialViewState = {
            longitude: 0,
            latitude: 0,
            zoom: zoom,
        }
        deckConfig.views = [new MapView()]
    }
    else {
        layerConfig.data.attributes.getPosition = {value: flatXYZ, size: 3};
        if (dim===3) {
            layerConfig.id = 'PointCloudLayer'
            layerConfig.pointSize = pointSize
            deckConfig.layers = [new PointCloudLayer(layerConfig)]
            deckConfig.initialViewState = {fov: 0, target: center, zoom: zoom}
        }
        else if (dim===4 || dim===5) {
            // let k = 0
            let l = -1
            layerConfig.id = 'LineLayer'
            //why do the following two lines work, specifically?data.attributes.getTargetPosition = flatXYZ.slice(4)//{value: flatXYZ};
            layerConfig.data.attributes.getSourcePosition = flatXYZ.slice(1, -2)//.slice(3);//{value: flatXYZ, size: 3, stride: 1};
            layerConfig.data.attributes.getTargetPosition = flatXYZ.slice(4)//{value: flatXYZ};
               
            for (let i = 0; i < nSteps; i++) {
                Tractor.Ws[i] = (Tractor.Ws[i]**3) || 1;
            }

            layerConfig.getWidth = _=>{
                    if (l < nSteps) {l++}
                    return Tractor.Ws[l]
                }

            deckConfig.layers = [new LineLayer(layerConfig)]
            deckConfig.initialViewState = {fov: 0, target: [0,0,0], zoom: zoom}
        }
        else if (dim===6 || dim===7) {
            // let k = -1
            let l = -1
            // let m = -1
            layerConfig.id = 'TextLayer'
            for (let i = 0; i < nSteps; i++) {
                Tractor.Ws[i] = (Tractor.Ws[i]**3 / 6) + .2;
            }
            layerConfig.data.attributes.getSize = {value: Tractor.Ws, size: 1}
            if (dim===7) {
                layerConfig.data.attributes.getAngle = {value: Tractor.Ss, size: 1}
            }
            layerConfig.sizeUnits = 'meters'
            layerConfig.sizeMaxPixels = 30
            layerConfig.sizeMinPixels = 5

            // const chars = '0123456789abcdefghijklmnopqrstuvwxyz'.split('');

            const charCodes = new Uint8Array(Tractor.Us.length);
            for (let i = 0; i < length; i++) {
                charCodes[i] = 32 + Math.round(Tractor.Us[i]) % 95
            }

            // prompt(new TextDecoder().decode(charCodes))

            layerConfig.getText = _ => {
                l++
                if (l === length) {
                    l = 0;
                }
                return String.fromCharCode(charCodes[l])
            },
            // const sInds = new Float64Array([0,1,2,3]);
            // layerConfig.data.startIndices = sInds;
            // layerConfig.data.attributes.getText = {value: sInds};
            layerConfig.fontSettings = {fontSize: 32, buffer: 2}
            deckConfig.layers = [new TextLayer(layerConfig)]
            deckConfig.views = [new OrbitView({far: 1000, clearDepth: false, clearColor: false, clearStencil: false})]
            deckConfig.initialViewState = {fov: 0, target: center, zoom: zoom}
        }
        
    }
    if (plot === undefined) {
        plot = new Deck(deckConfig);
    }
    else {
        plot.setProps(deckConfig)
    }
    isEmpty = false
}
// helper functions

var Tractor;
async function createTractor() {
    var time1 = performance.now();
    Tractor = await getTractorLocal();
    console.log({Tractor})
    var name = Tractor.Name;
    const captionElem = document.getElementById('caption');
    if (Tractor.Xs.includes(Infinity) || Tractor.Xs.includes(-Infinity) || Tractor.Xs.includes(NaN)) {
        captionElem.innerHTML = `Error generating ${name} system! Please click "draw tractor" again.`;
        return undefined;
    }
    var cmap;
    if (Object.hasOwn(Tractor, 'Vs')) {
        cmap = rando(fancyCmaps)
        for (var i = 0; i < cmap.value.length; i++) {
            const color = cmap.value[i];
            const r = parseInt(color.slice(1,3),16);
            const g = parseInt(color.slice(3,5),16);
            const b = parseInt(color.slice(5,7),16);
            cmap.value[i] = [r,g,b];
        }
        var colors = interpRGB(Tractor.Vs, cmap.value);
    }
    else {
        var cmap = rando(cmaps);
        var colors = quantizeRGB(cmap.value, nSteps);
    }
    const dim = 2 + Object.hasOwn(Tractor, 'Zs') + Object.hasOwn(Tractor, 'Ws') + Object.hasOwn(Tractor, 'Vs') + Object.hasOwn(Tractor, 'Us') + Object.hasOwn(Tractor, 'Ss');
    captionElem.innerHTML = `${capitalize(name)} system (${dim}d)`//, "${(cmap?.key || ' !! <3')}" colormap.`;
    captionDetails.innerHTML = `<a target="_blank" href="${localTractors[name].source}">source</a>`;
    draw(Tractor, colors, localTractors[name].drawOptions)
    var time2 = performance.now()
    console.log(`total time to generate ${name} tractor was ${(time2 - time1)/1000}s`)
}
//from Alex Shnyrov's answer here: https://stackoverflow.com/questions/54626186/how-to-download-file-with-javascript
document.getElementById('downloadButton').addEventListener('click', async () => {
    const fileName = prompt('Please write your chosen filename here') + ".png";
    const blob = await getMergedImg()
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
});
createTractor()
document.getElementById('create').onclick = ()=>{condishMoveToBg(); createTractor()}