export function GetCurrentTime(): number
{
    return Math.floor((new Date()).getTime() / 1000);
}