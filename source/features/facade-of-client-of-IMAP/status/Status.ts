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
		const countOfMessages = (await usingImapFlow_.use<number>(
			this.configuration,
			async function doMessages(client: ImapFlow): Promise<number> {
				const statusObject = (await client.status(mailboxName, {
					messages: true,
				})) satisfies false | StatusObject;
				if (statusObject === false) {
					throw new Error(`The server rejected the STATUS request.`);
				}
				const countOfMessages =
					schemaOfStatusObjectToCountOfMessages_.schemaOfStatusObjectToCountOfMessages.assert(
						statusObject,
					) satisfies number;
				return countOfMessages;
			},
		)) satisfies number;
		return countOfMessages;
	}
}
