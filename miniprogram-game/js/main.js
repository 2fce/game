const canvas = tt.createCanvas()
const ctx = canvas.getContext('2d')

const systemInfo = tt.getSystemInfoSync()
canvas.width = systemInfo.windowWidth
canvas.height = systemInfo.windowHeight

let score = 0
let gameState = 'ready'

class Ball {
  constructor() {
    this.radius = 30
    this.reset()
  }

  reset() {
    this.x = Math.random() * (canvas.width - this.radius * 2) + this.radius
    this.y = Math.random() * (canvas.height - this.radius * 2) + this.radius
    this.color = `hsl(${Math.random() * 360}, 70%, 60%)`
  }

  draw() {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
    ctx.fillStyle = this.color
    ctx.fill()
    ctx.closePath()
  }

  isClicked(clickX, clickY) {
    const distance = Math.sqrt(Math.pow(clickX - this.x, 2) + Math.pow(clickY - this.y, 2))
    return distance <= this.radius
  }
}

const ball = new Ball()

function drawBackground() {
  ctx.fillStyle = '#87CEEB'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
}

function drawScore() {
  ctx.fillStyle = '#333'
  ctx.font = 'bold 40px Arial'
  ctx.textAlign = 'center'
  ctx.fillText(`分数: ${score}`, canvas.width / 2, 60)
}

function drawText(text, y) {
  ctx.fillStyle = '#FFF'
  ctx.font = 'bold 30px Arial'
  ctx.textAlign = 'center'
  ctx.strokeStyle = '#333'
  ctx.lineWidth = 4
  ctx.strokeText(text, canvas.width / 2, y)
  ctx.fillText(text, canvas.width / 2, y)
}

function gameLoop() {
  drawBackground()
  
  if (gameState === 'ready') {
    drawText('点击屏幕开始', canvas.height / 2)
  } else if (gameState === 'playing') {
    ball.draw()
    drawScore()
  }
  
  requestAnimationFrame(gameLoop)
}

tt.onTouchStart((res) => {
  const touch = res.touches[0]
  
  if (gameState === 'ready') {
    gameState = 'playing'
    score = 0
    ball.reset()
  } else if (gameState === 'playing') {
    if (ball.isClicked(touch.clientX, touch.clientY)) {
      score++
      ball.reset()
    }
  }
})

gameLoop()
