declare namespace NodeJS {
	interface ProcessEnv {
		NEXT_PUBLIC_BUILD_PROFILE?: "local" | "development" | "production";
		NEXT_PUBLIC_SITE_URL?: string;
		NEXT_PUBLIC_API_URL?: string;
		WITHINGS_CLIENT_ID?: string;
		WITHINGS_CLIENT_SECRET?: string;
		WITHINGS_REDIRECT_URI?: string;
	}
}
