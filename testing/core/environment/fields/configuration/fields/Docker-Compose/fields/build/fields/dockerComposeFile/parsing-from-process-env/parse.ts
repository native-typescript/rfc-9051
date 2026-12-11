import type {schemaForProcessEnv_} from "../../../../../../../../../../schema-for-process-env/module.ts";
import type {DockerComposeFile} from "../DockerComposeFile.ts";
export function parse(
	processEnv: typeof schemaForProcessEnv_.schema.infer,
): DockerComposeFile {
	const dockerComposeFile = {
		path: `./docker-compose.yaml`,
	} as const satisfies DockerComposeFile;
	return dockerComposeFile;
}
