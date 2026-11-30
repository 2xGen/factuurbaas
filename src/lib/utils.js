import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
	return twMerge(clsx(inputs));
}

/** Parse NL/EN decimal input (accepts "7,5" and "7.5"). Returns NaN if invalid. */
export function parseNlNumber(value) {
	if (value === '' || value === null || value === undefined) return NaN;
	const normalized = String(value).replace(/\s/g, '').replace(',', '.').trim();
	if (!normalized || normalized === '.' || normalized === '-') return NaN;
	const num = Number(normalized);
	return Number.isFinite(num) ? num : NaN;
}