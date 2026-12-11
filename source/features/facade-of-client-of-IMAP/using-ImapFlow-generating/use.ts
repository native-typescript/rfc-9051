import type {configuration_} from "../configuration/module.ts";
import type {doer_} from "./doer/module.ts";
import {ImapFlow} from "imapflow";
export async function* use<Result>(
	configuration: configuration_.Configuration,
	doer: doer_.Doer<Result>,
): AsyncGenerator<Result, void, void> {
	const client: ImapFlow = new ImapFlow({
		auth: {pass: configuration.user.password, user: configuration.user.name},
		host: configuration.hostname,
		logger: false,
		port: configuration.port.number,
		secure: configuration.port.isWithTls,
	});
	await client.connect();
	const results: AsyncIterable<Result, void, void> = doer(client);
	try {
		for await (const result of results) {
			yield result;
			continue;
		}
		await client.logout();
		return;
	} finally {
		client.close();
	}
}
