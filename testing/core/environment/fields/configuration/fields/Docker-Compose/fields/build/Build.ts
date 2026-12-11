import type {fields_} from "./fields/module.ts";
export type Build = {
	readonly context: fields_.context_.Context;
	readonly dockerComposeFile: fields_.dockerComposeFile_.DockerComposeFile;
};
