//from https://codepen.io/Dan-Silva-the-vuer/pen/gOVJEYe

const canvas = document.createElement('canvas');
canvas.style = `width: 100%;
  height: 100%;
  z-index: 999999;
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;`;
document.body.appendChild(canvas);
const ctx = canvas.getContext("2d", { willReadFrequently: false });

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let lengthFish = 20;

// 🔮 you can change config the project with this root
const root = {
  quantity: 3,
  vel: 1,
  maxVel: 5,
  lengthFish: lengthFish,
  extensionFish: lengthFish / 2,
  color: {
    firstColor: `white`,
    secondColor: `yellow`
  },
  randomColor: true,
  mouseChangeColor: true,
  mouseFollowFish: true
};

class Fish {
  constructor(x, y, length, speed, quantity, color) {
    this.head = { x: x, y: y, dx: 1, dy: 1 };
    this.tails = [];
    this.length = length;
    this.speed = speed;
    this.quantity = quantity;
    this.color = color;

    for (let i = 0; i < quantity; i++) {
      this.tails.push({ x: x, y: y });
    }

    addEventListener("mousemove", (e) => {
      if (root.mouseFollowFish) {
        this.moveMouseCord(e);
      }
    });
  }

  draw() {
    ctx.beginPath();
    ctx.lineWidth = 5;
    ctx.strokeStyle = this.color.secondColor;
    ctx.moveTo(this.head.x, this.head.y);

    this.tails.forEach((tail) => {
      ctx.lineTo(tail.x, tail.y);
    });

    ctx.stroke();
  }

  colisionWithWall() {
    if (this.head.x + this.length > canvas.width || this.head.x < this.length) {
      this.head.dx *= -1;
    }

    if (
      this.head.y + this.length > canvas.height ||
      this.head.y < this.length
    ) {
      this.head.dy *= -1;
    }
  }

  randomMove() {
    let random = Math.floor(Math.random() * 100);

    if (random < 25) {
      this.head.dx += (Math.random() - 0.5) * this.speed;
    } else if (random >= 25 && random < 50) {
      this.head.dy += (Math.random() - 0.5) * this.speed;
    } else if (random >= 50 && random < 75) {
      this.head.dx -= (Math.random() - 0.5) * this.speed;
    } else {
      this.head.dy -= (Math.random() - 0.5) * this.speed;
    }

    this.head.x += this.head.dx;
    this.head.y += this.head.dy;
  }

  checkingMaxSpeed() {
    const maxSpeed = root.maxVel;

    this.head.dx = Math.max(Math.min(this.head.dx, maxSpeed), -maxSpeed);

    this.head.dy = Math.max(Math.min(this.head.dy, maxSpeed), -maxSpeed);

    if (this.head.dx >= maxSpeed || this.head.dy >= maxSpeed) {
      this.head.dx = (Math.random() - 0.5) * this.speed;

      this.head.dx = (Math.random() - 0.5) * this.speed;
    }
  }

  drawPoints() {
    ctx.fillStyle = this.color.secondColor;
    ctx.beginPath();
    ctx.arc(this.head.x, this.head.y, 5, 0, 2 * Math.PI);
    ctx.fill();

    this.tails.forEach((tail, i) => {
      ctx.beginPath();
      ctx.arc(tail.x, tail.y, 1 * i, 1 / i, 1 * Math.PI);
      ctx.fillStyle = this.color.firstColor;
      ctx.fill();
      ctx.closePath();
    });
  }

  drawWings() {
    const angle = Math.atan2(this.head.y, this.head.x);

    ctx.beginPath();
    const firstWings = this.tails.slice(0, 5);
    const secondWings = this.tails.slice(8, 12);

    firstWings.forEach((tail, i) => {
      ctx.beginPath();

      ctx.arc(
        tail.x - Math.cos(angle),
        tail.y - Math.sin(angle),
        (this.quantity / 2) * i,
        1 / i,
        1 * Math.PI
      );

      ctx.fillStyle = this.color.secondColor;
      ctx.fill();
      ctx.closePath();
    });

    secondWings.forEach((tail, i) => {
      ctx.beginPath();
      ctx.arc(
        tail.x - Math.cos(angle),
        tail.y - Math.sin(angle),
        10 * i,
        1 / i,
        1 * Math.PI
      );
      ctx.fillStyle = this.color.secondColor;
      ctx.fill();
      ctx.closePath();
    });
  }

  drawHeadFish() {
    ctx.beginPath();
    ctx.arc(this.head.x, this.head.y, 15, 0, 2 * Math.PI);
    ctx.fillStyle = this.color.firstColor;
    ctx.fill();
    ctx.closePath();
  }
  drawBodyFish() {
    ctx.beginPath();
    this.tails.forEach((tail, i) => {
      ctx.arc(tail.x, tail.y, this.quantity - i + 1, 0, 2 * Math.PI);
      ctx.fillStyle = this.color.firstColor;
      ctx.fill();
      ctx.closePath();
    });
  }

  drawFish() {
    this.drawHeadFish();
    this.drawWings();
    this.drawBodyFish();
  }

  moveMouseCord(mouse) {
    this.head.x = mouse.x;
    this.head.y = mouse.y;
  }

  moveTail() {
    for (let i = 0; i < this.tails.length; i++) {
      let target = i === 0 ? this.head : this.tails[i - 1];
      let tail = this.tails[i];

      const dx = target.x - tail.x;
      const dy = target.y - tail.y;
      const angle = Math.atan2(dy, dx);

      tail.x = target.x - Math.cos(angle) * this.length;
      tail.y = target.y - Math.sin(angle) * this.length;
    }
  }
  update() {
    this.moveTail();
    this.draw();
    this.drawPoints();
    this.colisionWithWall();
    this.checkingMaxSpeed();
    this.randomMove();
    this.drawFish();
  }
}

class Workspace {
  constructor() {
    this.fishs = [];
    this.createFish();

    canvas.addEventListener("click", () => {
      if (root.mouseChangeColor) {
        this.fishs.forEach((fish) => {
          fish.color = randomColor();
        });
      }
    });
  }

  createFish() {
    for (let i = 0; i < root.quantity; i++) {
      this.fishs.push(
        new Fish(
          Math.random() * canvas.width,
          Math.random() * canvas.height,
          root.extensionFish,
          root.vel,
          root.lengthFish,
          root.randomColor ? randomColor() : root.color
        )
      );
    }
  }

  clear() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  update() {
    this.clear();
    this.fishs.forEach((fish) => {
      fish.update();
    });
    requestAnimationFrame(this.update.bind(this));
  }
}

function randomColor() {
  let r, g, b;

  let max = 160;
  let min = 30;

  r = Math.floor(Math.random() * max) + min;
  g = Math.floor(Math.random() * max) + min;
  b = Math.floor((Math.random() * max) / 0.2) + min;

  return {
    firstColor: `rgba(${r},${g},${b},0.8)`,
    secondColor: `rgba(${r / 2},${g / 2},${b / 2},0.8)`
  };
}

addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const workspace = new Workspace();
workspace.update();
