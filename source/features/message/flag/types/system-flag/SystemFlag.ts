/**
 * https://datatracker.ietf.org/doc/html/rfc9051#section-2.3.2-2
 */
export type SystemFlag =
	`\\${`Answered` | `Deleted` | `Draft` | `Flagged` | `Recent` | `Seen`}`;
