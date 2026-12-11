import type {implementations_} from "../implementations/module.ts";
export type Supported =
	| implementations_.branchNonRoot_.BranchNonRoot
	| implementations_.branchRoot_.BranchRoot
	| implementations_.leafNonRoot_.LeafNonRoot
	| implementations_.leafRoot_.LeafRoot
	| implementations_.messageDeliveryStatusNonRoot_.MessageDeliveryStatusNonRoot
	| implementations_.messageDeliveryStatusRoot_.MessageDeliveryStatusRoot
	| implementations_.multipartReportNonRoot_.MultipartReportNonRoot
	| implementations_.multipartReportRoot_.MultipartReportRoot
	| implementations_.rfc822HeadersNonRoot_.Rfc822HeadersNonRoot
	| implementations_.rfc822HeadersRoot_.Rfc822HeadersRoot
	| implementations_.rfc822NonRoot_.Rfc822NonRoot
	| implementations_.rfc822Root_.Rfc822Root
	| implementations_.textNonPlainNonRoot_.TextNonPlainNonRoot
	| implementations_.textNonPlainRoot_.TextNonPlainRoot
	| implementations_.textPlainNonRoot_.TextPlainNonRoot
	| implementations_.textPlainRoot_.TextPlainRoot;
