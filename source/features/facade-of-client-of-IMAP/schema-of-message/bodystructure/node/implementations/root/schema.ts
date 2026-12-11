import {message_} from "../../../../../../message/module.ts";
import {envelope_} from "../../../../envelope/module.ts";
import {fieldsOfBodystructureOfMessage_} from "../fields-of-bodystructure-of-message/module.ts";
import {nonRoot_} from "../non-root/module.ts";
import {type} from "arktype";
const schemaOfBranchRootNodeOfBodystructureOfMessage = type({
	"+": `reject`,
	childNodes: [nonRoot_.schema, `[]`],
	"language?": fieldsOfBodystructureOfMessage_.NULLABLE_LANGUAGE,
	parameters: {
		"+": `reject`,
		boundary: `string > 0`,
		"charset?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
		"type?": [`'multipart/alternative'`, `|`, `undefined`],
	},
	type: `'multipart/alternative' | 'multipart/mixed' | 'multipart/related'`,
}).pipe(
	function parseBranchRootNode(
		node,
	): message_.bodystructure_.node_.implementations_.branchRoot_.BranchRoot {
		return new message_.bodystructure_.node_.implementations_.branchRoot_.BranchRoot(
			fieldsOfBodystructureOfMessage_.toNonEmptyTuple(node.childNodes),
			fieldsOfBodystructureOfMessage_.makeContent(
				{
					boundary: node.parameters.boundary,
					type: node.parameters.type ?? null,
				},
				node.type,
			),
		);
	},
);
const schemaOfLeafRootNodeOfBodystructureOfMessage = type({
	"+": `reject`,
	"description?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
	"disposition?": fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION,
	"dispositionParameters?":
		fieldsOfBodystructureOfMessage_.NULLABLE_DISPOSITION_PARAMETERS,
	encoding: fieldsOfBodystructureOfMessage_.ENCODING,
	"id?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
	parameters: {
		"+": `reject`,
		"name?": fieldsOfBodystructureOfMessage_.NULLABLE_NONEMPTY_STRING,
	},
	size: `number >= 0`,
	type: `/^(application|image)\\/.+$/`,
}).pipe(
	function parseLeafRootNode(
		node,
	): message_.bodystructure_.node_.implementations_.leafRoot_.LeafRoot {
		return new message_.bodystructure_.node_.implementations_.leafRoot_.LeafRoot(
			node.description ?? null,
			fieldsOfBodystructureOfMessage_.makeDisposition(
				node.disposition,
				node.dispositionParameters,
			),
			node.encoding,
			fieldsOfBodystructureOfMessage_.makeContent(
				{name: node.parameters.name ?? null},
				node.type,
			),
		);
	},
);
const schemaOfMessageDeliveryStatusRootNodeOfBodystructureOfMessage = type({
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
	size: `number >= 0`,
	type: `'message/delivery-status'`,
}).pipe(
	function parseMessageDeliveryStatusRootNode(
		node,
	): message_.bodystructure_.node_.implementations_.messageDeliveryStatusRoot_.MessageDeliveryStatusRoot {
		return new message_.bodystructure_.node_.implementations_.messageDeliveryStatusRoot_.MessageDeliveryStatusRoot(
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
	},
);
const schemaOfMultipartReportRootNodeOfBodystructureOfMessage = type({
	"+": `reject`,
	childNodes: [nonRoot_.schema, `[]`],
	"language?": fieldsOfBodystructureOfMessage_.NULLABLE_LANGUAGE,
	parameters: {
		"+": `reject`,
		boundary: `string > 0`,
		"report-type": `'delivery-status'`,
	},
	type: `'multipart/report'`,
}).pipe(
	function parseMultipartReportRootNode(
		node,
	): message_.bodystructure_.node_.implementations_.multipartReportRoot_.MultipartReportRoot {
		return new message_.bodystructure_.node_.implementations_.multipartReportRoot_.MultipartReportRoot(
			fieldsOfBodystructureOfMessage_.toNonEmptyTuple(node.childNodes),
			fieldsOfBodystructureOfMessage_.makeContent(
				{
					boundary: node.parameters.boundary,
					reportType: node.parameters[`report-type`],
				},
				node.type,
			),
		);
	},
);
const schemaOfRfc822HeadersRootNodeOfBodystructureOfMessage = type({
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
	size: `number >= 0`,
	type: `'text/rfc822-headers'`,
}).pipe(
	function parseRfc822HeadersRootNode(
		node,
	): message_.bodystructure_.node_.implementations_.rfc822HeadersRoot_.Rfc822HeadersRoot {
		return new message_.bodystructure_.node_.implementations_.rfc822HeadersRoot_.Rfc822HeadersRoot(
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
	},
);
const schemaOfRfc822RootNodeOfBodystructureOfMessage = type({
	"+": `reject`,
	childNodes: [nonRoot_.schema, `[]`],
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
	size: `number >= 0`,
	type: `'message/rfc822'`,
}).pipe(
	function parseRfc822RootNode(
		node,
	): message_.bodystructure_.node_.implementations_.rfc822Root_.Rfc822Root {
		return new message_.bodystructure_.node_.implementations_.rfc822Root_.Rfc822Root(
			fieldsOfBodystructureOfMessage_.toNonEmptyTuple(node.childNodes),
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
	},
);
const schemaOfTextNonPlainRootNodeOfBodystructureOfMessage = type({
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
	size: `number >= 0`,
	type: `'text/html' | 'text/xml'`,
}).pipe(
	function parseTextNonPlainRootNode(
		node,
	): message_.bodystructure_.node_.implementations_.textNonPlainRoot_.TextNonPlainRoot {
		return new message_.bodystructure_.node_.implementations_.textNonPlainRoot_.TextNonPlainRoot(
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
	},
);
const schemaOfTextPlainRootNodeOfBodystructureOfMessage = type({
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
	size: `number >= 0`,
	type: `'text/plain'`,
}).pipe(
	function parseTextPlainRootNode(
		node,
	): message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot {
		return new message_.bodystructure_.node_.implementations_.textPlainRoot_.TextPlainRoot(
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
	},
);
export const schema = schemaOfBranchRootNodeOfBodystructureOfMessage
	.or(schemaOfLeafRootNodeOfBodystructureOfMessage)
	.or(schemaOfMessageDeliveryStatusRootNodeOfBodystructureOfMessage)
	.or(schemaOfMultipartReportRootNodeOfBodystructureOfMessage)
	.or(schemaOfRfc822HeadersRootNodeOfBodystructureOfMessage)
	.or(schemaOfRfc822RootNodeOfBodystructureOfMessage)
	.or(schemaOfTextNonPlainRootNodeOfBodystructureOfMessage)
	.or(schemaOfTextPlainRootNodeOfBodystructureOfMessage);
