"use client";

import Link from "next/link";

import { ROUTES_CONSTANTS } from "$shared/config";
import { useUserContext } from "$entities/user";
import { updateUser } from "$entities/user/api/update-user";
import { logout } from "$features/auth/index.actions";

export const SettingsPage = () => {
	const user = useUserContext();

	if (!user) {
		return null;
	}

	return (
		<div>
			<h1>SettingsPage</h1>
			<Link href={ROUTES_CONSTANTS.HOME}>Home page</Link>
			<div>
				<button onClick={() => void logout()}>Logout</button>
			</div>
			<div>
				<button onClick={() => void updateUser({ name: "Andrey" }, user.id)}>
					Update Andrey
				</button>
			</div>
			<div>
				<button onClick={() => void updateUser({ name: "Andreyka" }, user.id)}>
					Update Andreyka
				</button>
			</div>
		</div>
	);
};
