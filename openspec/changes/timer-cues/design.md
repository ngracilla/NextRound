## Context

The animations are already in `components.css` and on the style guide: `nr-enter` (banner drop-in), `nr-tick`, `nr-pop` with its `--late` and `--skew` variants, `nr-bounce`, and the confetti field, all switched off by one reduced-motion rule. The runner from `timer-runner` renders the screens and plays the wipe. Requirements are in `specs/timer-cues/spec.md`.

## Goals / Non-Goals

**Goals:**
- Wire the existing animations to the right moments, with the timing rule in tested engine code.
- Nothing animates when it should not: not while paused, not outside the last three seconds, not twice for one phase.

**Non-Goals:**
- Any sound (phase two, #17).
- New animation styles, or changes to the wipe and the pause veil.

## Decisions

**The tick rule lives in the engine.** `isFinalCountdown(moment)` returns true for a work or rest moment with 3 seconds or fewer left, and never in the lead-in. This covers the last three seconds, and short intervals of three seconds or less all the way through. The window is three seconds, not five, so the tick stays a light cue and does not become constant. It is a pure function with tests, so the screen only asks it.

**Restart an animation by replacing the element.** A CSS animation plays once when its element appears. The countdown number is keyed by phase and the seconds left while the rule is true, so each new second is a fresh element that plays `nr-tick`. Outside the final countdown it carries no key change and no class. While paused the seconds do not change, so nothing replays. Replacing a small text element once a second is cheap. Alternative: toggling the class and forcing a reflow, which is more fragile.

**Banner keyed by phase.** The banner gets the `nr-enter` class and a key of the phase number. It drops in when a phase's screen appears, which happens right after the wipe covers the old one, and not on the ticks in between.

**Done celebration.** The done screen adds the classes already designed: `nr-bounce` on the badge, `nr-pop` on the heading's two lines (the second with `--late`), and `nr-pop nr-pop--skew` on the total. A `Confetti` component renders about 30 pieces with random sizes, colours, positions and speeds, created once when the screen appears. The pieces use the existing `.nr-confetti-field` and `.nr-confetti` styles.

**Count-up with a settled value.** The total counts from 0:00 to its final value over about 1.4 seconds, using `requestAnimationFrame`. The accessible label always carries the final total, and under reduced motion the final total shows at once with no counting. Digit cells keep the numeral from shifting sideways as it counts.

**Verification.** The browser's `getAnimations()` shows which animations are running on which element. A headless Chrome script with the page's `Date.now` replaced, as in the previous changes, checks that each cue plays when it should and not otherwise, and that reduced motion shows none.

## Risks / Trade-offs

- [A tick on a screen the wipe still covers] → The new screen only appears once covered, so the first tick on a short phase is seen as the wipe fades out. That is intended.
- [Confetti cost on a phone] → About 30 small elements animated with transforms only, and removed with the screen. The existing styles already limit it to a transform animation.
- [Count-up hides the real total briefly] → The final total is in the accessible label, and the count takes under 1.5 seconds.
