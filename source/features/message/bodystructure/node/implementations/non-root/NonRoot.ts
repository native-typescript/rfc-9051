import type {body_} from "../../../../body/module.ts";
import type {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import type {Node} from "../../Node.ts";
import type {placement_} from "./placement/module.ts";
export interface NonRoot<Role extends string> extends Node<
	typeof placement_.placement,
	Role
> {
	iterateNodes(
		section: body_.section_.Section,
	): IteratorObject<
		| resultOfIteration_.ResultOfIteration<
				NonRoot<Role>,
				body_.section_.Section
		  >
		| resultOfIteration_.ResultOfIteration<
				NonRoot<string>,
				body_.section_.Section
		  >,
		void,
		void
	>;
}
