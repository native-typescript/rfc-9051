import type {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import type {Node} from "../../Node.ts";
import {nonRoot_} from "../non-root/module.ts";
import {textPlain_} from "../text-plain/module.ts";
export class TextPlainNonRoot
	implements
		Node<typeof nonRoot_.placement_.placement, typeof textPlain_.role_.role>,
		nonRoot_.NonRoot<typeof textPlain_.role_.role>,
		textPlain_.TextPlain<typeof nonRoot_.placement_.placement>
{
	public constructor(
		contentDescription: null | string,
		contentDisposition: null | textPlain_.contentDisposition_.ContentDisposition,
		contentTransferEncoding: textPlain_.contentTransferEncoding_.ContentTransferEncoding,
		contentType: textPlain_.contentType_.ContentType,
	) {
		this.contentDescription = contentDescription;
		this.contentDisposition = contentDisposition;
		this.contentTransferEncoding = contentTransferEncoding;
		this.contentType = contentType;
	}
	public readonly contentDescription: null | string;
	public readonly contentDisposition: null | textPlain_.contentDisposition_.ContentDisposition;
	public readonly contentTransferEncoding:
		`7bit` | `8bit` | `base64` | `quoted-printable`;
	public readonly contentType: {
		readonly parameters: {
			readonly charset:
				`GB18030` | `ISO-8859-1` | `ISO-8859-2` | `US-ASCII` | `UTF-8` | null;
			readonly format: `flowed` | null;
			readonly name: null | string;
		};
		readonly value: `text/plain`;
	};
	public *iterateNodes(
		section: body_.section_.Section,
	): Generator<
		resultOfIteration_.ResultOfIteration<this, body_.section_.Section>,
		void,
		void
	> {
		const result: resultOfIteration_.ResultOfIteration<
			this,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<this, body_.section_.Section>(
			this,
			section,
		);
		yield result;
		return;
	}
	public readonly placement: typeof nonRoot_.placement_.placement =
		nonRoot_.placement_.placement;
	public readonly role: typeof textPlain_.role_.role = textPlain_.role_.role;
}
