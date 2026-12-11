import {rfc5322} from "@native-typescript/rfc-5322";
import {type} from "arktype";
export const schema = type.instanceOf(Uint8Array).pipe(function parseSource(
	source: Uint8Array,
): rfc5322.Message {
	const parsedSource: rfc5322.Message = rfc5322.createMessageFromStringUnsafely(
		Buffer.from(source).toString(`utf-8`),
	);
	return parsedSource;
});
