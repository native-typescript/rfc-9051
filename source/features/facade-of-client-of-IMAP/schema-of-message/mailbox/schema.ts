import {rfc5322_} from "@native-typescript/rfc-5322";
import {type} from "arktype";
export const schema = type({
	"+": `reject`,
	address: `string`,
	name: `string`,
}).pipe(function parseMailbox(messageAddressObject):
	| rfc5322_.message_.headers_.addressSpecification_.address_.addrSpec_.AddrSpec
	| rfc5322_.message_.headers_.addressSpecification_.address_.nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr {
	/**
	 *	See `schema` for explanation.
	 */
	if (messageAddressObject.address.endsWith(`@`)) {
		const error = new Error(
			`Detected a group trying to be parsed. ImapFlow doesn't support it.`,
		);
		throw error;
	} else {
		const addrSpec =
			rfc5322_.message_.headers_.addressSpecification_.address_.addrSpec_.creatingFromString_.unsafely_.createAddrSpecFromStringUnsafely(
				messageAddressObject.address,
			) satisfies rfc5322_.message_.headers_.addressSpecification_.address_.addrSpec_.AddrSpec;
		if (messageAddressObject.name === ``) {
			return addrSpec;
		} else {
			const angleAddrOfNameAddr =
				new rfc5322_.message_.headers_.addressSpecification_.angleAddr_.AngleAddr(
					addrSpec,
				);
			const nameAddr =
				new rfc5322_.message_.headers_.addressSpecification_.address_.nameAddr_.implementations_.withDisplayName_.WithDisplayNameNameAddr(
					messageAddressObject.name,
					angleAddrOfNameAddr,
				);
			return nameAddr;
		}
	}
});
