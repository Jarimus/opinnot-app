const FIREWORKS_GRAVITY = 900;
const FIREWORKS_MAX_SPARKS = 1600;
const FIREWORKS_EDGE_MARGIN = 60;

let fireworksCanvas = null;
let fireworksContext = null;
let fireworksAnimationFrame = null;
let fireworksLastTimestamp = 0;
let fireworksRockets = [];
let fireworksSparks = [];
let fireworksFlashes = [];

function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function ensureFireworksCanvas() {
    if (fireworksCanvas) {
        return Boolean(fireworksContext);
    }

    fireworksCanvas = document.createElement("canvas");
    fireworksCanvas.className = "fireworks-canvas";
    fireworksCanvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(fireworksCanvas);

    fireworksContext = fireworksCanvas.getContext("2d");
    if (!fireworksContext) {
        fireworksCanvas.remove();
        fireworksCanvas = null;
        return false;
    }

    resizeFireworksCanvas();
    window.addEventListener("resize", resizeFireworksCanvas);
    return true;
}

function resizeFireworksCanvas() {
    if (!fireworksCanvas || !fireworksContext) {
        return;
    }

    const ratio = window.devicePixelRatio || 1;
    fireworksCanvas.width = Math.round(window.innerWidth * ratio);
    fireworksCanvas.height = Math.round(window.innerHeight * ratio);
    fireworksContext.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function launchFireworks(originElement) {
    if (prefersReducedMotion()) {
        return;
    }

    if (!ensureFireworksCanvas()) {
        return;
    }

    if (fireworksSparks.length + fireworksRockets.length > FIREWORKS_MAX_SPARKS) {
        return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const originX = getFireworksOriginX(originElement, width);
    const baseHue = Math.random() * 360;

    for (let index = 0; index < 3; index += 1) {
        const x = clamp(
            originX + (index - 1) * (60 + Math.random() * 70),
            FIREWORKS_EDGE_MARGIN,
            width - FIREWORKS_EDGE_MARGIN
        );
        const targetY = height * (0.18 + Math.random() * 0.25);
        fireworksRockets.push(createRocket(x, targetY, baseHue + index * 32));
    }

    if (fireworksAnimationFrame === null) {
        fireworksLastTimestamp = performance.now();
        fireworksAnimationFrame = requestAnimationFrame(stepFireworks);
    }
}

function getFireworksOriginX(originElement, width) {
    const fallback = width / 2;

    if (!originElement || typeof originElement.getBoundingClientRect !== "function") {
        return fallback;
    }

    const rect = originElement.getBoundingClientRect();
    if (!rect || rect.width === 0) {
        return fallback;
    }

    return clamp(rect.left + rect.width / 2, FIREWORKS_EDGE_MARGIN, width - FIREWORKS_EDGE_MARGIN);
}

function clamp(value, minimum, maximum) {
    return Math.min(Math.max(value, minimum), maximum);
}

function createRocket(x, targetY, hue) {
    const startY = window.innerHeight + 12;
    const rise = Math.max(startY - targetY, 120);

    return {
        x,
        y: startY,
        previousX: x,
        previousY: startY,
        velocityX: (Math.random() - 0.5) * 40,
        velocityY: -Math.sqrt(2 * FIREWORKS_GRAVITY * rise),
        targetY,
        hue
    };
}

function createSpark(x, y, velocityX, velocityY, life, hue, options) {
    const settings = options || {};

    return {
        x,
        y,
        previousX: x,
        previousY: y,
        velocityX,
        velocityY,
        life,
        maxLife: life,
        hue,
        lightness: settings.lightness ?? 65,
        width: settings.width ?? 1.5,
        gravity: settings.gravity ?? 340,
        flicker: Boolean(settings.flicker)
    };
}

function explodeRocket(rocket) {
    const available = FIREWORKS_MAX_SPARKS - fireworksSparks.length;
    const sparkCount = Math.min(70 + Math.floor(Math.random() * 40), Math.max(available, 0));

    for (let index = 0; index < sparkCount; index += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 90 + Math.random() * 260;
        const life = 0.9 + Math.random() * 0.8;

        fireworksSparks.push(
            createSpark(
                rocket.x,
                rocket.y,
                Math.cos(angle) * speed,
                Math.sin(angle) * speed,
                life,
                rocket.hue + (Math.random() - 0.5) * 50,
                {
                    lightness: 60 + Math.random() * 25,
                    width: 1 + Math.random() * 1.6,
                    gravity: 260 + Math.random() * 120,
                    flicker: Math.random() < 0.25
                }
            )
        );
    }

    const ringCount = Math.min(24, Math.max(FIREWORKS_MAX_SPARKS - fireworksSparks.length, 0));
    for (let index = 0; index < ringCount; index += 1) {
        const angle = (index / ringCount) * Math.PI * 2;
        const speed = 170 + Math.random() * 30;

        fireworksSparks.push(
            createSpark(
                rocket.x,
                rocket.y,
                Math.cos(angle) * speed,
                Math.sin(angle) * speed,
                1.05,
                rocket.hue + 30,
                {
                    lightness: 85,
                    width: 1.4,
                    gravity: 220
                }
            )
        );
    }

    fireworksFlashes.push({
        x: rocket.x,
        y: rocket.y,
        life: 0.22,
        maxLife: 0.22,
        hue: rocket.hue,
        radius: 90 + Math.random() * 60
    });
}

function updateRockets(deltaTime) {
    for (let index = fireworksRockets.length - 1; index >= 0; index -= 1) {
        const rocket = fireworksRockets[index];
        rocket.previousX = rocket.x;
        rocket.previousY = rocket.y;
        rocket.velocityY += FIREWORKS_GRAVITY * deltaTime;
        rocket.x += rocket.velocityX * deltaTime;
        rocket.y += rocket.velocityY * deltaTime;

        if (Math.random() < 0.7 && fireworksSparks.length < FIREWORKS_MAX_SPARKS) {
            fireworksSparks.push(
                createSpark(
                    rocket.x + (Math.random() - 0.5) * 3,
                    rocket.y + (Math.random() - 0.5) * 3,
                    (Math.random() - 0.5) * 30,
                    30 + Math.random() * 50,
                    0.3 + Math.random() * 0.2,
                    rocket.hue,
                    {
                        lightness: 75,
                        width: 1,
                        gravity: 80
                    }
                )
            );
        }

        if (rocket.velocityY >= 0 || rocket.y <= rocket.targetY) {
            explodeRocket(rocket);
            fireworksRockets.splice(index, 1);
        }
    }
}

function updateSparks(deltaTime) {
    const friction = Math.pow(0.94, deltaTime * 60);

    for (let index = fireworksSparks.length - 1; index >= 0; index -= 1) {
        const spark = fireworksSparks[index];
        spark.previousX = spark.x;
        spark.previousY = spark.y;
        spark.velocityX *= friction;
        spark.velocityY = spark.velocityY * friction + spark.gravity * deltaTime;
        spark.x += spark.velocityX * deltaTime;
        spark.y += spark.velocityY * deltaTime;
        spark.life -= deltaTime;

        if (spark.life <= 0) {
            fireworksSparks.splice(index, 1);
        }
    }
}

function updateFlashes(deltaTime) {
    for (let index = fireworksFlashes.length - 1; index >= 0; index -= 1) {
        const flash = fireworksFlashes[index];
        flash.life -= deltaTime;

        if (flash.life <= 0) {
            fireworksFlashes.splice(index, 1);
        }
    }
}

function drawFlashes() {
    const context = fireworksContext;

    fireworksFlashes.forEach(flash => {
        const progress = flash.life / flash.maxLife;
        const radius = flash.radius * (1.15 - progress * 0.15);
        const gradient = context.createRadialGradient(flash.x, flash.y, 0, flash.x, flash.y, radius);
        gradient.addColorStop(0, `hsla(${flash.hue}, 100%, 85%, ${0.5 * progress})`);
        gradient.addColorStop(1, `hsla(${flash.hue}, 100%, 60%, 0)`);

        context.fillStyle = gradient;
        context.beginPath();
        context.arc(flash.x, flash.y, radius, 0, Math.PI * 2);
        context.fill();
    });
}

function drawRockets() {
    const context = fireworksContext;
    context.lineWidth = 2;

    fireworksRockets.forEach(rocket => {
        context.strokeStyle = `hsla(${rocket.hue}, 100%, 80%, 0.85)`;
        context.beginPath();
        context.moveTo(rocket.previousX, rocket.previousY);
        context.lineTo(rocket.x, rocket.y);
        context.stroke();

        context.fillStyle = `hsla(${rocket.hue}, 100%, 90%, 0.9)`;
        context.beginPath();
        context.arc(rocket.x, rocket.y, 2, 0, Math.PI * 2);
        context.fill();
    });
}

function drawSparks() {
    const context = fireworksContext;

    fireworksSparks.forEach(spark => {
        const progress = Math.max(spark.life / spark.maxLife, 0);
        const alpha = spark.flicker
            ? progress * (0.65 + Math.random() * 0.35)
            : progress;

        context.strokeStyle = `hsla(${spark.hue}, 100%, ${spark.lightness}%, ${alpha})`;
        context.lineWidth = Math.max(spark.width * progress, 0.4);
        context.beginPath();
        context.moveTo(spark.previousX, spark.previousY);
        context.lineTo(spark.x, spark.y);
        context.stroke();
    });
}

function stepFireworks(timestamp) {
    const context = fireworksContext;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const deltaTime = Math.min(Math.max((timestamp - fireworksLastTimestamp) / 1000, 0), 0.05);
    fireworksLastTimestamp = timestamp;

    if (!context) {
        fireworksAnimationFrame = null;
        return;
    }

    context.globalCompositeOperation = "destination-out";
    context.fillStyle = "rgba(0, 0, 0, 0.18)";
    context.fillRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";
    context.lineCap = "round";

    updateRockets(deltaTime);
    updateSparks(deltaTime);
    updateFlashes(deltaTime);

    drawFlashes();
    drawRockets();
    drawSparks();

    if (fireworksRockets.length || fireworksSparks.length || fireworksFlashes.length) {
        fireworksAnimationFrame = requestAnimationFrame(stepFireworks);
    } else {
        context.clearRect(0, 0, width, height);
        context.globalCompositeOperation = "source-over";
        fireworksAnimationFrame = null;
    }
}
