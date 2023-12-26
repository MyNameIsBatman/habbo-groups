export interface ILogger
{
    log(message: string, ...data: any[]): void;
    error(message: string, ...data: any[]): void;
    warn(message: string, ...data: any[]): void;
    description: string | number;
}