var canvas = document.getElementById('pixelCanvas');
var ctx = canvas.getContext('2d');


canvas.width = 800;
canvas.height = 800;

var pixels = [
    [5, 5, 5, 5, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5],
    [5, 5, 5, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5],
    [5, 5, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5],
    [5, 4, 4, 1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1, 4, 4, 5],
    [4, 4, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1, 3, 3, 4, 4, 4],
    [4, 4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4, 4],
    [4, 4, 1, 1, 3, 3, 1, 1, 1, 1, 1, 3, 3, 1, 1, 4, 4],
    [4, 4, 1, 1, 3, 3, 1, 4, 4, 4, 1, 3, 3, 1, 1, 4, 4],
    [4, 4, 1, 1, 1, 1, 4, 4, 4, 4, 4, 1, 1, 1, 1, 4, 4],
    [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
    [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
    [1, 1, 1, 1, 3, 3, 4, 4, 4, 4, 4, 3, 3, 1, 1, 1, 1],
    [1, 1, 1, 1, 3, 4, 4, 4, 4, 4, 4, 4, 3, 1, 1, 1, 1],
    [1, 1, 6, 6, 6, 4, 4, 2, 2, 2, 4, 4, 3, 3, 1, 1, 1],
    [2, 2, 6, 6, 6, 4, 4, 2, 2, 2, 4, 4, 3, 3, 1, 1, 1],
    [2, 2, 6, 6, 6, 4, 4, 4, 4, 4, 4, 4, 3, 3, 1, 1, 1],
    [5, 5, 5, 5, 5, 5, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5]


]

//1 beige #f5c48d
//2 black #303234 
//3 brown #50452d
//4 yellow #feda5c
//5 dark blue #142e3f
//6 grey #656565
//7 dark yellow #b99000





size = 20;

function drawPixel(x, y) {
    ctx.beginPath();
    ctx.rect(x, y, size, size);
    switch (color) {
        case 1:
            ctx.fillStyle = '#f5c48d';
            break;
        case 2:
            ctx.fillStyle = '#303234';
            break;
        case 3:
            ctx.fillStyle = '#50452d';
            break;
        case 4:
            ctx.fillStyle = '#feda5c';
            break;
        case 5:
            ctx.fillStyle = '#142e3f';
            break;
        case 6:
            ctx.fillStyle = '#656565';
            break;
        case 7:
            ctx.fillStyle = '#b99000';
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