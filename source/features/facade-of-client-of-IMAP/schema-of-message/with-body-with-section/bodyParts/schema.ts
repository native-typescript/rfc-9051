import {type} from "arktype";
export const schema = type
	.instanceOf(Map)
	.narrow(function isMapOfStringToUint8Array(
		bodyParts: Map<unknown, unknown>,
	): bodyParts is Map<string, Uint8Array<ArrayBuffer>> {
		return [...bodyParts.entries()].every(function isEntry(
			entry: readonly [unknown, unknown],
		): boolean {
			const [key, value] = entry;
			return typeof key === `string` && value instanceof Uint8Array;
		});
	})
	.pipe(function extractBody(
		bodyParts: Map<string, Uint8Array<ArrayBuffer>>,
	): Uint8Array<ArrayBuffer> {
		const entries = Array.from(
			bodyParts.entries(),
		) satisfies readonly (readonly [string, Uint8Array<ArrayBuffer>])[];
		if (entries.length === 1) {
			const [entry] = entries;
			if (entry === undefined) {
				const error = new Error(`Expected exactly one body part.`);
				throw error;
			} else {
				const [, body] = entry;
				return body;
			}
		} else {
			const error = new Error(`Expected exactly one body part.`);
			throw error;
		}
	});
