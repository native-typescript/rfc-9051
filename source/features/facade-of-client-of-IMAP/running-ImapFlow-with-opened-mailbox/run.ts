import type {configuration_} from "../configuration/module.ts";
import {runningImapFlow_} from "../running-ImapFlow/module.ts";
import type {ImapFlow} from "imapflow";
export async function run(
	configuration: configuration_.Configuration,
	mailboxPath: string | string[],
	doer: runningImapFlow_.doer_.Doer,
): Promise<void> {
	await runningImapFlow_.run(
		configuration,
		async function doDoing(client: ImapFlow): Promise<void> {
			await client.mailboxOpen(mailboxPath);
			await doer(client);
			await client.mailboxClose();
			return;
		},
	);
	return;
}
