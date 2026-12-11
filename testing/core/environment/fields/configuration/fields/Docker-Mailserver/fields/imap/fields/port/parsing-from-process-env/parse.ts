import type {schemaForProcessEnv_} from "../../../../../../../../../../schema-for-process-env/module.ts";
import type {Port} from "../Port.ts";
export function parse(
	processEnv: typeof schemaForProcessEnv_.schema.infer,
): Port {
	const port = {internalNumber: 143, isWithTls: false} as const satisfies Port;
	return port;
}
