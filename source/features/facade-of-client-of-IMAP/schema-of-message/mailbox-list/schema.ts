import {mailbox_} from "../mailbox/module.ts";
import {rfc5322_} from "@native-typescript/rfc-5322";
import {type} from "arktype";
export const schema = type([
	mailbox_.schema,
	`...`,
	mailbox_.schema.array(),
]).pipe(function parseMailboxList(
	mailboxes: readonly [
		rfc5322_.message_.headers_.addressSpecification_.address_.mailbox_.Mailbox,
		...(readonly rfc5322_.message_.headers_.addressSpecification_.address_.mailbox_.Mailbox[]),
	],
):
	| rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList
	| rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList {
	const [firstMailbox, firstRestMailbox, ...restRestMailboxes] = mailboxes;
	if (firstRestMailbox === undefined) {
		const mailboxList =
			new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withJustOneMailbox_.WithJustOneMailboxMailboxList(
				firstMailbox,
			);
		return mailboxList;
	} else {
		const mailboxList =
			new rfc5322_.message_.headers_.addressSpecification_.address_.mailboxList_.implementations_.withMoreThanOneMailbox_.WithMoreThanOneMailboxMailboxList(
				firstMailbox,
				firstRestMailbox,
				...restRestMailboxes,
			);
		return mailboxList;
	}
});
