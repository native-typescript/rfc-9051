import {message_} from "../../../../../../message/module.ts";
import {envelope_} from "../../../../envelope/module.ts";
import {fieldsOfBodystructureOfMessage_} from "../fields-of-bodystructure-of-message/module.ts";
import {scope} from "arktype";
const scopeOfNonRootNode = scope({
	BranchNonRoot: {
		"+": `reject`,
		childNodes: [`NonRoot`, `[]`],
		"language?": fieldsOfBodystructureOfMessage_.NULLABLE_LANGUAGE,
		parameters: {"+": `reject`, boundary: `string > 0`},
		part: `string > 0`,
		type: `'multipart/alternative' | 'multipart/mixed' | 'multipart/related'`,
	},
	LeafNonRoot: {
		"+": `reject`,
		"description?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		"disposition?": fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION,
		"dispositionParameters?":
			fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION_PARAMETERS,
		encoding: fieldsOfBodystructureOfMessage_.ENCODING,
		"id?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		"lineCount?": fieldsOfBodystructureOfMessage_.NULLABLE_NONNEGATIVE_NUMBER,
		"parameters?": {
			"+": `reject`,
			"name?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		},
		part: `string > 0`,
		size: `number >= 0`,
		type: `/^(application|image)\\/.+$/`,
	},
	MessageDeliveryStatusNonRoot: {
		"+": `reject`,
		"description?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		"disposition?": fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION,
		"dispositionParameters?":
			fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION_PARAMETERS,
		encoding: fieldsOfBodystructureOfMessage_.ENCODING,
		"id?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		"lineCount?": fieldsOfBodystructureOfMessage_.NULLABLE_NONNEGATIVE_NUMBER,
		parameters: {
			"+": `reject`,
			"charset?": fieldsOfBodystructureOfMessage_.CHARSET,
			name: `string > 0`,
		},
		part: `string > 0`,
		size: `number >= 0`,
		type: `'message/delivery-status'`,
	},
	MultipartReportNonRoot: {
		"+": `reject`,
		childNodes: [`NonRoot`, `[]`],
		"language?": fieldsOfBodystructureOfMessage_.NULLABLE_LANGUAGE,
		parameters: {
			"+": `reject`,
			boundary: `string > 0`,
			"report-type": `'delivery-status'`,
		},
		part: `string > 0`,
		type: `'multipart/report'`,
	},
	NonRoot: `BranchNonRoot | LeafNonRoot | MessageDeliveryStatusNonRoot | MultipartReportNonRoot | Rfc822HeadersNonRoot | Rfc822NonRoot | TextNonPlainNonRoot | TextPlainNonRoot`,
	Rfc822HeadersNonRoot: {
		"+": `reject`,
		"description?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		"disposition?": fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION,
		"dispositionParameters?":
			fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION_PARAMETERS,
		encoding: fieldsOfBodystructureOfMessage_.ENCODING,
		"id?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		"lineCount?": fieldsOfBodystructureOfMessage_.NULLABLE_NONNEGATIVE_NUMBER,
		parameters: {
			"+": `reject`,
			"charset?": fieldsOfBodystructureOfMessage_.CHARSET,
			"name?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		},
		part: `string > 0`,
		size: `number >= 0`,
		type: `'text/rfc822-headers'`,
	},
	Rfc822NonRoot: {
		"+": `reject`,
		childNodes: [`NonRoot`, `[]`],
		"description?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		"disposition?": fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION,
		"dispositionParameters?":
			fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION_PARAMETERS,
		encoding: fieldsOfBodystructureOfMessage_.ENCODING,
		envelope: `unknown`,
		"id?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		lineCount: `number >= 0`,
		parameters: {
			"+": `reject`,
			"name?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		},
		part: `string > 0`,
		size: `number >= 0`,
		type: `'message/rfc822'`,
	},
	TextNonPlainNonRoot: {
		"+": `reject`,
		"description?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		"disposition?": fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION,
		"dispositionParameters?":
			fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION_PARAMETERS,
		encoding: fieldsOfBodystructureOfMessage_.ENCODING,
		"id?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		"lineCount?": fieldsOfBodystructureOfMessage_.NULLABLE_NONNEGATIVE_NUMBER,
		parameters: {
			"+": `reject`,
			"charset?": fieldsOfBodystructureOfMessage_.CHARSET,
			"name?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		},
		part: `string > 0`,
		size: `number >= 0`,
		type: `'text/html' | 'text/xml'`,
	},
	TextPlainNonRoot: {
		"+": `reject`,
		"description?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		"disposition?": fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION,
		"dispositionParameters?":
			fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION_PARAMETERS,
		encoding: fieldsOfBodystructureOfMessage_.ENCODING,
		"id?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		"lineCount?": fieldsOfBodystructureOfMessage_.NULLABLE_NONNEGATIVE_NUMBER,
		parameters: {
			"+": `reject`,
			"charset?": fieldsOfBodystructureOfMessage_.CHARSET,
			"format?": [`'flowed'`, `|`, `undefined`],
			"name?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		},
		part: `string > 0`,
		size: `number >= 0`,
		type: `'text/plain'`,
	},
}).export();
type RawNonRootNode = typeof scopeOfNonRootNode.NonRoot.infer;
type RawBranchNonRootNode = typeof scopeOfNonRootNode.BranchNonRoot.infer;
type RawLeafNonRootNode = typeof scopeOfNonRootNode.LeafNonRoot.infer;
type RawMessageDeliveryStatusNonRootNode =
	typeof scopeOfNonRootNode.MessageDeliveryStatusNonRoot.infer;
type RawMultipartReportNonRootNode =
	typeof scopeOfNonRootNode.MultipartReportNonRoot.infer;
type RawRfc822HeadersNonRootNode =
	typeof scopeOfNonRootNode.Rfc822HeadersNonRoot.infer;
type RawRfc822NonRootNode = typeof scopeOfNonRootNode.Rfc822NonRoot.infer;
type RawTextNonPlainNonRootNode =
	typeof scopeOfNonRootNode.TextNonPlainNonRoot.infer;
type RawTextPlainNonRootNode = typeof scopeOfNonRootNode.TextPlainNonRoot.infer;
type ParseNonRootNode = (
	node: RawNonRootNode,
) => message_.bodystructure_.node_.implementations_.nonRoot_.supported_.Supported;
function parseChildNodes(
	childNodes: readonly RawNonRootNode[],
	parseNonRoot: ParseNonRootNode,
): readonly [
	message_.bodystructure_.node_.implementations_.nonRoot_.supported_.Supported,
	...(readonly message_.bodystructure_.node_.implementations_.nonRoot_.supported_.Supported[]),
] {
	return fieldsOfBodystructureOfMessage_.toNonEmptyTuple(
		childNodes.map(parseNonRoot),
	);
}
function parseLeafNonRootNode(
	node: RawLeafNonRootNode,
): message_.bodystructure_.node_.implementations_.leafNonRoot_.LeafNonRoot {
	return new message_.bodystructure_.node_.implementations_.leafNonRoot_.LeafNonRoot(
		node.description ?? null,
		fieldsOfBodystructureOfMessage_.makeDisposition(
			node.disposition,
			node.dispositionParameters,
		),
		node.encoding,
		fieldsOfBodystructureOfMessage_.makeContent(
			{name: node.parameters?.name ?? null},
			node.type,
		),
	);
}
function parseMessageDeliveryStatusNonRootNode(
	node: RawMessageDeliveryStatusNonRootNode,
): message_.bodystructure_.node_.implementations_.messageDeliveryStatusNonRoot_.MessageDeliveryStatusNonRoot {
	return new message_.bodystructure_.node_.implementations_.messageDeliveryStatusNonRoot_.MessageDeliveryStatusNonRoot(
		node.description ?? null,
		fieldsOfBodystructureOfMessage_.makeDisposition(
			node.disposition,
			node.dispositionParameters,
		),
		node.encoding,
		fieldsOfBodystructureOfMessage_.makeContent(
			{
				charset: fieldsOfBodystructureOfMessage_.normalizeCharset(
					node.parameters.charset,
				),
				name: node.parameters.name,
			},
			node.type,
		),
	);
}
function parseRfc822HeadersNonRootNode(
	node: RawRfc822HeadersNonRootNode,
): message_.bodystructure_.node_.implementations_.rfc822HeadersNonRoot_.Rfc822HeadersNonRoot {
	return new message_.bodystructure_.node_.implementations_.rfc822HeadersNonRoot_.Rfc822HeadersNonRoot(
		node.description ?? null,
		fieldsOfBodystructureOfMessage_.makeDisposition(
			node.disposition,
			node.dispositionParameters,
		),
		node.encoding,
		fieldsOfBodystructureOfMessage_.makeContent(
			{
				charset: fieldsOfBodystructureOfMessage_.normalizeCharset(
					node.parameters.charset,
				),
				name: node.parameters.name ?? null,
			},
			node.type,
		),
	);
}
function parseTextNonPlainNonRootNode(
	node: RawTextNonPlainNonRootNode,
): message_.bodystructure_.node_.implementations_.textNonPlainNonRoot_.TextNonPlainNonRoot {
	return new message_.bodystructure_.node_.implementations_.textNonPlainNonRoot_.TextNonPlainNonRoot(
		node.description ?? null,
		fieldsOfBodystructureOfMessage_.makeDisposition(
			node.disposition,
			node.dispositionParameters,
		),
		node.encoding,
		fieldsOfBodystructureOfMessage_.makeContent(
			{
				charset: fieldsOfBodystructureOfMessage_.normalizeCharset(
					node.parameters.charset,
				),
				name: node.parameters.name ?? null,
			},
			node.type,
		),
	);
}
function parseTextPlainNonRootNode(
	node: RawTextPlainNonRootNode,
): message_.bodystructure_.node_.implementations_.textPlainNonRoot_.TextPlainNonRoot {
	return new message_.bodystructure_.node_.implementations_.textPlainNonRoot_.TextPlainNonRoot(
		node.description ?? null,
		fieldsOfBodystructureOfMessage_.makeDisposition(
			node.disposition,
			node.dispositionParameters,
		),
		node.encoding,
		fieldsOfBodystructureOfMessage_.makeContent(
			{
				charset: fieldsOfBodystructureOfMessage_.normalizeCharset(
					node.parameters.charset,
				),
				format: node.parameters.format ?? null,
				name: node.parameters.name ?? null,
			},
			node.type,
		),
	);
}
function parseBranchNonRootNode(
	node: RawBranchNonRootNode,
	parseNonRoot: ParseNonRootNode,
): message_.bodystructure_.node_.implementations_.branchNonRoot_.BranchNonRoot {
	return new message_.bodystructure_.node_.implementations_.branchNonRoot_.BranchNonRoot(
		parseChildNodes(node.childNodes, parseNonRoot),
		fieldsOfBodystructureOfMessage_.makeContent(
			{boundary: node.parameters.boundary},
			node.type,
		),
	);
}
function parseMultipartReportNonRootNode(
	node: RawMultipartReportNonRootNode,
	parseNonRoot: ParseNonRootNode,
): message_.bodystructure_.node_.implementations_.multipartReportNonRoot_.MultipartReportNonRoot {
	return new message_.bodystructure_.node_.implementations_.multipartReportNonRoot_.MultipartReportNonRoot(
		parseChildNodes(node.childNodes, parseNonRoot),
		fieldsOfBodystructureOfMessage_.makeContent(
			{
				boundary: node.parameters.boundary,
				reportType: node.parameters[`report-type`],
			},
			node.type,
		),
	);
}
function parseRfc822NonRootNode(
	node: RawRfc822NonRootNode,
	parseNonRoot: ParseNonRootNode,
): message_.bodystructure_.node_.implementations_.rfc822NonRoot_.Rfc822NonRoot {
	return new message_.bodystructure_.node_.implementations_.rfc822NonRoot_.Rfc822NonRoot(
		parseChildNodes(node.childNodes, parseNonRoot),
		node.description ?? null,
		envelope_.schema.assert(node.envelope),
		node.encoding,
		node.size,
		node.lineCount,
		fieldsOfBodystructureOfMessage_.makeDisposition(
			node.disposition,
			node.dispositionParameters,
		),
	);
}
function parseNonRootNode(
	node: RawNonRootNode,
): message_.bodystructure_.node_.implementations_.nonRoot_.supported_.Supported {
	switch (node.type) {
		case `message/delivery-status`:
			return parseMessageDeliveryStatusNonRootNode(node);
		case `message/rfc822`:
			return parseRfc822NonRootNode(node, parseNonRootNode);
		case `multipart/alternative`:
		case `multipart/mixed`:
		case `multipart/related`:
			return parseBranchNonRootNode(node, parseNonRootNode);
		case `multipart/report`:
			return parseMultipartReportNonRootNode(node, parseNonRootNode);
		case `text/html`:
		case `text/xml`:
			return parseTextNonPlainNonRootNode(node);
		case `text/plain`:
			return parseTextPlainNonRootNode(node);
		case `text/rfc822-headers`:
			return parseRfc822HeadersNonRootNode(node);
		default:
			return parseLeafNonRootNode(node);
	}
}
export const schema = scopeOfNonRootNode.NonRoot.pipe(parseNonRootNode);
