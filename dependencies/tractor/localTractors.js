const externalDrawOptions = {
    'tsucs': {zoom: 2},
    'newton': {zoom: 9},
    'liu_chen': {zoom: 5},
    'finance': {zoom: 5.5},
    'lorenz': {zoom: 1},
    'li': {zoom: 0},
    'yu': {zoom: 4, opacity: .1},
    'pickover': {zoom: 9, opacity: .05},
    'qi_chen': {zoom: 1},
    'celi': {width: 2, zoom: 3},
    'knisbacher': {opacity: .05},
    'four_wing': {width: 2},
    'mamat': {zoom: 3},
    'hu': {zoom: 2},
    'hala': {zoom: 3},
    'rucklidge': {zoom: 5},
    'rab_fab': {width: 2},
    'lorenz84': {width: 2},
    'bouali2': {width: 10}
}

const localTractors = {
    //2d attractors
    juan: {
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
            var exp = rando([2,3,4,5,7]).value
            return [
            -0.7623860293700191 + rando()*exp/600,
            -0.6638578730949067 + Math.random()*exp/600,
            1.8167801002094635 + Math.random()*exp/4000,
            -2.7677186549504844 + Math.random()*exp/600,
            2 + Math.random()/10,
            exp
        ]},
        init: [Math.random()/50, Math.random()/50],
        dim: 2,
        drawOptions: {
            opacity: 1,
            width: 0.1
        },
        source: 'https://paulbourke.net/fractals/juan2/' //modified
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
            (-1.24458046630025 - .5) + Math.random(),
            (-1.25191834103316 - .5) + Math.random(),
            (-1.81590817030519 - .5) + Math.random(),
            (-1.90866735205054 - .5) + Math.random()
        ],
        init: ()=>[(Math.random()-.5)*7, (Math.random()-.5)*7],
        dim: 2,
        drawOptions: {
            opacity: 1,
            width: .1
        },
        source: 'https://paulbourke.net/fractals/de_jong/' //modified
    },
    pickover_2d: {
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
                [-1.8, -2, -.5, -.9]]
            const preset = rando(presets).value
            return [
                preset[0] + Math.random()*.07,
                preset[1] + Math.random()*.07,
                preset[2]*(Math.random()*.01 + .995),
                preset[3]*(Math.random()*.01 + .995),
                1 + Math.random()*.02 - .01,
                1 + Math.random()*.02 - .01
            ]
        },
        init: d=>[(Math.random()*2-1)*660, (Math.random()*2-1)*600],
        dim: 2,
        drawOptions: {
            opacity: 1,
            width: .1
        },
        source: 'https://paulbourke.net/fractals/clifford/' //modified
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
            .2 + Math.random()*.25,
            6 + Math.random()*5,
            1 + Math.random()*.001,
            1 + Math.random()*2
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
    cathala: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const a = params[0]
            const b = params[1]
            return [
                a*x + y, 
                b + x**2
            ]
        },
        params: ()=>[
            .5 + rando(1,3)*.1 + rando()*.0006,
            -.8 - rando([0,5]).value*.01
        ],
        init: d=>[-.6 + rando()*1.2, -.6 + rando()*1.2, -.6 + rando()*1.2],
        dim: 2,
        drawOptions: {
            opacity: 1,
            zoom: 0,
            width: .1
        },
        source: 'http://www.3d-meier.de/'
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
            .5 + Math.random()*20,// + Math.random()*.5,
            .1 + Math.random()*20,//Math.random()*.49 + .01,
            .1 + Math.random()*20//Math.random()*.7
        ],
        init: d=>[
            0,//(Math.random()*2 - 1)*2,
            0,//(Math.random()*2 - 1)*2,
            0//(Math.random()*2 - 1)*2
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
            1.68 + Math.random()*.92,
            2.999 + Math.random()*.002//3.0015
        ],
        init: d=>[
            Math.random()*.5 + .01,
            Math.random()*.5 + .01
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
                preset + Math.random()*.000002,
                1 - Math.random()*.000002
            ]
        },
        init: d=>[
            -2 + Math.random()*.000002,
            3 - Math.random()*.000002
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
                var param = -.9 + Math.random()*.8
            }
            else if (option===2) {
                var param = .1 + Math.random()*.14
            }
            else if (option===3) {
                var param = .3 + Math.random()*.19
            }
            return [
                param,
                1
            ]
        },
        init: d=>[
            -2 + Math.random()*.0001,
            3 - Math.random()*.0001
        ],
        dim: 2,
        drawOptions: {
            opacity: 1,
            zoom: 3,
            width: 1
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
                -Math.random()*.005,
                -.22 - Math.random()*.63
            ]
        },
        init: d=>[
            -10 + Math.random()*20,
            -10 + Math.random()*20
        ],
        dim: 2,
        drawOptions: {
            opacity: 1,
            width: 1,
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
            const baseRand = 64*Math.random() + 1
            params = [
                baseRand,
                baseRand/1.5,
                baseRand*1.5
            ]
            console.log({params})
            return params
        },
    init: d=>{
        const baseRand = Math.random()*2 - 1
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
            params = [
                .5 + Math.random(),
                .5 + Math.random()
            ]
            return params
        },
    init: d=>{
            const rand = Math.random()*2 - 1
            return [
                rand*10,
                rand*10
            ]
        },
        dim: 2,
        drawOptions: {
            opacity: .1,
            width: 1,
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
            10*(Math.random()*.6 + .7),
            28*(Math.random()*.6 + .7),
            8/3*(Math.random()*.6 + .7)
        ],
        init: ()=>[
            Math.random(), Math.random(), Math.random()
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
            1.89*(Math.random()*.05 + .975),
            4*(Math.random()*.0075 + .9375)
        ],
        init: ()=>[
            -1.48*(Math.random()*.6 + .7),
            -1.51*(Math.random()*.6 + .7),
            2.04*(Math.random()*.6 + .7)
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
            0.2 * (Math.random()*.01 + .995),
            -0.01 * (Math.random()*.01 + .995),
            1.0 * (Math.random()*.01 + .995),
            -0.4 * (Math.random()*.01 + .995),
            -1.0 * (Math.random()*.01 + .995),
            -1.0 * (Math.random()*.01 + .995)
        ],
        init: d=>[.5*(Math.random()-.5)*10,.1*(Math.random()-.5)*10,.1*(Math.random()-.5)*10],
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
    //         .1 + Math.random()*.25,
    //         .2 + Math.random()*.1,
    //         5 * (Math.random()*.1 + .95)
    //     ],
    //     init: ()=>[
    //         .25 + Math.random(),
    //         .1  + Math.random(),
    //         .65 + Math.random()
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
            (Math.random()>.5) ? 2.8 + Math.random()*.2 : 1.1 + Math.random()*.1
        ],
        init: ()=>[
            10 - Math.random()*20,
            Math.random()*10,
            Math.random()*10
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
            2 + Math.random()*.7,
            1.7 + Math.random()*1.3,
            1 + Math.random()*2,
            8 + Math.random()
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
            .8 + Math.random()*.1,
            -.2 + Math.random()*.35,
            1.3 + Math.random()*1.3
        ],
        init: [.3,.2,.1],
        dt: .1,
        dim: 3,
        drawOptions: {},
        source: 'https://github.com/Sakeeb91/attractor-atlas/blob/main/aurelia/dynamics.py'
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
            1.95*(Math.random()*.08 + .94),
            0.85,
            1.8 + Math.random()*.05,
            0.9 - Math.random()*.4,
            1.28 + Math.random()*.05,
            1.8*(Math.random()*.2 + .9),
            2.8 + Math.random()*.025
        ],
        init: [.3,.2,.1],
        dt: .18,
        dim: 3,
        drawOptions: {},
        source: 'https://github.com/Sakeeb91/attractor-atlas/blob/main/cassiopea/dynamics.py'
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
            1.41039*(Math.random()*.0000002 + .9999999),
            .670108*(Math.random()*.0000002 + .9999999),
            2.426585*(Math.random()*.0002 + .9999),
            .3*(Math.random()*.000002 + .999999),
            .553378*(Math.random()*.00000002 + .99999999),
            3.3*(Math.random()*.002 + .999),
            2.135518*(Math.random()*.00000002 + .99999999),
            1.215326*(Math.random()*.00000002 + .99999999)
        ],
        init: [.3,.2,.1],
        dt: .1,
        dim: 3,
        drawOptions: {
            opacity: .1,

        },
        source: 'https://github.com/Sakeeb91/attractor-atlas/blob/main/mobula/dynamics.py'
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
            1.95*(Math.random()*.08 + .94),
            0.85*(Math.random()*.08 + .94),
            1.8 + Math.random()*.05,
            0.9 - Math.random()*.4,
            1.28 + Math.random()*.05,
            1.8*(Math.random()*.4 + .8),
            2.8*(Math.random()*.4 + .8)
        ],
        init: [.3,.2,.1],
        dt: .18,
        dim: 3,
        drawOptions: {},
        source: 'https://github.com/Sakeeb91/attractor-atlas/blob/main/naiad/dynamics.py'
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
            2.7 + Math.random()*.1851,
            3.2 - Math.random()*.1,
            1.6 + Math.random()*.9
        ],
        init: [Math.random()*1 + .5, Math.random()*1 + .5, Math.random()*1 + .5],
        dt: .01,
        dim: 3,
        drawOptions: {
            opacity: .1
        },
        source: 'pcabala.github.io/AttractorBuilder/en/systems/lotka-volterra/'
    },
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
            10 + Math.random()*5,
            10 + Math.random()*5,
            3 + Math.random()*5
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
            50 + Math.random()*5,
            24 + Math.random()*5,
            13 + Math.random()*5,
            8 + Math.random()*5,
            33 + Math.random()*5,
            30 + Math.random()*5
        ],
        dt: () => 0.00001,
        wScale: 3.5,
        dim: 4,
        init: ()=>[
            5 - Math.random()*10,
            5 - Math.random()*10,
            5 - Math.random()*10,
            5 - Math.random()*10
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
            4*(Math.random() + .5) * 3,
            1*(Math.random() + .5) * 3,
            1*(Math.random() + .5) * 3,
            6.75*(Math.random() + .5) * 3,
            2*(Math.random() + .5) *3
        ],
        dt: () => 0.001,
        wScale: 3.5,
        dim: 4,
        init: ()=>[
            Math.random()*20 - 10,
            Math.random()*20 - 10,
            Math.random()*20 - 10,
            Math.random()*20 - 10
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
            .4 + Math.random()*9.6,
            Math.random()*2
        ],
        dt: () => 0.01,
        wScale: 3.5,
        dim: 4,
        init: ()=>[
            Math.random() + .1,
            Math.random() + .1, 
            Math.random() + .1, 
            Math.random() + .1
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
            Math.random()*3 + .2,
            Math.random()*3 + .2
        ],
        dt: () => 0.001,
        wScale: 3.5,
        dim: 4,
        init: ()=>[
            Math.random()*.1 + .2,
            Math.random()*.1 + .2, 
            Math.random()*.1 + .2, 
            Math.random()*.1 + .2
        ],
        drawOptions: {
            opacity: .2,
            zoom: 0
        },
        source: 'www.sciencedirect.com/science/article/pii/S0960077918305289#eqn0001'
    },
    'squiggle': {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const u = state[3]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            return [
                (y - x)*(1 + Math.random()*.1 - .05),
                -x*z + u,
                x*y - a,
                -b*y + c
            ]
        },
        params: ()=>[
            Math.random()*5 + 5,//4.6,//1 + Math.random()*4,
            Math.random()*.05 + .1,//.08//Math.random()*.07 + .07
            Math.random()*.4,
            
        ],
        dt: 0.003,
        wScale: 3.5,
        dim: 4,
        init: ()=>{const init = [
            15 * Math.random() + 7,
            -15 * Math.random() - 7,
            15 * Math.random() + 7,
            -15 * Math.random() - 7
        ]
        console.log({init})
        return init},
        drawOptions: {
            zoom: 0
        },
        source: 'https://www.worldscientific.com/doi/abs/10.1142/S0218127414500345' // but new pronouns ;D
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
                    a = -7 + Math.random()*6
                    break;
                case 2:
                    a = -12 + Math.random()
                    break;
                case 3:
                    a = .1 + Math.random()*2.9
                    break;
                case 4:
                    a = 5 + Math.random()
                    break;
            } 
            return [
                a,
                8*(.6 + Math.random()*.7)
            ]
        },
        dt: () => 0.00005,
        wScale: 3.5,
        dim: 5,
        init: ()=>[
            6*Math.random(), 6*Math.random(), 6*Math.random(), 6*Math.random(), 6*Math.random()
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
            10*(Math.random()*.9 + .2),
            56 + Math.random()*8,
            20 + Math.random(),
            15*(Math.random()*.9 + .2),
            36 + Math.random()*8,
            1*(Math.random()*.9 + .2),
            49.5 + Math.random()*2.5,
            6 + Math.random()*5
        ],
        dt: () => 0.00005,
        wScale: 3.5,
        dim: 5,
        init: ()=>[
            (Math.random()-.5)*20,
            (Math.random()-.5)*20,
            (Math.random()-.5)*20,
            (Math.random()-.5)*20,
            (Math.random()-.5)*20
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
            0 + Math.random()*.2,
            0 + Math.random()*.2,
            .1 + Math.random()*.2,
            0 + Math.random()*.02
        ],
        dt: () => 0.01,
        vScale: 30,
        dim: 5,
        init: ()=>[
            0.5,
            0,
            0.1,
            0.4,
            0.5
        ],
        drawOptions: {
            opacity: .01,
            zoom: 0
        },
        source: 'https://xuebao.sjtu.edu.cn/sjtu_en/EN/abstract/abstract42996.shtml'
    },
    //6d attractors
    mehdi_ali: {
        system: (state, params) => {
            const x = state[0]
            const y = state[1]
            const z = state[2]
            const w = state[3]
            const v = state[4]
            const u = state[5]
            const a = params[0]
            const b = params[1]
            const c = params[2]
            const d = params[3]
            const e = params[4]
            const f = params[5]
            const g = params[6]
            const h = params[7]
            const i = params[8]
            const j = params[9]
            const k = params[10]
            const l = params[11]
            const result = [
                -a*x + b*y + c*w - d*v,
                e*x - f*x*z - g*e**v/*?*/,
                -h*z + x*y + i*v,
                -w - y*z - g*v,
                x + j*y - i*z,
                k*x - l*u - j*z*w
            ]
            return result
        },
        params: ()=>{
            const params = [
                9 + Math.random(),
                .75 + Math.random()/3,
                .07 + Math.random()*.05,
                .1 + Math.random()/3,
                15 + Math.random()*15,// + Math.random()*32,//5
                2.5,
                1 + Math.random()*6,
                3,
                .5,
                2.8 + Math.random()*2.3,
                15,
                25
            ]
            console.log({params})
            return params
        },
        dt: () => 0.004,
        vScale: 3,
        dim: 6,
        init: ()=>[
            0.0539309*(.9995 + Math.random()*.001),
            -0.0367507*(.9995 + Math.random()*.001),
            -0.186144*(.9995 + Math.random()*.001), 
            5.55766*(.9995 + Math.random()*.001),
            -1.1129*(.9995 + Math.random()*.001),
            0.365758*(.9995 + Math.random()*.001)
        ],
        drawOptions: {
            opacity: .4,
            zoom: 0
        },
        source: 'https://ieeexplore.ieee.org/document/8950634'
    },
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
                9 + Math.random()*1.5,
                5 + Math.random()*1.5,
                20 + Math.random()*5.5,
                -2 - Math.random()*17,
                .25 + Math.random()*4.25,
                3.5 + 3.5*Math.random(),
                1 + Math.random()*32
            ]
            return params
        },
        dt: () => 0.006,
        wScale: 3.5,
        dim: 6,
        init: ()=>[
            3 - Math.random()*6,
            3 - Math.random()*6,
            3 - Math.random()*6,
            3 - Math.random()*6,
            3 - Math.random()*6,
            3 - Math.random()*6,
            3 - Math.random()*6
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
                9.5 + Math.random(),
                (6 + Math.random()*4)/3,
                15 + Math.random()*17,
                -6*Math.random(),
                4 + Math.random()*8,
                1 + Math.random()*3,
                1 + Math.random()*5,
                Math.random()*.64 + .1
            ]
            return params
        },
        dt: () => 0.001,
        wScale: 3.5,
        dim: 7,
        init: ()=>[
            -40 + Math.random()*120,
            -40 + Math.random()*120,
            -40 + Math.random()*120,
            -40 + Math.random()*120,
            -40 + Math.random()*120,
            -40 + Math.random()*120,
            -40 + Math.random()*120
        ],
        drawOptions: {
            opacity: .4,
            zoom: 1
        },
        source: 'https://link.springer.com/article/10.1007/s12652-020-01896-1'
    },
}