/**
 * 配置项
 */
const CONFIG = {
    starInterval: 400,      // 流星产生间隔
    emojiDuration: 1500,    // 表情存在时间
    eggTarget: 100,         // 彩蛋需要点击的次数
    eggTimeLimit: 300000,   // 5分钟限制 (毫秒)
    emojiPath: "images/emoji.gif" 
};

/**
 * 页面元素引用
 */
const dom = {
    page1: document.getElementById('page1'),
    page2: document.getElementById('page2'),
    page3: document.getElementById('page3'),
    btnA: document.getElementById('btn-a'), // 左侧图片按钮
    btnB: document.getElementById('btn-b'), // 右侧图片按钮
    bgm: document.getElementById('bgm')
};

// 彩蛋状态变量
let eggCounter = 0;
let isTimerStarted = false;

/**
 * 初始化事件
 */
function init() {
    // 1. 左侧图片：点击触发彩蛋计数
    dom.btnA.addEventListener('click', () => {
        handleEggClick();
    });

    // 2. 右侧图片：进入流星世界
    dom.btnB.addEventListener('click', () => {
        switchToStarPage();
    });
}

/**
 * 彩蛋逻辑：5分钟内点满100次
 */
function handleEggClick() {
    // 开启计时器
    if (!isTimerStarted) {
        isTimerStarted = true;
        console.log("彩蛋计时开始：5分钟倒计时");
        setTimeout(() => {
            if (eggCounter < CONFIG.eggTarget) {
                console.log("挑战失败，计数重置");
                eggCounter = 0;
                isTimerStarted = false;
            }
        }, CONFIG.eggTimeLimit);
    }

    eggCounter++;
    
    // 每点10次在控制台提示一下进度（调试用）
    if(eggCounter % 10 === 0) console.log(`进度: ${eggCounter}/100`);

    if (eggCounter >= CONFIG.eggTarget) {
        triggerEggPage();
    }
}

/**
 * 进入隐藏页面 (Page 3)
 */
function triggerEggPage() {
    dom.page1.style.display = "none";
    dom.page3.style.display = "block";
    alert("好吧，罗骏恒确实是傻叉");
}

/**
 * 进入流星页面 (Page 2)
 */
function switchToStarPage() {
    dom.page1.style.display = "none";
    dom.page2.style.display = "block";
    
    // 播放音乐（需确保用户有交互，点击按钮B正好满足）
    dom.bgm.play().catch(e => console.log("音乐播放需手动触发"));

    // 启动流星雨循环
    setInterval(createStar, CONFIG.starInterval);
}

/**
 * 创建流星及其跟随受击框
 */
function createStar() {
    const wrapper = document.createElement("div");
    wrapper.className = "star-wrapper";

    // 随机位置
    const startX = Math.random() * window.innerWidth - 100;
    const startY = Math.random() * (window.innerHeight / 2);
    wrapper.style.left = `${startX}px`;
    wrapper.style.top = `${startY}px`;

    // 随机速度
    const duration = Math.random() * 1.5 + 1.5; // 1.5s - 3s
    wrapper.style.animationDuration = `${duration}s`;

    const starLine = document.createElement("div");
    starLine.className = "star-line";
    starLine.style.height = (Math.random() * 50 + 50) + "px";

    wrapper.appendChild(starLine);

    // ⭐ 核心点击逻辑：受击框随动画位移
    wrapper.onclick = (e) => {
        showEmoji(e.clientX, e.clientY);
        wrapper.style.display = "none"; // 点击后消失
    };

    dom.page2.appendChild(wrapper);

    // 自动销毁
    setTimeout(() => wrapper.remove(), duration * 1000);
}

function showEmoji(x, y) {
    const img = document.createElement("img");
    img.src = CONFIG.emojiPath;
    img.className = "emoji";
    img.style.left = `${x}px`;
    img.style.top = `${y}px`;

    dom.page2.appendChild(img);
    setTimeout(() => img.remove(), CONFIG.emojiDuration);
}

// 启动程序
init();