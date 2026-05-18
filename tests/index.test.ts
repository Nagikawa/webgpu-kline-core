import { describe, it, expect } from 'vitest';
import { parseBarsToBuffer, APIBarData } from '../src';

describe('Data Pipeline Test', () => {
  it('should parse API data structure to flat Float32Array accurately', () => {
    const mockApiData: APIBarData[] = [
      { t: new Date('2026-05-18T00:00:00Z').getTime(), o: 100, h: 105, l: 98, c: 102, v: 1500 }
    ];

    const bufferData = parseBarsToBuffer(mockApiData);
    
    expect(bufferData.length).toBe(8); 
    expect(bufferData[1]).toBe(100);  
    expect(bufferData[2]).toBe(105);  
    expect(bufferData[7]).toBe(1500);
  });
});