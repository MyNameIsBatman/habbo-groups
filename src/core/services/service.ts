import type { ILogger } from "../utils/ilogger";
import { Logger } from "../utils/logger";


export class Service
{
    private _logger: ILogger;

    constructor()
    {
        this._logger = new Logger(this.constructor.name);
    }

    protected get logger(): ILogger
    {
        return this._logger;
    }
}