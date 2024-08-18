
export interface IJsonSerializable {
    toJson(): {className: string, state: any};
}