import p5 from "p5";

declare global {
    var p5Instance: p5;
}

export function createP5Instance(sketch: (p: p5) => void) {
    if (!globalThis.p5Instance) {
        globalThis.p5Instance = new p5(sketch);
    }
}

export function getP5Instance(): p5 {
    if (!globalThis.p5Instance) {
        throw new Error("p5 instance has not been initialized!");
    }
    return globalThis.p5Instance;
}