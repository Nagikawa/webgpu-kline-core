interface APIBarData {
    t: number;
    o: number;
    h: number;
    l: number;
    c: number;
    v: number;
}
interface BoxPlotData {
    timestamp: number;
    q1: number;
    q3: number;
    median: number;
    iqr: number;
    min: number;
    max: number;
}
interface ChartItem {
    kline: APIBarData;
    boxplot?: BoxPlotData;
}
interface ChartTheme {
    upColor: string;
    downColor: string;
    lineColor: string;
    boxColor: string;
    backgroundColor: string;
}
interface ViewportState {
    scaleX: number;
    offsetX: number;
}

declare function parseBarsToBuffer(bars: APIBarData[]): Float32Array;

declare function initChart(): string;

export { type APIBarData, type BoxPlotData, type ChartItem, type ChartTheme, type ViewportState, initChart, parseBarsToBuffer };
