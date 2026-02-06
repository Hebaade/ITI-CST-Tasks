function definePrivateAccessor(obj, prop, initialValue, type) {
  let privateValue = initialValue;

  if (typeof initialValue !== type)
    throw new Error(prop + " must be " + type);

  Object.defineProperty(obj, prop, {
    get: function () {
      return privateValue;
    },
    set: function (val) {
      if (typeof val !== type)
        throw new Error(prop + " must be " + type);
      privateValue = val;
    },
    enumerable: false,
    configurable: false
  });
}

function Vehicle(speed, color) {
  if (new.target === Vehicle)
    throw new Error("Vehicle is abstract");

  definePrivateAccessor(this, "speed", speed, "number");
  definePrivateAccessor(this, "color", color, "number");
}

Vehicle.prototype.start = function () {
  return true;
};

Vehicle.prototype.stop = function () {
  return true;
};

Vehicle.prototype.turnLeft = function () {};
Vehicle.prototype.turnRight = function () {};

Vehicle.prototype.goForward = function (speed, accel) {};
Vehicle.prototype.goBackward = function (speed, accel) {};

Vehicle.prototype.toString = function () {
  return "Speed=" + this.speed + ", Color=" + this.color;
};

Vehicle.prototype.valueOf = function () {
  return this.speed;
};


function Bicycle(speed, color) {
  Vehicle.call(this, speed, color);
}

Bicycle.prototype = Object.create(Vehicle.prototype);
Bicycle.prototype.constructor = Bicycle;

Bicycle.prototype.ringBell = function () {};

Bicycle.prototype.toString = function () {
  return "Bicycle → " + Vehicle.prototype.toString.call(this);
};

function MotorVehicle(speed, color, sizeOfEngine, licencePlate) {
  Vehicle.call(this, speed, color);

  definePrivateAccessor(this, "sizeOfEngine", sizeOfEngine, "number");
  definePrivateAccessor(this, "licencePlate", licencePlate, "string");
}

MotorVehicle.prototype = Object.create(Vehicle.prototype);
MotorVehicle.prototype.constructor = MotorVehicle;

MotorVehicle.prototype.getSizeOfEngine = function () {
  return this.sizeOfEngine;
};

MotorVehicle.prototype.getLicensePlate = function () {
  return this.licencePlate;
};

MotorVehicle.prototype.toString = function () {
  return "MotorVehicle → " +
    Vehicle.prototype.toString.call(this) +
    ", Engine=" + this.sizeOfEngine;
};


function Car(speed, color, engine, plate, doors, wheels, weight) {
  MotorVehicle.call(this, speed, color, engine, plate);

  definePrivateAccessor(this, "numOfDoors", doors, "number");
  definePrivateAccessor(this, "numWheels", wheels, "number");
  definePrivateAccessor(this, "weight", weight, "number");
}

Car.prototype = Object.create(MotorVehicle.prototype);
Car.prototype.constructor = Car;

Car.prototype.switchOnAirCon = function () {};

Car.prototype.getNumOfDoors = function () {
  return this.numOfDoors;
};

Car.prototype.toString = function () {
  return "Car → " +
    MotorVehicle.prototype.toString.call(this) +
    ", Doors=" + this.numOfDoors;
};

Car.prototype.valueOf = function () {
  return this.weight;
};

function DumpTruck(speed, color, engine, plate, load, wheels, weight) {
  MotorVehicle.call(this, speed, color, engine, plate);

  definePrivateAccessor(this, "loadCapacity", load, "number");
  definePrivateAccessor(this, "numWheels", wheels, "number");
  definePrivateAccessor(this, "weight", weight, "number");
}

DumpTruck.prototype = Object.create(MotorVehicle.prototype);
DumpTruck.prototype.constructor = DumpTruck;

DumpTruck.prototype.raiseLoad = function () {};
DumpTruck.prototype.lowerLoad = function () {};

DumpTruck.prototype.toString = function () {
  return "DumpTruck → " +
    MotorVehicle.prototype.toString.call(this) +
    ", Load=" + this.loadCapacity;
};

DumpTruck.prototype.valueOf = function () {
  return this.loadCapacity;
};


let bike = new Bicycle(20, 1);
let car = new Car(120, 2, 2000, "ABC123", 4, 4, 1500);
let truck = new DumpTruck(80, 3, 5000, "TRK999", 10000, 6, 7000);

console.log(bike.toString());
console.log(car.toString());
console.log(truck.toString());

console.log(car + truck);
