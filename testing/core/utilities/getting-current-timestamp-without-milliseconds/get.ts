export function get(): Date {
	const currentTimestamp = new Date();
	currentTimestamp.setMilliseconds(0);
	return currentTimestamp;
}
