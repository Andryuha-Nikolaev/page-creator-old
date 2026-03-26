const WITHINGS_AUTHORIZE_URL =
	"https://account.withings.com/oauth2_user/authorize2";
const WITHINGS_TOKEN_URL = "https://wbsapi.withings.net/v2/oauth2";
const WITHINGS_ACTIVITY_URL = "https://wbsapi.withings.net/v2/measure";

type WithingsTokenResponse = {
	status: number;
	body?: {
		access_token?: string;
		refresh_token?: string;
		expires_in?: number;
	};
};

type WithingsActivityResponse = {
	status: number;
	body?: {
		activities?: Array<{
			steps?: number;
		}>;
	};
};

export type WithingsToken = {
	accessToken: string;
	refreshToken: string;
	expiresAt: number;
};

const getWithingsRedirectUri = () =>
	process.env.WITHINGS_REDIRECT_URI ||
	`${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/withings/callback`;

export function getWithingsAuthorizationUrl(state: string) {
	if (!process.env.WITHINGS_CLIENT_ID) {
		throw new Error("WITHINGS_CLIENT_ID is not defined");
	}

	const params = new URLSearchParams({
		response_type: "code",
		client_id: process.env.WITHINGS_CLIENT_ID,
		scope: "user.info,activity",
		redirect_uri: getWithingsRedirectUri(),
		state,
	});

	return `${WITHINGS_AUTHORIZE_URL}?${params.toString()}`;
}

export async function exchangeWithingsCode(
	code: string
): Promise<WithingsToken | null> {
	if (!process.env.WITHINGS_CLIENT_ID || !process.env.WITHINGS_CLIENT_SECRET) {
		return null;
	}

	const body = new URLSearchParams({
		action: "requesttoken",
		grant_type: "authorization_code",
		client_id: process.env.WITHINGS_CLIENT_ID,
		client_secret: process.env.WITHINGS_CLIENT_SECRET,
		code,
		redirect_uri: getWithingsRedirectUri(),
	});

	const response = await fetch(WITHINGS_TOKEN_URL, {
		method: "POST",
		headers: {
			"Content-Type": "application/x-www-form-urlencoded",
		},
		body,
		cache: "no-store",
	});

	if (!response.ok) {
		return null;
	}

	const data = (await response.json()) as WithingsTokenResponse;

	if (
		data.status !== 0 ||
		!data.body?.access_token ||
		!data.body.refresh_token
	) {
		return null;
	}

	return {
		accessToken: data.body.access_token,
		refreshToken: data.body.refresh_token,
		expiresAt: Date.now() + (data.body.expires_in ?? 0) * 1000,
	};
}

export async function getWithingsTodaySteps(
	accessToken: string
): Promise<number | null> {
	const today = new Date().toISOString().slice(0, 10);
	const params = new URLSearchParams({
		action: "getactivity",
		startdateymd: today,
		enddateymd: today,
	});

	const response = await fetch(
		`${WITHINGS_ACTIVITY_URL}?${params.toString()}`,
		{
			headers: {
				Authorization: `Bearer ${accessToken}`,
			},
			cache: "no-store",
		}
	);

	if (!response.ok) {
		return null;
	}

	const data = (await response.json()) as WithingsActivityResponse;

	if (data.status !== 0) {
		return null;
	}

	return data.body?.activities?.[0]?.steps ?? null;
}
