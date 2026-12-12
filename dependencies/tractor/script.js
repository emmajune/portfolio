// constants
import localTractors from "./localTractors.js";
// import deviceProps from "../devProps.mjs"
const {Deck, LineLayer, PointCloudLayer, ScatterplotLayer, TextLayer} = deck;
const nSteps = 1000000
// globals

const xCoords = new Float64Array(nSteps+1)
const yCoords = new Float64Array(nSteps+1)
const zCoords = new Float64Array(nSteps+1)
const flatXYZ = new Float64Array(nSteps*3 + 3);
const wCoords = new Float64Array(nSteps+1)
const vCoords = new Float64Array(nSteps+1)
const uCoords = new Float64Array(nSteps+1)
const sCoords = new Float64Array(nSteps+1)
const allAxes = [xCoords, yCoords, zCoords, wCoords, vCoords, uCoords, sCoords];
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
    console.log(colors)
    const reds = new Float64Array(colors.length);
    const greens = new Float64Array(colors.length);
    const blues = new Float64Array(colors.length);
    const flatRGB = new Float64Array(colors.length*3);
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
            const semiPos = pos - roughPos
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
function condishMoveToBg() {
    if (!isEmpty) {
        moveToBg()
    }
}
async function getMergedImg() {
    if (!isEmpty) {
        moveToBg()
    }
    const srcs = []
    const imgs = document.querySelectorAll('#deckgl_container img')
    for (i = 1; i < imgs.length; i++) {
        srcs.push(imgs[i].src)
    }
    return await mergeImages(srcs)
}
// solving attractor systems 
function solve2d(f, init, params, nSteps) {
    if (typeof init === 'function') {
        init = init()
    }
    xCoords[0] = init[0]
    yCoords[0] = init[1]
    var state
    for (let i = 0; i < nSteps; i++) {
        state = f([xCoords[i], yCoords[i]], params)
        xCoords[i+1] = state[0]
        yCoords[i+1] = state[1]
    }
}

function solve4d(f, init, params, nSteps) {
    if (typeof init === 'function') {
        init = init()
    }
    xCoords[0] = init[0]
    yCoords[0] = init[1]
    zCoords[0] = init[2]
    uCoords[0] = init[3]
    var state
    for (i = 0; i < nSteps; i++) {
        state = f([xCoords[i], yCoords[i], zCoords[i], uCoords[i]], params)
        xCoords[i+1] = state[0]
        yCoords[i+1] = state[1]
        zCoords[i+1] = state[2]
        uCoords[i+1] = state[3]
    }
}
var first = 0
function integrate(f, y0, params, dt, nSteps, wScale=2.5) {
    const time1 = performance.now()
    const degree = allAxes.length;
    y0 = new Float64Array(y0);
    params = new Float64Array(params);
    var t = 0, y = y0
    for (let i = 0; i < degree; i++) {
        allAxes[i][0] = y0[i];
    }
    console.log({f, t, y, params, dt})
    for (let i = 0; i < nSteps; i++) {
        //rk4 step, based on https://www.mysimulator.uk/content/tutorials/rk4-javascript-30-lines-tutorial.html
        const k1 = f(y, params, t);
        if (first === 0){ first++}
        const state = new Float64Array(y.length);
        for (let i = 0; i < y.length; i++) {
            state[i] = y[i] + k1[i]*(dt/2);
        }
        const k2 = f(state, params, t + dt / 2)
        for (let i = 0; i < y.length; i++) {
            state[i] = y[i] + k2[i]*(dt/2);
        }
        const k3 = f(state, params, t + dt / 2,)
        for (let i = 0; i < y.length; i++) {
            state[i] = y[i] + k3[i]*dt;
        }
        const k4 = f(state, params, t + dt)
        const sum = [];
        for (let i = 0; i < y.length; i++) {
            sum[i] = k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i];
        }
        const result = [];
        for (let i = 0; i < y.length; i++) {
            result[i] = state[i] + sum[i]*(dt/6);
        }
        //end of rk4 step
        y = result;
        t += dt;
        xCoords[i+1] = y[0];
        yCoords[i+1] = y[1];
        zCoords[i+1] = y[2];
        if (degree > 3) {
            wCoords[i+1] = y[3]
        }
        if (degree > 4) {
            vCoords[i+1] = y[4]
        }
        if (degree > 5) {
            uCoords[i+1] = y[5]
        }
        if (degree > 6) {
            sCoords[i+1] = y[6]
        }
    }
    if (degree > 3) {
        var wMin = min(wCoords)
        var wMax = max(wCoords)
        normalize(wCoords, wMin, wMax, 3)
    }
    if (degree > 4) {
        const vMin = min(vCoords)
        const vMax = max(vCoords)
        normalize(vCoords, vMin, vMax)
    }
    if (degree > 5) {
        const uMin = min(uCoords)
        const uMax = max(uCoords)
        normalize(uCoords, uMin, uMax, 35)
    }
    if (degree > 6) {
        const sMin = min(sCoords)
        const sMax = max(sCoords)
        normalize(sCoords, sMin, sMax, 359)
    }
    for (let i = 0; i < nSteps; i++) {
        flatXYZ[(i+1)*3 - 2] = xCoords[i];
        flatXYZ[(i+1)*3 - 1] = yCoords[i];
        flatXYZ[(i+1)*3] = zCoords[i];
    }
    const time2 = performance.now()
    console.log(`integration of ${f.name} system took ${(time2 - time1)/1000}s`)
}
var center;
// drawing attractors
function draw(Tractor, colors, options) {
    var {zoom, opacity, width, pointSize} = options
    width = width || 1
    opacity = opacity || .2
    zoom = zoom || 7
    center = midpoint(Tractor)
    pointSize = pointSize || 1
    var layer
    console.log(Tractor)
    const dim = 2 + Object.hasOwn(Tractor, 'Zs') + Object.hasOwn(Tractor, 'Us') + Object.hasOwn(Tractor, 'Vs') + Object.hasOwn(Tractor, 'Ws') +  Object.hasOwn(Tractor, 'Ss') 
    const length = Tractor.Xs.length
    let i = -1
    let j = -1
    const layerConfig = {
        id: 'theTractor',
        opacity: opacity,
        width: width,
        data: {
            'length': length
        },
        getColor: d => {
            if (j < nSteps - 1) {j++}
            try {
                let color = getColor(colors, j)
                if (!color[0] || !color[1] || !color[2]) {
                    console.log(j)
                }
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
        views: [new deck.OrbitView()],
        parent: deckgl_container
        // deviceProps: deviceProps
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
        layerConfig.getPosition = d=>{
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
        deckConfig.views = [new deck.MapView()]
    }
    else {
        layerConfig.data.attributes = {getPosition: {value: flatXYZ, size: 3}};
        if (dim===3) {
            layerConfig.id = 'PointCloudLayer'
            // layerConfig.getPosition = d=>{
            //     if (i < nSteps - 1) {i++}
            //     return [Tractor.Xs[i], Tractor.Ys[i], Tractor.Zs[i]]
            // }
            layerConfig.pointSize = pointSize
            deckConfig.layers = [new PointCloudLayer(layerConfig)]
            deckConfig.initialViewState = {fov: 0, target: center, zoom: zoom}
        }
        else if (dim===4 || dim===5) {
            let k = 0
            let l = -1
            layerConfig.id = 'LineLayer'
            layerConfig.getSourcePosition = d=>{
                if (i < nSteps) {i++}
                return [Tractor.Xs[i], Tractor.Ys[i], Tractor.Zs[i]]
            }
            layerConfig.getTargetPosition = d=>{
                if (k < nSteps) {k++}
                return [Tractor.Xs[k], Tractor.Ys[k], Tractor.Zs[k]]
            }
            
            
            // layerConfig.data.attributes.getWidth = {value: Tractor.Ws, size: 1};
            // console.log(layerConfig.data)
            for (let i = 0; i < nSteps; i++) {
            Tractor.Ws[i] = (Tractor.Ws[i]**3 + 2);
            }
            layerConfig.getWidth = d=>{
                if (l < nSteps) {l++}
                return Tractor.Ws[l]
            }
            
            deckConfig.layers = [new LineLayer(layerConfig)]
            deckConfig.initialViewState = {fov: 0, target: [0,0,0], zoom: zoom}
        }
        else if (dim===6 || dim===7) {
            let k = -1
            let l = -1
            let m = -1
            layerConfig.id = 'TextLayer'
            const chars = '0123456789abcdefghijklmnopqrstuvwxyz'
            for (let i = 0; i < nSteps; i++) {
            Tractor.Ws[i] = (Tractor.Ws[i]**3 / 6) || 1;
            }
            layerConfig.data.attributes.getSize = {value: Tractor.Ws, size: 1}
            if (dim===7) {
                layerConfig.data.attributes.getAngle = {value: Tractor.Ss, size: 1}
            }
            layerConfig.sizeUnits = 'meters'
            layerConfig.sizeMaxPixels = 30
            layerConfig.sizeMinPixels = 5
            layerConfig.getText = d => {
                l++
                return chars[Math.round(Tractor.Us[l % length])]
            },
            layerConfig.fontSettings = {sdf: false}
            deckConfig.layers = [new TextLayer(layerConfig)]
            deckConfig.views = [new deck.OrbitView({far: 1000, clearDepth: false, clearColor: false, clearStencil: false})]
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
async function getTractorLocal(tractorName=undefined) {
    const tractorNames = Object.keys(localTractors)
    const urlOption = location.href.split('#')[1]
    if (!tractorName) {
        if (tractorNames.includes(urlOption)) {
            var tractorName = urlOption
        }
        else {
            var tractorName = rando(tractorNames).value
        }
    }
    const tractorInfo = localTractors[tractorName]
    var init = tractorInfo.init
    if (typeof init === 'function') {
        init = init()
    }
    var dt = tractorInfo?.dt
    if (dt) {
        if (typeof dt === 'function') {
            dt = dt()
        }
    }
    else {
        dt = .01
    }
    const dim = tractorInfo.dim
    if (tractorName != 'moire') {
        if (dim === 2) {
            solve2d(tractorInfo.system, init, tractorInfo.params(), nSteps)
            return {
                Xs: xCoords,
                Ys: yCoords,
                Name: tractorName
            }
        }
        else if (dim === 3) {
            console.log(tractorInfo.system)
            integrate(tractorInfo.system, init, tractorInfo.params(), dt, nSteps)
            const Tractor = {
                Xs: xCoords,
                Ys: yCoords,
                Zs: zCoords,
                Name: tractorName
            }
            // console.log(Tractor)
            return Tractor
        }
        else if (dim === 4) {
            integrate(tractorInfo.system, init, tractorInfo.params(), dt, nSteps, tractorInfo.wScale)
            return {
                Xs: xCoords,
                Ys: yCoords,
                Zs: zCoords,
                Ws: wCoords,
                Name: tractorName
            }
        }
        else if (dim === 5) {
            integrate(tractorInfo.system, init, tractorInfo.params(), dt, nSteps, tractorInfo.wScale)
            return {
                Xs: xCoords,
                Ys: yCoords,
                Zs: zCoords,
                Ws: wCoords,
                Vs: vCoords,
                Name: tractorName
            }
        }
        else if (dim === 6) {
            integrate(tractorInfo.system, init, tractorInfo.params(), dt, nSteps, tractorInfo.wScale)
            return {
                Xs: xCoords,
                Ys: yCoords,
                Zs: zCoords,
                Ws: wCoords,
                Vs: vCoords,
                Us: uCoords,
                Name: tractorName
            }
        }
        else if (dim === 7) {
            integrate(tractorInfo.system, init, tractorInfo.params(), dt, nSteps, tractorInfo.wScale)
            return {
                Xs: xCoords,
                Ys: yCoords,
                Zs: zCoords,
                Ws: wCoords,
                Vs: vCoords,
                Us: uCoords,
                Ss: sCoords,
                Name: tractorName
            }
        }
    }
    else {
        solve4d(tractorInfo.system, init, tractorInfo.params, nSteps)
        return {
            Xs: xCoords,
            Ys: yCoords,
            Zs: zCoords,
            Us: uCoords,
            Name: tractorName
        };
    }
}
var Tractor;
async function createTractor() {
    var time1 = performance.now()
    Tractor = await getTractorLocal()//await getTractorSS()
    // delete Tractor.Params
    var name = Tractor.Name
    const nameElem = document.getElementById('name')
    if (Tractor.Xs.includes(Infinity) || Tractor.Xs.includes(-Infinity) || Tractor.Xs.includes(NaN)) {
        console.log(`please try again -- there was a server-side error generating the ${name} attractor.`)
        nameElem.innerHTML = 'There was an error! Please click "draw attractor" again.'
        return undefined
    }
    var cmap;
    if (Object.hasOwn(Tractor, 'Vs')) {
        cmap = rando(fancyCmaps)
        for (var i = 0; i < cmap.value.length; i++) {
            const color = cmap.value[i]
            const r = parseInt(color.slice(1,3),16)
            const g = parseInt(color.slice(3,5),16)
            const b = parseInt(color.slice(5,7),16)
            cmap.value[i] = [r,g,b]
        }
        // console.log({'cmap': cmap.value})
        var colors = interpRGB(Tractor.Vs, cmap.value)
    }
    else {
        var cmap = rando(cmaps)
        var colors = quantizeRGB(cmap.value, nSteps)
    }
    nameElem.innerHTML = `${capitalize(name)} attractor (${2 + Object.hasOwn(Tractor, 'Zs') + Object.hasOwn(Tractor, 'Ws') + Object.hasOwn(Tractor, 'Vs') + Object.hasOwn(Tractor, 'Us') + Object.hasOwn(Tractor, 'Ss')}d), "${(cmap?.key || ' !! <3')}" colormap`
    draw(Tractor, colors, localTractors[name].drawOptions)
    var time2 = performance.now()
    console.log(`total time to generate ${name} attractor was ${(time2 - time1)/1000}s`)
}
//from Alex Shnyrov's answer here: https://stackoverflow.com/questions/54626186/how-to-download-file-with-javascript
document.getElementById('downloadButton').addEventListener('click', async () => {
    const fileName = prompt('Please write your chosen filename here, occluding the extension:') + ".png";
    const blob = await getMergedImg()
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
});
createTractor()
document.getElementById('create').onclick = ()=>{condishMoveToBg(); createTractor()}