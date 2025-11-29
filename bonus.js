/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function (init) {
    let currentNumber = init
    return {
        increment: function () {
            return currentNumber += 1
        },
        decrement: function () {
            return currentNumber -= 1
        },
        reset: function () {
            return currentNumber = init
        },
    }
};

/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */