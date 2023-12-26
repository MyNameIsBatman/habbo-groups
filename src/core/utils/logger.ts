import type { ILogger } from "./ilogger";

export class Logger implements ILogger
{
    private static LAST_TIMESTAMP: number = Date.now();
    private static DEBUG = true;

    private _name: string;
    private _description: string | number;

    constructor(name: string, description: string | number = null)
    {
        this._name          = name;
        this._description   = description;
    }

    public log(message: string, ...data: any[]): void
    {
        this.printMessage(message, 'log', ...data);
    }

    public error(message: string, ...data: any[]): void
    {
        this.printMessage(message, 'error', ...data);
    }

    public warn(message: string, ...data: any[]): void
    {
        this.printMessage(message, 'warn', ...data);
    }

    public printMessage(message: string, modus: string, ...data: any[]): void
    {
        Logger.log(message, this._name, modus, data);
    }

    public static log(message: string, name: string, modus: string = null, ...data: any[]): void
    {
        if(!this.DEBUG) return;

        const logString = `${ new Date().toUTCString() } [${ name }] ${ message } ${ this.getTimestamp() }`;

        switch(modus)
        {
            case 'error':
                console.error(logString, ...data);
                break;
            case 'warn':
                console.warn(logString, ...data);
                break;
            case 'log':
            default:
                console.log(logString, ...data);
                break;
        }
    }

    public static getTimestamp(): string
    {
        const now = Date.now();

        const result = ` +${ now - Logger.LAST_TIMESTAMP || 0 }ms`;

        this.LAST_TIMESTAMP = now;

        return result;
    }

    public get description(): string | number
    {
        return this._description;
    }

    public set description(description: string | number)
    {
        this._description = description;
    }
}