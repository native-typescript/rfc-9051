import type {searchProgram_} from "../search-program/module.ts";
import {convertingSearchKeyToSearchObject_} from "./converting-search-key-to-search-object/module.ts";
import type {SearchObject} from "imapflow";
export function convert(
	searchKeys: searchProgram_.searchKeys_.supported_.Supported,
): SearchObject {
	const searchObject: SearchObject = {};
	for (const searchKey of searchKeys) {
		convertingSearchKeyToSearchObject_.applyingSearchKeyToSearchObject_.apply(
			searchObject,
			searchKey,
		);
		continue;
	}
	return searchObject;
}
