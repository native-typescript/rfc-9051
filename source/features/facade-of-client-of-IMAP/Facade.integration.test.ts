import {testing_} from "../../../testing/module.ts";
import {message_} from "../message/module.ts";
import {Facade} from "./Facade.ts";
import type {mailbox_} from "./mailbox/module.ts";
import {searchProgram_} from "./search-program/module.ts";
import {sequenceSet_} from "./sequence-set/module.ts";
import {rfc5322_} from "@native-typescript/rfc-5322";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`Facade`, async function executeTests(): Promise<void> {
	await test(
		`Fetches all messages when there are zero`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await testing_.core_.dockerCompose_.runningIn_.run(
				async function doWithDockerComposeEnvironment(
					containers: testing_.core_.dockerCompose_.containers_.Containers,
				): Promise<void> {
					const dockerMailserverDockerContainer = containers.dockerMailserver;
					const users = {
						recipient:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`recipient`,
							),
						sender:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`sender`,
							),
					} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
					await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls: false,
							number: dockerMailserverDockerContainer.getMappedPort(143),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
					const fetchedMessages = (await Array.fromAsync(
						facade.searchThenFetchWithoutBody(mailboxName, [
							new searchProgram_.searchKey_.implementations_.all_.All(),
						]),
					)) satisfies readonly message_.Message<null>[];
					expect(fetchedMessages).toStrictEqual([]);
					return;
				},
			);
			return;
		},
	);
	await test(
		`Fetches all messages when there is one`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await testing_.core_.dockerCompose_.runningIn_.run(
				async function doWithDockerComposeEnvironment(
					containers: testing_.core_.dockerCompose_.containers_.Containers,
				): Promise<void> {
					const dockerMailserverDockerContainer = containers.dockerMailserver;
					const users = {
						recipient:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`recipient`,
							),
						sender:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`sender`,
							),
					} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
					await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls: false,
							number: dockerMailserverDockerContainer.getMappedPort(143),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
					const subjectOfMessage = `Test message` as const;
					const message: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									null,
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										subjectOfMessage,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											users.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										users.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
						);
					await facade.append(mailboxName, null, new Date(), message);
					const fetchedMessages = (await Array.fromAsync(
						facade.searchThenFetchWithBodyWithoutSection(mailboxName, [
							new searchProgram_.searchKey_.implementations_.all_.All(),
						]),
					)) satisfies readonly message_.Message<rfc5322_.message_.Message>[];
					await Array.fromAsync(fetchedMessages);
					const expectedMessages = [
						new message_.Message<rfc5322_.message_.Message>(
							message,
							new message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot(
								null,
								null,
								`7bit`,
								{
									parameters: {charset: `US-ASCII`, format: null, name: null},
									value: `text/plain`,
								},
							),
							new message_.envelope_.Envelope(
								null,
								null,
								testing_.core_.utilities_.anyDate_.anyDate,
								new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
									users.sender.address,
								),
								null,
								null,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.sender.address,
								),
								users.sender.address,
								subjectOfMessage,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.recipient.address,
								),
							),
							new Set([`\\Recent`]),
							testing_.core_.utilities_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<rfc5322_.message_.Message>[];
					expect(fetchedMessages).toStrictEqual(expectedMessages);
					return;
				},
			);
			return;
		},
	);
	await test(
		`Fetches all messages when there are two`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await testing_.core_.dockerCompose_.runningIn_.run(
				async function doWithDockerComposeEnvironment(
					containers: testing_.core_.dockerCompose_.containers_.Containers,
				): Promise<void> {
					const dockerMailserverDockerContainer = containers.dockerMailserver;
					const users = {
						recipient:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`recipient`,
							),
						sender:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`sender`,
							),
					} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
					await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls: false,
							number: dockerMailserverDockerContainer.getMappedPort(143),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
					const subjectOfMessage1 = `Test message 1` as const;
					const message1: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									null,
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										subjectOfMessage1,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											users.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										users.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
						);
					await facade.append(mailboxName, null, new Date(), message1);
					const subjectOfMessage2 = `Test message 2` as const;
					const message2: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									null,
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										subjectOfMessage2,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											users.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										users.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
						);
					await facade.append(mailboxName, null, new Date(), message2);
					const fetchedMessages = (await Array.fromAsync(
						facade.searchThenFetchWithBodyWithoutSection(`INBOX`, [
							new searchProgram_.searchKey_.implementations_.all_.All(),
						]),
					)) satisfies readonly message_.Message<rfc5322_.message_.Message>[];
					const expectedMessages = [
						new message_.Message<rfc5322_.message_.Message>(
							message1,
							new message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot(
								null,
								null,
								`7bit`,
								{
									parameters: {charset: `US-ASCII`, format: null, name: null},
									value: `text/plain`,
								},
							),
							new message_.envelope_.Envelope(
								null,
								null,
								testing_.core_.utilities_.anyDate_.anyDate,
								new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
									users.sender.address,
								),
								null,
								null,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.sender.address,
								),
								users.sender.address,
								subjectOfMessage1,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.recipient.address,
								),
							),
							new Set([`\\Recent`]),
							testing_.core_.utilities_.anyDate_.anyDate,
							1,
						),
						new message_.Message<rfc5322_.message_.Message>(
							message2,
							new message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot(
								null,
								null,
								`7bit`,
								{
									parameters: {charset: `US-ASCII`, format: null, name: null},
									value: `text/plain`,
								},
							),
							new message_.envelope_.Envelope(
								null,
								null,
								testing_.core_.utilities_.anyDate_.anyDate,
								new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
									users.sender.address,
								),
								null,
								null,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.sender.address,
								),
								users.sender.address,
								subjectOfMessage2,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.recipient.address,
								),
							),
							new Set([`\\Recent`]),
							testing_.core_.utilities_.anyDate_.anyDate,
							2,
						),
					] as const satisfies readonly message_.Message<rfc5322_.message_.Message>[];
					expect(fetchedMessages).toStrictEqual(expectedMessages);
					return;
				},
			);
			return;
		},
	);
	await test(
		`Fetches unseen messages`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await testing_.core_.dockerCompose_.runningIn_.run(
				async function doWithDockerComposeEnvironment(
					containers: testing_.core_.dockerCompose_.containers_.Containers,
				): Promise<void> {
					const dockerMailserverDockerContainer = containers.dockerMailserver;
					const users = {
						recipient:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`recipient`,
							),
						sender:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`sender`,
							),
					} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
					await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls: false,
							number: dockerMailserverDockerContainer.getMappedPort(143),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
					const subjectOfMessage1 = `Unseen message 1` as const;
					const message1: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									null,
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										subjectOfMessage1,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											users.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										users.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
						);
					await facade.append(mailboxName, null, new Date(), message1);
					const subjectOfMessage2 = `Unseen message 2` as const;
					const message2: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									null,
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										subjectOfMessage2,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											users.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										users.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
						);
					await facade.append(mailboxName, null, new Date(), message2);
					await facade.store.plusFlags(
						mailboxName,
						new sequenceSet_.SequenceSet([
							new sequenceSet_.seqNumberOrSeqRange_.implementations_.seqNumber_.implementations_.nzNumber_.NzNumber(
								1,
							),
						]),
						new Set([`\\Seen`]),
					);
					const fetchedMessages = (await Array.fromAsync(
						facade.searchThenFetchWithBodyWithoutSection(mailboxName, [
							new searchProgram_.searchKey_.implementations_.unseen_.Unseen(),
						]),
					)) satisfies readonly message_.Message<rfc5322_.message_.Message>[];
					expect(fetchedMessages).toHaveLength(1);
					expect(fetchedMessages[0]?.uid).toBe(2);
					expect(fetchedMessages[0]?.envelope.subject).toBe(subjectOfMessage2);
					return;
				},
			);
			return;
		},
	);
	await test(
		`Fetches by Message-ID when there are two messages`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await testing_.core_.dockerCompose_.runningIn_.run(
				async function doWithDockerComposeEnvironment(
					containers: testing_.core_.dockerCompose_.containers_.Containers,
				): Promise<void> {
					const dockerMailserverDockerContainer = containers.dockerMailserver;
					const users = {
						recipient:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`recipient`,
							),
						sender:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`sender`,
							),
					} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
					await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls: false,
							number: dockerMailserverDockerContainer.getMappedPort(143),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
					const idOfMessage1 = new rfc5322_.message_.headers_.msgId_.MsgId(
						`3cc7d10b-80b9-43a8-bdd9-2d777716fcea`,
						`ztrans.pl`,
					);
					const message1: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.identification_.messageId_.MessageId(
										idOfMessage1,
									),
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										`Message-ID test 1`,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											users.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										users.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
						);
					await facade.append(mailboxName, null, new Date(), message1);
					const idOfMessage2 = new rfc5322_.message_.headers_.msgId_.MsgId(
						`3eeccb14-742b-402d-bd02-f0f15a00395c`,
						`ztrans.pl`,
					);
					const message2: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.identification_.messageId_.MessageId(
										idOfMessage2,
									),
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										`Message-ID test 2`,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											users.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										users.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
						);
					await facade.append(mailboxName, null, new Date(), message2);
					const fetchedMessages = (await Array.fromAsync(
						facade.searchThenFetchWithBodyWithoutSection(mailboxName, [
							new searchProgram_.searchKey_.implementations_.header_.Header(
								`Message-ID`,
								idOfMessage1.serialize(),
							),
						]),
					)) satisfies readonly message_.Message<rfc5322_.message_.Message>[];
					const expectedMessages = [
						new message_.Message<rfc5322_.message_.Message>(
							message1,
							new message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot(
								null,
								null,
								`7bit`,
								{
									parameters: {charset: `US-ASCII`, format: null, name: null},
									value: `text/plain`,
								},
							),
							new message_.envelope_.Envelope(
								null,
								null,
								testing_.core_.utilities_.anyDate_.anyDate,
								new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
									users.sender.address,
								),
								null,
								idOfMessage1,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.sender.address,
								),
								users.sender.address,
								`Message-ID test 1`,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.recipient.address,
								),
							),
							new Set([`\\Recent`]),
							testing_.core_.utilities_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<rfc5322_.message_.Message>[];
					expect(fetchedMessages).toStrictEqual(expectedMessages);
					return;
				},
			);
			return;
		},
	);
	await test(`Polish characters are handled correctly`, async function executeTest(): Promise<void> {
		await testing_.core_.dockerCompose_.runningIn_.run(
			async function doWithDockerComposeEnvironment(
				containers: testing_.core_.dockerCompose_.containers_.Containers,
			): Promise<void> {
				const dockerMailserverDockerContainer = containers.dockerMailserver;
				const users = {
					recipient:
						testing_.core_.features_.dockerMailserver_.user_.creating_.create(
							`main.rfc-9051`,
							`recipient`,
						),
					sender:
						testing_.core_.features_.dockerMailserver_.user_.creating_.create(
							`main.rfc-9051`,
							`sender`,
						),
				} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
				await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
					dockerMailserverDockerContainer,
					Object.values(users),
				);
				const facade = new Facade({
					hostname: dockerMailserverDockerContainer.getHost(),
					port: {
						isWithTls: false,
						number: dockerMailserverDockerContainer.getMappedPort(143),
					},
					user: {
						name: users.recipient.address.stringify(),
						password: users.recipient.password,
					},
				});
				const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
				const messageSubject = `Zażółć gęślą jaźń` as const;
				const message: rfc5322_.message_.Message =
					new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
						new rfc5322_.message_.headers_.HeadersOfMessage(
							new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
									new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
										users.recipient.address,
									),
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
								null,
								null,
								null,
							),
							new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
									messageSubject,
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
							new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
								testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
									new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
										users.sender.address,
									),
								),
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
									users.sender.address,
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
							new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
						),
					);
				await facade.append(mailboxName, null, new Date(), message);
				const fetchedMessages = (await Array.fromAsync(
					facade.searchThenFetchWithBodyWithoutSection(mailboxName, [
						new searchProgram_.searchKey_.implementations_.all_.All(),
					]),
				)) satisfies readonly message_.Message<rfc5322_.message_.Message>[];
				const expectedMessages = [
					new message_.Message<rfc5322_.message_.Message>(
						message,
						new message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot(
							null,
							null,
							`7bit`,
							{
								parameters: {charset: `US-ASCII`, format: null, name: null},
								value: `text/plain`,
							},
						),
						new message_.envelope_.Envelope(
							null,
							null,
							testing_.core_.utilities_.anyDate_.anyDate,
							new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
								users.sender.address,
							),
							null,
							null,
							new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
								users.sender.address,
							),
							users.sender.address,
							messageSubject,
							new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
								users.recipient.address,
							),
						),
						new Set([`\\Recent`]),
						testing_.core_.utilities_.anyDate_.anyDate,
						1,
					),
				] as const satisfies readonly message_.Message<rfc5322_.message_.Message>[];
				expect(fetchedMessages).toStrictEqual(expectedMessages);
				return;
			},
		);
		return;
	});
	await test(
		`Checking the status works when there are no messages`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await testing_.core_.dockerCompose_.runningIn_.run(
				async function doWithDockerComposeEnvironment(
					containers: testing_.core_.dockerCompose_.containers_.Containers,
				): Promise<void> {
					const dockerMailserverDockerContainer = containers.dockerMailserver;
					const users = {
						recipient:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`recipient`,
							),
						sender:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`sender`,
							),
					} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
					await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls: false,
							number: dockerMailserverDockerContainer.getMappedPort(143),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
					const fetchedStatus = (await facade.status.messages(
						mailboxName,
					)) satisfies number;
					const expectedStatus = 0 as const;
					expect(fetchedStatus).toStrictEqual(expectedStatus);
					return;
				},
			);
			return;
		},
	);
	await test(
		`Fetches bodystructure for a multipart message`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await testing_.core_.dockerCompose_.runningIn_.run(
				async function doWithDockerComposeEnvironment(
					containers: testing_.core_.dockerCompose_.containers_.Containers,
				): Promise<void> {
					const dockerMailserverDockerContainer = containers.dockerMailserver;
					const users = {
						recipient:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`recipient`,
							),
						sender:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`sender`,
							),
					} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
					await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls: false,
							number: dockerMailserverDockerContainer.getMappedPort(143),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
					const subjectOfMessage = `Multipart message` as const;
					const message: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withBody_.WithBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									null,
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										subjectOfMessage,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.header_.HeaderOfMessage(
										`Content-Type`,
										`multipart/mixed; boundary="boundary1"`,
									),
									new rfc5322_.message_.headers_.header_.HeaderOfMessage(
										`MIME-Version`,
										`1.0`,
									),
								),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											users.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										users.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
							`--boundary1\r
Content-Type: multipart/alternative; boundary="boundary2"\r
\r
--boundary2\r
Content-Type: text/plain; charset="UTF-8"\r
\r
Hello,\r
This is the plain text version of the email.\r
\r
--boundary2\r
Content-Type: text/html; charset="UTF-8"\r
\r
<html>\r
<body>\r
<p>Hello,</p>\r
<p>This is the <b>HTML</b> version of the email.</p>\r
</body>\r
</html>\r
--boundary2--\r
\r
--boundary1\r
Content-Type: text/plain; name="attachment.txt"\r
Content-Disposition: attachment; filename="attachment.txt"\r
Content-Transfer-Encoding: base64\r
\r
SGVsbG8sIHRoaXMgaXMgYW4gYXR0YWNobWVudCBmaWxlLg==\r
\r
--boundary1--\r
`,
						);
					await facade.append(mailboxName, null, new Date(), message);
					const fetchedMessages = (await Array.fromAsync(
						facade.searchThenFetchWithBodyWithoutSection(mailboxName, [
							new searchProgram_.searchKey_.implementations_.all_.All(),
						]),
					)) satisfies readonly message_.Message<rfc5322_.message_.Message>[];
					const expectedMessages = [
						new message_.Message<rfc5322_.message_.Message>(
							message,
							new message_.bodystructure_.node_.implementations_.branchRoot_.BranchRoot(
								[
									new message_.bodystructure_.node_.implementations_.branchNonRoot_.BranchNonRoot(
										[
											new message_.bodystructure_.node_.implementations_.textPlainNonRoot_.TextPlainNonRoot(
												null,
												null,
												`7bit`,
												{
													parameters: {
														charset: `UTF-8`,
														format: null,
														name: null,
													},
													value: `text/plain`,
												},
											),
											new message_.bodystructure_.node_.implementations_.textNonPlainNonRoot_.TextNonPlainNonRoot(
												null,
												null,
												`7bit`,
												{
													parameters: {charset: `UTF-8`, name: null},
													value: `text/html`,
												},
											),
										],
										{
											parameters: {boundary: `boundary2`},
											value: `multipart/alternative`,
										},
									),
									new message_.bodystructure_.node_.implementations_.textPlainNonRoot_.TextPlainNonRoot(
										null,
										{
											otherParameters: {},
											standardizedParameters: {filename: `attachment.txt`},
											value: `attachment`,
										},
										`base64`,
										{
											parameters: {
												charset: `US-ASCII`,
												format: null,
												name: `attachment.txt`,
											},
											value: `text/plain`,
										},
									),
								],
								{
									parameters: {boundary: `boundary1`, type: null},
									value: `multipart/mixed`,
								},
							),
							new message_.envelope_.Envelope(
								null,
								null,
								testing_.core_.utilities_.anyDate_.anyDate,
								new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
									users.sender.address,
								),
								null,
								null,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.sender.address,
								),
								users.sender.address,
								subjectOfMessage,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.recipient.address,
								),
							),
							new Set([`\\Recent`]),
							testing_.core_.utilities_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<rfc5322_.message_.Message>[];
					expect(fetchedMessages).toStrictEqual(expectedMessages);
					return;
				},
			);
			return;
		},
	);
	await describe(`Can fetch a part of a message`, async function executeFetchingPartOfMessageTests(): Promise<void> {
		const users = {
			recipient:
				testing_.core_.features_.dockerMailserver_.user_.creating_.create(
					`main.rfc-9051`,
					`recipient`,
				),
			sender: testing_.core_.features_.dockerMailserver_.user_.creating_.create(
				`main.rfc-9051`,
				`sender`,
			),
		} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
		const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
		const subjectOfMessage = `Multipart message` as const;
		const message: rfc5322_.message_.Message =
			new rfc5322_.message_.implementations_.withBody_.WithBodyMessage(
				new rfc5322_.message_.headers_.HeadersOfMessage(
					new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
						null,
						null,
						new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
							new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
								users.recipient.address,
							),
						),
					),
					new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
						null,
						null,
						null,
					),
					new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
						null,
						null,
						new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
							subjectOfMessage,
						),
					),
					new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(
						new rfc5322_.message_.headers_.header_.HeaderOfMessage(
							`Content-Type`,
							`multipart/mixed; boundary="boundary1"`,
						),
						new rfc5322_.message_.headers_.header_.HeaderOfMessage(
							`MIME-Version`,
							`1.0`,
						),
					),
					new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
						testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
					),
					new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
						new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
							new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
								users.sender.address,
							),
						),
						null,
						new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
							users.sender.address,
						),
					),
					new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
					new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
				),
				`--boundary1\r
Content-Type: multipart/alternative; boundary="boundary2"\r
\r
--boundary2\r
Content-Type: text/plain; charset="UTF-8"\r
\r
Hello,\r
This is the plain text version of the email.\r
\r
--boundary2\r
Content-Type: text/html; charset="UTF-8"\r
\r
<html>\r
<body>\r
<p>Hello,</p>\r
<p>This is the <b>HTML</b> version of the email.</p>\r
</body>\r
</html>\r
--boundary2--\r
\r
--boundary1\r
Content-Type: text/plain; name="attachment.txt"\r
Content-Disposition: attachment; filename="attachment.txt"\r
Content-Transfer-Encoding: base64\r
\r
SGVsbG8sIHRoaXMgaXMgYW4gYXR0YWNobWVudCBmaWxlLg==\r
\r
--boundary1--\r
`,
			);
		await test(`shallow`, async function executeTest(): Promise<void> {
			await testing_.core_.dockerCompose_.runningIn_.run(
				async function doWithDockerComposeEnvironment(
					containers: testing_.core_.dockerCompose_.containers_.Containers,
				): Promise<void> {
					const dockerMailserverDockerContainer = containers.dockerMailserver;
					await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls: false,
							number: dockerMailserverDockerContainer.getMappedPort(143),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					await facade.append(mailboxName, null, new Date(), message);
					const fetchedMessages: readonly message_.Message<
						Uint8Array<ArrayBuffer>
					>[] = await Array.fromAsync(
						facade.searchThenFetchWithBodyWithSection(
							mailboxName,
							[new searchProgram_.searchKey_.implementations_.all_.All()],
							new message_.body_.section_.Section(1),
						),
					);
					const expectedMessages = [
						new message_.Message<Uint8Array<ArrayBuffer>>(
							Buffer.from(
								`--boundary2\r
Content-Type: text/plain; charset="UTF-8"\r
\r
Hello,\r
This is the plain text version of the email.\r
\r
--boundary2\r
Content-Type: text/html; charset="UTF-8"\r
\r
<html>\r
<body>\r
<p>Hello,</p>\r
<p>This is the <b>HTML</b> version of the email.</p>\r
</body>\r
</html>\r
--boundary2--\r
`,
								`utf-8`,
							),
							new message_.bodystructure_.node_.implementations_.branchRoot_.BranchRoot(
								[
									new message_.bodystructure_.node_.implementations_.branchNonRoot_.BranchNonRoot(
										[
											new message_.bodystructure_.node_.implementations_.textPlainNonRoot_.TextPlainNonRoot(
												null,
												null,
												`7bit`,
												{
													parameters: {
														charset: `UTF-8`,
														format: null,
														name: null,
													},
													value: `text/plain`,
												},
											),
											new message_.bodystructure_.node_.implementations_.textNonPlainNonRoot_.TextNonPlainNonRoot(
												null,
												null,
												`7bit`,
												{
													parameters: {charset: `UTF-8`, name: null},
													value: `text/html`,
												},
											),
										],
										{
											parameters: {boundary: `boundary2`},
											value: `multipart/alternative`,
										},
									),
									new message_.bodystructure_.node_.implementations_.textPlainNonRoot_.TextPlainNonRoot(
										null,
										{
											otherParameters: {},
											standardizedParameters: {filename: `attachment.txt`},
											value: `attachment`,
										},
										`base64`,
										{
											parameters: {
												charset: `US-ASCII`,
												format: null,
												name: `attachment.txt`,
											},
											value: `text/plain`,
										},
									),
								],
								{
									parameters: {boundary: `boundary1`, type: null},
									value: `multipart/mixed`,
								},
							),
							new message_.envelope_.Envelope(
								null,
								null,
								testing_.core_.utilities_.anyDate_.anyDate,
								new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
									users.sender.address,
								),
								null,
								null,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.sender.address,
								),
								users.sender.address,
								subjectOfMessage,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.recipient.address,
								),
							),
							new Set([`\\Recent`]),
							testing_.core_.utilities_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<
						Uint8Array<ArrayBuffer>
					>[];
					expect(fetchedMessages).toStrictEqual(expectedMessages);
					return;
				},
			);
			return;
		});
		await test(`deep`, async function executeTest(): Promise<void> {
			await testing_.core_.dockerCompose_.runningIn_.run(
				async function doWithDockerComposeEnvironment(
					containers: testing_.core_.dockerCompose_.containers_.Containers,
				): Promise<void> {
					const dockerMailserverDockerContainer = containers.dockerMailserver;
					await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls: false,
							number: dockerMailserverDockerContainer.getMappedPort(143),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					await facade.append(mailboxName, null, new Date(), message);
					const fetchedMessages: readonly message_.Message<
						Uint8Array<ArrayBuffer>
					>[] = await Array.fromAsync(
						facade.searchThenFetchWithBodyWithSection(
							mailboxName,
							[new searchProgram_.searchKey_.implementations_.all_.All()],
							new message_.body_.section_.Section(1, 1),
						),
					);
					const expectedMessages = [
						new message_.Message<Uint8Array<ArrayBuffer>>(
							Buffer.from(
								`Hello,\r
This is the plain text version of the email.\r
`,
								`utf-8`,
							),
							new message_.bodystructure_.node_.implementations_.branchRoot_.BranchRoot(
								[
									new message_.bodystructure_.node_.implementations_.branchNonRoot_.BranchNonRoot(
										[
											new message_.bodystructure_.node_.implementations_.textPlainNonRoot_.TextPlainNonRoot(
												null,
												null,
												`7bit`,
												{
													parameters: {
														charset: `UTF-8`,
														format: null,
														name: null,
													},
													value: `text/plain`,
												},
											),
											new message_.bodystructure_.node_.implementations_.textNonPlainNonRoot_.TextNonPlainNonRoot(
												null,
												null,
												`7bit`,
												{
													parameters: {charset: `UTF-8`, name: null},
													value: `text/html`,
												},
											),
										],
										{
											parameters: {boundary: `boundary2`},
											value: `multipart/alternative`,
										},
									),
									new message_.bodystructure_.node_.implementations_.textPlainNonRoot_.TextPlainNonRoot(
										null,
										{
											otherParameters: {},
											standardizedParameters: {filename: `attachment.txt`},
											value: `attachment`,
										},
										`base64`,
										{
											parameters: {
												charset: `US-ASCII`,
												format: null,
												name: `attachment.txt`,
											},
											value: `text/plain`,
										},
									),
								],
								{
									parameters: {boundary: `boundary1`, type: null},
									value: `multipart/mixed`,
								},
							),
							new message_.envelope_.Envelope(
								null,
								null,
								testing_.core_.utilities_.anyDate_.anyDate,
								new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
									users.sender.address,
								),
								null,
								null,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.sender.address,
								),
								users.sender.address,
								subjectOfMessage,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.recipient.address,
								),
							),
							new Set([`\\Recent`]),
							testing_.core_.utilities_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<
						Uint8Array<ArrayBuffer>
					>[];
					expect(fetchedMessages).toStrictEqual(expectedMessages);
					return;
				},
			);
			return;
		});
		return;
	});
	await test(
		`Can fetch a part when bodystructure is a single leaf root node`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await testing_.core_.dockerCompose_.runningIn_.run(
				async function doWithDockerComposeEnvironment(
					containers: testing_.core_.dockerCompose_.containers_.Containers,
				): Promise<void> {
					const dockerMailserverDockerContainer = containers.dockerMailserver;
					const users = {
						recipient:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`recipient`,
							),
						sender:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`sender`,
							),
					} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
					await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls: false,
							number: dockerMailserverDockerContainer.getMappedPort(143),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
					const subjectOfMessage = `Single part message` as const;
					const bodyOfMessage = `This is the body of the test message.\r
` as const;
					const message: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withBody_.WithBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									null,
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										subjectOfMessage,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											users.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										users.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
							bodyOfMessage,
						);
					await facade.append(mailboxName, null, new Date(), message);
					const fetchedMessages: readonly message_.Message<
						Uint8Array<ArrayBuffer>
					>[] = await Array.fromAsync(
						facade.searchThenFetchWithBodyWithSection(
							mailboxName,
							[new searchProgram_.searchKey_.implementations_.all_.All()],
							new message_.body_.section_.Section(1),
						),
					);
					const expectedMessages = [
						new message_.Message<Uint8Array<ArrayBuffer>>(
							Buffer.from(bodyOfMessage, `utf-8`),
							new message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot(
								null,
								null,
								`7bit`,
								{
									parameters: {charset: `US-ASCII`, format: null, name: null},
									value: `text/plain`,
								},
							),
							new message_.envelope_.Envelope(
								null,
								null,
								testing_.core_.utilities_.anyDate_.anyDate,
								new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
									users.sender.address,
								),
								null,
								null,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.sender.address,
								),
								users.sender.address,
								subjectOfMessage,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.recipient.address,
								),
							),
							new Set([`\\Recent`]),
							testing_.core_.utilities_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<
						Uint8Array<ArrayBuffer>
					>[];
					expect(fetchedMessages).toStrictEqual(expectedMessages);
					return;
				},
			);
			return;
		},
	);
	await test(`Can fetch ignoring the body`, async function executeTest(): Promise<void> {
		await testing_.core_.dockerCompose_.runningIn_.run(
			async function doWithDockerComposeEnvironment(
				containers: testing_.core_.dockerCompose_.containers_.Containers,
			): Promise<void> {
				const dockerMailserverDockerContainer = containers.dockerMailserver;
				const users = {
					recipient:
						testing_.core_.features_.dockerMailserver_.user_.creating_.create(
							`main.rfc-9051`,
							`recipient`,
						),
					sender:
						testing_.core_.features_.dockerMailserver_.user_.creating_.create(
							`main.rfc-9051`,
							`sender`,
						),
				} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
				await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
					dockerMailserverDockerContainer,
					Object.values(users),
				);
				const facade = new Facade({
					hostname: dockerMailserverDockerContainer.getHost(),
					port: {
						isWithTls: false,
						number: dockerMailserverDockerContainer.getMappedPort(143),
					},
					user: {
						name: users.recipient.address.stringify(),
						password: users.recipient.password,
					},
				});
				const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
				const subjectOfMessage = `Test message` as const;
				const message: rfc5322_.message_.Message =
					new rfc5322_.message_.implementations_.withBody_.WithBodyMessage(
						new rfc5322_.message_.headers_.HeadersOfMessage(
							new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
									new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
										users.recipient.address,
									),
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
								null,
								null,
								null,
							),
							new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
									subjectOfMessage,
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
							new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
								testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
									new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
										users.sender.address,
									),
								),
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
									users.sender.address,
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
							new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
						),
						`This is the body of the test message.\r
`,
					);
				await facade.append(mailboxName, null, new Date(), message);
				const fetchedMessages = (await Array.fromAsync(
					facade.searchThenFetchWithoutBody(mailboxName, [
						new searchProgram_.searchKey_.implementations_.all_.All(),
					]),
				)) satisfies readonly message_.Message<null>[];
				const expectedMessages = [
					new message_.Message<null>(
						null,
						new message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot(
							null,
							null,
							`7bit`,
							{
								parameters: {charset: `US-ASCII`, format: null, name: null},
								value: `text/plain`,
							},
						),
						new message_.envelope_.Envelope(
							null,
							null,
							testing_.core_.utilities_.anyDate_.anyDate,
							new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
								users.sender.address,
							),
							null,
							null,
							new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
								users.sender.address,
							),
							users.sender.address,
							subjectOfMessage,
							new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
								users.recipient.address,
							),
						),
						new Set([`\\Recent`]),
						testing_.core_.utilities_.anyDate_.anyDate,
						1,
					),
				] as const satisfies readonly message_.Message<null>[];
				expect(fetchedMessages).toStrictEqual(expectedMessages);
				return;
			},
		);
		return;
	});
	await test(`Can fetch answered emails`, async function executeTest(): Promise<void> {
		await testing_.core_.dockerCompose_.runningIn_.run(
			async function doWithDockerComposeEnvironment(
				containers: testing_.core_.dockerCompose_.containers_.Containers,
			): Promise<void> {
				const dockerMailserverDockerContainer = containers.dockerMailserver;
				const users = {
					recipient:
						testing_.core_.features_.dockerMailserver_.user_.creating_.create(
							`main.rfc-9051`,
							`recipient`,
						),
					sender:
						testing_.core_.features_.dockerMailserver_.user_.creating_.create(
							`main.rfc-9051`,
							`sender`,
						),
				} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
				await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
					dockerMailserverDockerContainer,
					Object.values(users),
				);
				const facade = new Facade({
					hostname: dockerMailserverDockerContainer.getHost(),
					port: {
						isWithTls: false,
						number: dockerMailserverDockerContainer.getMappedPort(143),
					},
					user: {
						name: users.recipient.address.stringify(),
						password: users.recipient.password,
					},
				});
				const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
				const subjectOfMessage = `Test message` as const;
				const messageToBeAnswered: rfc5322_.message_.Message =
					new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
						new rfc5322_.message_.headers_.HeadersOfMessage(
							new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
									new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
										users.recipient.address,
									),
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
								null,
								null,
								null,
							),
							new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
									subjectOfMessage,
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
							new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
								testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
									new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
										users.sender.address,
									),
								),
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
									users.sender.address,
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
							new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
						),
					);
				await facade.append(mailboxName, null, new Date(), messageToBeAnswered);
				await testing_.core_.features_.dockerMailserver_.waitingForDockerMailserverToRememberSentRfc5322Message_.wait();
				await facade.store.plusFlags(
					mailboxName,
					new sequenceSet_.SequenceSet([
						new sequenceSet_.seqNumberOrSeqRange_.implementations_.seqNumber_.implementations_.nzNumber_.NzNumber(
							1,
						),
					]),
					new Set<message_.flag_.Flag>([`\\Answered`]),
				);
				await testing_.core_.features_.dockerMailserver_.waitingForDockerMailserverToRememberSentRfc5322Message_.wait();
				const messageToNotBeAnswered: rfc5322_.message_.Message =
					new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
						new rfc5322_.message_.headers_.HeadersOfMessage(
							new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
									new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
										users.recipient.address,
									),
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
								null,
								null,
								null,
							),
							new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
									`Another test message`,
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
							new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
								testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
									new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
										users.sender.address,
									),
								),
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
									users.sender.address,
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
							new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
						),
					);
				await facade.append(
					mailboxName,
					null,
					new Date(),
					messageToNotBeAnswered,
				);
				await testing_.core_.features_.dockerMailserver_.waitingForDockerMailserverToRememberSentRfc5322Message_.wait();
				const fetchedMessages = (await Array.fromAsync(
					facade.searchThenFetchWithoutBody(mailboxName, [
						new searchProgram_.searchKey_.implementations_.answered_.Answered(),
					]),
				)) satisfies readonly message_.Message<null>[];
				const expectedMessages = [
					new message_.Message<null>(
						null,
						new message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot(
							null,
							null,
							`7bit`,
							{
								parameters: {charset: `US-ASCII`, format: null, name: null},
								value: `text/plain`,
							},
						),
						new message_.envelope_.Envelope(
							null,
							null,
							testing_.core_.utilities_.anyDate_.anyDate,
							new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
								users.sender.address,
							),
							null,
							null,
							new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
								users.sender.address,
							),
							users.sender.address,
							subjectOfMessage,
							new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
								users.recipient.address,
							),
						),
						new Set<message_.flag_.Flag>([`\\Answered`]),
						testing_.core_.utilities_.anyDate_.anyDate,
						1,
					),
				] as const satisfies readonly message_.Message<null>[];
				expect(fetchedMessages).toStrictEqual(expectedMessages);
				return;
			},
		);
		return;
	});
	await test(`Can fetch unanswered emails`, async function executeTest(): Promise<void> {
		await testing_.core_.dockerCompose_.runningIn_.run(
			async function doWithDockerComposeEnvironment(
				containers: testing_.core_.dockerCompose_.containers_.Containers,
			): Promise<void> {
				const dockerMailserverDockerContainer = containers.dockerMailserver;
				const users = {
					recipient:
						testing_.core_.features_.dockerMailserver_.user_.creating_.create(
							`main.rfc-9051`,
							`recipient`,
						),
					sender:
						testing_.core_.features_.dockerMailserver_.user_.creating_.create(
							`main.rfc-9051`,
							`sender`,
						),
				} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
				await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
					dockerMailserverDockerContainer,
					Object.values(users),
				);
				const facade = new Facade({
					hostname: dockerMailserverDockerContainer.getHost(),
					port: {
						isWithTls: false,
						number: dockerMailserverDockerContainer.getMappedPort(143),
					},
					user: {
						name: users.recipient.address.stringify(),
						password: users.recipient.password,
					},
				});
				const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
				const subjectOfMessage = `Test message` as const;
				const messageToNotBeAnswered: rfc5322_.message_.Message =
					new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
						new rfc5322_.message_.headers_.HeadersOfMessage(
							new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
									new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
										users.recipient.address,
									),
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
								null,
								null,
								null,
							),
							new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
									subjectOfMessage,
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
							new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
								testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
									new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
										users.sender.address,
									),
								),
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
									users.sender.address,
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
							new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
						),
					);
				await facade.append(
					mailboxName,
					null,
					new Date(),
					messageToNotBeAnswered,
				);
				await testing_.core_.features_.dockerMailserver_.waitingForDockerMailserverToRememberSentRfc5322Message_.wait();
				const messageToBeAnswered: rfc5322_.message_.Message =
					new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
						new rfc5322_.message_.headers_.HeadersOfMessage(
							new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
									new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
										users.recipient.address,
									),
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
								null,
								null,
								null,
							),
							new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
									`Another test message`,
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
							new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
								testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
									new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
										users.sender.address,
									),
								),
								null,
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
									users.sender.address,
								),
							),
							new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
							new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
						),
					);
				await facade.append(mailboxName, null, new Date(), messageToBeAnswered);
				await testing_.core_.features_.dockerMailserver_.waitingForDockerMailserverToRememberSentRfc5322Message_.wait();
				await facade.store.plusFlags(
					mailboxName,
					new sequenceSet_.SequenceSet([
						new sequenceSet_.seqNumberOrSeqRange_.implementations_.seqNumber_.implementations_.nzNumber_.NzNumber(
							2,
						),
					]),
					new Set<message_.flag_.Flag>([`\\Answered`]),
				);
				await testing_.core_.features_.dockerMailserver_.waitingForDockerMailserverToRememberSentRfc5322Message_.wait();
				const fetchedMessages = (await Array.fromAsync(
					facade.searchThenFetchWithoutBody(mailboxName, [
						new searchProgram_.searchKey_.implementations_.unanswered_.Unanswered(),
					]),
				)) satisfies readonly message_.Message<null>[];
				const expectedMessages = [
					new message_.Message<null>(
						null,
						new message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot(
							null,
							null,
							`7bit`,
							{
								parameters: {charset: `US-ASCII`, format: null, name: null},
								value: `text/plain`,
							},
						),
						new message_.envelope_.Envelope(
							null,
							null,
							testing_.core_.utilities_.anyDate_.anyDate,
							new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
								users.sender.address,
							),
							null,
							null,
							new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
								users.sender.address,
							),
							users.sender.address,
							subjectOfMessage,
							new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
								users.recipient.address,
							),
						),
						new Set<message_.flag_.Flag>(),
						testing_.core_.utilities_.anyDate_.anyDate,
						1,
					),
				] as const satisfies readonly message_.Message<null>[];
				expect(fetchedMessages).toStrictEqual(expectedMessages);
				return;
			},
		);
		return;
	});
	await test(`Fetches only the message from specific sender among multiple emails`, async function executeTest(): Promise<void> {
		await testing_.core_.dockerCompose_.runningIn_.run(
			async function doWithDockerComposeEnvironment(
				containers: testing_.core_.dockerCompose_.containers_.Containers,
			): Promise<void> {
				const dockerMailserverDockerContainer = containers.dockerMailserver;
				const users = {
					recipient:
						testing_.core_.features_.dockerMailserver_.user_.creating_.create(
							`main.rfc-9051`,
							`recipient`,
						),
					sender1:
						testing_.core_.features_.dockerMailserver_.user_.creating_.create(
							`main.rfc-9051`,
							`sender1`,
						),
					sender2:
						testing_.core_.features_.dockerMailserver_.user_.creating_.create(
							`main.rfc-9051`,
							`sender2`,
						),
					sender3:
						testing_.core_.features_.dockerMailserver_.user_.creating_.create(
							`main.rfc-9051`,
							`sender3`,
						),
				} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
				await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
					dockerMailserverDockerContainer,
					Object.values(users),
				);
				const facade = new Facade({
					hostname: dockerMailserverDockerContainer.getHost(),
					port: {
						isWithTls: false,
						number: dockerMailserverDockerContainer.getMappedPort(143),
					},
					user: {
						name: users.recipient.address.stringify(),
						password: users.recipient.password,
					},
				});
				const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
				const emailsToSend = [
					{sender: users.sender1, subject: `Email from sender 1`},
					{sender: users.sender2, subject: `Email from sender 2`},
					{sender: users.sender3, subject: `Email from sender 3`},
				] as const;
				for (const emailConfig of emailsToSend) {
					const message: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									null,
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										emailConfig.subject,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											emailConfig.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										emailConfig.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
						);
					await facade.append(mailboxName, null, new Date(), message);
					await testing_.core_.features_.dockerMailserver_.waitingForDockerMailserverToRememberSentRfc5322Message_.wait();
					continue;
				}
				const fetchedMessages = (await Array.fromAsync(
					facade.searchThenFetchWithoutBody(mailboxName, [
						new searchProgram_.searchKey_.implementations_.from_.From(
							users.sender2.address.stringify(),
						),
					]),
				)) satisfies readonly message_.Message<null>[];
				const expectedMessages = [
					new message_.Message<null>(
						null,
						new message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot(
							null,
							null,
							`7bit`,
							{
								parameters: {charset: `US-ASCII`, format: null, name: null},
								value: `text/plain`,
							},
						),
						new message_.envelope_.Envelope(
							null,
							null,
							testing_.core_.utilities_.anyDate_.anyDate,
							new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
								users.sender2.address,
							),
							null,
							null,
							new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
								users.sender2.address,
							),
							users.sender2.address,
							`Email from sender 2`,
							new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
								users.recipient.address,
							),
						),
						new Set([`\\Recent`]),
						testing_.core_.utilities_.anyDate_.anyDate,
						2,
					),
				] as const satisfies readonly message_.Message<null>[];
				expect(fetchedMessages).toStrictEqual(expectedMessages);
				return;
			},
		);
		return;
	});
	await test(
		`Fetches only the message with specific subject among multiple emails`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await testing_.core_.dockerCompose_.runningIn_.run(
				async function doWithDockerComposeEnvironment(
					containers: testing_.core_.dockerCompose_.containers_.Containers,
				): Promise<void> {
					const dockerMailserverDockerContainer = containers.dockerMailserver;
					const users = {
						recipient:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`recipient`,
							),
						sender:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`sender`,
							),
					} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
					await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls: false,
							number: dockerMailserverDockerContainer.getMappedPort(143),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
					const matchingSubject = `Matching subject` as const;
					const nonMatchingSubject = `Other subject` as const;
					const matchingMessage: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									null,
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										matchingSubject,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											users.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										users.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
						);
					await facade.append(mailboxName, null, new Date(), matchingMessage);
					await testing_.core_.features_.dockerMailserver_.waitingForDockerMailserverToRememberSentRfc5322Message_.wait();
					const nonMatchingMessage: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									null,
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										nonMatchingSubject,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											users.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										users.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
						);
					await facade.append(
						mailboxName,
						null,
						new Date(),
						nonMatchingMessage,
					);
					await testing_.core_.features_.dockerMailserver_.waitingForDockerMailserverToRememberSentRfc5322Message_.wait();
					const fetchedMessages = (await Array.fromAsync(
						facade.searchThenFetchWithoutBody(mailboxName, [
							new searchProgram_.searchKey_.implementations_.subject_.Subject(
								matchingSubject,
							),
						]),
					)) satisfies readonly message_.Message<null>[];
					const expectedMessages = [
						new message_.Message<null>(
							null,
							new message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot(
								null,
								null,
								`7bit`,
								{
									parameters: {charset: `US-ASCII`, format: null, name: null},
									value: `text/plain`,
								},
							),
							new message_.envelope_.Envelope(
								null,
								null,
								testing_.core_.utilities_.anyDate_.anyDate,
								new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
									users.sender.address,
								),
								null,
								null,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.sender.address,
								),
								users.sender.address,
								matchingSubject,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.recipient.address,
								),
							),
							new Set([`\\Recent`]),
							testing_.core_.utilities_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<null>[];
					expect(fetchedMessages).toStrictEqual(expectedMessages);
					return;
				},
			);
			return;
		},
	);
	await test(
		`Fetches only the message with specific recipient among multiple emails`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await testing_.core_.dockerCompose_.runningIn_.run(
				async function doWithDockerComposeEnvironment(
					containers: testing_.core_.dockerCompose_.containers_.Containers,
				): Promise<void> {
					const dockerMailserverDockerContainer = containers.dockerMailserver;
					const users = {
						recipient1:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`recipient1`,
							),
						recipient2:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`recipient2`,
							),
						sender:
							testing_.core_.features_.dockerMailserver_.user_.creating_.create(
								`main.rfc-9051`,
								`sender`,
							),
					} as const satisfies testing_.core_.features_.dockerMailserver_.userById_.UserById;
					await testing_.core_.features_.dockerMailserver_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls: false,
							number: dockerMailserverDockerContainer.getMappedPort(143),
						},
						user: {
							name: users.recipient1.address.stringify(),
							password: users.recipient1.password,
						},
					});
					const mailboxName = `INBOX` as const satisfies mailbox_.Mailbox;
					const messageToRecipient1: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient1.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									null,
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										`Email to recipient 1`,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											users.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										users.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
						);
					await facade.append(
						mailboxName,
						null,
						new Date(),
						messageToRecipient1,
					);
					await testing_.core_.features_.dockerMailserver_.waitingForDockerMailserverToRememberSentRfc5322Message_.wait();
					const messageToRecipient2: rfc5322_.message_.Message =
						new rfc5322_.message_.implementations_.withoutBody_.WithoutBodyMessage(
							new rfc5322_.message_.headers_.HeadersOfMessage(
								new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.DestinationAddressFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.destinationAddress_.to_.To(
										new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
											users.recipient2.address,
										),
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.identification_.IdentificationFieldsOfHeadersOfMessage(
									null,
									null,
									null,
								),
								new rfc5322_.message_.headers_.fields_.implementations_.informational_.InformationalFieldsOfHeadersOfMessage(
									null,
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.informational_.subject_.Subject(
										`Email to recipient 2`,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.optional_.OptionalFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.field_.implementations_.origDate_.OrigDate(
									testing_.core_.utilities_.gettingCurrentTimestampWithoutMilliseconds_.get(),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.originator_.implementations_.withJustOneMailboxInFrom_.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.from_.From(
										new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
											users.sender.address,
										),
									),
									null,
									new rfc5322_.message_.headers_.fields_.implementations_.originator_.sender_.Sender(
										users.sender.address,
									),
								),
								new rfc5322_.message_.headers_.fields_.implementations_.resent_.ResentFieldsOfHeadersOfMessage(),
								new rfc5322_.message_.headers_.fields_.implementations_.trace_.implementations_.empty_.EmptyTraceFieldsOfHeadersOfMessage(),
							),
						);
					await facade.append(
						mailboxName,
						null,
						new Date(),
						messageToRecipient2,
					);
					await testing_.core_.features_.dockerMailserver_.waitingForDockerMailserverToRememberSentRfc5322Message_.wait();
					const fetchedMessages = (await Array.fromAsync(
						facade.searchThenFetchWithoutBody(mailboxName, [
							new searchProgram_.searchKey_.implementations_.to_.To(
								users.recipient1.address.stringify(),
							),
						]),
					)) satisfies readonly message_.Message<null>[];
					const expectedMessages = [
						new message_.Message<null>(
							null,
							new message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot(
								null,
								null,
								`7bit`,
								{
									parameters: {charset: `US-ASCII`, format: null, name: null},
									value: `text/plain`,
								},
							),
							new message_.envelope_.Envelope(
								null,
								null,
								testing_.core_.utilities_.anyDate_.anyDate,
								new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
									users.sender.address,
								),
								null,
								null,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.sender.address,
								),
								users.sender.address,
								`Email to recipient 1`,
								new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
									users.recipient1.address,
								),
							),
							new Set([`\\Recent`]),
							testing_.core_.utilities_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<null>[];
					expect(fetchedMessages).toStrictEqual(expectedMessages);
					return;
				},
			);
			return;
		},
	);
	return;
});
