export const klineShader = `
struct Uniform {
    matrix: mat4x4<f32>,
    upColor: vec4<f32>,
    downColor: vec4<f32>,
    boxColor: vec4<f32>,
};

struct BarData {
    timestamp: f32,
    open: f32,
    high: f32,
    low: f32,
    close: f32,
    q1: f32,
    q3: f32,
    volume: f32,
}

@group(0) @binding(0) var<uniform> uniforms: Uniforms;
@group(0) @binding(1) var<storage, read> bars: array<BarData>;

struct VertexOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) color: vec4<f32>,
};

@vertex
fn vs_main(
    @builtin(vertex_index) vertexIdx: u32,
    @builtin(instance_index) instanceIdx: u32
) -> VertexOutput {
    var output: VertexOutput;
    let bar = bars[instanceIdx];

    var x: f32 = bar.timestamp;
    var y: f32 = 0.0;

    var itemColor = uniforms.upColor;
    if (bar.close < bar.open) {
        itemColor = uniforms.downColor;
    }
    
    let barWidth: f32 = 10000000.0;

    switch (vertexIdx & 6u) {
        case 0u: { x = x - barWidth; y = bar.open; }
        case 1u: { x = x + barWidth; y = bar.open; }
        case 2u: { x = x - barWidth; y = bar.close; }
        case 3u: { x = x - barWidth; y = bar.close; }
        case 4u: { x = x + barWidth; y = bar.open; }
        case 5u: { x = x + barWidth; y = bar.close; }
        default: {}
    }

    output.position = uniforms.matrix * vec4<f32>(x, y, 0.0, 1.0);
    output.color = itemColor;
    return output;
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4<f32> {
    return in.color;
}
`