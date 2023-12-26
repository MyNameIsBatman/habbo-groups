export class User
{
    private _id: string;
    private _username: string;
    private _motto: string;

    public parse(data: any): User
    {
        if(!data) return null;
        
        this._id = data.uniqueId;
        this._username = data.name;
        this._motto = data.motto;

        return this;
    }

    public get id(): string
    {
        return this._id;
    }

    public get username(): string
    {
        return this._username;
    }

    public get motto(): string
    {
        return this._motto;
    }
}