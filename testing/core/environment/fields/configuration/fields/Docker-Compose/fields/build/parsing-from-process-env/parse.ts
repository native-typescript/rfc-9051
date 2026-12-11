import type {schemaForProcessEnv_} from "../../../../../../../../schema-for-process-env/module.ts";
import type {Build} from "../Build.ts";
import {fields_} from "../fields/module.ts";
export function parse(
	processEnv: typeof schemaForProcessEnv_.schema.infer,
): Build {
	const context = fields_.context_.parsingFromProcessEnv_.parse(
		processEnv,
	) satisfies fields_.context_.Context;
	const dockerComposeFile =
		fields_.dockerComposeFile_.parsingFromProcessEnv_.parse(
			processEnv,
		) satisfies fields_.dockerComposeFile_.DockerComposeFile;
	const build = {
		context: context,
		dockerComposeFile: dockerComposeFile,
	} as const satisfies Build;
	return build;
}
