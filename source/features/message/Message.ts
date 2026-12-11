import type {body_} from "./body/module.ts";
import type {bodystructure_} from "./bodystructure/module.ts";
import type {envelope_} from "./envelope/module.ts";
import type {flags_} from "./flags/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc9051
 */
export class Message<BodyToUse extends body_.Body> {
	public constructor(
		/**
		 * https://datatracker.ietf.org/doc/html/rfc9051#name-message-texts
		 * https://datatracker.ietf.org/doc/html/rfc5322
		 */
		body: BodyToUse,
		/**
		 * https://datatracker.ietf.org/doc/html/rfc9051#section-7.5.2-4.9
		 */
		bodystructure: bodystructure_.Bodystructure | null,
		/**
		 * https://datatracker.ietf.org/doc/html/rfc9051#section-7.5.2-4.41
		 */
		envelope: envelope_.Envelope,
		/**
		 * https://datatracker.ietf.org/doc/html/rfc9051#section-7.5.2-4.43
		 */
		flags: flags_.Flags,
		/**
		 * https://datatracker.ietf.org/doc/html/rfc9051#section-7.5.2-4.45
		 */
		internaldate: Date,
		/**
		 * https://datatracker.ietf.org/doc/html/rfc9051#section-7.5.2-4.49
		 */
		uid: number,
	) {
		this.body = body;
		this.bodystructure = bodystructure;
		this.envelope = envelope;
		this.flags = flags;
		this.internaldate = internaldate;
		this.uid = uid;
	}
	/**
	 * https://datatracker.ietf.org/doc/html/rfc9051#name-message-texts
	 * https://datatracker.ietf.org/doc/html/rfc5322
	 */
	public readonly body: BodyToUse;
	/**
	 * https://datatracker.ietf.org/doc/html/rfc9051#section-7.5.2-4.9
	 */
	public readonly bodystructure: bodystructure_.Bodystructure | null;
	/**
	 * https://datatracker.ietf.org/doc/html/rfc9051#section-7.5.2-4.41
	 */
	public readonly envelope: envelope_.Envelope;
	/**
	 * https://datatracker.ietf.org/doc/html/rfc9051#section-7.5.2-4.43
	 */
	public readonly flags: flags_.Flags;
	/**
	 * https://datatracker.ietf.org/doc/html/rfc9051#section-7.5.2-4.45
	 */
	public readonly internaldate: Date;
	/**
	 * https://datatracker.ietf.org/doc/html/rfc9051#section-7.5.2-4.49
	 */
	public readonly uid: number;
}
