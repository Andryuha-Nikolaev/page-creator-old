import "server-only";

import { cookies } from "next/headers";

import { getWithingsTodaySteps } from "$shared/api";
import { WITHINGS_CONSTANTS } from "$shared/config";

export async function getConnectedWithingsTodaySteps() {
	const cookieStore = await cookies();
	const accessToken = cookieStore.get(
		WITHINGS_CONSTANTS.ACCESS_TOKEN_COOKIE_NAME
	)?.value;

	if (!accessToken) {
		return null;
	}

	return getWithingsTodaySteps(accessToken);
}
