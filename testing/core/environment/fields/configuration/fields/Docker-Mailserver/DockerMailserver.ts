import type {fields_} from "./fields/module.ts";
export type DockerMailserver = {
	readonly dockerContainer: {readonly name: string};
	readonly imap: fields_.imap_.Imap;
};
