import { klineShader, WebGPURenderer } from '.';
import { APIBarData } from '@/types';
import { parseBarsToBuffer } from '@/utils';

export class KLineChartRenderer extends WebGPURenderer {
    private pipeline!: GPURenderPipeline;
    private storageBuffer!: GPUBuffer;
    private uniformBuffer!: GPUBuffer;
    private bindGroup!: GPUBindGroup;
    private dataLength: number = 0;

    async setupPipeline(apiData: APIBarData[]) {
        this.dataLength = apiData.length;
        const rawFloatData = parseBarsToBuffer(apiData);

        // 1. create Storage Buffer for K-line data
        this.storageBuffer = this.device.createBuffer({
            size: rawFloatData.byteLength,
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
        });
        this.device.queue.writeBuffer(this.storageBuffer, 0, rawFloatData);

        // 2. create Uniform Buffer (transformation matrix and colors)
        // contains 16 floats (matrix) + 3 vec4s (colors), total 16*4 + 3*16 = 112 bytes -> aligned to 256 bytes
        this.uniformBuffer = this.device.createBuffer({
            size: 256,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });


        const uniformData = new Float32Array(64);

        uniformData[0] = 1; uniformData[5] = 1; uniformData[10] = 1; uniformData[15] = 1;
        // upper color
        uniformData[16] = 0.15; uniformData[17] = 0.65; uniformData[18] = 0.60; uniformData[19] = 1.0;
        // down color
        uniformData[20] = 0.93; uniformData[21] = 0.32; uniformData[22] = 0.31; uniformData[23] = 1.0;
        
        this.device.queue.writeBuffer(this.uniformBuffer, 0, uniformData);

        // 3. create shader module
        const shaderModule = this.device.createShaderModule({ code: klineShader });

        // 4. create render pipeline
        this.pipeline = this.device.createRenderPipeline({
            layout: 'auto',
            vertex: {
                module: shaderModule,
                entryPoint: 'vs_main',
            },
            fragment: {
                module: shaderModule,
                entryPoint: 'fs_main',
                targets: [{ format: this.format }],
            },
            primitive: {
                topology: 'triangle-list',
            },
        });

        // 5. 绑定组
        this.bindGroup = this.device.createBindGroup({
            layout: this.pipeline.getBindGroupLayout(0),
            entries: [
                { binding: 0, resource: { buffer: this.uniformBuffer } },
                { binding: 1, resource: { buffer: this.storageBuffer } },
            ],
        });
    }

    render() {
        const commandEncoder = this.device.createCommandEncoder();
        const textureView = this.context.getCurrentTexture().createView();

        const renderPassDescriptor: GPURenderPassDescriptor = {
            colorAttachments: [{
                view: textureView,
                clearValue: { r: 0.05, g: 0.05, b: 0.07, a: 1.0 },
                loadOp: 'clear',
                storeOp: 'store',
            }],
        };

        const passEncoder = commandEncoder.beginRenderPass(renderPassDescriptor);
        passEncoder.setPipeline(this.pipeline);
        passEncoder.setBindGroup(0, this.bindGroup);
        // each bar is rendered as 6 vertices (2 triangles), so we draw 6 vertices per instance, and the number of instances equals the number of bars
        passEncoder.draw(6, this.dataLength, 0, 0);
        passEncoder.end();

        this.device.queue.submit([commandEncoder.finish()]);
    }
}