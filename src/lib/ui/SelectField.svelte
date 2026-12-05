<script lang="ts">
	type Option = { value: string; label: string };

	type Props = {
		label: string;
		value: string;
		options: Option[];
		onchange: (value: string) => void;
	};

	let { label, value, options, onchange }: Props = $props();
</script>

<label class="field">
	<span class="field__label">{label}</span>
	<select class="field__select" {value} onchange={(event) => onchange(event.currentTarget.value)}>
		{#each options as option (option.value)}
			<option value={option.value}>{option.label}</option>
		{/each}
	</select>
</label>

<style>
	.field {
		display: grid;
		gap: var(--space-1);
		min-width: 0;
	}

	.field__label {
		font-size: var(--text-xs);
		font-weight: 600;
		letter-spacing: var(--tracking-label);
		text-transform: uppercase;
		color: var(--color-ink-muted);
	}

	.field__select {
		width: 100%;
		min-height: 2.5rem;
		padding: var(--space-1) var(--space-2);
		border: var(--border) solid var(--color-ink);
		border-radius: var(--radius-sm);
		background: var(--color-bg);
		font-size: var(--text-sm);
		cursor: pointer;
	}
</style>
