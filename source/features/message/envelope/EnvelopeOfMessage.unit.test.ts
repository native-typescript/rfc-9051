import {Envelope} from "./Envelope.ts";
import {rfc5322_} from "@native-typescript/rfc-5322";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`Envelope`, async function executeTests(): Promise<void> {
	await test(`constructor assigns fields`, async function executeTest(): Promise<void> {
		const addressList =
			new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
				new rfc5322_.message_.headers_.addressSpecification_.address_.addrSpec_.AddrSpec(
					`alice`,
					`example.com`,
				),
			);
		const from =
			new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
				new rfc5322_.message_.headers_.addressSpecification_.address_.addrSpec_.AddrSpec(
					`from`,
					`example.com`,
				),
			);
		const sender =
			new rfc5322_.message_.headers_.addressSpecification_.address_.addrSpec_.AddrSpec(
				`sender`,
				`example.com`,
			);
		const messageId = new rfc5322_.message_.headers_.msgId_.MsgId(
			`left`,
			`right`,
		);
		const date = new Date(`2024-01-02T00:00:00Z`);
		const envelope = new Envelope(
			addressList,
			addressList,
			date,
			from,
			[messageId],
			messageId,
			addressList,
			sender,
			`Subject`,
			addressList,
		);
		expect(envelope.bcc).toBe(addressList);
		expect(envelope.cc).toBe(addressList);
		expect(envelope.date).toBe(date);
		expect(envelope.from).toBe(from);
		expect(envelope.inReplyTo).toStrictEqual([messageId]);
		expect(envelope.messageId).toBe(messageId);
		expect(envelope.replyTo).toBe(addressList);
		expect(envelope.sender).toBe(sender);
		expect(envelope.subject).toBe(`Subject`);
		expect(envelope.to).toBe(addressList);
		return;
	});
	return;
});
