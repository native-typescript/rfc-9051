import type {body_} from "../../body/module.ts";
import type {node_} from "../node/module.ts";
export class ResultOfIteration<
	NodeToUse extends node_.Node<string, string>,
	SectionToUse extends body_.section_.Section | null,
> {
	public constructor(node: NodeToUse, section: SectionToUse) {
		this.node = node;
		this.section = section;
	}
	public readonly node: NodeToUse;
	public readonly section: SectionToUse;
}
