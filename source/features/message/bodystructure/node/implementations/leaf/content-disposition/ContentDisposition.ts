export type ContentDisposition = {
	readonly otherParameters: {readonly [name: string]: string};
	readonly standardizedParameters: {readonly filename: null | string};
	readonly value: `attachment` | `inline`;
};
