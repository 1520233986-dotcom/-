let prizes = [0, 1, 2, 3, 4];
prizes.sort(() => Math.random() - 0.5);

let openedCount = 0;
let currentPhotoIndex = 1;
const totalPhotos = 3;
let carouselInterval = null; // 新增：用于记录轮播定时器

function openBox(boxElement, index) {
    if (boxElement.classList.contains('opened')) return;
    boxElement.classList.add('opened');
    boxElement.innerText = '🌸';
    openedCount++;

    let prizeType = prizes[index];
    setTimeout(() => {
        if (prizeType === 0) document.getElementById('modal-letter').classList.remove('hidden');
        if (prizeType === 1) {
            document.getElementById('modal-photos').classList.remove('hidden');
            startCarousel(); // 新增：弹窗出现时，开始自动轮播
        }
        if (prizeType === 2) document.getElementById('modal-pay50').classList.remove('hidden');
        if (prizeType === 3) document.getElementById('modal-win100').classList.remove('hidden');
        if (prizeType === 4) document.getElementById('modal-kiss').classList.remove('hidden');
    }, 400);
}

// 新增：自动轮播核心逻辑
function startCarousel() {
    // 防止重复点击导致定时器叠加变快
    if (carouselInterval) clearInterval(carouselInterval);

    // 每 2500 毫秒 (2.5秒) 自动执行一次 nextPhoto 函数
    carouselInterval = setInterval(nextPhoto, 2500);
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');

    // 新增：如果关闭的是照片弹窗，就把定时器关掉，省电且防止后台乱跑
    if (modalId === 'modal-photos' && carouselInterval) {
        clearInterval(carouselInterval);
    }

    checkEnd();
}

function checkEnd() {
    if (openedCount === 5) {
        setTimeout(() => {
            document.getElementById('main-screen').classList.add('hidden');
            document.getElementById('end-screen').classList.remove('hidden');
        }, 1200);
    }
}

function nextPhoto() {
    currentPhotoIndex++;
    if (currentPhotoIndex > totalPhotos) currentPhotoIndex = 1;
    document.getElementById('carousel-img').src = `images/${currentPhotoIndex}.jpg`;
}

// 密码 1：给50块后的
// 密码 1：夸夸卡解锁码
function checkPwd50() {
    let val = document.getElementById('pwd-pay50').value;
    if (val.toLowerCase() === "loveyou") { // 密码设为 haoshuai
        closeModal('modal-pay50');
    } else {
        alert("密码不对哦，是不是夸得不够大声？快去抱住小杰要密码~");
    }
}

// 密码 2：亲亲后的
function checkPwdKiss() {
    let val = document.getElementById('pwd-kiss').value;
    if (val.toLowerCase() === "1314") {
        document.getElementById('modal-kiss').classList.add('hidden');
        triggerHeartsAnimation();
    } else {
        alert("密码错误，亲得不够诚心哦！");
    }
}

function triggerHeartsAnimation() {
    const container = document.getElementById('heart-container');
    let count = 0;
    let interval = setInterval(() => {
        const h = document.createElement('div');
        h.classList.add('floating-heart');
        h.innerText = ['❤️', '💖', '✨', '🌸'][Math.floor(Math.random() * 4)];
        h.style.left = Math.random() * 90 + 'vw';
        h.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(h);
        count++;
        if (count >= 50) {
            clearInterval(interval);
            setTimeout(() => {
                document.getElementById('final-love').classList.remove('hidden');
            }, 2500);
        }
    }, 60);
}

function closeFinalLove() {
    document.getElementById('final-love').classList.add('hidden');
    checkEnd();
}