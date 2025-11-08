import { combineReducers } from "@reduxjs/toolkit";
import pauseReducer from "./pause";
import resetReducer from "./reset";
import dropReducer from "./drop";
import lockReducer from "./lock";
import curReducer from "./cur";
import nextReducer from "./next";
import matrixReducer from "./matrix";
import keyboardReducer from "./keyboard";
import focusReducer from "./focus";
import musicReducer from "./music";
import speedStartReducer from "./speedStart";
import speedRunReducer from "./speedRun";
import startLinesReducer from "./startLines";
import pointsReducer from "./points";
import maxReducer from "./max";
import clearLinesReducer from "./clearLines";

const rootReducer = combineReducers({
    // 游戏核心相关
    pause: pauseReducer,
    reset: resetReducer,
    drop: dropReducer,
    lock: lockReducer,
    // 方块状态相关
    cur: curReducer,
    next: nextReducer,
    matrix: matrixReducer,
    // 控制相关
    keyboard: keyboardReducer,
    focus: focusReducer,
    // 设置相关
    music: musicReducer,
    speedStart: speedStartReducer,
    speedRun: speedRunReducer,
    startLines: startLinesReducer,
    // 得分相关
    points: pointsReducer,
    max: maxReducer,
    // 清除行数相关
    clearLines: clearLinesReducer,
})

export default rootReducer;