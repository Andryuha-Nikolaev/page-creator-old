"use server";

import { redirect } from "next/navigation";

import { login as onLogin } from "$shared/api/code-gen";
import { ROUTES_CONSTANTS } from "$shared/config";
import { pickCookiesFromResponse } from "$shared/lib/index.server";

export async function login(email: string, redirectTo?: string) {
	const { response } = await onLogin({
		body: {
			email,
			password: "123456",
		},
	});

	if (response.ok) {
		await pickCookiesFromResponse(response);
		redirect(redirectTo || ROUTES_CONSTANTS.SETTINGS);
	}
}
