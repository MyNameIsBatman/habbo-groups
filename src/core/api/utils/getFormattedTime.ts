export function GetFormattedTime(timestamp: number): string
{
    let d = new Date(timestamp * 1000);
    let year = d.getFullYear();
    let month = ('0' + (d.getMonth() + 1)).slice(-2);
    let day = ('0' + d.getDate()).slice(-2);
    let hour = ('0' + d.getHours()).slice(-2);
    let minute = ('0' + d.getMinutes()).slice(-2);

    return `${day}/${month}/${year} às ${hour}:${minute}BR`;
}