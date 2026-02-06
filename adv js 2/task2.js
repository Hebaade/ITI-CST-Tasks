function linkedList(start, end, step) {
    if (step <= 0) throw "Step must be greater than 0.";

    var arr = [];

    function fill() {
        if (start < end) {
            for (var i = start; i <= end; i += step) arr.push(i);
        } else if (start > end) {
            for (var i = start; i >= end; i -= step) arr.push(i);
        }
        else{
            throw "start = end"
        }
    }
    fill();

    this.getList = function () {
        return arr.slice();
    };

    function isDescending() {
        return arr.length > 1 && arr[0] > arr[1];
    }

    function validate(value) {
        if (arr.indexOf(value) !== -1)
            throw "Duplicate value not allowed.";

        if (arr.length > 1) {
            if (Math.abs(arr[0] - value) % step !== 0)
                throw "Value does not match the sequence pattern.";
        }
    }

    this.append = function (value) {
        validate(value);

        if (isDescending()) {
            if (value !== arr[arr.length - 1] - step)
                throw "Invalid append position";
        } else {
            if (value !== arr[arr.length - 1] + step)
                throw "Invalid append position";
        }

        arr.push(value);
    };

    this.prepend = function (value) {
        validate(value);

        if (isDescending()) {
            if (value !== arr[0] + step)
                throw "Invalid prepend position";
        } else {
            if (value !== arr[0] - step)
                throw "Invalid prepend position";
        }

        arr.unshift(value);
    };

    this.pop = function () {
        if (arr.length === 0) throw "List is empty.";
        return arr.pop();
    };

    this.dequeue = function () {
        if (arr.length === 0) throw "List is empty.";
        return arr.shift();
    };
}


// var seq = new linkedList(10, 0, 2);

// console.log(seq.getList()); 

// seq.pop();     
// seq.dequeue();  

// seq.prepend(10);
// seq.prepend(12);
// seq.append(0);
// seq.append(-2);
// seq.prepend(14);
// seq.prepend(16);
// seq.append(-4);
// console.log(seq.getList()); 
