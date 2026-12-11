import {testing_} from "../../../../testing/module.ts";
import {message_} from "../../message/module.ts";
import {Facade} from "../Facade.ts";
import type {mailbox_} from "../mailbox/module.ts";
import {searchProgram_} from "../search-program/module.ts";
import {sequenceSet_} from "../sequence-set/module.ts";
import {rfc5322_} from "@native-typescript/rfc-5322";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`Store`, async function executeTests(): Promise<void> {
	await test(
		`Sets flags`,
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
					const subjectOfMessage = `Flags set test` as const;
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
							`This is the body of the test message.\r\n`,
						);
					await facade.append(mailboxName, null, new Date(), message);
					const sequenceSet = new sequenceSet_.SequenceSet([
						new sequenceSet_.seqNumberOrSeqRange_.implementations_.seqNumber_.implementations_.nzNumber_.NzNumber(
							1,
						),
					]);
					await facade.store.flags(mailboxName, sequenceSet, new Set([`Test`]));
					const updatedMessages = (await Array.fromAsync(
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
							new Set<message_.flag_.Flag>([`Test`]),
							testing_.core_.utilities_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<null>[];
					expect(updatedMessages).toStrictEqual(expectedMessages);
					return;
				},
			);
			return;
		},
	);
	await test(
		`Adds flags`,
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
					const subjectOfMessage = `Flags add test` as const;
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
							`This is the body of the test message.\r\n`,
						);
					await facade.append(mailboxName, null, new Date(), message);
					const sequenceSet = new sequenceSet_.SequenceSet([
						new sequenceSet_.seqNumberOrSeqRange_.implementations_.seqNumber_.implementations_.nzNumber_.NzNumber(
							1,
						),
					]);
					const customFlag = `Test` as const;
					await facade.store.plusFlags(
						mailboxName,
						sequenceSet,
						new Set([customFlag]),
					);
					const updatedMessages = (await Array.fromAsync(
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
							new Set<message_.flag_.Flag>([customFlag]),
							testing_.core_.utilities_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<null>[];
					expect(updatedMessages).toStrictEqual(expectedMessages);
					return;
				},
			);
			return;
		},
	);
	await test(
		`Removes flags`,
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
					const subjectOfMessage = `Flags remove test` as const;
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
							`This is the body of the test message.\r\n`,
						);
					await facade.append(mailboxName, null, new Date(), message);
					const sequenceSet = new sequenceSet_.SequenceSet([
						new sequenceSet_.seqNumberOrSeqRange_.implementations_.seqNumber_.implementations_.nzNumber_.NzNumber(
							1,
						),
					]);
					const customFlag = `Test` as const;
					await facade.store.plusFlags(
						mailboxName,
						sequenceSet,
						new Set([customFlag]),
					);
					await facade.store.minusFlags(
						mailboxName,
						sequenceSet,
						new Set([customFlag]),
					);
					const updatedMessages = (await Array.fromAsync(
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
							new Set<message_.flag_.Flag>(),
							testing_.core_.utilities_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<null>[];
					expect(updatedMessages).toStrictEqual(expectedMessages);
					return;
				},
			);
			return;
		},
	);
	return;
});
