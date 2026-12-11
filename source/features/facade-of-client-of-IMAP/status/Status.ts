import type {configuration_} from "../configuration/module.ts";
import type {mailbox_} from "../mailbox/module.ts";
import {usingImapFlow_} from "../using-ImapFlow/module.ts";
import {schemaOfStatusObjectToCountOfMessages_} from "./schema-of-status-object-to-count-of-messages/module.ts";
import type {ImapFlow, StatusObject} from "imapflow";
export class Status {
	public constructor(configuration: configuration_.Configuration) {
		this.configuration = configuration;
	}
	public readonly configuration: configuration_.Configuration;
	public async messages(mailboxName: mailbox_.Mailbox): Promise<number> {
		const countOfMessages: number = await usingImapFlow_.use<number>(
			this.configuration,
			async function doMessages(client: ImapFlow): Promise<number> {
				const statusObject: StatusObject = await client.status(mailboxName, {
					messages: true,
				});
				const countOfMessages: number =
					schemaOfStatusObjectToCountOfMessages_.schemaOfStatusObjectToCountOfMessages.assert(
						statusObject,
					);
				return countOfMessages;
			},
		);
		return countOfMessages;
	}
}
