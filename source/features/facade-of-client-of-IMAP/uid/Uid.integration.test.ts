import {testing_} from "../../../../testing/module.ts";
import {message_} from "../../message/module.ts";
import {Facade} from "../Facade.ts";
import {searchProgram_} from "../search-program/module.ts";
import {sequenceSet_} from "../sequence-set/module.ts";
import {rfc5322} from "@native-typescript/rfc-5322";
import {expect} from "expect";
import {describe, test} from "node:test";
import type {StartedTestContainer} from "testcontainers";
await describe(`Uid`, async function executeTests(): Promise<void> {
	await test(
		`Sets flags by uid`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await testing_.core_.runningDockerComposeEnvironment_.run(
				async function doWithDockerComposeEnvironment(
					dockerMailserverDockerContainer: StartedTestContainer,
				): Promise<void> {
					const users = {
						recipient: testing_.core_.user_.creating_.create(
							testing_.instances_.environment_.environment.configuration.domain,
							`recipient`,
						),
						sender: testing_.core_.user_.creating_.create(
							testing_.instances_.environment_.environment.configuration.domain,
							`sender`,
						),
					} as const satisfies testing_.core_.userById_.UserById;
					await testing_.core_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade: Facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls:
								testing_.instances_.environment_.environment.configuration
									.dockerMailserver.imap.port.isWithTls,
							number: dockerMailserverDockerContainer.getMappedPort(
								testing_.instances_.environment_.environment.configuration
									.dockerMailserver.imap.port.internalNumber,
							),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					const mailboxName = `INBOX` as const;
					const subjectOfMessage = `Flags set by uid test` as const;
					const message: rfc5322.Message = new rfc5322.WithBodyMessage(
						new rfc5322.HeadersOfMessage(
							new rfc5322.DestinationAddressFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322.To(
									new rfc5322.AddressList(users.recipient.address),
								),
							),
							new rfc5322.IdentificationFieldsOfHeadersOfMessage(
								null,
								null,
								null,
							),
							new rfc5322.InformationalFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322.Subject(subjectOfMessage),
							),
							new rfc5322.OptionalFieldsOfHeadersOfMessage(),
							new rfc5322.OrigDate(
								testing_.core_.gettingCurrentTimestampWithoutMilliseconds_.get(),
							),
							new rfc5322.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
								new rfc5322.From(
									new rfc5322.WithJustOneMailboxMailboxList(
										users.sender.address,
									),
								),
								null,
								new rfc5322.Sender(users.sender.address),
							),
							new rfc5322.ResentFieldsOfHeadersOfMessage(),
							new rfc5322.EmptyTraceFieldsOfHeadersOfMessage(),
						),
						`This is the body of the test message.\r\n`,
					);
					await facade.append(mailboxName, null, new Date(), message);
					const sequenceSet: sequenceSet_.SequenceSet =
						new sequenceSet_.SequenceSet([
							new sequenceSet_.seqNumberOrSeqRange_.implementations_.seqNumber_.implementations_.nzNumber_.NzNumber(
								1,
							),
						]);
					const customFlag = `Test` as const;
					await facade.uid.store.flags(
						mailboxName,
						sequenceSet,
						new Set([customFlag]),
					);
					const updatedMessages: readonly message_.Message<null>[] =
						await Array.fromAsync(
							facade.searchThenFetchWithoutBody(mailboxName, [
								new searchProgram_.searchKey_.implementations_.all_.All(),
							]),
						);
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
								testing_.core_.anyDate_.anyDate,
								new rfc5322.WithJustOneMailboxMailboxList(users.sender.address),
								null,
								null,
								new rfc5322.AddressList(users.sender.address),
								users.sender.address,
								subjectOfMessage,
								new rfc5322.AddressList(users.recipient.address),
							),
							new Set<message_.flag_.Flag>([customFlag]),
							testing_.core_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<null>[];
					expect(updatedMessages).toStrictEqual(expectedMessages);
					return;
				},
				testing_.instances_.environment_.environment.configuration,
			);
			return;
		},
	);
	await test(
		`Adds flags`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await testing_.core_.runningDockerComposeEnvironment_.run(
				async function doWithDockerComposeEnvironment(
					dockerMailserverDockerContainer: StartedTestContainer,
				): Promise<void> {
					const users = {
						recipient: testing_.core_.user_.creating_.create(
							testing_.instances_.environment_.environment.configuration.domain,
							`recipient`,
						),
						sender: testing_.core_.user_.creating_.create(
							testing_.instances_.environment_.environment.configuration.domain,
							`sender`,
						),
					} as const satisfies testing_.core_.userById_.UserById;
					await testing_.core_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade: Facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls:
								testing_.instances_.environment_.environment.configuration
									.dockerMailserver.imap.port.isWithTls,
							number: dockerMailserverDockerContainer.getMappedPort(
								testing_.instances_.environment_.environment.configuration
									.dockerMailserver.imap.port.internalNumber,
							),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					const mailboxName = `INBOX` as const;
					const subjectOfMessage =
						`Flags testing_.core_.addingUsersToDockerMailserver_.add by uid test` as const;
					const message: rfc5322.Message = new rfc5322.WithBodyMessage(
						new rfc5322.HeadersOfMessage(
							new rfc5322.DestinationAddressFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322.To(
									new rfc5322.AddressList(users.recipient.address),
								),
							),
							new rfc5322.IdentificationFieldsOfHeadersOfMessage(
								null,
								null,
								null,
							),
							new rfc5322.InformationalFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322.Subject(subjectOfMessage),
							),
							new rfc5322.OptionalFieldsOfHeadersOfMessage(),
							new rfc5322.OrigDate(
								testing_.core_.gettingCurrentTimestampWithoutMilliseconds_.get(),
							),
							new rfc5322.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
								new rfc5322.From(
									new rfc5322.WithJustOneMailboxMailboxList(
										users.sender.address,
									),
								),
								null,
								new rfc5322.Sender(users.sender.address),
							),
							new rfc5322.ResentFieldsOfHeadersOfMessage(),
							new rfc5322.EmptyTraceFieldsOfHeadersOfMessage(),
						),
						`This is the body of the test message.\r\n`,
					);
					await facade.append(mailboxName, null, new Date(), message);
					const sequenceSet: sequenceSet_.SequenceSet =
						new sequenceSet_.SequenceSet([
							new sequenceSet_.seqNumberOrSeqRange_.implementations_.seqNumber_.implementations_.nzNumber_.NzNumber(
								1,
							),
						]);
					const customFlag = `Test` as const;
					await facade.uid.store.plusFlags(
						mailboxName,
						sequenceSet,
						new Set([customFlag]),
					);
					const updatedMessages: readonly message_.Message<null>[] =
						await Array.fromAsync(
							facade.searchThenFetchWithoutBody(mailboxName, [
								new searchProgram_.searchKey_.implementations_.all_.All(),
							]),
						);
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
								testing_.core_.anyDate_.anyDate,
								new rfc5322.WithJustOneMailboxMailboxList(users.sender.address),
								null,
								null,
								new rfc5322.AddressList(users.sender.address),
								users.sender.address,
								subjectOfMessage,
								new rfc5322.AddressList(users.recipient.address),
							),
							new Set<message_.flag_.Flag>([customFlag]),
							testing_.core_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<null>[];
					expect(updatedMessages).toStrictEqual(expectedMessages);
					return;
				},
				testing_.instances_.environment_.environment.configuration,
			);
			return;
		},
	);
	await test(
		`Removes flags`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await testing_.core_.runningDockerComposeEnvironment_.run(
				async function doWithDockerComposeEnvironment(
					dockerMailserverDockerContainer: StartedTestContainer,
				): Promise<void> {
					const users = {
						recipient: testing_.core_.user_.creating_.create(
							testing_.instances_.environment_.environment.configuration.domain,
							`recipient`,
						),
						sender: testing_.core_.user_.creating_.create(
							testing_.instances_.environment_.environment.configuration.domain,
							`sender`,
						),
					} as const satisfies testing_.core_.userById_.UserById;
					await testing_.core_.addingUsersToDockerMailserver_.add(
						dockerMailserverDockerContainer,
						Object.values(users),
					);
					const facade: Facade = new Facade({
						hostname: dockerMailserverDockerContainer.getHost(),
						port: {
							isWithTls:
								testing_.instances_.environment_.environment.configuration
									.dockerMailserver.imap.port.isWithTls,
							number: dockerMailserverDockerContainer.getMappedPort(
								testing_.instances_.environment_.environment.configuration
									.dockerMailserver.imap.port.internalNumber,
							),
						},
						user: {
							name: users.recipient.address.stringify(),
							password: users.recipient.password,
						},
					});
					const mailboxName = `INBOX` as const;
					const subjectOfMessage = `Flags remove test` as const;
					const message: rfc5322.Message = new rfc5322.WithBodyMessage(
						new rfc5322.HeadersOfMessage(
							new rfc5322.DestinationAddressFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322.To(
									new rfc5322.AddressList(users.recipient.address),
								),
							),
							new rfc5322.IdentificationFieldsOfHeadersOfMessage(
								null,
								null,
								null,
							),
							new rfc5322.InformationalFieldsOfHeadersOfMessage(
								null,
								null,
								new rfc5322.Subject(subjectOfMessage),
							),
							new rfc5322.OptionalFieldsOfHeadersOfMessage(),
							new rfc5322.OrigDate(
								testing_.core_.gettingCurrentTimestampWithoutMilliseconds_.get(),
							),
							new rfc5322.WithJustOneMailboxInFromOriginatorFieldsOfHeadersOfMessage(
								new rfc5322.From(
									new rfc5322.WithJustOneMailboxMailboxList(
										users.sender.address,
									),
								),
								null,
								null,
							),
							new rfc5322.ResentFieldsOfHeadersOfMessage(),
							new rfc5322.EmptyTraceFieldsOfHeadersOfMessage(),
						),
						`This is the body of the test message.\r\n`,
					);
					await facade.append(mailboxName, null, new Date(), message);
					const sequenceSet: sequenceSet_.SequenceSet =
						new sequenceSet_.SequenceSet([
							new sequenceSet_.seqNumberOrSeqRange_.implementations_.seqNumber_.implementations_.nzNumber_.NzNumber(
								1,
							),
						]);
					const customFlag = `Test` as const;
					await facade.uid.store.plusFlags(
						mailboxName,
						sequenceSet,
						new Set([customFlag]),
					);
					await facade.uid.store.minusFlags(
						mailboxName,
						sequenceSet,
						new Set([customFlag]),
					);
					const updatedMessages: readonly message_.Message<null>[] =
						await Array.fromAsync(
							facade.searchThenFetchWithoutBody(mailboxName, [
								new searchProgram_.searchKey_.implementations_.all_.All(),
							]),
						);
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
								testing_.core_.anyDate_.anyDate,
								new rfc5322.WithJustOneMailboxMailboxList(users.sender.address),
								null,
								null,
								new rfc5322.AddressList(users.sender.address),
								users.sender.address,
								subjectOfMessage,
								new rfc5322.AddressList(users.recipient.address),
							),
							new Set<message_.flag_.Flag>(),
							testing_.core_.anyDate_.anyDate,
							1,
						),
					] as const satisfies readonly message_.Message<null>[];
					expect(updatedMessages).toStrictEqual(expectedMessages);
					return;
				},
				testing_.instances_.environment_.environment.configuration,
			);
			return;
		},
	);
	return;
});
