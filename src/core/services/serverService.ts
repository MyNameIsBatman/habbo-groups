import { User } from 'core/models/user';
import { Group } from './../models/group';
import { Service } from './service';

export class ServerService extends Service
{
    private static _instance: ServerService;
    private static BASE_PATH = 'https://www.habbo.com.br/api/public/users';

    constructor()
    {
        super();
        ServerService._instance = this;
    }

    public static getInstance(): ServerService
    {
        if(!ServerService._instance) ServerService._instance = new ServerService();

        return ServerService._instance;
    }

    public getUserByName(username: string, callback: Function): void
    {
        this.get(`?name=${username}`, callback, User);
    }

    public getGroupsByUID(uid: string, callback: Function): void
    {
        this.get(`/${uid}/groups`, callback, Group);
    }

    // eslint-disable-next-line @typescript-eslint/ban-types
    public get(path: string, callback: Function, responseModel?: any): void
    {
        return this.request('GET', path, {}, callback, responseModel);
    }

    // eslint-disable-next-line @typescript-eslint/ban-types
    private request(method: string, path: string, data: any, callback: Function, responseModel?: any): void
    {
        const headers = {
            'Content-Type': 'application/json; charset=UTF-8'
        };

        try
        {
            fetch(`${ServerService.BASE_PATH}/${path}`, {
                method,
                headers,
                body: method === 'GET' ? null : JSON.stringify(data)
            })
            .then((response) =>
            {
                response.json().then(result =>
                {
                    this.logger.log(`${ServerService.BASE_PATH}/${path}`, result);
                    let data = result;

                    if(responseModel)
                    {
                        if(Array.isArray(result))
                        {
                            data = [];
                            result.forEach((row) => data.push((new responseModel).parse(row)));
                        } else {
                            data = (new responseModel).parse(result);
                        }
                    }

                    callback(data);
                })
                .catch((reason) =>
                {
                    this.logger.error(`Result Parsing Failed: [${path}]`, reason, data, response);
                    callback(null);
                });
            })
            .catch((reason) =>
            {
                this.logger.error(`Request Failed: [${path}]`, reason, data);
                callback(null);
            });
        }
        catch(reason)
        {
            this.logger.error(`Request Failed: [${path}]`, reason, data);
            callback(null);
        }
    }
}