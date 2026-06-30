function greet() {

    document.getElementById("output").textContent =
        "Hello from Function Declaration!";

}

const sayGoodbye = function () {

    document.getElementById("output").textContent =
        "Goodbye from Function Expression!";

};

const showThanks = () => {

    document.getElementById("output").textContent =
        "Thanks from Arrow Function!";

};
