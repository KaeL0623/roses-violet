const container = document.getElementById('bouquet-container');
const tulipCount = 25; 
const flowersData = [];

for (let i = 0; i < tulipCount; i++) {
    const spread = (Math.random() - 0.5) * 2; 
    const depth = (Math.random() - 0.5) * 2;  
    flowersData.push({ spread, depth, index: i });
}

flowersData.sort((a, b) => a.depth - b.depth);

flowersData.forEach((flower) => {
    const wrapper = document.createElement('div');
    wrapper.classList.add('tulip-wrapper');

    const angle = flower.spread * 35; 
    const scale = 0.75 + (flower.depth + 1) * 0.25; 
    const brightness = 0.4 + (flower.depth + 1) * 0.3; 

    const domeHeight = (1 - Math.abs(flower.spread)) * 50;
    const perspectiveHeight = (flower.depth * -30);
    const stemHeight = 240 + domeHeight + perspectiveHeight;

    wrapper.style.setProperty('--base-angle', `${angle}deg`);
    wrapper.style.setProperty('--brightness', brightness);
    wrapper.style.transform = `translateX(-50%) rotate(${angle}deg) scale(${scale})`;
    
    const delay = Math.random() * 2.5;
    wrapper.style.animationDelay = `${Math.random() * 2}s`;

    let leavesHTML = '';
    const hasLeftLeaf = Math.random() > 0.3; 
    const hasRightLeaf = Math.random() > 0.3;

    if (hasLeftLeaf) {
        const bottom = 10 + Math.random() * 40; 
        const rot = 15 + Math.random() * 20; 
        const leafScale = 0.6 + Math.random() * 0.5; 
        leavesHTML += `<div class="leaf left" style="--leaf-bottom: ${bottom}%; --leaf-rot: ${rot}deg; --leaf-scale: ${leafScale}; animation-delay: ${delay + 1 + Math.random()}s"></div>`;
    }

    if (hasRightLeaf) {
        const bottom = 10 + Math.random() * 40;
        const rot = 15 + Math.random() * 20;
        const leafScale = 0.6 + Math.random() * 0.5;
        leavesHTML += `<div class="leaf right" style="--leaf-bottom: ${bottom}%; --leaf-rot: ${rot}deg; --leaf-scale: ${leafScale}; animation-delay: ${delay + 1 + Math.random()}s"></div>`;
    }

    // Injeção das 6 pétalas da rosa
    wrapper.innerHTML = `
        <div class="flower" style="animation-delay: ${delay + 1.5}s">
            <div class="petal back"></div>
            <div class="petal left"></div>
            <div class="petal right"></div>
            <div class="petal front-left"></div>
            <div class="petal front-right"></div>
            <div class="petal center"></div>
        </div>
        <div class="stem" style="animation-delay: ${delay}s; --final-height: ${stemHeight}px;">
            ${leavesHTML}
        </div>
    `;

    container.appendChild(wrapper);
});

// --- LÓGICA DOS VAGALUMES ---
const firefliesContainer = document.getElementById('fireflies-container');
const fireflyCount = 40; 

for (let i = 0; i < fireflyCount; i++) {
    const firefly = document.createElement('div');
    firefly.classList.add('firefly');

    const startX = Math.random() * window.innerWidth;
    const startY = (Math.random() * (window.innerHeight * 0.7)) + (window.innerHeight * 0.3);

    firefly.style.left = `${startX}px`;
    firefly.style.top = `${startY}px`;

    const duration = 15 + Math.random() * 20; 
    const blinkDuration = 2 + Math.random() * 4; 
    const delay = Math.random() * 5; 

    const moveX1 = (Math.random() - 0.5) * 100;
    const moveY1 = (Math.random() - 0.5) * 100;
    const moveX2 = (Math.random() - 0.5) * 200;
    const moveY2 = (Math.random() - 0.5) * 150 - 50; 
    const moveX3 = (Math.random() - 0.5) * 150;
    const moveY3 = (Math.random() - 0.5) * 200 - 80;
    const moveX4 = (Math.random() - 0.5) * 250;
    const moveY4 = (Math.random() - 0.5) * 250 - 100;

    firefly.style.setProperty('--duration', `${duration}s`);
    firefly.style.setProperty('--blink-duration', `${blinkDuration}s`);
    firefly.style.setProperty('--delay', `${delay}s`);
    
    firefly.style.setProperty('--moveX1', `${moveX1}px`);
    firefly.style.setProperty('--moveY1', `${moveY1}px`);
    firefly.style.setProperty('--moveX2', `${moveX2}px`);
    firefly.style.setProperty('--moveY2', `${moveY2}px`);
    firefly.style.setProperty('--moveX3', `${moveX3}px`);
    firefly.style.setProperty('--moveY3', `${moveY3}px`);
    firefly.style.setProperty('--moveX4', `${moveX4}px`);
    firefly.style.setProperty('--moveY4', `${moveY4}px`);

    firefliesContainer.appendChild(firefly);
}
