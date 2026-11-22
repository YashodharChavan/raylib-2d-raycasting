const r = require("raylib");
const g = require("./geometry");

function setup() {
    const world = {
        screen: {
            width: 500,
            height: 500,
        },
        origin: { x: 50, y: 50 },
    };

    world.obstacles = intializeObstacles();

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screen.width, world.screen.height, "RAYCASTING");
    r.SetTargetFPS(60);

    return world;
}

const intializeObstacles = function () {
    return [
        // Top-left
        { x: 100, y: 80, width: 80, height: 30 },
        { x: 220, y: 50, width: 30, height: 100 },

        // Top-right
        { x: 330, y: 100, width: 100, height: 40 },
        { x: 400, y: 180, width: 30, height: 100 },

        // Middle
        { x: 180, y: 200, width: 100, height: 30 },
        { x: 300, y: 230, width: 40, height: 100 },
        { x: 80, y: 280, width: 30, height: 100 },

        // Bottom
        { x: 160, y: 390, width: 120, height: 30 },
        { x: 350, y: 380, width: 80, height: 50 },

        // Small obstacles
        { x: 130, y: 150, width: 20, height: 20 },
        { x: 380, y: 300, width: 20, height: 20 },
        { x: 250, y: 320, width: 25, height: 25 },
    ];
};

function isRunning() {
    return !r.WindowShouldClose();
}

const isPointInsideObstacle = function (point, obstacle) {
    return (
        point.y >= obstacle.y &&
        point.y < obstacle.y + obstacle.height &&
        point.x >= obstacle.x &&
        point.x < obstacle.x + obstacle.width
    );
};

const isPointValid = function (screen, point, obstacles) {
    for (const obstacle of obstacles) {
        if (isPointInsideObstacle(point, obstacle)) return false;
    }

    return (
        point.x >= 0 &&
        point.y >= 0 &&
        point.x < screen.width &&
        point.y < screen.height
    );
};

const getRayEndpoints = function ({ screen, origin, obstacles }) {
    const endpoints = [];

    for (let degree = 0; degree < 360; degree++) {
        const endPoint = { ...origin };

        while (isPointValid(screen, endPoint, obstacles)) {
            endPoint.x = g.getXOnCircle(endPoint.x, 1, degree);
            endPoint.y = g.getYOnCircle(endPoint.y, 1, degree);
        }

        endpoints.push(endPoint);
    }

    return endpoints;
};

const drawObstacles = function ({ obstacles }) {
    for (const obstacle of obstacles) {
        r.DrawRectangleRec(obstacle, r.RED);
    }
};

const drawOrigin = function ({ origin }) {
    r.DrawCircleV(origin, 10, r.WHITE);
};

const visualizeEndpoints = function ({ origin, endpoints }) {
    for (let i =0; i<endpoints.length; i++) {
        const current = endpoints[i];
        const next = endpoints[(i+1) % endpoints.length]

        r.DrawTriangle(current, origin, next, r.WHITE);
        // r.DrawLineV(origin, endpoints[i], r.WHITE);
    }
};

function draw(world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    drawOrigin(world);
    drawObstacles(world);
    visualizeEndpoints(world);

    r.EndDrawing();
}

function update(world) {
    world.endpoints = getRayEndpoints(world);
    world.origin = {
        x: r.GetMouseX(),
        y: r.GetMouseY(),
    };
    // console.log(world);
}

function tearDown() {
    r.CloseWindow();
}

module.exports = {
    setup,
    isRunning,
    draw,
    update,
    tearDown,
};
