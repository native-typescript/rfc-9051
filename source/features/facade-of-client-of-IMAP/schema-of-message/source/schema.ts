import {rfc5322_} from "@native-typescript/rfc-5322";
import {type} from "arktype";
export const schema = type.instanceOf(Uint8Array).pipe(function parseSource(
	source: Uint8Array,
): rfc5322_.message_.Message {
	const parsedSource =
		rfc5322_.message_.creatingFromString_.unsafely_.createMessageFromStringUnsafely(
			Buffer.from(source).toString(`utf-8`),
		) satisfies rfc5322_.message_.Message;
	return parsedSource;
});
