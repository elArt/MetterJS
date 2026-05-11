import * as Matter from 'matter-js';
import decomp from 'poly-decomp';
import MatterAttractors from 'matter-attractors';
import './styles/game.scss';
import { GRAVITY, MAX_VELOCITY, PADDLE_PULL_UP, PADDLE_PULL_DOWN, WIREFRAMES } from './parameters';
import { createLeftPaddle, createRightPaddle, createStaticBodies } from './elements';

Matter.use(MatterAttractors);
Matter.Common.setDecomp(decomp);

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const currentScoreElement = document.querySelector('.currentScore span');
const highScoreElement = document.querySelector('.highScore span');

let currentScore: number, highScore: number;
let engine: Matter.Engine,
    world: Matter.World,
    render: Matter.Render,
    pinball: Matter.Body,
    mcDPoint1: Matter.Body,
    mcDPoint2: Matter.Body,
    stopperGroup: number;
let leftUpStopper, leftDownStopper, isLeftPaddleUp: boolean;
let rightUpStopper, rightDownStopper, isRightPaddleUp: boolean;
let restartElement: Matter.Body;

const paddleGroup = Matter.Body.nextGroup(true);
const isTouch = navigator.maxTouchPoints > 0 || 'ontouchstart' in window;

export const loadGame = (): void => {
    init();
    [mcDPoint1, mcDPoint2, restartElement] = createStaticBodies(world);
    createStoppers();
    createLeftPaddle(paddleGroup);
    createRightPaddle(paddleGroup);
    createPinball();
    createEvents();
    void movePaddleForInstruction();
};

function init(): void {
    engine = Matter.Engine.create();
    world = engine.world;
    world.bounds = {
        min: { x: 0, y: 0 },
        max: { x: 750, y: 1334 }
    };
    engine.gravity.y = GRAVITY;

    render = Matter.Render.create({
        element: document.querySelector('.container') as HTMLElement,
        engine: engine,
        options: {
            width: world.bounds.max.x,
            height: world.bounds.max.y,
            wireframes: WIREFRAMES,
            background: ''
        }
    });
    Matter.Render.run(render);

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);
    stopperGroup = Matter.Body.nextGroup(true);
    currentScore = 0;
    highScore = 0;
    isLeftPaddleUp = false;
    isRightPaddleUp = false;
}

const DELAY_RIGHT_UP = 2800;
const DELAY_RIGHT_DOWN = 200;
const DELAY_LEFT_UP = 300;
const DELAY_LEFT_DOWN = 200;

async function movePaddleForInstruction(): Promise<void> {
    await delay(DELAY_RIGHT_UP);
    isRightPaddleUp = true;

    await delay(DELAY_RIGHT_DOWN);
    isRightPaddleUp = false;

    await delay(DELAY_LEFT_UP);
    isLeftPaddleUp = true;

    await delay(DELAY_LEFT_DOWN);
    isLeftPaddleUp = false;
}

function createStoppers(): void {
    leftUpStopper = createStopper(210, 990, 'left', 'up');
    leftDownStopper = createStopper(260, 1160, 'left', 'down');
    rightUpStopper = createStopper(470, 990, 'right', 'up');
    rightDownStopper = createStopper(420, 1165, 'right', 'down');
    Matter.World.add(world, [leftUpStopper, leftDownStopper, rightUpStopper, rightDownStopper]);
}

function createPinball(): void {
    pinball = Matter.Bodies.circle(0, 0, 20, {
        label: 'pinball',
        collisionFilter: {
            group: stopperGroup
        },
        render: {
            sprite: {
                texture: 'https://i.loopme.me/html/Pinball/assets/Images/ball.png',
                xScale: 0.95,
                yScale: 0.95
            }
        }
    });
    Matter.World.add(world, pinball);
    launchPinball();
}

function showEndPage(): void {
    Matter.Body.set(pinball, 'render', { ...pinball.render, visible: false });
    document.querySelector('.content')?.classList.add('endAnim');
}

function swithToActiveMcD(): void {
    mcDPoint1.isSensor = false;
    mcDPoint1.label = 'points_McD_active';
    mcDPoint1.render.fillStyle = '#ff1a1a';
    mcDPoint1.render.strokeStyle = '#ff6b6b';
    mcDPoint2.isSensor = false;
    mcDPoint2.label = 'points_McD_active';
    mcDPoint2.render.fillStyle = '#ff1a1a';
    mcDPoint2.render.strokeStyle = '#ff6b6b';
}
function swithToDisactiveMcD(): void {
    mcDPoint1.isSensor = true;
    mcDPoint1.label = 'points_McD';
    mcDPoint1.render.fillStyle = '#c92a2a';
    mcDPoint1.render.strokeStyle = '#ff6b6b';
    mcDPoint2.isSensor = true;
    mcDPoint2.label = 'points_McD';
    mcDPoint2.render.fillStyle = '#c92a2a';
    mcDPoint2.render.strokeStyle = '#ff6b6b';
}

type CollisionPair = {
    bodyA: Matter.Body;
    bodyB: Matter.Body;
};

type MatterCollisionEvent = {
    pairs: CollisionPair[];
};

function checkCorrectMatch(pair: CollisionPair): void {
    switch (pair.bodyA.label) {
        case 'reset':
            showEndPage();
            break;
        case 'restart':
            restartPinball();
            break;
        case 'points_10':
            pingPoint(pair.bodyA);
            break;
        case 'points_20':
            pingPoint(pair.bodyA);
            break;
        case 'points_30':
            pingPoint(pair.bodyA);
            break;
        case 'points_40':
            pingPoint(pair.bodyA);
            break;
        case 'points_50':
            pingPoint(pair.bodyA);
            break;
        case 'points_100':
            pingPoint(pair.bodyA);
            break;
        case 'points_20_big':
            pingMcDPoint(pair.bodyA);
            break;
        case 'points_McD':
            swithToActiveMcD();
            break;
        case 'points_McD_active':
            pingMcDPoint(pair.bodyA);
            break;
        case 'deactivatePoints_McD':
            swithToDisactiveMcD();
            break;
    }
}

function createEvents(): void {
    Matter.Events.on(engine, 'collisionStart', function (event: MatterCollisionEvent) {
        const pairs = event.pairs;
        pairs
            .filter((pairEl) => pairEl.bodyB.label === 'pinball')
            .forEach((pair) => {
                checkCorrectMatch(pair);
            });
    });

    Matter.Events.on(engine, 'beforeUpdate', function () {
        Matter.Body.setVelocity(pinball, {
            x: Math.max(Math.min(pinball.velocity.x, MAX_VELOCITY), -MAX_VELOCITY),
            y: Math.max(Math.min(pinball.velocity.y, MAX_VELOCITY), -MAX_VELOCITY)
        });
    });

    Matter.World.add(
        world,
        Matter.MouseConstraint.create(engine, {
            mouse: Matter.Mouse.create(render.canvas),
            constraint: {
                stiffness: 0.2,
                render: {
                    visible: false
                }
            }
        })
    );
    document.querySelector('.leftTrigger')?.addEventListener('touchstart', function () {
        isLeftPaddleUp = true;
    });
    document.querySelector('.leftTrigger')?.addEventListener('touchend', function () {
        isLeftPaddleUp = false;
    });
    document.querySelector('.rightTrigger')?.addEventListener('touchstart', function () {
        isRightPaddleUp = true;
    });
    document.querySelector('.rightTrigger')?.addEventListener('touchend', function () {
        isRightPaddleUp = false;
    });
}

let startingForceTime: number;
let finishForceTimer: number;
let intervalLoweringBall: number;
let defaulBallPosition: number;

function calculateBallPosition(): void {
    const currentY = restartElement.position.y;
    if (currentY > 1065) {
        finishMeasuring();
        return;
    }
    const newY = currentY + 1;
    Matter.Body.set(restartElement, 'position', { x: restartElement.position.x, y: newY });
}
function startMeasuring(): void {
    const fallingBallInterval = 80;
    defaulBallPosition = restartElement.position.y;
    startingForceTime = new Date().getTime();
    intervalLoweringBall = window.setInterval(calculateBallPosition, fallingBallInterval);
    document.querySelector('.launchingDevice')?.classList.add('launchingDeviceActive');
}

function finishMeasuring(): void {
    clearInterval(intervalLoweringBall);
    Matter.Body.set(restartElement, 'position', { x: restartElement.position.x, y: defaulBallPosition });
    document.querySelector('.launchingDevice')?.classList.remove('launchingDeviceActive');
    finishForceTimer = new Date().getTime();
    let force = (finishForceTimer - startingForceTime) / 20;
    force = force > 50 ? 50 : force;
    setImpactForce(force);
}
function setImpactForce(force: number): void {
    Matter.Body.setVelocity(pinball, { x: 0, y: -force });
    Matter.Body.setAngularVelocity(pinball, 0);
    const btn = document.querySelector('.startButton');
    if (isTouch) {
        btn?.removeEventListener('touchstart', startMeasuring);
        btn?.removeEventListener('touchend', finishMeasuring);
    } else {
        btn?.removeEventListener('mousedown', startMeasuring);
        btn?.removeEventListener('mouseup', finishMeasuring);
    }
}

function launchPinball(): void {
    updateScore(0);
    Matter.Body.setPosition(pinball, { x: 710, y: 900 });
}
function restartPinball(): void {
    const btn = document.querySelector('.startButton');
    if (isTouch) {
        btn?.addEventListener('touchstart', startMeasuring);
        btn?.addEventListener('touchend', finishMeasuring);
    } else {
        btn?.addEventListener('mousedown', startMeasuring);
        btn?.addEventListener('mouseup', finishMeasuring);
    }
}

function pingPoint(point: Matter.Body): void {
    point.render.sprite!.texture = `https://i.loopme.me/html/Pinball/assets/Images/${point.label}_lightup.png`;
    setTimeout(function () {
        point.render.sprite!.texture = `https://i.loopme.me/html/Pinball/assets/Images/${point.label}.png`;
    }, 200);
}

function pingMcDPoint(bumper: Matter.Body): void {
    updateScore(currentScore + 10);

    const originalFill = bumper.render.fillStyle;
    bumper.render.fillStyle = '#ff6b6b';
    setTimeout(function () {
        bumper.render.fillStyle = originalFill;
    }, 100);
}

function updateScore(newCurrentScore: number): void {
    if (currentScoreElement && highScoreElement) {
        currentScore = newCurrentScore;
        currentScoreElement.innerHTML = '' + currentScore;

        highScore = Math.max(currentScore, highScore);
        highScoreElement.innerHTML = '' + highScore;
    }
}

function movePaddle(
    a: { position: { x: number; y: number } },
    b: { label: string; position: { x: number; y: number } },
    side: string,
    position: string
): { x: number; y: number } | void {
    const attracteeLabel = side === 'left' ? 'paddleLeftComp' : 'paddleRightComp';
    if (b.label === attracteeLabel) {
        const isPaddleUp = side === 'left' ? isLeftPaddleUp : isRightPaddleUp;
        const isPullingUp = position === 'up' && isPaddleUp;
        const isPullingDown = position === 'down' && !isPaddleUp;
        const paddlePull = isPullingUp ? PADDLE_PULL_UP : PADDLE_PULL_DOWN;
        if (isPullingUp || isPullingDown) {
            return {
                x: (a.position.x - b.position.x) * paddlePull,
                y: (a.position.y - b.position.y) * paddlePull
            };
        }
    }
}

function createStopper(x: number, y: number, side: string, position: string): Matter.Body {
    return Matter.Bodies.circle(x, y, 40, {
        isStatic: true,
        render: {
            visible: false
        },
        collisionFilter: {
            group: stopperGroup
        },
        plugin: {
            attractors: [
                (
                    a: { position: { x: number; y: number } },
                    b: { label: string; position: { x: number; y: number } }
                ) => movePaddle(a, b, side, position)
            ]
        }
    });
}

document.querySelector('.replayClick')?.addEventListener('click', () => {
    document.querySelector('.content')?.classList.remove('endAnim');
    Matter.Body.set(pinball, 'render', { ...pinball.render, visible: true });
    launchPinball();
});
