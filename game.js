// Kayla's Aquarium
// Click to feed fish, buy new fish and decorations!

// Game state
let coins = 50;
let food = 5;
let fishes = [];
let decorations = [];
let foodPieces = [];  // Track food in the water
let babyFishes = [];  // Baby fish you can sell!

// Fish types available in shop (with size variations)
const FISH_TYPES = [
    // Regular fish (20-200 coins)
    { id: 'goldfish', name: 'Goldfish', emoji: '🐠', price: 20, speed: 1.5, size: 1 },
    { id: 'tropical', name: 'Tropical Fish', emoji: '🐟', price: 30, speed: 2, size: 1 },
    { id: 'shrimp', name: 'Shrimp', emoji: '🦐', price: 25, speed: 1.5, size: 0.8 },
    { id: 'crab', name: 'Crab', emoji: '🦀', price: 40, speed: 1, size: 0.9 },
    { id: 'blowfish', name: 'Blowfish', emoji: '🐡', price: 50, speed: 1, size: 1.3 },
    { id: 'jellyfish', name: 'Jellyfish', emoji: '🪼', price: 60, speed: 0.5, size: 1.2 },
    { id: 'octopus', name: 'Octopus', emoji: '🐙', price: 80, speed: 1.2, size: 1.4 },
    { id: 'squid', name: 'Squid', emoji: '🦑', price: 90, speed: 1.8, size: 1.3 },
    { id: 'dolphin', name: 'Dolphin', emoji: '🐬', price: 100, speed: 3, size: 1.5 },
    { id: 'turtle', name: 'Sea Turtle', emoji: '🐢', price: 120, speed: 0.7, size: 1.4 },
    { id: 'whale', name: 'Baby Whale', emoji: '🐋', price: 150, speed: 0.8, size: 1.7 },
    { id: 'shark', name: 'Friendly Shark', emoji: '🦈', price: 200, speed: 2.5, size: 1.6 },

    // Premium fish (500+ coins) - harder to get!
    { id: 'seal', name: 'Seal', emoji: '🦭', price: 350, speed: 2, size: 1.6 },
    { id: 'otter', name: 'Sea Otter', emoji: '🦦', price: 400, speed: 2.2, size: 1.3 },
    { id: 'mermaid', name: 'Mermaid', emoji: '🧜‍♀️', price: 500, speed: 1.5, size: 1.8 },
    { id: 'narwhal', name: 'Narwhal', emoji: '🦄', price: 750, speed: 1.8, size: 1.9 },
    { id: 'dragon', name: 'Sea Dragon', emoji: '🐉', price: 1000, speed: 2.5, size: 2.0 },
    { id: 'kraken', name: 'Baby Kraken', emoji: '👾', price: 1500, speed: 1.2, size: 2.2 },
    { id: 'nessie', name: 'Nessie', emoji: '🦕', price: 2000, speed: 1, size: 2.5 }
];

// Decoration types
const DECOR_TYPES = [
    // Regular decorations (15-100 coins)
    { id: 'plant2', name: 'Sea Plant', emoji: '🌱', price: 15, class: 'decor-plant' },
    { id: 'shell1', name: 'Shell', emoji: '🐚', price: 15, class: 'decor-shell' },
    { id: 'plant1', name: 'Seaweed', emoji: '🌿', price: 20, class: 'decor-plant' },
    { id: 'rock1', name: 'Rock', emoji: '🪨', price: 25, class: 'decor-rock' },
    { id: 'coral1', name: 'Pink Coral', emoji: '🪸', price: 30, class: 'decor-coral' },
    { id: 'star', name: 'Starfish', emoji: '⭐', price: 35, class: 'decor-shell' },
    { id: 'anchor', name: 'Anchor', emoji: '⚓', price: 50, class: 'decor-rock' },
    { id: 'skull', name: 'Pirate Skull', emoji: '💀', price: 60, class: 'decor-rock' },
    { id: 'chest', name: 'Treasure Chest', emoji: '💰', price: 75, class: 'decor-chest' },
    { id: 'gem', name: 'Sunken Gem', emoji: '💎', price: 80, class: 'decor-shell' },
    { id: 'castle', name: 'Castle', emoji: '🏰', price: 100, class: 'decor-castle' },

    // Premium decorations (200+ coins)
    { id: 'trident', name: 'Trident', emoji: '🔱', price: 200, class: 'decor-castle' },
    { id: 'ship', name: 'Sunken Ship', emoji: '🚢', price: 300, class: 'decor-castle' },
    { id: 'crown', name: 'Royal Crown', emoji: '👑', price: 400, class: 'decor-shell' },
    { id: 'rainbow', name: 'Rainbow Coral', emoji: '🌈', price: 500, class: 'decor-coral' },
    { id: 'volcano', name: 'Mini Volcano', emoji: '🌋', price: 750, class: 'decor-castle' },
    { id: 'palace', name: 'Mermaid Palace', emoji: '🏯', price: 1000, class: 'decor-castle' }
];

// DOM elements
const aquarium = document.getElementById('aquarium');
const fishContainer = document.getElementById('fishContainer');
const foodParticles = document.getElementById('foodParticles');
const bubblesContainer = document.getElementById('bubbles');
const decorContainer = document.getElementById('decorations');
const coinCountEl = document.getElementById('coinCount');
const foodCountEl = document.getElementById('foodCount');
const fishCountEl = document.getElementById('fishCount');
const feedBtn = document.getElementById('feedBtn');
const shopBtn = document.getElementById('shopBtn');
const decorBtn = document.getElementById('decorBtn');
const shopModal = document.getElementById('shopModal');
const decorModal = document.getElementById('decorModal');
const shopItems = document.getElementById('shopItems');
const decorItems = document.getElementById('decorItems');
const closeShop = document.getElementById('closeShop');
const closeDecor = document.getElementById('closeDecor');

// Initialize
function init() {
    loadGame();
    setupControls();
    renderShop();
    renderDecorShop();
    updateDisplay();
    startBubbles();
    gameLoop();

    // Fish can have babies!
    setInterval(() => {
        // Need at least 2 fish to breed
        if (fishes.length >= 2) {
            // Higher chance with more fish
            const chance = Math.min(0.5, 0.15 * fishes.length);
            if (Math.random() < chance) {
                spawnBabyFish();
            }
        }
    }, 6000);  // Check every 6 seconds

    // Babies grow into adults!
    setInterval(() => {
        const now = Date.now();
        const growTime = 45000;  // 45 seconds to grow up

        babyFishes.forEach(baby => {
            if (now - baby.bornAt >= growTime) {
                growBabyToAdult(baby);
            }
        });
    }, 1000);  // Check every second
}

// Setup controls
function setupControls() {
    feedBtn.addEventListener('click', feedFish);
    shopBtn.addEventListener('click', () => {
        renderShop();
        shopModal.style.display = 'flex';
    });
    decorBtn.addEventListener('click', () => {
        renderDecorShop();
        decorModal.style.display = 'flex';
    });
    closeShop.addEventListener('click', () => shopModal.style.display = 'none');
    closeDecor.addEventListener('click', () => decorModal.style.display = 'none');

    // Click on aquarium to feed
    aquarium.addEventListener('click', (e) => {
        if (e.target === aquarium || e.target.classList.contains('water-surface')) {
            feedAtPosition(e.offsetX);
        }
    });

    // Touch support for mobile
    aquarium.addEventListener('touchstart', (e) => {
        if (e.target === aquarium || e.target.classList.contains('water-surface')) {
            e.preventDefault();
            const rect = aquarium.getBoundingClientRect();
            const x = e.touches[0].clientX - rect.left;
            feedAtPosition(x);
        }
    }, { passive: false });
}

// Feed fish
function feedFish() {
    if (food <= 0) {
        showNotification("No food left! Buy more in the shop.");
        return;
    }
    if (fishes.length === 0) {
        showNotification("No fish to feed! Buy some fish first.");
        return;
    }

    food--;
    updateDisplay();
    saveGame();

    // Drop food particles
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            dropFood(100 + Math.random() * 600);
        }, i * 100);
    }
}

// Feed at specific position (click)
function feedAtPosition(x) {
    if (food <= 0) {
        showNotification("No food left!");
        return;
    }
    if (fishes.length === 0) return;

    food--;
    updateDisplay();
    saveGame();
    dropFood(x);
}

// Drop food particle
function dropFood(x) {
    const foodEl = document.createElement('div');
    foodEl.className = 'food';
    const foodId = Date.now() + Math.random();
    foodEl.id = `food-${foodId}`;
    foodEl.style.left = x + 'px';
    foodEl.style.top = '30px';
    foodParticles.appendChild(foodEl);

    // Track this food piece
    const foodPiece = {
        id: foodId,
        x: x,
        y: 30,
        el: foodEl,
        eaten: false
    };
    foodPieces.push(foodPiece);

    // Animate sinking
    function sinkFood() {
        if (foodPiece.eaten) return;

        foodPiece.y += 1.5;  // Sink speed
        foodEl.style.top = foodPiece.y + 'px';

        // Remove if hits bottom (use dynamic height)
        const bounds = getAquariumBounds();
        if (foodPiece.y > bounds.height - 70) {
            foodPiece.eaten = true;
            foodEl.remove();
            foodPieces = foodPieces.filter(f => f.id !== foodId);
            return;
        }

        requestAnimationFrame(sinkFood);
    }
    sinkFood();
}

// Render fish shop
function renderShop() {
    shopItems.innerHTML = '';

    // Food purchase option
    const foodItem = document.createElement('div');
    foodItem.className = 'shop-item';
    foodItem.innerHTML = `
        <div class="shop-item-icon">🍞</div>
        <div class="shop-item-name">Fish Food (x10)</div>
        <div class="shop-item-price">🪙 15</div>
    `;
    foodItem.addEventListener('click', () => {
        if (coins >= 15) {
            coins -= 15;
            food += 10;
            updateDisplay();
            saveGame();
            showNotification("Bought fish food!");
        } else {
            showNotification("Not enough coins!");
        }
    });
    shopItems.appendChild(foodItem);

    // Fish options
    FISH_TYPES.forEach(fishType => {
        const item = document.createElement('div');
        item.className = 'shop-item';
        item.innerHTML = `
            <div class="shop-item-icon">${fishType.emoji}</div>
            <div class="shop-item-name">${fishType.name}</div>
            <div class="shop-item-price">🪙 ${fishType.price}</div>
        `;
        item.addEventListener('click', () => buyFish(fishType));
        shopItems.appendChild(item);
    });
}

// Buy fish
function buyFish(fishType) {
    if (coins < fishType.price) {
        showNotification("Not enough coins!");
        return;
    }

    coins -= fishType.price;
    updateDisplay();

    // Create new fish
    const fish = {
        id: Date.now(),
        type: fishType,
        x: 100 + Math.random() * 600,
        y: 80 + Math.random() * 280,
        vx: (Math.random() - 0.5) * fishType.speed * 2,
        vy: (Math.random() - 0.5) * fishType.speed,
        targetX: null,
        targetY: null
    };

    fishes.push(fish);
    renderFish(fish);
    saveGame();
    showNotification(`Got a ${fishType.name}!`);
    shopModal.style.display = 'none';
}

// Render fish in tank (with size and sellable)
function renderFish(fish) {
    const el = document.createElement('div');
    el.className = 'fish';
    el.id = `fish-${fish.id}`;

    const sellPrice = Math.floor(fish.type.price * 0.5);  // Sell for 50% of buy price
    el.innerHTML = `<div class="fish-body">${fish.type.emoji}</div><div class="sell-tag hidden">Sell: ${sellPrice}🪙</div>`;
    el.style.left = fish.x + 'px';
    el.style.top = fish.y + 'px';

    // Apply size
    const size = fish.type.size || 1;
    el.style.transform = `scale(${size})`;
    fish.size = size;

    // Click to sell
    el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (confirm(`Sell your ${fish.type.name} for ${sellPrice} coins?`)) {
            sellFish(fish, sellPrice);
        }
    });

    // Show sell tag on hover
    el.addEventListener('mouseenter', () => {
        el.querySelector('.sell-tag').classList.remove('hidden');
    });
    el.addEventListener('mouseleave', () => {
        el.querySelector('.sell-tag').classList.add('hidden');
    });

    fishContainer.appendChild(el);
}

// Sell an adult fish
function sellFish(fish, price) {
    coins += price;
    updateDisplay();
    saveGame();

    const el = document.getElementById(`fish-${fish.id}`);
    if (el) {
        el.classList.add('sold');
        setTimeout(() => el.remove(), 300);
    }
    fishes = fishes.filter(f => f.id !== fish.id);

    showFloatingText(fish.x, fish.y, `+${price} 🪙`);
    showNotification(`Sold ${fish.type.name} for ${price} coins!`);
}

// Render decoration shop (can buy multiples!)
function renderDecorShop() {
    decorItems.innerHTML = '';

    DECOR_TYPES.forEach(decor => {
        const item = document.createElement('div');
        item.className = 'shop-item';
        item.innerHTML = `
            <div class="shop-item-icon">${decor.emoji}</div>
            <div class="shop-item-name">${decor.name}</div>
            <div class="shop-item-price">🪙 ${decor.price}</div>
        `;
        item.addEventListener('click', () => buyDecoration(decor));
        decorItems.appendChild(item);
    });
}

// Buy decoration
function buyDecoration(decor) {
    if (coins < decor.price) {
        showNotification("Not enough coins!");
        return;
    }

    coins -= decor.price;
    updateDisplay();

    const decoration = {
        id: Date.now(),
        type: decor,
        x: 50 + Math.random() * 650
    };

    decorations.push(decoration);
    renderDecoration(decoration);
    saveGame();
    showNotification(`Added ${decor.name}!`);
    decorModal.style.display = 'none';
}

// Render decoration (draggable and sellable!)
function renderDecoration(decoration) {
    const el = document.createElement('div');
    el.className = `decoration ${decoration.type.class}`;
    el.id = `decor-${decoration.id}`;

    const sellPrice = Math.floor(decoration.type.price * 0.5);
    el.innerHTML = `<span class="decor-emoji">${decoration.type.emoji}</span><div class="sell-tag hidden">Sell: ${sellPrice}🪙</div>`;
    el.style.left = decoration.x + 'px';
    el.style.cursor = 'grab';

    // Make draggable
    let isDragging = false;
    let startX, origX;
    let clickTime = 0;

    el.addEventListener('mousedown', (e) => {
        isDragging = true;
        clickTime = Date.now();
        el.style.cursor = 'grabbing';
        startX = e.clientX;
        origX = decoration.x;
        e.preventDefault();
        e.stopPropagation();
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        decoration.x = Math.max(20, Math.min(720, origX + dx));
        el.style.left = decoration.x + 'px';
    });

    document.addEventListener('mouseup', (e) => {
        if (isDragging) {
            const wasDrag = Math.abs(e.clientX - startX) > 5;
            isDragging = false;
            el.style.cursor = 'grab';

            // If it was a click (not drag), offer to sell
            if (!wasDrag && Date.now() - clickTime < 300) {
                if (confirm(`Sell ${decoration.type.name} for ${sellPrice} coins?`)) {
                    sellDecoration(decoration, sellPrice);
                }
            } else {
                saveGame();
            }
        }
    });

    // Show sell tag on hover
    el.addEventListener('mouseenter', () => {
        el.querySelector('.sell-tag').classList.remove('hidden');
    });
    el.addEventListener('mouseleave', () => {
        el.querySelector('.sell-tag').classList.add('hidden');
    });

    decorContainer.appendChild(el);
}

// Sell a decoration
function sellDecoration(decoration, price) {
    coins += price;
    updateDisplay();

    const el = document.getElementById(`decor-${decoration.id}`);
    if (el) el.remove();

    decorations = decorations.filter(d => d.id !== decoration.id);
    saveGame();

    showFloatingText(decoration.x, 400, `+${price} 🪙`);
    showNotification(`Sold ${decoration.type.name} for ${price} coins!`);
}

// Get current aquarium bounds (for responsive layout)
function getAquariumBounds() {
    const rect = aquarium.getBoundingClientRect();
    return {
        width: rect.width,
        height: rect.height,
        maxX: rect.width - 60,
        maxY: rect.height - 100,
        minX: 20,
        minY: 50
    };
}

// Game loop - move fish
function gameLoop() {
    const bounds = getAquariumBounds();

    fishes.forEach(fish => {
        // Look for nearby food to eat
        let nearestFood = null;
        let nearestDist = 300;  // Max distance to look for food

        foodPieces.forEach(foodPiece => {
            if (foodPiece.eaten) return;
            const dx = foodPiece.x - fish.x;
            const dy = foodPiece.y - fish.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < nearestDist) {
                nearestDist = dist;
                nearestFood = foodPiece;
            }
        });

        // If food nearby, swim toward it!
        if (nearestFood) {
            const dx = nearestFood.x - fish.x;
            const dy = nearestFood.y - fish.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            // Eat the food if close enough
            if (dist < 25) {
                nearestFood.eaten = true;
                nearestFood.el.remove();
                foodPieces = foodPieces.filter(f => f.id !== nearestFood.id);

                // Reward: earn coins when fish eat!
                coins += 2;
                updateDisplay();
                saveGame();

                // Happy fish animation
                const el = document.getElementById(`fish-${fish.id}`);
                if (el) {
                    el.classList.add('eating');
                    setTimeout(() => el.classList.remove('eating'), 300);
                }

                // Show +2 floating up
                showFloatingText(fish.x, fish.y, '+2 🪙');
            } else {
                // Swim toward food
                fish.vx = (dx / dist) * fish.type.speed * 3;
                fish.vy = (dy / dist) * fish.type.speed * 3;
            }
        } else {
            // No food - random swimming
            if (Math.random() < 0.02) {
                fish.vx = (Math.random() - 0.5) * fish.type.speed * 2;
                fish.vy = (Math.random() - 0.5) * fish.type.speed;
            }
        }

        // Apply velocity
        fish.x += fish.vx;
        fish.y += fish.vy;

        // Bounce off walls (using dynamic bounds)
        if (fish.x < bounds.minX) { fish.x = bounds.minX; fish.vx *= -1; }
        if (fish.x > bounds.maxX) { fish.x = bounds.maxX; fish.vx *= -1; }
        if (fish.y < bounds.minY) { fish.y = bounds.minY; fish.vy *= -1; }
        if (fish.y > bounds.maxY) { fish.y = bounds.maxY; fish.vy *= -1; }

        // Update element
        const el = document.getElementById(`fish-${fish.id}`);
        if (el) {
            el.style.left = fish.x + 'px';
            el.style.top = fish.y + 'px';

            // Face direction of movement (preserve size)
            const size = fish.size || fish.type.size || 1;
            if (fish.vx < 0) {
                el.style.transform = `scale(${size}) scaleX(-1)`;
            } else {
                el.style.transform = `scale(${size})`;
            }
        }
    });

    // Also move baby fish (slower so easier to click!) - AND they eat food!
    babyFishes.forEach(baby => {
        // Look for nearby food
        let nearestFood = null;
        let nearestDist = 200;

        foodPieces.forEach(foodPiece => {
            if (foodPiece.eaten) return;
            const dx = foodPiece.x - baby.x;
            const dy = foodPiece.y - baby.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < nearestDist) {
                nearestDist = dist;
                nearestFood = foodPiece;
            }
        });

        // If food nearby, swim toward it!
        if (nearestFood) {
            const dx = nearestFood.x - baby.x;
            const dy = nearestFood.y - baby.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            // Eat the food if close enough
            if (dist < 20) {
                nearestFood.eaten = true;
                nearestFood.el.remove();
                foodPieces = foodPieces.filter(f => f.id !== nearestFood.id);

                // Baby earns a little less
                coins += 1;
                updateDisplay();
                saveGame();

                const el = document.getElementById(`baby-${baby.id}`);
                if (el) {
                    el.classList.add('eating');
                    setTimeout(() => el.classList.remove('eating'), 300);
                }
                showFloatingText(baby.x, baby.y, '+1 🪙');
            } else {
                // Swim toward food (a bit slower than adults)
                baby.vx = (dx / dist) * 2;
                baby.vy = (dy / dist) * 2;
            }
        } else {
            // Slow random movement when no food
            if (Math.random() < 0.02) {
                baby.vx = (Math.random() - 0.5) * 1;
                baby.vy = (Math.random() - 0.5) * 0.5;
            }
            // Gradual slow down
            baby.vx *= 0.98;
            baby.vy *= 0.98;
        }

        baby.x += baby.vx;
        baby.y += baby.vy;

        // Bounce off walls (using dynamic bounds)
        if (baby.x < bounds.minX) { baby.x = bounds.minX; baby.vx *= -1; }
        if (baby.x > bounds.maxX) { baby.x = bounds.maxX; baby.vx *= -1; }
        if (baby.y < bounds.minY) { baby.y = bounds.minY; baby.vy *= -1; }
        if (baby.y > bounds.maxY) { baby.y = bounds.maxY; baby.vy *= -1; }

        const el = document.getElementById(`baby-${baby.id}`);
        if (el) {
            el.style.left = baby.x + 'px';
            el.style.top = baby.y + 'px';
            if (baby.vx < 0) {
                el.classList.add('facing-left');
            } else {
                el.classList.remove('facing-left');
            }
        }
    });

    requestAnimationFrame(gameLoop);
}

// Spawn a baby fish!
function spawnBabyFish() {
    // Pick a random parent fish type
    const parent = fishes[Math.floor(Math.random() * fishes.length)];

    const baby = {
        id: Date.now() + Math.random(),
        type: parent.type,
        x: parent.x + (Math.random() - 0.5) * 50,
        y: parent.y + (Math.random() - 0.5) * 50,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        sellPrice: Math.floor(parent.type.price * 0.6),  // Sell for 60% of buy price
        bornAt: Date.now()  // Track when born for growing up!
    };

    babyFishes.push(baby);
    renderBabyFish(baby);
    showNotification(`A baby ${parent.type.name} was born! Sell or wait for it to grow!`);
}

// Baby grows into an adult!
function growBabyToAdult(baby) {
    // Remove from babies array
    babyFishes = babyFishes.filter(b => b.id !== baby.id);

    // Get baby position before removing
    const babyX = baby.x;
    const babyY = baby.y;

    // Remove baby element with grow animation
    const babyEl = document.getElementById(`baby-${baby.id}`);
    if (babyEl) {
        babyEl.classList.add('growing');
        setTimeout(() => babyEl.remove(), 500);
    }

    // Create new adult fish at same position (after animation)
    setTimeout(() => {
        const fish = {
            id: Date.now() + Math.random(),
            type: baby.type,
            x: babyX,
            y: babyY,
            vx: (Math.random() - 0.5) * baby.type.speed * 2,
            vy: (Math.random() - 0.5) * baby.type.speed,
            targetX: null,
            targetY: null
        };

        fishes.push(fish);
        renderFish(fish);
        updateDisplay();
        saveGame();

        showNotification(`Your baby ${baby.type.name} grew up!`);
        showFloatingText(babyX, babyY, 'Grown up!');
    }, 400);
}

// Render baby fish (smaller, clickable to sell)
function renderBabyFish(baby) {
    const el = document.createElement('div');
    el.className = 'fish baby-fish';
    el.id = `baby-${baby.id}`;
    el.innerHTML = `<div class="fish-body">${baby.type.emoji}</div><div class="sell-tag">Sell: ${baby.sellPrice}🪙</div>`;
    el.style.left = baby.x + 'px';
    el.style.top = baby.y + 'px';

    // Click to sell!
    el.addEventListener('click', (e) => {
        e.stopPropagation();
        sellBabyFish(baby);
    });

    fishContainer.appendChild(el);
}

// Sell a baby fish
function sellBabyFish(baby) {
    coins += baby.sellPrice;
    updateDisplay();
    saveGame();

    // Remove baby
    const el = document.getElementById(`baby-${baby.id}`);
    if (el) {
        el.classList.add('sold');
        setTimeout(() => el.remove(), 300);
    }
    babyFishes = babyFishes.filter(b => b.id !== baby.id);

    showFloatingText(baby.x, baby.y, `+${baby.sellPrice} 🪙`);
    showNotification(`Sold baby ${baby.type.name} for ${baby.sellPrice} coins!`);
}

// Start bubble animation
function startBubbles() {
    setInterval(() => {
        if (Math.random() < 0.3) {
            createBubble();
        }
    }, 500);
}

// Create a bubble
function createBubble() {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    const size = 5 + Math.random() * 15;
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    bubble.style.left = (50 + Math.random() * 700) + 'px';
    bubble.style.bottom = '50px';
    bubble.style.animationDuration = (3 + Math.random() * 4) + 's';
    bubblesContainer.appendChild(bubble);

    setTimeout(() => bubble.remove(), 7000);
}

// Update display
function updateDisplay() {
    coinCountEl.textContent = coins;
    foodCountEl.textContent = food;
    fishCountEl.textContent = fishes.length;
}

// Show notification
function showNotification(message) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notif = document.createElement('div');
    notif.className = 'notification';
    notif.textContent = message;
    document.body.appendChild(notif);

    setTimeout(() => notif.remove(), 2000);
}

// Show floating text (like +2 coins)
function showFloatingText(x, y, text) {
    const floater = document.createElement('div');
    floater.className = 'floating-text';
    floater.textContent = text;
    floater.style.left = x + 'px';
    floater.style.top = y + 'px';
    fishContainer.appendChild(floater);

    setTimeout(() => floater.remove(), 1000);
}

// Save game to localStorage
function saveGame() {
    const save = {
        coins,
        food,
        fishes: fishes.map(f => ({
            type: f.type.id,
            x: f.x,
            y: f.y
        })),
        decorations: decorations.map(d => ({
            type: d.type.id,
            x: d.x
        }))
    };
    localStorage.setItem('kaylaAquarium', JSON.stringify(save));
}

// Load game from localStorage
function loadGame() {
    const saved = localStorage.getItem('kaylaAquarium');
    if (saved) {
        const save = JSON.parse(saved);
        coins = save.coins || 50;
        food = save.food || 5;

        // Restore fish
        if (save.fishes) {
            save.fishes.forEach(f => {
                const fishType = FISH_TYPES.find(t => t.id === f.type);
                if (fishType) {
                    const fish = {
                        id: Date.now() + Math.random(),
                        type: fishType,
                        x: f.x,
                        y: f.y,
                        vx: (Math.random() - 0.5) * fishType.speed * 2,
                        vy: (Math.random() - 0.5) * fishType.speed,
                        targetX: null,
                        targetY: null
                    };
                    fishes.push(fish);
                    renderFish(fish);
                }
            });
        }

        // Restore decorations
        if (save.decorations) {
            save.decorations.forEach(d => {
                const decorType = DECOR_TYPES.find(t => t.id === d.type);
                if (decorType) {
                    const decoration = {
                        id: Date.now() + Math.random(),
                        type: decorType,
                        x: d.x
                    };
                    decorations.push(decoration);
                    renderDecoration(decoration);
                }
            });
        }
    }
}

// Start!
init();
