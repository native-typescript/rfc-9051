import {type} from "arktype";
export const schema = type(`bigint`)
	.narrow(function isPositive(modseq: bigint): boolean {
		return modseq > 0n;
	})
	.or(`undefined`)
	.pipe(function makeNull(modseq: bigint | undefined): bigint | null {
		return modseq ?? null;
	});
