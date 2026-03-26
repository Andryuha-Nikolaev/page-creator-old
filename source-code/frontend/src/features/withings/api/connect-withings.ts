"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getWithingsAuthorizationUrl } from "$shared/api";
import { WITHINGS_CONSTANTS } from "$shared/config";

export async function connectWithings() {
	const state = crypto.randomUUID();
	const cookieStore = await cookies();

	cookieStore.set(WITHINGS_CONSTANTS.STATE_COOKIE_NAME, state, {
		httpOnly: true,
		sameSite: "lax",
		secure: process.env.NODE_ENV === "production",
		maxAge: 60 * 10,
		path: "/",
	});

	redirect(getWithingsAuthorizationUrl(state));
}
