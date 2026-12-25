import {rando} from '../rando.min.js'

//implement modified lorenz from here! https://en.wikipedia.org/wiki/Multiscroll_attractor
//these are AWESOME: https://github.com/taomathart

const localTractors = {
    //2d attractors
    catrián: {
        system: (state, params) => {
            const y = state[0]
            const x = state[1]
            const c0 = params[0]
            const c1 = params[1]
            const c2 = params[2]
            const c3 = params[3]
            const f = params[4]
            const exp = params[5]
            return [
                f*Math.cos(c2*x) * Math.sin(c3*y),// * -1,
                (Math.cos(c0*x)**exp - Math.sin(c1*y)**exp)
            ]
        },
        params: ()=>{
            //[2,3,4,6,7,8,9,10,11,12,13,14,15,18,19,20]
            var exp = rando([2,3,4,6,7,8,9,10,11,12,13,14,15,18,19,20]).value;
            return [
            -0.7623860293700191 + rando()/(10 * exp**2)/2,
            -0.6638578730949067 + rando()/(10 * exp**2)/2,
            1.8167801002094635 + rando()/(66.66 * exp**2)/2,
            -2.7677186549504844 + rando()/(10 * exp**2)/2,
            2 + rando()*1.5,
            exp
        ]},
        init: [rando([-1,1]).value * rando()*1000, rando([-1,1]).value * rando()*1000],
        dim: 2,
        drawOptions: {
            opacity: .8,
            width: .2
        },
        source: 'https://paulbourke.net/fractals/juan2/', //modified
        primarySource: 'https://github.com/taomathart/2d_attractors_scripts',
        description: `I started with the Catrián attractor, which looks like the upper half of an hourglass, inhabitated by horizontally symmetrical, flowery tendrils. (Somewhere between that and an elongated, upside-down Space Invaders boss.) Then, I realized that exciting things happen when I varied the exponents in the equations second derivative. After randomizing these exponents, the attractor now oscillates between its typical form and many others, with varying quantities of tendrils, sometimes sharp instead of flowery, varied concentrations of points, and occasional warped assymetry (which, at times, escapes the hourglass). And sometimes they have pincers.`
    },
    de_jong: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const a = params[0]
            const b = params[1]
            const cc = params[2]
            const d = params[3]
            return [
                Math.sin(b*y) + cc*Math.cos(b*x),
                Math.sin(a*x) + d*Math.cos(a*y)
            ]
        },
        params: ()=>[
            (-1.24458046630025 - .5) + rando(),
            (-1.25191834103316 - .5) + rando(),
            (-1.81590817030519 - .5) + rando(),
            (-1.90866735205054 - .5) + rando()
        ],
        init: ()=>[(rando()-.5)*7, (rando()-.5)*7],
        dim: 2,
        drawOptions: {
            opacity: 1,
            width: .1
        },
        source: 'https://paulbourke.net/fractals/peterdejong/', //modified
        primarySource: 'https://paulbourke.net/fractals/peterdejong/peterdejong.pdf'
    },
    pickover: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            const d = params[3]
            const e = params[4]
            const f = params[5]
            return [
                e*Math.sin(a*y) + c*Math.cos(a*x),
                f*Math.sin(b*x) + d*Math.cos(b*y)
            ]
        },
        params: ()=>{
            const presets = [
                [-1.4, 1.6, 1.0, .7],
                [1.6, -.6, -1.2, 1.6],
                [1.7, 1.7, .6, 1.2],
                [1.5, -1.8, 1.6, .9],
                [-1.7, 1.3, -.1, -1.2],
                [-1.7, 1.8, -1.9, -.4], 
                [-1.8, -2, -.5, -.9]
            ]
            const preset = rando(presets).value
            return [
                preset[0] + rando()*.07,
                preset[1] + rando()*.07,
                preset[2]*(rando()*.01 + .995),
                preset[3]*(rando()*.01 + .995),
                1 + rando()*.02 - .01,
                1 + rando()*.02 - .01
            ]
        },
        init: ()=>[(rando()*2-1)*660, (rando()*2-1)*600],
        dim: 2,
        drawOptions: {
            opacity: 1,
            width: .1
        },
        source: 'https://paulbourke.net/fractals/clifford/', //modified
        description: `This attractor is highly sensitive to changes to it's parameters, so I started with the seven presets provided on Paul Bourke's website and imbued a little bit of randomness into each one.

The first preset looks like an abstract sloth. The second looks like distorted, sideways butterfly wings. The third looks like an ear with a giant lobe. The fourth looks like a bird's eye view of a crossed (i.e., stoned and drunk) flag twirler performing for the stars late at night. The fifth looks like designer lingerie for a many appendaged-alien. The sixth is an infinite highway interchange into which one is born but never leaves (see dr. who "gridlock") -- if one were somehow to look at it from above, it would look like two interlocked wedding rings, each with countless flowering veins. The seventh at times resembles a shopping bag falling face-down from the sky -- but most of the time, the bag appears to contain a portal out of which interdimensional tentances spiral and swell, forming something like a sphere around the bag. Note: each iteration of this attractor feels three dimensional even though it's not. That would be impossible.`
    },
    ikeda: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const u = params[0]
            const a = params[1]
            const b = params[2]
            const c = params[3]
            const d = params[3]
            const t = a - b/(c + x**2 + y**2)
            return [
                d + u*(x*Math.cos(t)) - y*Math.sin(t), 
                u*(x*Math.sin(t) + y*Math.cos(t))
            ]
        },
        params: ()=>[
            rando([.7,.8,.9/*,1*/]).value,
            .2 + rando()*.25,
            6 + rando()*5,
            1 + rando()*.001,
            1 + rando()*2
        ],
        init: d=>[1, 1, 1],
        dim: 2,
        drawOptions: {
            opacity: 1,
            zoom: 5,
            width: .1
        },
        source: 'https://sequelaencollection.home.blog/2d-chaotic-attractors/' //slightly modified
    },
    hopalong: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            return [
                y - Math.sign(x)*Math.sqrt(Math.abs(b*x - c)),
                a - x
            ]
        },
        params: ()=>[
            .5 + rando()*20,// + rando()*.5,
            .1 + rando()*20,//rando()*.49 + .01,
            .1 + rando()*20//rando()*.7
        ],
        init: d=>[
            0,//(rando()*2 - 1)*2,
            0,//(rando()*2 - 1)*2,
            0//(rando()*2 - 1)*2
        ],
        dim: 2,
        drawOptions: {
            opacity: .5,
            zoom: 7,
            width: .2
        },
        source: 'http://www.3d-meier.de/'
    },
    'stochastic_web': {
        system: (state, params) => {
            const I = state[0]
            const O = state[1]
            const K = params[0]
            const q = params[1]
            return [
                (I + K*Math.sin(O))*Math.cos((2*Math.PI)/q) + O*Math.sin((2*Math.PI)/q),
                -(I + K*Math.sin(O))*Math.sin((2*Math.PI)/q) + O*Math.cos((2*Math.PI)/q)
            ]
        },
        params: ()=>[//2,2.6
            1.68 + rando()*.92,
            2.999 + rando()*.002//3.0015
        ],
        init: d=>[
            rando()*.5 + .01,
            rando()*.5 + .01
        ],
        dim: 2,
        drawOptions: {
            opacity: .5,
            zoom: 7,
            width: .1
        },
        source: 'https://arxiv.org/html/2603.20888'
    },
    modifizierte: {
        subsystem: (a,b,x) => a*x - (3-a)/(a + Math.exp(b*x)),
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const a = params[0]
            const b = params[1]
            const xx = b*y + (
                a*x - (3-a)/(a + Math.exp(b*x))
            )
            const yy = -x + (
                a*xx - (3-a)/(a + Math.exp(b*xx))
            )
            return [xx, yy]
        },
        params: ()=>{
            const preset = rando([-.86, -.78, .04, .08, .15, .19, .24, .3]).value
            return [
                preset + rando()*.000002,
                1 - rando()*.000002
            ]
        },
        init: d=>[
            -2 + rando()*.000002,
            3 - rando()*.000002
        ],
        dim: 2,
        drawOptions: {
            opacity: .5,
            zoom: 7,
            width: .2
        },
        source: 'http://www.3d-meier.de/'
    },
    mira: {
        subsystem: (a,b,x) => a*x + (2*(1 - a)*x**2)/(1 + x**2),
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const a = params[0]
            const b = params[1]
            const xx = b*y + (
                a*x + (2*(1 - a)*x**2)/(1 + x**2)
            )
            const yy = -x + (
                a*xx + (2*(1 - a)*xx**2)/(1 + xx**2)
            )
            return [xx, yy]
        },
        params: ()=>{
            // const preset = rando([-.86, -.78, .04, .08, .15, .19, .24, .3]).value
            console.log({param})
            //.27886693303086246, .2687044774880818, .2540464049418339, .2745366172456543
            const option = rando([1,2,3]).value
            if (option===1) {
                var param = -.9 + rando()*.8
            }
            else if (option===2) {
                var param = .1 + rando()*.14
            }
            else if (option===3) {
                var param = .3 + rando()*.19
            }
            return [
                param,
                1
            ]
        },
        init: d=>[
            -2 + rando()*.0001,
            3 - rando()*.0001
        ],
        dim: 2,
        drawOptions: {
            opacity: .5,
            zoom: 3,
            width: .5
        },
        source: 'http://www.3d-meier.de/'
    },
    gumowski: {
        subsystem: (a,b,x) => b*x + (2*(1 - b)*x**2)/(1 + x**2),
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const a = params[0]
            const b = params[1]
            const xx = y + a*(1 - .05*y**2) + (b*x + (2*(1 - b)*x**2)/(1 + x**2))
            const yy = -x + (b*xx + (2*(1 - b)*xx**2)/(1 + xx**2))
            return [xx, yy]
        },
        params: ()=>{
            return [
                -rando()*.005,
                -.22 - rando()*.63
            ]
        },
        init: d=>[
            -10 + rando()*20,
            -10 + rando()*20
        ],
        dim: 2,
        drawOptions: {
            opacity: .8,
            width: .5,
            zoom: -.1
        },
        source: 'http://www.3d-meier.de/'
    },
    wallpaper: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            const xx = y - Math.sign(x)*Math.sqrt(Math.abs(b*x - c)) 
            const yy = a - x
            return [xx, yy]
        },
        params: ()=>{
            const baseRand = 64*rando() + 1
            const params = [
                baseRand,
                baseRand/1.5,
                baseRand*1.5
            ]
            console.log({params})
            return params
        },
    init: d=>{
        const baseRand = rando()*2 - 1
        return [
            baseRand*5,
            baseRand*5
    ]},
        dim: 2,
        drawOptions: {
            opacity: 1,
            width: 0.1,
            zoom: 7
        },
        source: 'https://paulbourke.net/fractals/wallpaper/'
    },
    popcorn: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            const d = params[3]
            return [
                x - a*Math.sin(y + Math.tan(y)),
                y - b*Math.cos(x + Math.tan(x))
            ]
        },
        params: ()=>{
            return [
                .5 + rando(),
                .5 + rando()
            ]
        },
    init: d=>{
            const rand = rando()*2 - 1
            return [
                rand*10,
                rand*10
            ]
        },
        dim: 2,
        drawOptions: {
            opacity: .5,
            width: .1,
            zoom: 7
        },
        source: 'https://www.mitchr.me/SS/PickoverPopcorn/index.html' //modified a bit
    },
    //3d attractors
    lorenz: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            return [
                a*(y - x),
                x*(b - z) - y,
                x*y - c*z
            ]
        },
        params: ()=>[
            10*(rando()*.6 + .7),
            28*(rando()*.6 + .7),
            8/3*(rando()*.6 + .7)
        ],
        init: ()=>[
            rando(), rando(), rando()
        ],
        dim: 3,
        drawOptions: {
            zoom: 5,
            opacity: .03
        },
        dt: .02
    },
    halvorsen: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const a = params[0]
            const b = params[1]
            return [
                -a*x - b*y - b*z - y**2,
                -a*y - b*z - b*x - z**2,
                -a*z - b*x - b*y - x**2
            ]
        },
        params: ()=>[
            1.89*(rando()*.05 + .975),
            4*(rando()*.0075 + .9375)
        ],
        init: ()=>[
            -1.48*(rando()*.6 + .7),
            -1.51*(rando()*.6 + .7),
            2.04*(rando()*.6 + .7)
        ],
        dim: 3,
        drawOptions: {
            zoom: 5,
            opacity: .2
        },
        dt: .025
    },
    wang: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            const d = params[3]
            const e = params[4]
            const f = params[5]
            return [
                a*x + c*y*z,
                b*x + d*y - x*z,
                e*z + f*x*y
            ]
        },
        params: ()=>[
            0.2 * (rando()*.01 + .995),
            -0.01 * (rando()*.01 + .995),
            1.0 * (rando()*.01 + .995),
            -0.4 * (rando()*.01 + .995),
            -1.0 * (rando()*.01 + .995),
            -1.0 * (rando()*.01 + .995)
        ],
        init: d=>[.5*(rando()-.5)*10,.1*(rando()-.5)*10,.1*(rando()-.5)*10],
        dim: 3,
        drawOptions: {},
        dt: .035
    },
    // rossler: {
    //     system: (state, params) => {
    //         const x = state[0]
    //         const y = state[1]
    //         const z = state[2]
    //         const a = params[0]
    //         const b = params[1]
    //         const c = params[2]
    //         return [
    //             -y-z,
    //             x+a*y,
    //             b+z*(x-c)
    //         ]
    //     },
    //     params: ()=>[
    //         .1 + rando()*.25,
    //         .2 + rando()*.1,
    //         5 * (rando()*.1 + .95)
    //     ],
    //     init: ()=>[
    //         .25 + rando(),
    //         .1  + rando(),
    //         .65 + rando()
    //     ],
    //     dim: 3,
    //     drawOptions: {
    //         zoom: 0,
    //         // pointSize: 40,
    //         opacity: 1
    //     },
    //     dt: .03
    // },
    sprott3: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const a = params[0]
            return [
                y,
                -x - y*z,
                y**2 - a - x
            ]
        },
        params: ()=>[
            (rando()>.5) ? 2.8 + rando()*.2 : 1.1 + rando()*.1
        ],
        init: ()=>[
            10 - rando()*20,
            rando()*10,
            rando()*10
        ],
        dim: 3,
        drawOptions: {
            zoom: 0,
            // pointSize: 40,
            opacity: .1
        },
        dt: .01,
        source: 'https://sprott.physics.wisc.edu/pubs/paper433.pdf'
    },
    dadras: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            const d = params[3]
            const e = params[4]
            return [
                y - a*x + b*y*z,
                c*y - x*z + z,
                d*x*y - e*z
            ]
        },
        params: ()=>[
            3,
            2 + rando()*.7,
            1.7 + rando()*1.3,
            1 + rando()*2,
            8 + rando()
        ],
        init: [1.1,2.1,-2],
        dim: 3,
        drawOptions: {
            zoom: 5
        },
        dt: .001
    },
    aurelia: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            return [
                a*(z - b)*x - c*y + b*(x**2 - y**2),
                c*x + a*(z - b)*y - 2*b*x*y,
                a*(1 + z) - z**3 - c*(x**2 + y**2)
            ]
        },
        params: ()=>[
            .8 + rando()*.1,
            -.2 + rando()*.35,
            1.3 + rando()*1.3
        ],
        init: [.3,.2,.1],
        dt: .1,
        dim: 3,
        drawOptions: {},
        source: 'https://sakeeb91.github.io/attractors/#:~:text=Aurelia%20was%20the%20first',
        primarySource: 'https://github.com/Sakeeb91/attractor-atlas/blob/main/aurelia/dynamics.py',
        description: `Author: Shafkat Rahman

"The moon jellyfish...A three-dimensional flow with a quadratic twist in the plane and a cubic clamp on the axis, it spins everything around a single motionless point at its centre, an unstable spiral that pushes orbits outward only to have the nonlinear terms fold them back. That one point holds the whole bell together by pushing everything away."`
    },
    cassiopea: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const a = params[0]
            const b = params[1]
            const w_rot = params[2]
            const g = params[3]
            const mu = params[4]
            const nu = params[5]
            const lam = params[6]
            return [
                a*(z - b)*x - w_rot*y + g*(x**3 - 3*x*y**2),
                w_rot*x + a*(z - b)*y + g*(y**3 - 3*x**2*y),
                mu + nu*z - z**3 - lam*(x**2 + y**2)
            ]
        },
        params: ()=>[
            1.95*(rando()*.08 + .94),
            0.85,
            1.8 + rando()*.05,
            0.9 - rando()*.4,
            1.28 + rando()*.05,
            1.8*(rando()*.2 + .9),
            2.8 + rando()*.025
        ],
        init: [.3,.2,.1],
        dt: .18,
        dim: 3,
        drawOptions: {},
        source: 'https://sakeeb91.github.io/attractors/#:~:text=Cassiopea%20has%20four%20arms',
        primarySource: 'https://github.com/Sakeeb91/attractor-atlas/blob/main/cassiopea/dynamics.py',
        description: `Author: Shafkat Rahman
        
"The upside-down jellyfish...Cassiopea has four arms...and violent chaos...Off its central axis stand four distant saddle points, arranged in a perfect square that the attractor itself never touches. They may organize the boundary of its basin. Nobody has looked yet."`
    },
    mobula: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const alpha = params[0]
            const beta = params[1]
            const omega = params[2]
            const gamma = params[3]
            const delta = params[4]
            const nu = params[5]
            const lam = params[6]
            const eps = params[7]
            return [
                (alpha*z**2 - beta + delta*z)*x - omega*y + gamma*(x**3 - 3*x*y**2),
                (alpha*z**2 - beta - delta*z)*y + omega*x + gamma*(y**3 - 3*x**2*y),
                nu*z - z**3 - lam*z*(x**2 + y**2) + 2*eps*x*y
            ]
        },
        params: ()=>[
            1.41039*(rando()*.0000002 + .9999999),
            .670108*(rando()*.0000002 + .9999999),
            2.426585*(rando()*.0002 + .9999),
            .3*(rando()*.000002 + .999999),
            .553378*(rando()*.00000002 + .99999999),
            3.3*(rando()*.002 + .999),
            2.135518*(rando()*.00000002 + .99999999),
            1.215326*(rando()*.00000002 + .99999999)
        ],
        init: [.3,.2,.1],
        dt: .1,
        dim: 3,
        drawOptions: {
            opacity: .1,

        },
        source: 'https://sakeeb91.github.io/attractors/#:~:text=the%20devil%20ray',
        primarySource: 'https://github.com/Sakeeb91/attractor-atlas/blob/main/mobula/dynamics.py',
        description: `Author: Shafkat Rahman

"The devil ray, which breaches and somersaults clear of the water...Its symmetry is a quarter-turn married to a flip. Rotate it ninety degrees about the vertical axis and turn it upside down, and it lands back on itself, but neither the quarter-turn alone nor the flip alone is a symmetry. That improper operation, called S₄, is the motion of a devil ray breaching and somersaulting clear of the surface, a spin and a flip at once."`
    },
    naiad: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const a = params[0]
            const b = params[1]
            const w_rot = params[2]
            const g = params[3]
            const mu = params[4]
            const nu = params[5]
            const lam = params[6]
            return [
                (a*(z - b) + g)*x - w_rot*y,
                w_rot*x + (a*(z - b) - g)*y,
                mu + nu*z - z**3 - lam*(x**2 + y**2),
            ]
        },
        params: ()=>[
            1.95*(rando()*.08 + .94),
            0.85*(rando()*.08 + .94),
            1.8 + rando()*.05,
            0.9 - rando()*.4,
            1.28 + rando()*.05,
            1.8*(rando()*.4 + .8),
            2.8*(rando()*.4 + .8)
        ],
        init: [.3,.2,.1],
        dt: .18,
        dim: 3,
        drawOptions: {},
        source: 'https://sakeeb91.github.io/attractors/#:~:text=The%20quality-diversity%20engine%20found%20Naiad',
        primarySource: 'https://github.com/Sakeeb91/attractor-atlas/blob/main/naiad/dynamics.py',
        description: `Author: Shafkat Rahman

"The water nymph of springs and fountains...It arcs like water leaving a fountain and falling back, the two halves not mirror images but half-turns of each other."`
    },
    lotka: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            return [
                x - x*y + c*x**2 - a*z*x**2,
                -y + x*y,
                -b*z + a*z*x**2,
            ]
        },
        params: ()=>[
            2.7 + rando()*.1851,
            3.2 - rando()*.1,
            1.6 + rando()*.9
        ],
        init: [rando()*1 + .5, rando()*1 + .5, rando()*1 + .5],
        dt: .01,
        dim: 3,
        drawOptions: {
            opacity: .1
        },
        source: 'pcabala.github.io/AttractorBuilder/en/systems/lotka-volterra/'
    },
    aizawa: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            const d = params[3]
            const e = params[4]
            const f = params[5]
            return [
                (z-b)*x - d*y,
                d*x + (z-b)*y,
                c + a*z - (z**3)/3 - (x**2 + y**2)*(1 + e*z) + f*z*x**3
            ]
        },
        params: ()=>[
            rando(.94835,.985,'float'),
            .7 + rando()*.001,//0.70,
            .598 + rando()*.002,
            3.5 + rando()*.001,
            0.25 + rando()*.001,
            .1
        ],
        init: ()=>[.099 + rando()*.002, -.001 + rando()*.002, -.001 + rando()*.002],
        dt: .01,
        dim: 3,
        drawOptions: {
            opacity: .1
        },
        source: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7321939'
    },
    rikitake: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const a = params[0]
            const b = params[1]
            return [
                -b*x + z*y,
                -b*y + (z - a)*x,
                1 - x*y
            ]
        },
        params: ()=>[
            rando(2.2, 10, 'float'),
            rando(.8, 2.02, 'float')
        ],
        init: [
            rando(-4, 4, 'float') | 1,
            rando(-4, 4, 'float') | 1,
            rando(-4, 4, 'float') | 1],
        dt: .01,
        dim: 3,
        drawOptions: {
            opacity: .1,
            zoom: 4
        },
        source: 'https://pcabala.github.io/AttractorBuilder/en/systems/rikitake/'
    },
    thomas: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const b = params[0]
            return [
                -b*x + Math.sin(y),
                -b*y + Math.sin(z),
                -b*z + Math.sin(x) 
            ]
        },
        params: ()=>[
            rando(.000000000001, .1, 'float')
        ],
        init: [
            5 + rando()*50,1.1 + rando()*10,-.01 - rando()*40
        ],
        dt: .01,
        dim: 3,
        drawOptions: {
            opacity: .4,
            zoom: 4,
            pointSize: .3
        },
        source: 'https://pcabala.github.io/AttractorBuilder/en/systems/rikitake/'
    },
    // hadley: {
    //     system: (state, params) => {
    //         const x = state[0]
    //         const y = state[1]
    //         const z = state[2]
    //         const a = params[0]
    //         const b = params[1]
    //         const c = params[2]
    //         const d = params[3]
    //         return [
    //             -(y**2) - z**2 - a*x + a*c,
    //             x*y - b*x*z - y + d,
    //             b*x*y + x*z - z 
    //         ]
    //     },
    //     params: ()=>[
    //         .2,
    //         4,
    //         8.1,
    //         .95
    //     ],
    //     init: [
    //         0,0,0
    //     ],
    //     dt: .001,
    //     dim: 3,
    //     drawOptions: {
    //         opacity: 1,
    //         zoom: 7,
    //         pointSize: .8
    //     },
    //     source: 'https://pcabala.github.io/AttractorBuilder/en/systems/rikitake/'
    // },
    
    //4d attractors
    lai: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const u = state[3]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            return [
                a*(y - x),
                x*z + u,
                b - x*y,
                c*y*z
            ]
        },
        params: ()=>[
            10 + rando()*5,
            10 + rando()*5,
            3 + rando()*5
        ],
        dt: () => 0.001,
        wScale: 5.5,
        dim: 4,
        init: ()=>[
            1,
            1,
            1,
            1
        ],
        drawOptions: {
            opacity: .1,
            zoom: 0
        },
        source: 'https://www.sciencedirect.com/science/article/pii/S0960077917305313'
    },
    qi: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const u = state[3]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            const d = params[3]
            const e = params[4]
            const f = params[5]
            return [
                a*(y - x) + y*z,
                b*(x + y) - x*z,
                -c*z - e*u + x*y,
                -d*u + f*z + x*y
            ]
        },
        params: ()=>[
            50 + rando()*5,
            24 + rando()*5,
            13 + rando()*5,
            8 + rando()*5,
            33 + rando()*5,
            30 + rando()*5
        ],
        dt: () => 0.00001,
        wScale: 3.5,
        dim: 4,
        init: ()=>[
            5 - rando()*10,
            5 - rando()*10,
            5 - rando()*10,
            5 - rando()*10
        ],
        drawOptions: {
            opacity: .1,
            zoom: 0
        },
        source: 'https://www.sciencedirect.com/science/article/pii/S0375960107015836'
    },
    liu_yang: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const u = state[3]
            const a = params[0]
            const b = params[1]
            const d = params[2]
            const h = params[3]
            const k = params[4]
            return [
                h*y - z*x + y*z,
                h*x - b*y -x*z + u,
                -d*z + x*y,
                -k*y
            ]
        },
        params: ()=>[
            4*(rando() + .5) * 3,
            1*(rando() + .5) * 3,
            1*(rando() + .5) * 3,
            6.75*(rando() + .5) * 3,
            2*(rando() + .5) *3
        ],
        dt: () => 0.001,
        wScale: 3.5,
        dim: 4,
        init: ()=>[
            rando()*20 - 10,
            rando()*20 - 10,
            rando()*20 - 10,
            rando()*20 - 10
        ],
        drawOptions: {
            opacity: .2,
            zoom: 0
        },
        source: 'https://www.sciencedirect.com/science/article/pii/S0377042709008164'
    },
    NHE1: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const u = state[3]
            const a = params[0]
            const b = params[1]
            return [
                y + x*z,  -b*x + y*z + u,  1 - x**2 - y**2,  -a*y
            ]
        },
        params: ()=>[
            .4 + rando()*9.6,
            rando()*2
        ],
        dt: () => 0.01,
        wScale: 3.5,
        dim: 4,
        init: ()=>[
            rando() + .1,
            rando() + .1, 
            rando() + .1, 
            rando() + .1
        ],
        drawOptions: {
            opacity: .05,
            zoom: 0
        },
        source: 'www.sciencedirect.com/science/article/pii/S0960077918305289#eqn0001'
    },
    NHE4: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const u = state[3]
            const a = params[0]
            const b = params[1]
            return [
            x*z,  -x*(b - u) + y*z,  1 - x**2 - y**2,  -a*x*y
            ]
        },
        params: ()=>[
            rando()*3 + .2,
            rando()*3 + .2
        ],
        dt: () => 0.001,
        wScale: 3.5,
        dim: 4,
        init: ()=>[
            rando()*.1 + .2,
            rando()*.1 + .2, 
            rando()*.1 + .2, 
            rando()*.1 + .2
        ],
        drawOptions: {
            opacity: .2,
            zoom: 0
        },
        source: 'www.sciencedirect.com/science/article/pii/S0960077918305289#eqn0001',
        description: `"bootycheeks of wonder and delight" -- a gay bestie`
    },
    //5d attractors
    dong: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const u = state[3]
            const v = state[4]
            const a = params[0]
            const b = params[1]
            return [
                x*y + a*v,
                -(x**2) + z**2,
                -y*z + z*u + b*z,
                -(z**2) + v**2,
                -u*v - a*x - b*v
            ]
        },
        params: ()=>{
            var a
            switch(rando([1,2,3,4]).value) {
                case 1:
                    a = -7 + rando()*6
                    break;
                case 2:
                    a = -12 + rando()
                    break;
                case 3:
                    a = .1 + rando()*2.9
                    break;
                case 4:
                    a = 5 + rando()
                    break;
            } 
            return [
                a,
                8*(.6 + rando()*.7)
            ]
        },
        dt: () => 0.00005,
        wScale: 3.5,
        dim: 5,
        init: ()=>[
            6*rando(), 6*rando(), 6*rando(), 6*rando(), 6*rando()
        ],
        drawOptions: {
            opacity: .025,
            zoom: 0
        },
        source: 'https://www.sciencedirect.com/science/article/pii/S0960077923008998'
    },
    zarei: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const u = state[3]
            const v = state[4]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            const d = params[3]
            const e = params[4]
            const f = params[5]
            const g = params[6]
            const h = params[7]
            return [
                -a*x + y*z,
                -b*y + f*v,
                -c*z + g*u + x*y,
                d*u - h*z,
                e*v - y*x**2
            ]
        },
        params: ()=>[
            10*(rando()*.9 + .2),
            56 + rando()*8,
            20 + rando(),
            15*(rando()*.9 + .2),
            36 + rando()*8,
            1*(rando()*.9 + .2),
            49.5 + rando()*2.5,
            6 + rando()*5
        ],
        dt: () => 0.00005,
        wScale: 3.5,
        dim: 5,
        init: ()=>[
            (rando()-.5)*20,
            (rando()-.5)*20,
            (rando()-.5)*20,
            (rando()-.5)*20,
            (rando()-.5)*20
        ],
        drawOptions: {
            opacity: .1,
            zoom: 0
        },
        source: 'https://link.springer.com/article/10.1007/s11071-015-2013-5'
    },
    changbiao: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const u = state[3]
            const v = state[4]//w->u, u->w
            const a = params[0]
            const b = params[1]
            const c = params[2]
            const d = params[3]
            const result = [
                y - x + y*z + v + a,
                -y + 3*x*z + b,
                -3*x*y + u,
                -x + d,
                -2*x - c*y
            ]
            return result
        },
        params: ()=>[
            0 + rando()*.2,
            0 + rando()*.2,
            .1 + rando()*.2,
            0 + rando()*.02
        ],
        dt: () => 0.01,
        vScale: 30,
        dim: 5,
        init: ()=>[
            0.5 + rando(),
            0 - rando(),
            0.1 + rando(),
            0.4 + rando(),
            0.5 + rando()
        ],
        drawOptions: {
            opacity: .01,
            zoom: 0
        },
        source: 'https://xuebao.sjtu.edu.cn/sjtu_en/EN/abstract/abstract42996.shtml'
    },
    //6d attractors
    LDS: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const u = state[3]
            const v = state[4]
            const w = state[5]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            const d = params[3]
            const e = params[4]
            const f = params[5]
            const g = params[6]
            const result = [
                a*(y - x) + d*z*u - w,
                c*x - x*z - y,
                x*y - b*z,
                v,
                -e*v - u**3 + f*Math.cos(w),
                g*x
            ]
            return result
        },
        params: ()=>{
            const params = [
                50 + rando()*50,
                5,
                20 + rando()*10,
                30,
                2,
                5 + rando()*4,//rando([5,10]).value,
                15
            ]
            return params
        },
        dt: () => 0.006,
        wScale: 3.5,
        dim: 6,
        init: ()=>[
            -3,-3,-3,-3,-3,-3,           
           
        ],
        drawOptions: {
            opacity: .4,
            zoom: 0
        },
        source: 'https://link.springer.com/article/10.1007/s11071-018-4478-5'
    },
    //7d attractor(s)!!!!!!
    peng_yu: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const w = state[3]
            const u = state[4]
            const v = state[5]
            const p = state[6]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            const n = params[3]
            const e = params[4]
            const f = params[5]
            const r = params[6]
            const result = [
                a*(y - x) + w - u - v,
                c*x - y - x*z - p,
                -b*z + x*y,
                n*w - y*z,
                e*v + y*z,
                r*x,
                f*x + y*z
            ]
            return result
        },
        params: ()=>{
            const params = [
                9.5 + rando(),
                (6 + rando()*4)/3,
                15 + rando()*17,
                -6*rando(),
                4 + rando()*8,
                1 + rando()*3,
                1 + rando()*5,
                rando()*.64 + .1
            ]
            return params
        },
        dt: () => 0.001,
        wScale: 3.5,
        dim: 7,
        init: ()=>[
            -40 + rando()*200,
            -40 + rando()*120,
            -40 + rando()*120,
            -40 + rando()*120,
            -40 + rando()*120,
            -40 + rando()*120,
            -40 + rando()*120
        ],
        drawOptions: {
            opacity: .4,
            zoom: 1
        },
        source: 'https://link.springer.com/article/10.1007/s12652-020-01896-1'
    },
}
export default localTractors;