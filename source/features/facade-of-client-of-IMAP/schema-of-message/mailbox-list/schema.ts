import {mailbox_} from "../mailbox/module.ts";
import {rfc5322} from "@native-typescript/rfc-5322";
import {type} from "arktype";
export const schema = type([
	mailbox_.schema,
	`...`,
	mailbox_.schema.array(),
]).pipe(function parseMailboxList(
	mailboxes: readonly [rfc5322.Mailbox, ...(readonly rfc5322.Mailbox[])],
):
	| rfc5322.WithJustOneMailboxMailboxList
	| rfc5322.WithMoreThanOneMailboxMailboxList {
	const [firstMailbox, firstRestMailbox, ...restRestMailboxes] = mailboxes;
	if (firstRestMailbox === undefined) {
		const mailboxList: rfc5322.WithJustOneMailboxMailboxList =
			new rfc5322.WithJustOneMailboxMailboxList(firstMailbox);
		return mailboxList;
	} else {
		const mailboxList: rfc5322.WithMoreThanOneMailboxMailboxList =
			new rfc5322.WithMoreThanOneMailboxMailboxList(
				firstMailbox,
				firstRestMailbox,
				...restRestMailboxes,
			);
		return mailboxList;
	}
});
