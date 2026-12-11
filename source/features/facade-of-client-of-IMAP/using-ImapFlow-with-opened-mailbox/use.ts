import type {configuration_} from "../configuration/module.ts";
import {usingImapFlow_} from "../using-ImapFlow/module.ts";
import type {ImapFlow} from "imapflow";
export async function use<Result>(
	configuration: configuration_.Configuration,
	mailboxPath: string | string[],
	doer: usingImapFlow_.doer_.Doer<Result>,
): Promise<Result> {
	const result: Result = await usingImapFlow_.use(
		configuration,
		async function doWithOpenedMailbox(client: ImapFlow): Promise<Result> {
			await client.mailboxOpen(mailboxPath);
			const result: Result = await doer(client);
			await client.mailboxClose();
			return result;
		},
	);
	return result;
}
