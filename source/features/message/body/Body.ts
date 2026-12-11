import type {rfc5322_} from "@native-typescript/rfc-5322";
export type Body = null | rfc5322_.message_.Message | Uint8Array<ArrayBuffer>;
