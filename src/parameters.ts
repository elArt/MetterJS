type Color = {
    BACKGROUND: string;
    OUTER: string;
    INNER: string;
    BUMPER: string;
    BUMPER_LIT: string;
    PADDLE: string;
    PINBALL: string;
};

type Paths = {
    DOME: string;
    DROP_LEFT: string;
    DROP_RIGHT: string;
    APRON_LEFT: string;
    APRON_RIGHT: string;
    ARC_LEFT: string;
    ARC_RIGHT: string;
};

type AppConstants = {
    PATHS: Paths;
    COLOR: Color;
    GRAVITY: number;
    WIREFRAMES: boolean;
    BUMPER_BOUNCE: number;
    PADDLE_PULL_UP: number;
    PADDLE_PULL_DOWN: number;
    MAX_VELOCITY: number;
};

export const {
    PATHS,
    COLOR,
    GRAVITY,
    WIREFRAMES,
    BUMPER_BOUNCE,
    PADDLE_PULL_UP,
    PADDLE_PULL_DOWN,
    MAX_VELOCITY
}: AppConstants = {
    PATHS: {
        DOME: '0 0 0 416.67 31.67 416.67 33.33 386.50 42.83 326.83 61.50 269.50 88.83 215.83 124.33 167 167 124.33 215.83 88.83 269.50 61.50 326.83 42.83 386.50 33.33 446.83 33.33 506.50 42.83 563.83 61.50 617.50 88.83 666.33 124.33 709 167 744.50 215.83 771.83 269.50 790.50 326.83 800 386.50 800 416.67 833.33 416.67 833.33 0 0 0',
        DROP_LEFT: '0 0 170 600 35 700 0 700 0 0',
        DROP_RIGHT: '90, 0,  90, 275, 0, 240, 90, 0',
        APRON_LEFT: '0, 0, 350, 100, 0, 100, 0, 0',
        APRON_RIGHT: '200, 0, 200, 70, 0, 70, 200, 0',
        ARC_LEFT: '0 270 0 160 25 100 50 70 100 18 150 0 150 10 100 28 50 80 35 100 10 160 10 270 0 270',
        ARC_RIGHT:
            '150 270 150 160 125 100 100 65 75 40 25 15 0 0 0 10 25 25 75 50 100 75 125 110 140 160 140 270 150 270'
    },

    COLOR: {
        BACKGROUND: '#212529',
        OUTER: '#495057',
        INNER: '#15aabf',
        BUMPER: '#fab005',
        BUMPER_LIT: '#fff3bf',
        PADDLE: '#be323e',
        PINBALL: '#dee2e6'
    },
    GRAVITY: 1,
    WIREFRAMES: false,
    BUMPER_BOUNCE: 2,
    PADDLE_PULL_UP: 0.005,
    PADDLE_PULL_DOWN: 0.001,
    MAX_VELOCITY: 50
};
