import type {Node} from "../../Node.ts";
import type {placement_} from "./placement/module.ts";
export interface Root<Role extends string> extends Node<
	typeof placement_.placement,
	Role
> {}
