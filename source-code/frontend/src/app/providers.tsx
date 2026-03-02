import { getHeadersWithBearer } from "$shared/lib/bearer";
import { UserContextProvider } from "$entities/user";
import { getUser } from "$entities/user/index.server";

export type ProvidersProps = {
	children: React.ReactNode;
};

export async function Providers({ children }: ProvidersProps) {
	const headersWithBearer = await getHeadersWithBearer();

	const user = await getUser(headersWithBearer);

	return (
		<UserContextProvider value={user}>
			<h3>{user?.name ?? "No login"}</h3>
			{children}
		</UserContextProvider>
	);
}
