import type {branchNonRoot_} from "../../branch-non-root/module.ts";
import type {leafNonRoot_} from "../../leaf-non-root/module.ts";
import type {messageDeliveryStatusNonRoot_} from "../../message-delivery-status-non-root/module.ts";
import type {multipartReportNonRoot_} from "../../multipart-report-non-root/module.ts";
import type {rfc822HeadersNonRoot_} from "../../RFC-822-headers-non-root/module.ts";
import type {rfc822NonRoot_} from "../../RFC-822-non-root/module.ts";
import type {textNonPlainNonRoot_} from "../../text-non-plain-non-root/module.ts";
import type {textPlainNonRoot_} from "../../text-plain-non-root/module.ts";
export type Supported =
	| branchNonRoot_.BranchNonRoot
	| leafNonRoot_.LeafNonRoot
	| messageDeliveryStatusNonRoot_.MessageDeliveryStatusNonRoot
	| multipartReportNonRoot_.MultipartReportNonRoot
	| rfc822HeadersNonRoot_.Rfc822HeadersNonRoot
	| rfc822NonRoot_.Rfc822NonRoot
	| textNonPlainNonRoot_.TextNonPlainNonRoot
	| textPlainNonRoot_.TextPlainNonRoot;
