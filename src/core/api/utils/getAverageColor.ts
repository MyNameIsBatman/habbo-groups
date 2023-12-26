export function GetAverageColor(event)
{
    event.target.crossOrigin = "Anonymous";
        
    const canvas = document.createElement('canvas');
    const context = canvas.getContext && canvas.getContext('2d');

    if (!context) return null;

    const height = canvas.height = event.target.naturalHeight || event.target.offsetHeight || event.target.height;
    const width = canvas.width = event.target.naturalWidth || event.target.offsetWidth || event.target.width;

    context.drawImage(event.target, 0, 0);

    let data;

    try {
        data = context.getImageData(0, 0, width, height);
    } catch(e) {
        return null;
    }

    const length = data.data.length;

    let count = 0;
    let i = -4;
    let rgb = {r:0,g:0,b:0};

    while ( (i += 5 * 4) < length ) {
        ++count;
        rgb.r += data.data[i];
        rgb.g += data.data[i+1];
        rgb.b += data.data[i+2];
    }

    rgb.r = ~~(rgb.r/count);
    rgb.g = ~~(rgb.g/count);
    rgb.b = ~~(rgb.b/count);

    return rgb;
}