export type AmbientEffect = 'model-rain';

export type AmbientCommand = { type: 'play'; effect: AmbientEffect } | { type: 'clear' };

type AmbientListener = (command: AmbientCommand) => void;

const listeners = new Set<AmbientListener>();

export function playAmbient(effect: AmbientEffect): void {
	for (const listener of listeners) listener({ type: 'play', effect });
}

export function clearAmbient(): void {
	for (const listener of listeners) listener({ type: 'clear' });
}

export function onAmbient(listener: AmbientListener): () => void {
	listeners.add(listener);
	return () => listeners.delete(listener);
}
