import * as Matter from 'matter-js';

import { BUMPER_BOUNCE, COLOR, PATHS } from './parameters';
let world: Matter.World;

export function createStaticBodies(
    worldBody: Matter.World
): [mcDPoint1: Matter.Body, mcDPoint2: Matter.Body, restartElement: Matter.Body] {
    world = worldBody;
    const mcDPoint1 = createMcDPoint(230, 75);
    const mcDPoint2 = createMcDPoint(545, 80);
    const restartElement = restartGame(700, 50);
    Matter.World.add(world, [
        createBoundary(417, -50, 830, 120),
        createBoundary(417, 1380, 830, 380),
        createBoundary(-50, 670, 120, 1334),
        createBoundary(880, 650, 280, 1334),

        createPath(370, 120, PATHS.DOME),

        createPoint(110, 540),
        createPoint(90, 485, 20),
        createPoint(65, 420, 30),
        createPoint(50, 355, 40),
        createPoint(45, 290, 50),
        createPoint(130, 920, 100),
        createPoint(550, 920, 100),

        createPointBig(368, 190),

        mcDPoint1,
        mcDPoint2,
        createWall(657, 870, 10, 933.33),

        createPath(20, 550, PATHS.DROP_LEFT),
        createPath(630, 525, PATHS.DROP_RIGHT),

        createWall(153, 540, 10, 370, -0.36),
        createArc(135, 205, PATHS.ARC_LEFT),

        createArc(604, 195, PATHS.ARC_RIGHT),

        createWall(83, 930, 30, 170),
        createWall(590, 930, 30, 170),

        createWall(130, 1040, 35, 120, -0.96),
        createWall(550, 1040, 35, 120, 0.96),

        createPath(80, 1170, PATHS.APRON_LEFT),
        createPath(590, 1170, PATHS.APRON_RIGHT),

        createEndHole(597, 665),

        resetGame(375, 150),
        restartElement,

        createDisactivePoint(610, 70, -0.8),
        createDisactivePoint(140, 70, 0.8)
    ]);
    return [mcDPoint1, mcDPoint2, restartElement];
}

function createBoundary(x: number, y: number, width: number, height: number): Matter.Body {
    return Matter.Bodies.rectangle(x, y, width, height, {
        isStatic: true,
        render: {
            visible: false
        }
    });
}
function createDisactivePoint(x: number, width: number, angle: number): Matter.Body {
    return Matter.Bodies.rectangle(x, 130, width, 1, {
        label: 'deactivatePoints_McD',
        isStatic: true,
        isSensor: true,
        angle: angle,
        render: {
            visible: false
        }
    });
}

function createWall(x: number, y: number, width: number, height: number, angle: number = 0): Matter.Body {
    return Matter.Bodies.rectangle(x, y, width, height, {
        angle: angle,
        isStatic: true,
        chamfer: { radius: 10 },
        render: {
            visible: false
        }
    });
}

function createPath(x: number, y: number, path: string): Matter.Body {
    const vertices = Matter.Vertices.fromPath(path, Matter.Body.create({}));
    return Matter.Bodies.fromVertices(x, y, [vertices], {
        isStatic: true,
        render: {
            fillStyle: COLOR.OUTER,

            strokeStyle: COLOR.OUTER,
            visible: false,
            lineWidth: 1
        }
    });
}

function createArc(x: number, y: number, path: string): Matter.Body {
    const vertices = Matter.Vertices.fromPath(path, Matter.Body.create({}));
    return Matter.Bodies.fromVertices(x, y, [vertices], {
        isStatic: true,
        render: {
            visible: false,
            strokeStyle: COLOR.OUTER,
            lineWidth: 1
        }
    });
}

function createPointBig(x: number, y: number): Matter.Body {
    const bumper = Matter.Bodies.circle(x, y, 60, {
        label: `points_20_big`,
        isStatic: true,
        render: {
            sprite: {
                texture: `https://i.loopme.me/html/Pinball/assets/Images/points_20_Big.png`,
                xScale: 1,
                yScale: 1
            }
        }
    });
    bumper.restitution = BUMPER_BOUNCE;

    return bumper;
}

function createPoint(x: number, y: number, number: number = 10): Matter.Body {
    const point = Matter.Bodies.circle(x, y, 25, {
        label: `points_${number}`,
        isSensor: true,
        isStatic: true,
        render: {
            sprite: {
                texture: `https://i.loopme.me/html/Pinball/assets/Images/points_${number}.png`,
                xScale: 1,
                yScale: 1
            }
        }
    });

    return point;
}

function createMcDPoint(x: number, y: number): Matter.Body {
    const bumper = Matter.Bodies.circle(x, y, 35, {
        label: 'points_McD',
        isSensor: true,
        isStatic: true,
        render: {
            fillStyle: '#c92a2a',
            strokeStyle: '#ff6b6b',
            lineWidth: 2
        }
    });
    bumper.restitution = BUMPER_BOUNCE;
    return bumper;
}

function createEndHole(x: number, y: number): Matter.Body {
    return Matter.Bodies.circle(x, y, 25, {
        label: 'reset',
        isStatic: true,
        render: {
            sprite: {
                texture: `https://i.loopme.me/html/Pinball/assets/Images/hole.png`,
                xScale: 1,
                yScale: 1
            }
        }
    });
}

function resetGame(x: number, width: number): Matter.Body {
    return Matter.Bodies.rectangle(x, 1190, width, 2, {
        label: 'reset',
        isStatic: true,
        render: {
            visible: false
        }
    });
}

function restartGame(x: number, width: number): Matter.Body {
    return Matter.Bodies.rectangle(x, 1037, width, 2, {
        label: 'restart',
        isStatic: true,
        render: {
            visible: false
        }
    });
}
type Paddle = {
    paddle?: Matter.Body;
    brick?: Matter.Body;
    comp?: Matter.Body;
    image?: Matter.Body;
    hinge?: Matter.Body;
    con?: Matter.Constraint;
};

export function createLeftPaddle(paddleGroup: number): void {
    const paddleLeft: Paddle = {};
    paddleLeft.paddle = Matter.Bodies.trapezoid(300, 1007, 30, 120, 0.35, {
        label: 'paddleLeft',
        angle: 1.57,
        chamfer: {},
        render: {
            fillStyle: COLOR.PADDLE
        }
    });

    paddleLeft.brick = Matter.Bodies.rectangle(305, 1008, 30, 120, {
        angle: 1.62,
        chamfer: {},
        render: {
            visible: false
        }
    });
    paddleLeft.comp = Matter.Body.create({
        label: 'paddleLeftComp',
        parts: [paddleLeft.paddle, paddleLeft.brick]
    });
    paddleLeft.hinge = Matter.Bodies.circle(200, 1085, 8, {
        isStatic: true,
        render: {
            sprite: {
                texture: 'https://i.loopme.me/html/Pinball/assets/Images/bolt.png',
                xScale: 0.95,
                yScale: 0.95
            }
        }
    });
    Object.values(paddleLeft).forEach((piece: Matter.Body | Matter.Constraint): void => {
        if (!piece.hasOwnProperty('collisionFilter')) {
            return;
        }
        // @ts-ignore
        piece.collisionFilter.group = paddleGroup;
    });
    paddleLeft.con = Matter.Constraint.create({
        bodyA: paddleLeft.comp,
        pointA: { x: -40, y: 0 },
        bodyB: paddleLeft.hinge,
        length: 0,
        stiffness: 0
    });
    Matter.World.add(world, [paddleLeft.comp, paddleLeft.hinge, paddleLeft.con]);
    Matter.Body.rotate(paddleLeft.comp, 0.57);
}

export function createRightPaddle(paddleGroup: number): void {
    const paddleRight: Paddle = {};
    paddleRight.paddle = Matter.Bodies.trapezoid(458, 1007, 30, 120, 0.33, {
        label: 'paddleRight',
        angle: -1.57,
        chamfer: {},
        render: {
            fillStyle: COLOR.PADDLE
        }
    });
    paddleRight.brick = Matter.Bodies.rectangle(463, 1005, 30, 120, {
        angle: -1.62,
        chamfer: {},
        render: {
            visible: false
        }
    });
    paddleRight.comp = Matter.Body.create({
        label: 'paddleRightComp',
        parts: [paddleRight.paddle, paddleRight.brick]
    });
    paddleRight.hinge = Matter.Bodies.circle(480, 1085, 8, {
        isStatic: true,
        render: {
            sprite: {
                texture: 'https://i.loopme.me/html/Pinball/assets/Images/bolt.png',
                xScale: 0.95,
                yScale: 0.95
            }
        }
    });
    Object.values(paddleRight).forEach((piece: Matter.Body | Matter.Constraint) => {
        if (!piece.hasOwnProperty('collisionFilter')) {
            return;
        }
        //@ts-ignore
        piece.collisionFilter.group = paddleGroup;
    });
    paddleRight.con = Matter.Constraint.create({
        bodyA: paddleRight.comp,
        pointA: { x: 40, y: 0 },
        bodyB: paddleRight.hinge,
        length: 0,
        stiffness: 0
    });
    Matter.World.add(world, [paddleRight.comp, paddleRight.hinge, paddleRight.con]);
    Matter.Body.rotate(paddleRight.comp, -0.57);
}
