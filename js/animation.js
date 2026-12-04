/** Selects only clips that actually exist in the loaded GLB; transitions use cross-fades. */
export class AnimationController {
  constructor(puppy) { this.puppy = puppy; this.state = 'idle'; }
  transition(state, fade = 0.4) {
    const played = this.puppy.play(state, fade);
    this.state = played ? state : 'idle';
    return played;
  }
  has(state) { return this.puppy.canPlay(state); }
  get available() { return [...this.puppy.actions.keys()]; }
}
