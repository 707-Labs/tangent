import { randomSeed } from '$lib/seeds';
import type { PageServerLoad } from './$types';

// Pick once so the HTML and the hydrated feed request the same starting card.
export const load: PageServerLoad = () => ({ homeSeed: randomSeed().title });
