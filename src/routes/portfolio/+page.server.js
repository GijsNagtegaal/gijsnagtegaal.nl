import { getPortfolio } from '$lib/server/api';

export const load = async ({ fetch }) => ({
	portfolioItems: await getPortfolio(fetch)
});