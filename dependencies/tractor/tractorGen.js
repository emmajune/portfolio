import localTractors from "./localTractors.js";
import { rando } from "../rando.min.js"

const nSteps = 1000000

const xCoords = new Float64Array(nSteps+1)
const yCoords = new Float64Array(nSteps+1)
const zCoords = new Float64Array(nSteps+1)
export const flatXYZ = new Float64Array(nSteps*3 + 3);
const wCoords = new Float64Array(nSteps+1)
const vCoords = new Float64Array(nSteps+1)
const uCoords = new Float64Array(nSteps+1)
const sCoords = new Float64Array(nSteps+1)
const allAxes = [xCoords, yCoords, zCoords, wCoords, vCoords, uCoords, sCoords];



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
function normalize(coords, minval, maxval, ratio = 1) {
    var maxval = max(coords)
    var minval = min(coords)
    const spread = maxval - minval
    for (var i = 0; i < coords.length; i++) {
        const coord = coords[i]
        coords[i] = (coord - minval)/spread * ratio
    }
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
    console.log(`integration took ${(time2 - time1)/1000}s`)
}


export async function getTractorLocal(tractorName=undefined) {
    const tractorNames = Object.keys(localTractors)
    var urlOption = location.href.split('#')[1];
    urlOption = decodeURIComponent(urlOption);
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
    if (dim === 2) {
        solve2d(tractorInfo.system, init, tractorInfo.params(), nSteps)
        return {
            Xs: xCoords,
            Ys: yCoords,
            Name: tractorName
        }
    }
    else if (dim === 3) {
        integrate(tractorInfo.system, init, tractorInfo.params(), dt, nSteps)
        const Tractor = {
            Xs: xCoords,
            Ys: yCoords,
            Zs: zCoords,
            Name: tractorName
        }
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