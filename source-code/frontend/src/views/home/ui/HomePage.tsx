import Link from "next/link";

import { ROUTES_CONSTANTS } from "$shared/config";
import {
	connectWithings,
	getConnectedWithingsTodaySteps,
} from "$features/withings";

import s from "./HomePage.module.scss";

export const HomePage = async () => {
	const withingsTodaySteps = await getConnectedWithingsTodaySteps();

	return (
		<div className={s.block}>
			<h1>HomePage</h1>
			<div>
				<h2>
					{withingsTodaySteps === null
						? "Withings не подключен"
						: `Шагов сегодня: ${withingsTodaySteps}`}
				</h2>
				<form action={connectWithings}>
					<button type="submit">Подключить Withings</button>
				</form>
			</div>
			<div>
				<Link href={ROUTES_CONSTANTS.SETTINGS}>Account settings page</Link>
			</div>
			<div>
				<Link href={ROUTES_CONSTANTS.LOGIN}>Login page</Link>
			</div>
		</div>
	);
};
