export class WebGPURenderer {
    protected adapter!: GPUAdapter;
    protected device!: GPUDevice;
    protected context!: GPUCanvasContext;
    protected format: GPUTextureFormat = 'bgra8unorm';

    constructor(protected canvas: HTMLCanvasElement) {}

    async init() {
        if (!navigator.gpu) {
            throw new Error("WebGPU not supported on this browser.");
        }

        const adapter = await navigator.gpu.requestAdapter();
        if (!adapter) throw new Error("No appropriate GPUAdapter found.");
        this.adapter = adapter;
        this.device = await adapter.requestDevice();
        this.context = this.canvas.getContext('webgpu') as GPUCanvasContext;

        this.format = navigator.gpu.getPreferredCanvasFormat();
        this.context.configure({
            device: this.device,
            format: this.format,
            alphaMode: 'premultiplied',
        });

        return this.device;
    }
}