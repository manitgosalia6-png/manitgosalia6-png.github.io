var canvas = document.getElementById('pixelCanvas');
var ctx = canvas.getContext('2d');


canvas.width = 800;
canvas.height = 800;

var pixels = [
    [0, 1, 3, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0],
    [0, 3, 2, 3, 3, 3, 3, 3, 3, 2, 3, 0, 0, 0, 0, 0, 0],
    [0, 3, 2, 2, 3, 1, 1, 1, 2, 2, 3, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 3, 1, 1, 1, 1, 3, 3, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]


]

//2 lightgreen
//0 lightblue
//1 dark green
//3 black





size = 20;

function drawPixel(x, y) {
    ctx.beginPath();
    ctx.rect(x, y, size, size);
    switch (color) {
        case 1:
            ctx.fillStyle = 'green';
            break;
        case 2:
            ctx.fillStyle = 'green';
            break;
        case 3:
            ctx.fillStyle = 'green';
            break;

    }
    ctx.fill();
    ctx.closePath();
}

for (var x = 0; x < pixels.length; x++) {
    for (var y = 0; y < pixels[0].length; y++) {
        if (pixels[y][x] >= 1) {
            drawPixel(y * size, x * size, pixels[y][x]);
        }

    }
        
        

}