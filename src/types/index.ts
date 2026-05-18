// 基础 K 线/蜡烛图数据
export interface APIBarData {
  t: number;      // timestamp
  o: number;      // open price
  h: number;      // higest price
  l: number;      // lowest price
  c: number;      // close price
  v: number;    //  volume
}

export interface BoxPlotData {
  timestamp: number;
  q1: number;        // lower quartile
  q3: number;        // upper quartile
  median: number;    // median
  iqr: number;       // interquartile range (q3 - q1)
  min: number;       // lower edge
  max: number;       // upper edge
}


export interface ChartItem {
  kline: APIBarData;
  boxplot?: BoxPlotData; 
}

// color and theme setting
export interface ChartTheme {
  upColor: string;       // up candle color (e.g., #26a69a)
  downColor: string;     // down candle color (e.g., #ef5350)
  lineColor: string;     // line color
  boxColor: string;      // IQR rect color
  backgroundColor: string;
}


export interface ViewportState {
  scaleX: number;
  offsetX: number;      
}