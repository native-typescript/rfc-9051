import type {configuration_} from "../configuration/module.ts";
import {usingImapFlowGenerating_} from "../using-ImapFlow-generating/module.ts";
import type {ImapFlow} from "imapflow";
export async function* use<Result>(
	configuration: configuration_.Configuration,
	mailboxPath: string | string[],
	doer: usingImapFlowGenerating_.doer_.Doer<Result>,
): AsyncGenerator<Result, void, void> {
	const results = usingImapFlowGenerating_.use(
		configuration,
		async function* generateWithOpenedMailbox(
			client: ImapFlow,
		): AsyncGenerator<Result, void, void> {
			await client.mailboxOpen(mailboxPath);
			const results = doer(client) satisfies AsyncIterable<Result, void, void>;
			for await (const result of results) {
				yield result;
				continue;
			}
			await client.mailboxClose();
			return;
		},
	) satisfies AsyncIterable<Result, void, void>;
	for await (const result of results) {
		yield result;
		continue;
	}
	return;
}
