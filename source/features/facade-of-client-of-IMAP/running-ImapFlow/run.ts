import type {configuration_} from "../configuration/module.ts";
import type {doer_} from "./doer/module.ts";
import {ImapFlow} from "imapflow";
export async function run(
	configuration: configuration_.Configuration,
	doer: doer_.Doer,
): Promise<void> {
	const client: ImapFlow = new ImapFlow({
		auth: {pass: configuration.user.password, user: configuration.user.name},
		host: configuration.hostname,
		logger: false,
		port: configuration.port.number,
		secure: configuration.port.isWithTls,
	});
	await client.connect();
	await doer(client);
	await client.logout();
	return;
}
