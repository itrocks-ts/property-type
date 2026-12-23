export declare class GetterFirst
{

	get amount(): number
	set amount(value: number | string)

}

export declare class SetterFirst
{

	set amount(value: number | string)
	get amount(): number

}

export declare class SingleAccessors
{

	get readable(): number
	set writable(value: number | string)

}

export declare class LaterSetter
{

	set amount(value: string)

}
