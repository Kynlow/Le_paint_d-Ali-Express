const $color = document.querySelector("#color");
const $menu = document.querySelector("#menu");
const $number = document.querySelector("#number");
const $dialog = document.querySelector("dialog");
const $canvas = document.querySelector("canvas");
const ctx = $canvas.getContext("2d");

let isPainting = false;
let isCoched = false;
let currentColor = "#ffffff";
let currentSize = 4;

$menu.addEventListener("click", () => {
	if (isCoched == false) {
		$dialog.show();
		$menu.textContent = "Close";
		isCoched = true;
	} else {
		$dialog.close();
		$menu.textContent = "Menu";
		isCoched = false;
	}
});

function isDrawing(e) {
	isPainting = true;
	drawing(e);
}
function isnotDrawing() {
	isPainting = false;
	ctx.beginPath();
}
function drawing(e) {
	if (isPainting != true) {
		return;
	}

	const rect = $canvas.getBoundingClientRect();
	const x = e.clientX - rect.left;
	const y = e.clientY - rect.top;

	ctx.arc(x, y, currentSize, 0, Math.PI * 2); 
	ctx.fillStyle = currentColor; 
    ctx.strokeStyle = currentColor
	ctx.fill();
	ctx.filter = "none";
	ctx.lineTo(x, y);
	ctx.stroke();
	ctx.beginPath();
	ctx.moveTo(x, y);
}
$canvas.width = $canvas.offsetWidth;
$canvas.height = $canvas.offsetHeight;

$color.addEventListener("input", (e) => {
	currentColor = e.target.value;
});
$number.addEventListener("input", (e) => {
	currentSize = e.target.value;
});

$canvas.addEventListener("mousedown", (e) => {
	isDrawing(e);
});
$canvas.addEventListener("mouseup", () => {
	isnotDrawing();
});
$canvas.addEventListener("mousemove", (e) => {
	drawing(e);
});
