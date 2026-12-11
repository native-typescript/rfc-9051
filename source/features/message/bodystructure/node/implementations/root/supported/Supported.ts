import type {branchRoot_} from "../../branch-root/module.ts";
import type {leafRoot_} from "../../leaf-root/module.ts";
import type {messageDeliveryStatusRoot_} from "../../message-delivery-status-root/module.ts";
import type {multipartReportRoot_} from "../../multipart-report-root/module.ts";
import type {rfc822HeadersRoot_} from "../../RFC-822-headers-root/module.ts";
import type {rfc822Root_} from "../../RFC-822-root/module.ts";
import type {textNonPlainRoot_} from "../../text-non-plain-root/module.ts";
import type {textPlainRoot_} from "../../text-plain-root/module.ts";
export type Supported =
	| branchRoot_.BranchRoot
	| leafRoot_.LeafRoot
	| messageDeliveryStatusRoot_.MessageDeliveryStatusRoot
	| multipartReportRoot_.MultipartReportRoot
	| rfc822HeadersRoot_.Rfc822HeadersRoot
	| rfc822Root_.Rfc822Root
	| textNonPlainRoot_.TextNonPlainRoot
	| textPlainRoot_.TextPlainRoot;
