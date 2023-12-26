import { ServerService } from "core";

export function GetServerService(): ServerService
{
    return ServerService.getInstance();
}