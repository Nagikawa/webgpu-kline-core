interface KLineData {
    timestamp: number;
    open: number;
    high: number;
    low: number;
    close: number;
    volume?: number;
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
    kline: KLineData;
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

declare function initChart(): string;

export { type BoxPlotData, type ChartItem, type ChartTheme, type KLineData, type ViewportState, initChart };
