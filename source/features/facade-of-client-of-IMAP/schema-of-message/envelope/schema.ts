import {message_} from "../../../message/module.ts";
import {addressList_} from "../address-list/module.ts";
import {mailboxList_} from "../mailbox-list/module.ts";
import {mailbox_} from "../mailbox/module.ts";
import {msgId_} from "../msg-id/module.ts";
import type {rfc5322_} from "@native-typescript/rfc-5322";
import {type} from "arktype";
const schemaOfInReplyTo = type(`string > 0`).pipe(function parseInReplyTo(
	inReplyTo: string,
): readonly [
	rfc5322_.message_.headers_.msgId_.MsgId,
	...(readonly rfc5322_.message_.headers_.msgId_.MsgId[]),
] {
	const parsedInReplyTo = inReplyTo.split(` `) satisfies string[];
	const parsedMsgIds = parsedInReplyTo.map(function parseMsgId(
		part: string,
	): rfc5322_.message_.headers_.msgId_.MsgId {
		return msgId_.schema.assert(part);
	}) satisfies readonly rfc5322_.message_.headers_.msgId_.MsgId[];
	const [firstMsgId, ...restMsgIds] = parsedMsgIds;
	if (firstMsgId === undefined) {
		const error = new Error(`Expected at least one message ID.`);
		throw error;
	}
	return [firstMsgId, ...restMsgIds];
});
const schemaOfSender = type([mailbox_.schema]).pipe(function parseSender(
	sender: readonly [
		rfc5322_.message_.headers_.addressSpecification_.address_.mailbox_.Mailbox,
	],
): rfc5322_.message_.headers_.addressSpecification_.address_.mailbox_.Mailbox {
	const [parsedSender] = sender;
	return parsedSender;
});
export const schema = type({
	"+": `reject`,
	"bcc?": [addressList_.schema, `|`, `undefined`],
	"cc?": [addressList_.schema, `|`, `undefined`],
	"date?": [`Date`, `|`, `undefined`],
	from: mailboxList_.schema,
	"inReplyTo?": [schemaOfInReplyTo, `|`, `undefined`],
	"messageId?": [msgId_.schema, `|`, `undefined`],
	"replyTo?": [addressList_.schema, `|`, `undefined`],
	sender: schemaOfSender,
	"subject?": [`string > 0`, `|`, `undefined`],
	"to?": [addressList_.schema, `|`, `undefined`],
}).pipe(function parseEnvelope(rawEnvelope): message_.envelope_.Envelope {
	const parsedEnvelope = new message_.envelope_.Envelope(
		rawEnvelope.bcc ?? null,
		rawEnvelope.cc ?? null,
		rawEnvelope.date ?? null,
		rawEnvelope.from,
		rawEnvelope.inReplyTo ?? null,
		rawEnvelope.messageId ?? null,
		rawEnvelope.replyTo ?? null,
		rawEnvelope.sender,
		rawEnvelope.subject ?? null,
		rawEnvelope.to ?? null,
	);
	return parsedEnvelope;
});
