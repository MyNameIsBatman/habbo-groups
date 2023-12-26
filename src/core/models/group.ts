export class Group
{
    private _id: string;
    private _name: string;
    private _description: string;
    private _badgeCode: string;

    public isSuspicious: boolean;
    public isSafe: boolean;

    public parse(data: any): Group
    {
        if(!data) return null;
        
        this._id = data.id;
        this._name = data.name;
        this._description = data.description;
        this._badgeCode = data.badgeCode;

        return this;
    }

    public get id(): string
    {
        return this._id;
    }

    public get name(): string
    {
        return this._name;
    }

    public get description(): string
    {
        return this._description;
    }

    public get badgeCode(): string
    {
        return this._badgeCode;
    }
}