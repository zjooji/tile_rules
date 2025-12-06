import { Subgrid } from "../grid/Subgrid";
import { MatchIterator } from "../grid/utils";
import { ResultType } from "../layout/CellRuleCanvas";


export type MatchEvaluator = {
    matchIterator: MatchIterator,
    resultType: ResultType,
    searchSubgrid: Subgrid
}