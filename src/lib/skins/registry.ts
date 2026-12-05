export type SkinId = 'minimal' | 'lowpoly';

export type Skin = {
	id: SkinId;
	label: string;
	available: boolean;
};

export const defaultSkin: SkinId = 'minimal';

export const skins: Record<SkinId, Skin> = {
	minimal: { id: 'minimal', label: 'Minimal', available: true },
	lowpoly: { id: 'lowpoly', label: 'Lowpoly', available: false }
};

export function isSkinId(value: string | null | undefined): value is SkinId {
	return value === 'minimal' || value === 'lowpoly';
}

export function resolveSkin(value: string | null | undefined): SkinId {
	return isSkinId(value) && skins[value].available ? value : defaultSkin;
}
