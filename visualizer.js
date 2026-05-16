/**
 * Cosmic Stream Visualizer
 * Creates a subtle canvas animation to represent the flow of stardust.
 */

class FlowVisualizer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.active = true;
        
        this.init();
        this.animate();
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
    }

    addParticle() {
        if (this.particles.length > 50) return;
        this.particles.push({
            x: 0,
            y: Math.random() * this.canvas.height,
            size: Math.random() * 2 + 1,
            speed: Math.random() * 2 + 1,
            opacity: Math.random() * 0.5 + 0.2
        });
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.addParticle();

        this.particles.forEach((p, i) => {
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(0, 212, 255, ${p.opacity})`;
            this.ctx.fill();

            p.x += p.speed;
            if (p.x > this.canvas.width) {
                this.particles.splice(i, 1);
            }
        });
    }

    animate() {
        if (!this.active) return;
        this.draw();
        requestAnimationFrame(() => this.animate());
    }
}

window.FlowVisualizer = FlowVisualizer;
