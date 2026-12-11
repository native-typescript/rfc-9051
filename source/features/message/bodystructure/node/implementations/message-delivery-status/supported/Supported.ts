import type {messageDeliveryStatusNonRoot_} from "../../message-delivery-status-non-root/module.ts";
import type {messageDeliveryStatusRoot_} from "../../message-delivery-status-root/module.ts";
export type Supported =
	| messageDeliveryStatusNonRoot_.MessageDeliveryStatusNonRoot
	| messageDeliveryStatusRoot_.MessageDeliveryStatusRoot;
