import { Subgrid } from "../grid/Subgrid";

export class Rule {
    constructor(
        public before: Subgrid,
        public after: Subgrid
    )
    {}
}
