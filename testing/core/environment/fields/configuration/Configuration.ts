import type {fields_} from "./fields/module.ts";
export type Configuration = {
	readonly dockerCompose: fields_.dockerCompose_.DockerCompose;
	readonly dockerMailserver: fields_.dockerMailserver_.DockerMailserver;
	readonly domain: string;
};
