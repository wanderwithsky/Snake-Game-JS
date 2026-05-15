const board = document.querySelector(".board")
const startBtn = document.querySelector(".btn-start")
const modal = document.querySelector(".modal")
const startGameModal = document.querySelector(".start-game")
const gameOverModal = document.querySelector(".game-over")
const restartBtn = document.querySelector(".btn-restart")
const highScoreElement = document.querySelector("#high-score")
const scoreElement = document.querySelector("#score")
const timeElement = document.querySelector("#time")

const blockWidth = 30
const blockHeight = 30

let highScore = 0
let score = 0
let time = `00:00`

const cols = Math.floor(board.clientWidth / blockWidth)
const rows = Math.floor(board.clientHeight / blockHeight)
let intervalId = null

let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
}
const blocks = []
let snake = [{
    x: 1,
    y: 3
},
]

let direction = 'down'

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div")
        block.classList.add("block")
        board.appendChild(block)
        // block.innerText = `${row}-${col}`
        blocks[`${row}, ${col}`] = block

    }
}

function render() {
    let head = null

    blocks[`${food.x}, ${food.y}`].classList.add("food")

    if (direction === "left") {
        head = {
            x: snake[0].x,
            y: snake[0].y - 1
        }
    }
    else if (direction === "right") {
        head = {
            x: snake[0].x,
            y: snake[0].y + 1
        }
    }
    else if (direction === "down") {
        head = {
            x: snake[0].x + 1,
            y: snake[0].y
        }
    }
    else {
        head = {
            x: snake[0].x - 1,
            y: snake[0].y
        }
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        // alert("Game Over")
        clearInterval(intervalId)

        modal.style.display = "flex"
        startGameModal.style.display = "none"
        gameOverModal.style.display = "flex"
        return
    }
    // food consume logic
    if (head.x == food.x && head.y == food.y) {
        blocks[`${food.x}, ${food.y}`].classList.remove("food")
        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        }
        blocks[`${food.x}, ${food.y}`].classList.add("food")

        snake.unshift(head)
    }

    snake.forEach((segment) => {
        blocks[`${segment.x}, ${segment.y}`].classList.remove("fill")
    })

    snake.unshift(head)
    snake.pop()

    snake.forEach((segment) => {
        blocks[`${segment.x}, ${segment.y}`].classList.add("fill")
    })
}
// intervalId = setInterval(() => {
//     render()
// }, 400);

startBtn.addEventListener("click", () => {
    intervalId = setInterval(() => {
        render()
    }, 300)
    modal.style.display = "none";
})


restartBtn.addEventListener("click", function () {

    blocks[`${food.x}, ${food.y}`].classList.remove("food")
    direction = "down"

    snake.forEach((segment) => {
        blocks[`${segment.x}, ${segment.y}`].classList.remove("fill")
    })
    modal.style.display = "none"

    snake = [{
        x: 1,
        y: 3
    }]
    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    }

    intervalId = setInterval(() => {
        render()
    }, 300)

})

addEventListener("keydown", (event) => {
    if (event.key == "ArrowUp") {
        direction = "up"
    }
    else if (event.key == "ArrowLeft") {
        direction = "left"
    }
    else if (event.key == "ArrowDown") {
        direction = "down"
    }
    else {
        direction = "right"
    }

})

