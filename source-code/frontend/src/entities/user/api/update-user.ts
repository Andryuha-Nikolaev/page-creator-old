"use server";

import { updateTag } from "next/cache";

import { createApi } from "$shared/api";
import { updateProfile, type UserDto } from "$shared/api/code-gen";

export async function updateUser(data: UserDto, userId: string) {
	const client = await createApi({ bearer: true, authorized: true });

	const { response } = await updateProfile({
		client,
		body: data,
	});

	if (response.ok) {
		updateTag(`user:${userId}`);
	}
}
