import {mailbox_} from "../mailbox/module.ts";
import {rfc5322_} from "@native-typescript/rfc-5322";
import {type} from "arktype";
/**
 * ImapFlow has serious issues parsing `Group`s. There is no way to parse it reliably as of version `1.0.191`.
 * Consider this:
 * ```
 * <recipient2@example.com>,
 * Recipients: <recipient1@example.com>, <recipient2@example.com>;,
 * <recipient1@example.com>,
 * Odbiorcy: <recipient1@example.com>, <recipient2@example.com>;,
 * <recipient1@example.com>
 * ```
 * ImapFlow will parse it as:
 * ```
 * [
 * 	{name: "", address: "recipient2@mail.mail.rfc-9051"},
 * 	{name: "", address: "Recipients@"},
 * 	{name: "", address: "recipient1@mail.mail.rfc-9051"},
 * 	{name: "", address: "recipient2@mail.mail.rfc-9051"},
 * 	{name: "", address: "recipient1@mail.mail.rfc-9051"},
 * 	{name: "", address: "Odbiorcy@"},
 * 	{name: "", address: "recipient1@mail.mail.rfc-9051"},
 * 	{name: "", address: "recipient2@mail.mail.rfc-9051"},
 * 	{name: "", address: "recipient1@mail.mail.rfc-9051"},
 * ]
 * ```
 * So the group structure is lost.
 */
export const schema = type([
	mailbox_.schema,
	`...`,
	mailbox_.schema.array(),
]).pipe(function parseAddressList(
	addresses: readonly [
		rfc5322_.message_.headers_.addressSpecification_.address_.mailbox_.Mailbox,
		...(readonly rfc5322_.message_.headers_.addressSpecification_.address_.mailbox_.Mailbox[]),
	],
): rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList {
	const addressList =
		new rfc5322_.message_.headers_.addressSpecification_.address_.addressList_.AddressList(
			...addresses,
		);
	return addressList;
});
