export function get(): Date {
	const currentTimestamp: Date = new Date();
	currentTimestamp.setMilliseconds(0);
	return currentTimestamp;
}
