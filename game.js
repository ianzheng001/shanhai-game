import { Game } from './gameCore.js'

const canvas = document.getElementById('gameCanvas')
const ctx = canvas.getContext('2d')

canvas.width = 750
canvas.height = 1334

let game = null
let lastTime = 0

const assetPaths = {
  backgrounds: {
    qingqiu: 'assets/backgrounds/qingqiu.png',
    kunlun: 'assets/backgrounds/kunlun.png',
    guixu: 'assets/backgrounds/guixu.png'
  },
  sprites: {
    player: 'sprites/player.png',
    player_up: 'sprites/player_up.png',
    player_down: 'sprites/player_down.png',
    player_left: 'sprites/player_left.png',
    player_right: 'sprites/player_right.png',
    fox: 'sprites/fox.png',
    fox_hurt_0: 'sprites/fox_hurt_0.png',
    fox_hurt_1: 'sprites/fox_hurt_1.png',
    fox_hurt_2: 'sprites/fox_hurt_2.png',
    fox_death_0: 'sprites/fox_death_0.png',
    fox_death_1: 'sprites/fox_death_1.png',
    fox_death_2: 'sprites/fox_death_2.png',
    fox_death_3: 'sprites/fox_death_3.png',
    fox_death_4: 'sprites/fox_death_4.png',
    bird: 'sprites/bird.png',
    bird_hurt_0: 'sprites/bird_hurt_0.png',
    bird_hurt_1: 'sprites/bird_hurt_1.png',
    bird_hurt_2: 'sprites/bird_hurt_2.png',
    bird_death_0: 'sprites/bird_death_0.png',
    bird_death_1: 'sprites/bird_death_1.png',
    bird_death_2: 'sprites/bird_death_2.png',
    bird_death_3: 'sprites/bird_death_3.png',
    bird_death_4: 'sprites/bird_death_4.png',
    dragon: 'sprites/dragon.png',
    dragon_hurt_0: 'sprites/dragon_hurt_0.png',
    dragon_hurt_1: 'sprites/dragon_hurt_1.png',
    dragon_hurt_2: 'sprites/dragon_hurt_2.png',
    dragon_death_0: 'sprites/dragon_death_0.png',
    dragon_death_1: 'sprites/dragon_death_1.png',
    dragon_death_2: 'sprites/dragon_death_2.png',
    dragon_death_3: 'sprites/dragon_death_3.png',
    dragon_death_4: 'sprites/dragon_death_4.png'
  },
  ui: {
    foxtail: 'assets/ui/foxtail.png',
    kunlunjade: 'assets/ui/kunlunjade.png',
    dragonscale: 'assets/ui/dragonscale.png',
    thunderhammer: 'assets/ui/thunderhammer.png',
    windbow: 'assets/ui/windbow.png',
    firestaff: 'assets/ui/firestaff.png'
  },
  sounds: {
    attack: 'assets/sounds/attack.mp3',
    bgm: 'assets/sounds/bgm.mp3',
    charge: 'assets/sounds/charge.mp3',
    death: 'assets/sounds/death.mp3',
    fire: 'assets/sounds/fire.mp3',
    hurt: 'assets/sounds/hurt.mp3',
    monster_hurt: 'assets/sounds/monster_hurt.mp3',
    thunder: 'assets/sounds/thunder.mp3',
    ultimate: 'assets/sounds/ultimate.mp3',
    victory: 'assets/sounds/victory.mp3',
    wind: 'assets/sounds/wind.mp3'
  }
}

const loadedAssets = {
  images: {},
  audio: {}
}

function getCanvasCoordinates(clientX, clientY) {
  const rect = canvas.getBoundingClientRect()
  const scaleX = canvas.width / rect.width
  const scaleY = canvas.height / rect.height
  return {
    x: (clientX - rect.left) * scaleX,
    y: (clientY - rect.top) * scaleY
  }
}

function loadAssets() {
  return new Promise((resolve) => {
    let loadedCount = 0
    let totalAssets = 0
    
    const allPaths = []
    
    Object.keys(assetPaths.backgrounds).forEach(key => {
      allPaths.push({ key, path: assetPaths.backgrounds[key] })
    })
    Object.keys(assetPaths.sprites).forEach(key => {
      allPaths.push({ key, path: assetPaths.sprites[key] })
    })
    Object.keys(assetPaths.ui).forEach(key => {
      allPaths.push({ key, path: assetPaths.ui[key] })
    })
    
    totalAssets = allPaths.length
    
    if (totalAssets === 0) {
      resolve()
      return
    }
    
    allPaths.forEach(item => {
      const img = new Image()
      img.onload = () => {
        loadedAssets.images[item.key] = img
        loadedCount++
        drawLoadingProgress(loadedCount, totalAssets)
        if (loadedCount >= totalAssets) {
          resolve()
        }
      }
      img.onerror = () => {
        loadedCount++
        drawLoadingProgress(loadedCount, totalAssets)
        if (loadedCount >= totalAssets) {
          resolve()
        }
      }
      img.src = item.path
    })
  })
}

function drawLoadingProgress(current, total) {
  const progress = current / total
  
  ctx.fillStyle = '#1a1a2e'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  
  ctx.fillStyle = '#e94560'
  ctx.font = 'bold 28px Arial'
  ctx.textAlign = 'center'
  ctx.fillText('山海奇遇记', canvas.width / 2, canvas.height / 2 - 60)
  
  ctx.fillStyle = '#0f3460'
  const barWidth = canvas.width * 0.6
  const barHeight = 20
  const barX = (canvas.width - barWidth) / 2
  const barY = canvas.height / 2
  ctx.fillRect(barX, barY, barWidth, barHeight)
  
  ctx.fillStyle = '#e94560'
  ctx.fillRect(barX, barY, barWidth * progress, barHeight)
  
  ctx.fillStyle = '#ffffff'
  ctx.font = '16px Arial'
  ctx.fillText(`加载中... ${Math.floor(progress * 100)}%`, canvas.width / 2, barY + 50)
}

function initGame() {
  game = new Game(canvas, ctx, loadedAssets)
  
  canvas.addEventListener('touchstart', (e) => {
    if (game) {
      e.preventDefault()
      const touch = e.touches[0]
      const coords = getCanvasCoordinates(touch.clientX, touch.clientY)
      game.handleTouch(coords.x, coords.y)
    }
  }, { passive: false })
  
  canvas.addEventListener('touchmove', (e) => {
    if (game) {
      e.preventDefault()
      const touch = e.touches[0]
      const coords = getCanvasCoordinates(touch.clientX, touch.clientY)
      game.handleTouchMove(coords.x, coords.y)
    }
  }, { passive: false })
  
  canvas.addEventListener('touchend', (e) => {
    if (game) {
      e.preventDefault()
      const touch = e.changedTouches[0]
      const coords = getCanvasCoordinates(touch.clientX, touch.clientY)
      game.handleTouchEnd(coords.x, coords.y)
    }
  }, { passive: false })
  
  canvas.addEventListener('mousedown', (e) => {
    if (game) {
      const coords = getCanvasCoordinates(e.clientX, e.clientY)
      game.handleTouch(coords.x, coords.y)
    }
  })
  
  canvas.addEventListener('mousemove', (e) => {
    if (game) {
      const coords = getCanvasCoordinates(e.clientX, e.clientY)
      game.handleTouchMove(coords.x, coords.y)
    }
  })
  
  canvas.addEventListener('mouseup', (e) => {
    if (game) {
      const coords = getCanvasCoordinates(e.clientX, e.clientY)
      game.handleTouchEnd(coords.x, coords.y)
    }
  })
  
  lastTime = Date.now()
  gameLoop()
}

function gameLoop() {
  const now = Date.now()
  const deltaTime = (now - lastTime) / 1000
  lastTime = now
  
  if (game) {
    game.update(deltaTime)
    game.render()
  }
  
  requestAnimationFrame(gameLoop)
}

function main() {
  ctx.fillStyle = '#1a1a2e'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  
  ctx.fillStyle = '#e94560'
  ctx.font = '20px Arial'
  ctx.textAlign = 'center'
  ctx.fillText('正在加载资源...', canvas.width / 2, canvas.height / 2)
  
  loadAssets().then(() => {
    initGame()
  })
}

main()