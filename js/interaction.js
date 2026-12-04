/** Pointer, click, gentle petting and drag handling for the floating character. */
export class PuppyInteractions {
  constructor({ host, canvas, puppy, animations, behavior, openChat, setStatus }) {
    Object.assign(this, { host, canvas, puppy, animations, behavior, openChat, setStatus });
    this.drag = null;
    this.lastPetAt = 0;
    this.bind();
  }
  bind() {
    this.host.addEventListener('pointerdown', (event) => {
      if (event.target.closest('button, input, textarea, .puppy-chat')) return;
      this.drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: this.host.offsetLeft, top: this.host.offsetTop, moved: false };
      this.host.setPointerCapture?.(event.pointerId);
      this.behavior.pause(5000);
    });
    this.host.addEventListener('pointermove', (event) => {
      const rect = this.canvas.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      this.puppy.lookAt(nx * 0.75, ny * 0.65);
      if (this.drag?.id === event.pointerId) {
        const dx = event.clientX - this.drag.x;
        const dy = event.clientY - this.drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 7) this.drag.moved = true;
        if (this.drag.moved) {
          const maxX = innerWidth - this.host.offsetWidth - 8;
          const maxY = innerHeight - this.host.offsetHeight - 8;
          this.host.style.left = `${Math.max(8, Math.min(maxX, this.drag.left + dx))}px`;
          this.host.style.top = `${Math.max(8, Math.min(maxY, this.drag.top + dy))}px`;
          this.host.style.right = 'auto';
          this.host.style.bottom = 'auto';
        }
      }
    });
    this.host.addEventListener('pointerup', (event) => {
      if (!this.drag || this.drag.id !== event.pointerId) return;
      const moved = this.drag.moved;
      this.drag = null;
      if (!moved) this.clickPuppy();
      else {
        this.behavior.pause(3200);
        localStorage.setItem('puppy-position', JSON.stringify({ left: this.host.style.left, top: this.host.style.top }));
      }
    });
    this.host.addEventListener('pointercancel', () => { this.drag = null; });
    this.host.addEventListener('dblclick', (event) => {
      if (event.target.closest('button, input, textarea, .puppy-chat')) return;
      this.pet();
    });
    this.host.addEventListener('pointerover', (event) => {
      if (!event.target.closest('canvas')) return;
      if (event.buttons === 1 && performance.now() - this.lastPetAt > 700) this.pet();
    });
  }
  clickPuppy() {
    this.behavior.pause(5200);
    this.puppy.setExpression('happy');
    this.animations.transition('happy', 0.25) || this.animations.transition('idle', 0.25);
    this.setStatus('Happy', 'tail');
    this.openChat();
  }
  pet() {
    this.lastPetAt = performance.now();
    this.behavior.pause(6000);
    this.puppy.setExpression('pet');
    this.animations.transition('pet', 0.25) || this.animations.transition('happy', 0.25);
    this.setStatus('Được vuốt ve', 'happy');
  }
}
