// var for moon svg to move and background to change color
const moon = document.getElementById("moon");
const background = document.getElementById("background")

// var to reset the scene
const startingMoonX = moon.getAttribute("cx");

// var to check if moon is being dragged
let isDragging = false;

// dragging when moon in clicked
moon.addEventListener("pointerdown", function(event) {
    isDragging = true;
    moon.setPointerCapture(event.pointerId);
});

// moving the moon horizonatally
moon.addEventListener("pointermove", function(event) {

    if (isDragging) {
        // getting SVG coordinates
        const svg = moon.ownerSVGElement;
        const point = svg.createSVGPoint();

        point.x = event.clientX;
        point.y = event.clientY;

        const position = point.matrixTransform(
            svg.getScreenCTM().inverse()
        );

        // horizontal
        let newX = position.x;

        newX = Math.max(90, Math.min(910, newX));
        
        moon.setAttribute("cx", newX);

        // seeing how close the moon is to the sun for eclipse
        let darkness = 1 - Math.abs(newX - 500) / 400;

        // establishing darkness percent (0-1)
        darkness = Math.max(0, Math.min(1, darkness));


        // fading the background color using RGB values
        // note to self: starting sky = 113, 131, 148 and totality = 48, 52, 59
        let red = Math.round(113 + (48 - 113) * darkness);
        let green = Math.round(131 + (52 - 131) * darkness);
        let blue = Math.round(148 + (59 - 148) * darkness);

        // new sky color yay
        background.setAttribute("fill", `rgb(${red}, ${green}, ${blue})`);

    }
});

// stop the dragging
moon.addEventListener("pointerup", function() {
    isDragging = false;
});

// Reseting the scene w the button
function reset() {
    isDragging = false;
    moon.setAttribute("cx", startingMoonX);
    background.setAttribute("fill", "#718394");
}
