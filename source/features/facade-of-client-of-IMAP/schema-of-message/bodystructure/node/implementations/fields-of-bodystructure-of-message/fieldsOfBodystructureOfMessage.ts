export const ENCODING =
	`'7bit' | '8bit' | 'base64' | 'quoted-printable'` as const;
export const DISPOSITION = `'attachment' | 'inline'` as const;
export const NULLABLE_NONEMPTY_STRING = [
	`string > 0`,
	`|`,
	`undefined`,
] as const;
export const NULLABLE_NONNEGATIVE_NUMBER = [
	`number >= 0`,
	`|`,
	`undefined`,
] as const;
export const NULLABLE_DISPOSITION = [DISPOSITION, `|`, `undefined`] as const;
export const NULLABLE_DISPOSITION_PARAMETERS = [
	{"[string]": `string > 0`},
	`|`,
	`undefined`,
] as const;
export const NULLABLE_LANGUAGE = [[`string > 0`], `|`, `undefined`] as const;
export const CHARSET =
	`'GB18030' | 'iso-8859-1' | 'iso-8859-2' | 'UTF-8' | 'us-ascii' | 'utf-8' | undefined` as const;
export type Charset =
	`GB18030` | `ISO-8859-1` | `ISO-8859-2` | `US-ASCII` | `UTF-8` | null;
export function normalizeCharset(
	charset:
		| `GB18030`
		| `iso-8859-1`
		| `iso-8859-2`
		| `us-ascii`
		| `UTF-8`
		| `utf-8`
		| undefined,
): Charset {
	if (charset === undefined) {
		return null;
	}
	switch (charset) {
		case `iso-8859-1`:
			return `ISO-8859-1`;
		case `iso-8859-2`:
			return `ISO-8859-2`;
		case `us-ascii`:
			return `US-ASCII`;
		case `utf-8`:
			return `UTF-8`;
		default:
			return charset;
	}
}
export function toNonEmptyTuple<const Item>(
	items: readonly Item[],
): readonly [Item, ...(readonly Item[])] {
	const [firstItem, ...restItems] = items;
	if (firstItem === undefined) {
		const error: Error = new Error(`Expected at least one item.`);
		throw error;
	}
	return [firstItem, ...restItems];
}
export function makeContent<const ContentParameters, const ContentValue>(
	parameters: ContentParameters,
	value: ContentValue,
): {parameters: ContentParameters; value: ContentValue} {
	return {parameters: parameters, value: value};
}
export function makeDisposition(
	disposition: `attachment` | `inline` | undefined,
	dispositionParameters: Readonly<{[key: string]: string}> | undefined,
): null | {
	readonly otherParameters: Readonly<{[key: string]: string}>;
	readonly standardizedParameters: {readonly filename: null | string};
	readonly value: `attachment` | `inline`;
} {
	if (disposition === undefined) {
		return null;
	}
	const {
		filename: filenameStandardizedParameterOfContentDisposition,
		...otherParametersOfContentDisposition
	} = dispositionParameters ?? {};
	return {
		otherParameters: otherParametersOfContentDisposition,
		standardizedParameters: {
			filename:
				filenameStandardizedParameterOfContentDisposition === undefined ? null
				:	filenameStandardizedParameterOfContentDisposition,
		},
		value: disposition,
	};
}
