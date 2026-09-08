import { error } from '@sveltejs/kit';
import { getPortfolio, getProject } from '$lib/server/api';

export const entries = async () => {
	const projects = await getPortfolio(fetch);
	return projects.filter((project) => project.slug).map((project) => ({ slug: project.slug }));
};

export const load = async ({ params, fetch }) => {
	const project = await getProject(params.slug, fetch);
	if (!project) error(404, 'Project niet gevonden');
	return { project };
};