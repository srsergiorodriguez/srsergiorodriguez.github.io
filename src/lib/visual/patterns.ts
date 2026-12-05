import type { BackgroundId } from '../site/sections';

export type GridLine = { x1: number; y1: number; x2: number; y2: number };

function mulberry32(seed: number): () => number {
	let value = seed >>> 0;
	return () => {
		value = (value + 0x6d2b79f5) >>> 0;
		let t = value;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

function seedFor(pattern: BackgroundId): number {
	return pattern.split('').reduce((acc, char) => acc * 31 + char.charCodeAt(0), 7);
}

export function buildLines(pattern: BackgroundId, width: number, height: number): GridLine[] {
	const w = Math.max(width, 1);
	const h = Math.max(height, 1);
	const random = mulberry32(seedFor(pattern));
	const vertical = 10;
	const horizontal = 7;
	const sectW = w / vertical;
	const sectH = h / horizontal;
	const lines: GridLine[] = [];

	const jitter = (amount: number) => (random() - 0.5) * amount;

	if (pattern === 'converge') {
		const center = { x: w / 2, y: h / 2 };
		const radius = Math.min(w, h) * 0.26;
		const count = vertical + horizontal;

		for (let i = 0; i < count; i++) {
			const angle = (i / count) * Math.PI * 2;
			const point = {
				x: center.x + Math.cos(angle) * radius,
				y: center.y + Math.sin(angle) * radius
			};
			const direction = { x: -Math.sin(angle), y: Math.cos(angle) };
			const segment = clipLineToRect(point, direction, w, h);
			if (segment) lines.push(segment);
		}

		return lines;
	}

	for (let i = 0; i < vertical; i++) {
		let x1 = pattern === 'calm' ? (i + 0.5) * sectW : i * sectW;
		let x2 = x1;

		if (pattern === 'jagged') {
			x1 += jitter(sectW * 0.72);
			x2 += jitter(sectW * 0.72);
		}

		if (pattern === 'offset') {
			x1 += jitter(sectW * 0.82);
			x2 = x1;
		}

		if (pattern === 'wave') {
			x2 += Math.sin(i * 0.9) * sectW * 0.52;
		}

		lines.push({ x1, y1: 0, x2, y2: h });
	}

	for (let i = 0; i < horizontal; i++) {
		let y1 = pattern === 'calm' ? (i + 0.5) * sectH : i * sectH;
		let y2 = y1;

		if (pattern === 'jagged') {
			y1 += jitter(sectH * 0.72);
			y2 += jitter(sectH * 0.72);
		}

		if (pattern === 'offset') {
			y1 += jitter(sectH * 0.82);
			y2 = y1;
		}

		if (pattern === 'wave') {
			y2 += Math.cos(i * 0.8) * sectH * 0.52;
		}

		lines.push({ x1: 0, y1, x2: w, y2 });
	}

	return lines;
}

export function interpolateLines(from: GridLine[], to: GridLine[], t: number): GridLine[] {
	return to.map((line, index) => {
		const start = from[index] ?? line;
		return {
			x1: start.x1 + (line.x1 - start.x1) * t,
			y1: start.y1 + (line.y1 - start.y1) * t,
			x2: start.x2 + (line.x2 - start.x2) * t,
			y2: start.y2 + (line.y2 - start.y2) * t
		};
	});
}

function clipLineToRect(
	point: { x: number; y: number },
	direction: { x: number; y: number },
	width: number,
	height: number
): GridLine | null {
	const hits: { t: number; x: number; y: number }[] = [];

	if (Math.abs(direction.x) > 1e-6) {
		for (const x of [0, width]) {
			const t = (x - point.x) / direction.x;
			const y = point.y + t * direction.y;
			if (y >= -0.5 && y <= height + 0.5) hits.push({ t, x, y });
		}
	}

	if (Math.abs(direction.y) > 1e-6) {
		for (const y of [0, height]) {
			const t = (y - point.y) / direction.y;
			const x = point.x + t * direction.x;
			if (x >= -0.5 && x <= width + 0.5) hits.push({ t, x, y });
		}
	}

	if (hits.length < 2) return null;
	hits.sort((a, b) => a.t - b.t);
	const start = hits[0];
	const end = hits[hits.length - 1];

	return { x1: start.x, y1: start.y, x2: end.x, y2: end.y };
}
