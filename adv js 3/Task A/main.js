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

function Rectangle(width, height, fromSquare = false) {
  Shape.call(this, width, height);

  if (!fromSquare) {
    Rectangle.count = (Rectangle.count || 0) + 1;
  }
}

Rectangle.prototype = Object.create(Shape.prototype);
Rectangle.prototype.constructor = Rectangle;

Rectangle.prototype.area = function () {
  return this.width * this.height;
};

Rectangle.prototype.perimeter = function () {
  return 2 * (this.width + this.height);
};

Rectangle.prototype.toString = function () {
  return "Rectangle : width: " + this.width +
         ", height: " + this.height +
         ", area: " + this.area() +
         ", perimeter: " + this.perimeter();
};

Rectangle.prototype.valueOf = function () {
  return this.area();
};

function Square(side) {
  Rectangle.call(this, side, side, true);
  Square.count = (Square.count || 0) + 1;
}

Square.prototype = Object.create(Rectangle.prototype);
Square.prototype.constructor = Square;

Square.prototype.toString = function () {
  return "Square : side: " + this.width +
         ", area: " + this.area() +
         ", perimeter: " + this.perimeter();
};

let r1 = new Rectangle(10, 6);
let r2 = new Rectangle(5, 4);
let s1 = new Square(4);
let s2 = new Square(7);


console.log(r1.toString());
console.log(s1.toString());

console.log(r1 + r2);
console.log(r1 - r2);

console.log("Rectangle count =", Rectangle.count);
console.log("Square count =", Square.count);
