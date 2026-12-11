import type {configuration_} from "../configuration/module.ts";
import type {doer_} from "./doer/module.ts";
import {ImapFlow} from "imapflow";
export async function use<Result>(
	configuration: configuration_.Configuration,
	doer: doer_.Doer<Result>,
): Promise<Result> {
	const client: ImapFlow = new ImapFlow({
		auth: {pass: configuration.user.password, user: configuration.user.name},
		host: configuration.hostname,
		logger: false,
		port: configuration.port.number,
		secure: configuration.port.isWithTls,
	});
	await client.connect();
	const result: Result = await doer(client);
	await client.logout();
	return result;
}
