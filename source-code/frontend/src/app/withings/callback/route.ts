import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

import { exchangeWithingsCode } from "$shared/api";
import { ROUTES_CONSTANTS, WITHINGS_CONSTANTS } from "$shared/config";

const getHomeUrl = (request: NextRequest, withings?: string) => {
	const url = new URL(ROUTES_CONSTANTS.HOME, request.url);

	if (withings) {
		url.searchParams.set("withings", withings);
	}

	return url;
};

export async function GET(request: NextRequest) {
	const code = request.nextUrl.searchParams.get("code");
	const state = request.nextUrl.searchParams.get("state");

	const cookieStore = await cookies();
	const savedState = cookieStore.get(
		WITHINGS_CONSTANTS.STATE_COOKIE_NAME
	)?.value;

	cookieStore.delete(WITHINGS_CONSTANTS.STATE_COOKIE_NAME);

	if (!code || !state || !savedState || state !== savedState) {
		return NextResponse.redirect(getHomeUrl(request, "error"));
	}

	const token = await exchangeWithingsCode(code);

	if (!token) {
		return NextResponse.redirect(getHomeUrl(request, "error"));
	}

	cookieStore.set(
		WITHINGS_CONSTANTS.ACCESS_TOKEN_COOKIE_NAME,
		token.accessToken,
		{
			httpOnly: true,
			sameSite: "lax",
			secure: process.env.NODE_ENV === "production",
			expires: new Date(token.expiresAt),
			path: "/",
		}
	);

	cookieStore.set(
		WITHINGS_CONSTANTS.REFRESH_TOKEN_COOKIE_NAME,
		token.refreshToken,
		{
			httpOnly: true,
			sameSite: "lax",
			secure: process.env.NODE_ENV === "production",
			maxAge: 60 * 60 * 24 * 30,
			path: "/",
		}
	);

	return NextResponse.redirect(getHomeUrl(request, "connected"));
}
