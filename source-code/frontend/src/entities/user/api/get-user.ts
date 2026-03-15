import "server-only";

import { cacheTag } from "next/cache";

import { profile } from "$shared/api/code-gen";

export async function getUser(headers: HeadersInit | null) {
	"use cache";

	if (!headers) {
		return null;
	}

	const { data, error } = await profile({
		headers,
	});

	if (data) {
		cacheTag(`user:${data.user.id}`);

		return data.user;
	}

	if (error.statusCode === 401) {
		return null;
	}

	throw new Error(`${error.message} (${error.statusCode})`);
}
