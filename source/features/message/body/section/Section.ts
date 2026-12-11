export class Section {
	public constructor(...segments: readonly [number, ...(readonly number[])]) {
		this.segments = segments;
	}
	public appendSegment(segment: number): Section {
		const segmentsOfUpdatedThis: readonly [
			number,
			...(readonly number[]),
			number,
		] = [...this.segments, segment];
		const updatedThis = new Section(...segmentsOfUpdatedThis);
		return updatedThis;
	}
	public readonly segments: readonly [number, ...(readonly number[])];
	public serialize(): string {
		const serializedSegmentsOfThis = this.segments.map(
			function serializeSegment(segment: number): string {
				const serializedSegment = segment.toString(10) satisfies string;
				return serializedSegment;
			},
		) satisfies readonly string[];
		const serializedThis = serializedSegmentsOfThis.join(`.`) satisfies string;
		return serializedThis;
	}
	public *[Symbol.iterator](): Generator<number, void, void> {
		for (const segment of this.segments) {
			yield segment;
			continue;
		}
		return;
	}
}
