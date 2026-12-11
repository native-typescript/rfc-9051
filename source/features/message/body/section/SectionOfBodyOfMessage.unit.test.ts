import {Section} from "./Section.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`Section`, async function executeTests(): Promise<void> {
	await test(`appendSegment returns a new section`, async function executeTest(): Promise<void> {
		const section: Section = new Section(1, 2);
		const appendedSection: Section = section.appendSegment(3);
		expect(appendedSection).toStrictEqual(new Section(1, 2, 3));
		expect(section).toStrictEqual(new Section(1, 2));
		return;
	});
	await test(`serialize joins segments with dots`, async function executeTest(): Promise<void> {
		const section: Section = new Section(4, 2, 10);
		expect(section.serialize()).toBe(`4.2.10`);
		return;
	});
	await test(`iterator yields segments in order`, async function executeTest(): Promise<void> {
		const section: Section = new Section(5, 6, 7);
		expect(Array.from(section)).toStrictEqual([5, 6, 7]);
		return;
	});
	return;
});
