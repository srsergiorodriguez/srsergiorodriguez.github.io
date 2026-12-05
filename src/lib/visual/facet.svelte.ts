import { getContext, setContext } from 'svelte';
import type { AccessoryId } from '../site/sections';

type FacetState = { preview: AccessoryId | null };

const KEY = Symbol('facet-preview');

export function createFacetContext(): FacetState {
	const state = $state<FacetState>({ preview: null });
	setContext(KEY, state);
	return state;
}

export function getFacetContext(): FacetState {
	const state = getContext<FacetState>(KEY);
	if (!state) throw new Error('Facet context was not created');
	return state;
}
