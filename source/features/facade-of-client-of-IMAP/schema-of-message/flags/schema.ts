import {type} from "arktype";
export const schema = type
	.instanceOf(Set)
	.narrow(function areAllNonemptyStrings(
		flags: ReadonlySet<unknown>,
	): flags is Set<string> {
		return [...flags].every(function isNonemptyString(flag: unknown): boolean {
			return typeof flag === `string` && flag.length > 0;
		});
	});
