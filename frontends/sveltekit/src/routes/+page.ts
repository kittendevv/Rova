import { BACKEND_URL } from '$app/env/public';
import type { PageLoad } from './$types';
import type { list } from '#lib/types.ts'

export const load: PageLoad = async () => {
	const res = await fetch(BACKEND_URL+'/lists');
	const data: list[] = await res.json();
	return { data };
};