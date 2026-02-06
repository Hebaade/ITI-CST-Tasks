function Shape(width, height) {
  if (new.target === Shape) {
    throw new Error("Shape is abstract and cannot be instantiated");
  }

  Object.defineProperties(this, {
    width: {
      value: width,
      writable: false,
      enumerable: false,
      configurable: false
    },
    height: {
      value: height,
      writable: false,
      enumerable: false,
      configurable: false
    }
  });
}

function Rectangle(width, height, isFromSquare) {
  if (!isFromSquare && Rectangle._instance) {
    throw new Error("Only one Rectangle instance is allowed");
  }

  Shape.call(this, width, height);
  if (!isFromSquare) {
    Rectangle._instance = this;
  }
}
Rectangle._instance = null;

Rectangle.prototype = Object.create(Shape.prototype);
Rectangle.prototype.constructor = Rectangle;

Rectangle.prototype.area = function () {
  return this.width * this.height;
};

Rectangle.prototype.perimeter = function () {
  return 2 * (this.width + this.height);
};

Rectangle.prototype.toString = function () {
  return "Rectangle: width=" + this.width +
         ", height=" + this.height +
         ", area=" + this.area() +
         ", perimeter=" + this.perimeter();
};

Rectangle.prototype.valueOf = function () {
  return this.area();
};

function Square(side) {
  if (Square._instance) {
    throw new Error("Only one Square instance is allowed");
  }
  Rectangle.call(this, side, side, true);
  
  Square._instance = this;
  Square.count++;
}

Square._instance = null;
Square.count = 0;

Square.prototype = Object.create(Rectangle.prototype);
Square.prototype.constructor = Square;

Square.prototype.toString = function () {
  return "Square: side=" + this.width +
         ", area=" + this.area() +
         ", perimeter=" + this.perimeter();
};

let r1 = new Rectangle(10, 6);
console.log(r1.toString());

let s1 = new Square(4);
console.log(s1.toString());
console.log("r1 + s1 =", r1 + s1); 
console.log("r1 - s1 =", r1 - s1); 
console.log("Square count =", Square.count); 

try {
  let r2 = new Square(5);
  console.log("ERROR");
} catch (e) {
  console.log(e.message);
}
try {
  let r2 = new Rectangle(5,8);
  console.log("ERROR");
} catch (e) {
  console.log(e.message);
}