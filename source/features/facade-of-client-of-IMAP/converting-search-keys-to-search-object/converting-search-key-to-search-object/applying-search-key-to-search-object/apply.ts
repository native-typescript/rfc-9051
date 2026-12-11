import {searchProgram_} from "../../../search-program/module.ts";
import {convert} from "../convert.ts";
import type {SearchObject} from "imapflow";
export function apply(
	searchObject: SearchObject,
	searchKey: searchProgram_.searchKey_.supported_.Supported,
): void {
	switch (searchKey.type) {
		case searchProgram_.searchKey_.implementations_.all_.type_.type: {
			searchObject.all = true;
			return;
		}
		case searchProgram_.searchKey_.implementations_.answered_.type_.type: {
			searchObject.answered = true;
			return;
		}
		case searchProgram_.searchKey_.implementations_.bcc_.type_.type: {
			searchObject.bcc = searchKey.astring;
			return;
		}
		case searchProgram_.searchKey_.implementations_.before_.type_.type: {
			searchObject.before = searchKey.date;
			return;
		}
		case searchProgram_.searchKey_.implementations_.body_.type_.type: {
			searchObject.body = searchKey.astring;
			return;
		}
		case searchProgram_.searchKey_.implementations_.cc_.type_.type: {
			searchObject.cc = searchKey.astring;
			return;
		}
		case searchProgram_.searchKey_.implementations_.deleted_.type_.type: {
			searchObject.deleted = true;
			return;
		}
		case searchProgram_.searchKey_.implementations_.draft_.type_.type: {
			searchObject.draft = true;
			return;
		}
		case searchProgram_.searchKey_.implementations_.flagged_.type_.type: {
			searchObject.flagged = true;
			return;
		}
		case searchProgram_.searchKey_.implementations_.from_.type_.type: {
			searchObject.from = searchKey.astring;
			return;
		}
		case searchProgram_.searchKey_.implementations_.header_.type_.type: {
			searchObject.header = {[searchKey.headerFldName]: searchKey.astring};
			return;
		}
		case searchProgram_.searchKey_.implementations_.keyword_.type_.type: {
			searchObject.keyword = searchKey.flagKeyword;
			return;
		}
		case searchProgram_.searchKey_.implementations_.larger_.type_.type: {
			searchObject.larger = searchKey.number;
			return;
		}
		case searchProgram_.searchKey_.implementations_.not_.type_.type: {
			searchObject.not = convert(searchKey.searchKey);
			return;
		}
		case searchProgram_.searchKey_.implementations_.on_.type_.type: {
			searchObject.on = searchKey.date;
			return;
		}
		case searchProgram_.searchKey_.implementations_.or_.type_.type: {
			const searchObjectForSubKey1 = convert(
				searchKey.subSearchKey1,
			) satisfies SearchObject;
			const searchObjectForSubKey2 = convert(
				searchKey.subSearchKey2,
			) satisfies SearchObject;
			searchObject.or = [searchObjectForSubKey1, searchObjectForSubKey2];
			return;
		}
		case searchProgram_.searchKey_.implementations_.seen_.type_.type: {
			searchObject.seen = true;
			return;
		}
		case searchProgram_.searchKey_.implementations_.sentefore_.type_.type: {
			searchObject.sentBefore = searchKey.date;
			return;
		}
		case searchProgram_.searchKey_.implementations_.senton_.type_.type: {
			searchObject.sentOn = searchKey.date;
			return;
		}
		case searchProgram_.searchKey_.implementations_.sentsince_.type_.type: {
			searchObject.sentSince = searchKey.date;
			return;
		}
		case searchProgram_.searchKey_.implementations_.sequenceSet_.type_.type: {
			searchObject.seq = searchKey.sequenceSet.serialize();
			return;
		}
		case searchProgram_.searchKey_.implementations_.since_.type_.type: {
			searchObject.since = searchKey.date;
			return;
		}
		case searchProgram_.searchKey_.implementations_.smaller_.type_.type: {
			searchObject.smaller = searchKey.number;
			return;
		}
		case searchProgram_.searchKey_.implementations_.subject_.type_.type: {
			searchObject.subject = searchKey.astring;
			return;
		}
		case searchProgram_.searchKey_.implementations_.to_.type_.type: {
			searchObject.to = searchKey.astring;
			return;
		}
		case searchProgram_.searchKey_.implementations_.uid_.type_.type: {
			searchObject.uid = searchKey.sequenceSet.serialize();
			return;
		}
		case searchProgram_.searchKey_.implementations_.unanswered_.type_.type: {
			searchObject.answered = false;
			return;
		}
		case searchProgram_.searchKey_.implementations_.undeleted_.type_.type: {
			searchObject.deleted = false;
			return;
		}
		case searchProgram_.searchKey_.implementations_.undraft_.type_.type: {
			searchObject.draft = false;
			return;
		}
		case searchProgram_.searchKey_.implementations_.unflagged_.type_.type: {
			searchObject.flagged = false;
			return;
		}
		case searchProgram_.searchKey_.implementations_.unkeyword_.type_.type: {
			searchObject.unKeyword = searchKey.flagKeyword;
			return;
		}
		case searchProgram_.searchKey_.implementations_.unseen_.type_.type: {
			searchObject.seen = false;
			return;
		}
	}
}
