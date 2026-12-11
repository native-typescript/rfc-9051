import type {message_} from "../../message/module.ts";
import type {configuration_} from "../configuration/module.ts";
import type {mailbox_} from "../mailbox/module.ts";
import {runningImapFlowWithOpenedMailbox_} from "../running-ImapFlow-with-opened-mailbox/module.ts";
import type {sequenceSet_} from "../sequence-set/module.ts";
import type {ImapFlow} from "imapflow";
/**
 * A [facade](https://en.wikipedia.org/wiki/Facade_pattern) for performing the [STORE command](https://datatracker.ietf.org/doc/html/rfc9051#name-store-command). You can safely call this facade's methods concurrently. Each method call will instantiate a new client to do the work.
 */
export class Store {
	public constructor(configuration: configuration_.Configuration) {
		this.configuration = configuration;
	}
	public readonly configuration: configuration_.Configuration;
	public async flags(
		mailboxName: mailbox_.Mailbox,
		sequenceSet: sequenceSet_.SequenceSet,
		flagList: message_.flags_.Flags,
	): Promise<void> {
		await runningImapFlowWithOpenedMailbox_.run(
			this.configuration,
			mailboxName,
			async function doFlags(client: ImapFlow): Promise<void> {
				await client.messageFlagsSet(
					sequenceSet.serialize(),
					Array.from(flagList),
				);
				return;
			},
		);
		return;
	}
	public async minusFlags(
		mailboxName: mailbox_.Mailbox,
		sequenceSet: sequenceSet_.SequenceSet,
		flagList: message_.flags_.Flags,
	): Promise<void> {
		await runningImapFlowWithOpenedMailbox_.run(
			this.configuration,
			mailboxName,
			async function doMinusFlags(client: ImapFlow): Promise<void> {
				await client.messageFlagsRemove(
					sequenceSet.serialize(),
					Array.from(flagList),
				);
				return;
			},
		);
		return;
	}
	public async plusFlags(
		mailboxName: mailbox_.Mailbox,
		sequenceSet: sequenceSet_.SequenceSet,
		flagList: message_.flags_.Flags,
	): Promise<void> {
		await runningImapFlowWithOpenedMailbox_.run(
			this.configuration,
			mailboxName,
			async function doPlusFlags(client: ImapFlow): Promise<void> {
				await client.messageFlagsAdd(
					sequenceSet.serialize(),
					Array.from(flagList),
				);
				return;
			},
		);
		return;
	}
}
