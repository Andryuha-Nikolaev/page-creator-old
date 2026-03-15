"use client";

import Link from "next/link";

import { ROUTES_CONSTANTS } from "$shared/config";
import { parseReturnUrl } from "$shared/lib";
import { login } from "$features/auth/index.actions";

export const LoginPage = () => {
	return (
		<div>
			<h1>LoginPage</h1>
			<div>
				<Link href={ROUTES_CONSTANTS.HOME}>Home page</Link>
			</div>
			<div>
				<Link href={ROUTES_CONSTANTS.SETTINGS}>Account settings page</Link>
			</div>
			<button
				onClick={() =>
					void login("andryuha_nikolaev@mail.ru", parseReturnUrl())
				}
			>
				On login andryuha_nikolaev@mail.ru
			</button>
			<button onClick={() => void login("andryuha@mail.ru", parseReturnUrl())}>
				On login andryuha@mail.ru
			</button>
		</div>
	);
};
