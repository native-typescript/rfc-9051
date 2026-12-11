import type {schemaForProcessEnv_} from "../../../../../../../../../../schema-for-process-env/module.ts";
import type {Context} from "../Context.ts";
export function parse(
	processEnv: typeof schemaForProcessEnv_.schema.infer,
): Context {
	const context = {path: `./testing`} as const satisfies Context;
	return context;
}
