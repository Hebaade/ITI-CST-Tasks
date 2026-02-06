function Rectangle(width, height) {
  this.width = width;
  this.height = height;

  let self = this; 

  function area() {
    return self.width * self.height;
  }

  function perimeter() {
    return (self.width + self.height) * 2;
  }

  this.display = function () {
    console.log(
      "width: " + self.width +
      ", height: " + self.height +
      ", Area: " + area() +
      ", Perimeter: " + perimeter()
    );
  };
}

let obj = new Rectangle(4, 2);
obj.display();
