/** Low-frequency autonomous choices. Direct user interaction always takes priority. */
export class BehaviorController {
  constructor(puppy, animations) {
    this.puppy = puppy;
    this.animations = animations;
    this.enabled = true;
    this.pausedUntil = 0;
    this.nextChoice = performance.now() + 4500;
    this.actions = ['idle', 'idle', 'sit', 'lie', 'walk'];
  }
  pause(milliseconds = 4500) { this.pausedUntil = performance.now() + milliseconds; }
  update() {
    const now = performance.now();
    if (!this.enabled || document.hidden || now < this.pausedUntil || now < this.nextChoice) return;
    this.nextChoice = now + 6500 + Math.random() * 8000;
    const candidate = this.actions[Math.floor(Math.random() * this.actions.length)];
    // Never fake locomotion by moving a stationary model across the screen.
    if (candidate === 'walk' && !this.animations.has('walk')) return;
    if (candidate === 'sit' && !this.animations.has('sit')) return;
    if (candidate === 'lie' && !this.animations.has('lie')) return;
    this.animations.transition(candidate, 0.55);
    this.puppy.setExpression(candidate === 'lie' ? 'sleepy' : 'idle');
  }
}
