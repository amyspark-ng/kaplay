kaplay();

const bean = add([
    rect(100, 100),
    area(),
    color(),
    health(100, 100),
]);

// update() - should be paused
bean.onUpdate(() => {
    debug.log("update");
});

// on() - should be paused
const ev = bean.onHover(() => {
    bean.color = RED;
    debug.log("hover");
});

bean.onHoverEnd(() => {
    bean.color = WHITE;
    debug.log("hoverend");
});

// draw() - shouldn't be paused
bean.onDraw(() => {
    drawRect({
        width: 300,
        height: 500,
        color: GREEN,
        pos: vec2(100),
    });
});

// input - should be paused
bean.onKeyPress("space", () => {
    debug.log("inputtt");
});

// shouldn't run because bean.paused is true
bean.on("e", () => {
    debug.log("e");
});

bean.onHurt(() => {
    debug.log("ouch");
});

// pauses it
bean.paused = true;

bean.trigger("e");
bean.hp -= 10;

// check that on() are paused
onDraw(() => {
    drawText({
        // should be true
        text: ev.paused.toString(),
        pos: center(),
        color: BLACK,
    });
});
