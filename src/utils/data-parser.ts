import { APIBarData } from "../types";

export function parseBarsToBuffer(bars: APIBarData[]): Float32Array {
    const elementSize = 8;
    const vertexData = new Float32Array(bars.length * elementSize);

    for (let i = 0; i < bars.length; i++) {
        const bar = bars[i];
        const index = i * elementSize;
        const timestamp = new Date(bar.t).getTime();

        const q1 = Math.min(bar.o, bar.c) - (bar.h - bar.l) * 0.1;
        const q3 = Math.max(bar.o, bar.c) + (bar.h - bar.l) * 0.1;

        vertexData[index + 0] = timestamp;
        vertexData[index + 1] = bar.o;
        vertexData[index + 2] = bar.h;
        vertexData[index + 3] = bar.l;
        vertexData[index + 4] = bar.c;
        vertexData[index + 5] = q1;
        vertexData[index + 6] = q3;
        vertexData[index + 7] = bar.v;
    }
    
    return vertexData;
}