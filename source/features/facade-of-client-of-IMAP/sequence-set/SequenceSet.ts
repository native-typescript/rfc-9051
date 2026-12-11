import type {seqNumberOrSeqRange_} from "./seq-number-or-seq-range/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc9051#name-formal-syntax
 */
export class SequenceSet {
	public constructor(
		elements: readonly [
			seqNumberOrSeqRange_.SeqNumberOrSeqRange,
			...(readonly seqNumberOrSeqRange_.SeqNumberOrSeqRange[]),
		],
	) {
		this.elements = elements;
	}
	private readonly elements: readonly [
		seqNumberOrSeqRange_.SeqNumberOrSeqRange,
		...(readonly seqNumberOrSeqRange_.SeqNumberOrSeqRange[]),
	];
	public serialize(): string {
		const serializedElementsOfThis = this.elements.map<string>(
			function serializeElement(
				element: seqNumberOrSeqRange_.SeqNumberOrSeqRange,
			): string {
				const serializedElement = element.serialize() satisfies string;
				return serializedElement;
			},
		) satisfies readonly string[];
		const serializedThis = serializedElementsOfThis.join(`,`) satisfies string;
		return serializedThis;
	}
}
