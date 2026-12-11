import type {message_} from "../message/module.ts";
import type {configuration_} from "./configuration/module.ts";
import {convertingSearchKeysToSearchObject_} from "./converting-search-keys-to-search-object/module.ts";
import {fetchingUidsWithSearchObject_} from "./fetching-uids-with-search-object/module.ts";
import type {mailbox_} from "./mailbox/module.ts";
import {runningImapFlow_} from "./running-ImapFlow/module.ts";
import {schemaOfMessage_} from "./schema-of-message/module.ts";
import type {searchProgram_} from "./search-program/module.ts";
import {status_} from "./status/module.ts";
import {store_} from "./store/module.ts";
import {uid_} from "./uid/module.ts";
import {usingImapFlowGeneratingWithOpenedMailbox_} from "./using-ImapFlow-generating-with-opened-mailbox/module.ts";
import type {rfc5322} from "@native-typescript/rfc-5322";
import type {FetchMessageObject, ImapFlow, SearchObject} from "imapflow";
/**
 * A [facade](https://en.wikipedia.org/wiki/Facade_pattern) for performing [IMAP](https://pl.wikipedia.org/wiki/Internet_Message_Access_Protocol) commands. You can safely call this facade's methods concurrently. Each method call will instantiate a new client to do the work.
 */
export class Facade {
	public constructor(configuration: configuration_.Configuration) {
		this.configuration = configuration;
		this.status = new status_.Status(configuration);
		this.store = new store_.Store(configuration);
		this.uid = new uid_.Uid(configuration);
	}
	/**
	 * https://datatracker.ietf.org/doc/html/rfc9051#name-append-command
	 */
	public async append(
		mailboxName: mailbox_.Mailbox,
		flags: message_.flags_.Flags | null,
		date: Date | null,
		messageLiteral: rfc5322.Message,
	): Promise<void> {
		await runningImapFlow_.run(
			this.configuration,
			async function appendToMailbox(client: ImapFlow): Promise<void> {
				await client.append(
					mailboxName,
					messageLiteral.serialize(),
					flags === null ? undefined : Array.from(flags),
					date === null ? undefined : date,
				);
				return;
			},
		);
		return;
	}
	private readonly configuration: configuration_.Configuration;
	/**
	 * https://datatracker.ietf.org/doc/html/rfc9051#name-search-command
	 * https://datatracker.ietf.org/doc/html/rfc9051#name-fetch-command
	 */
	public async *searchThenFetchWithBodyWithoutSection(
		mailboxName: mailbox_.Mailbox,
		searchProgram: searchProgram_.SearchProgram,
	): AsyncGenerator<message_.Message<rfc5322.Message>, void, void> {
		const messages: AsyncIterable<
			message_.Message<rfc5322.Message>,
			void,
			void
		> = usingImapFlowGeneratingWithOpenedMailbox_.use<
			message_.Message<rfc5322.Message>
		>(
			this.configuration,
			mailboxName,
			async function* fetchMessagesWithBodyWithoutSection(
				client: ImapFlow,
			): AsyncGenerator<message_.Message<rfc5322.Message>, void, void> {
				const searchObject: SearchObject =
					convertingSearchKeysToSearchObject_.convert(searchProgram);
				const uids: readonly number[] =
					await fetchingUidsWithSearchObject_.fetch(client, searchObject);
				const rawMessages: AsyncIterable<FetchMessageObject, void, void> =
					client.fetch(
						Array.from<number>(uids),
						{
							bodyStructure: true,
							envelope: true,
							flags: true,
							headers: true,
							internalDate: true,
							source: true,
							uid: true,
						},
						{uid: true},
					);
				for await (const rawMessage of rawMessages) {
					const message =
						schemaOfMessage_.withBodyWithoutSection_.schema.assert(
							rawMessage,
						) satisfies message_.Message<rfc5322.Message>;
					yield message;
					continue;
				}
				return;
			},
		);
		for await (const message of messages) {
			yield message;
			continue;
		}
		return;
	}
	/**
	 * https://datatracker.ietf.org/doc/html/rfc9051#name-search-command
	 * https://datatracker.ietf.org/doc/html/rfc9051#name-fetch-command
	 */
	public searchThenFetchWithBodyWithSection(
		mailboxName: mailbox_.Mailbox,
		searchProgram: searchProgram_.SearchProgram,
		sectionOfBody: message_.body_.section_.Section,
	): AsyncIteratorObject<message_.Message<Uint8Array<ArrayBuffer>>, void, void>;
	public async *searchThenFetchWithBodyWithSection(
		mailboxName: mailbox_.Mailbox,
		searchProgram: searchProgram_.SearchProgram,
		sectionOfBody: message_.body_.section_.Section,
	): AsyncGenerator<message_.Message<Uint8Array<ArrayBuffer>>, void, void> {
		const messages: AsyncIterable<
			message_.Message<Uint8Array<ArrayBuffer>>,
			void,
			void
		> = usingImapFlowGeneratingWithOpenedMailbox_.use<
			message_.Message<Uint8Array<ArrayBuffer>>
		>(
			this.configuration,
			mailboxName,
			async function* fetchMessagesWithBodyWithSection(
				client: ImapFlow,
			): AsyncGenerator<message_.Message<Uint8Array<ArrayBuffer>>> {
				const searchObject: SearchObject =
					convertingSearchKeysToSearchObject_.convert(searchProgram);
				const uids: readonly number[] =
					await fetchingUidsWithSearchObject_.fetch(client, searchObject);
				const rawMessages: AsyncIterable<FetchMessageObject, void, void> =
					client.fetch(
						Array.from<number>(uids),
						{
							bodyParts: [sectionOfBody.serialize()],
							bodyStructure: true,
							envelope: true,
							flags: true,
							headers: true,
							internalDate: true,
							source: false,
							uid: true,
						},
						{uid: true},
					);
				for await (const rawMessage of rawMessages) {
					const message = schemaOfMessage_.withBodyWithSection_.schema.assert(
						rawMessage,
					) satisfies message_.Message<Uint8Array<ArrayBuffer>>;
					yield message;
					continue;
				}
				return;
			},
		);
		for await (const message of messages) {
			yield message;
			continue;
		}
		return;
	}
	/**
	 * https://datatracker.ietf.org/doc/html/rfc9051#name-search-command
	 * https://datatracker.ietf.org/doc/html/rfc9051#name-fetch-command
	 */
	public searchThenFetchWithoutBody(
		mailboxName: mailbox_.Mailbox,
		searchProgram: searchProgram_.SearchProgram,
	): AsyncIteratorObject<message_.Message<null>, void, void>;
	public async *searchThenFetchWithoutBody(
		mailboxName: mailbox_.Mailbox,
		searchProgram: searchProgram_.SearchProgram,
	): AsyncGenerator<message_.Message<null>, void, void> {
		const messages: AsyncIterable<
			message_.Message<null>,
			void,
			void
		> = usingImapFlowGeneratingWithOpenedMailbox_.use<message_.Message<null>>(
			this.configuration,
			mailboxName,
			async function* fetchMessagesWithoutBody(
				client: ImapFlow,
			): AsyncGenerator<message_.Message<null>, void, void> {
				const searchObject: SearchObject =
					convertingSearchKeysToSearchObject_.convert(searchProgram);
				const uids: readonly number[] =
					await fetchingUidsWithSearchObject_.fetch(client, searchObject);
				const rawMessages: AsyncIterable<FetchMessageObject, void, void> =
					client.fetch(
						Array.from<number>(uids),
						{
							bodyStructure: true,
							envelope: true,
							flags: true,
							headers: true,
							internalDate: true,
							source: false,
							uid: true,
						},
						{uid: true},
					);
				for await (const rawMessage of rawMessages) {
					const message = schemaOfMessage_.withoutBody_.schema.assert(
						rawMessage,
					) satisfies message_.Message<null>;
					yield message;
					continue;
				}
				return;
			},
		);
		for await (const message of messages) {
			yield message;
			continue;
		}
		return;
	}
	/**
	 * A [facade](https://en.wikipedia.org/wiki/Facade_pattern) for performing the [STATUS command](https://datatracker.ietf.org/doc/html/rfc9051#name-status-command). You can safely call this facade's methods concurrently. Each method call will instantiate a new client to do the work.
	 */
	public readonly status: status_.Status;
	/**
	 * A [facade](https://en.wikipedia.org/wiki/Facade_pattern) for performing the [STORE command](https://datatracker.ietf.org/doc/html/rfc9051#name-store-command). You can safely call this facade's methods concurrently. Each method call will instantiate a new client to do the work.
	 */
	public readonly store: store_.Store;
	/**
	 * A [facade](https://en.wikipedia.org/wiki/Facade_pattern) for performing the [UID command](https://datatracker.ietf.org/doc/html/rfc9051#name-uid-command). You can safely call this facade's methods concurrently. Each method call will instantiate a new client to do the work.
	 */
	public readonly uid: uid_.Uid;
}
