// №1
/*let person = {
    firstName: 'Иван',
    lastName: 'Петров'
}
function hello() {
    console.log('Добро пожаловать, ' + this.firstName + ' ' + this.lastName + '!');
}
hello.call(person);

// №2
const elem = document.getElementById('elem');

function hello(firstName, lastName) {
    console.log(this.value +', ' + firstName + ' ' + lastName + '!');
}
hello.apply(elem, ['Иван', 'Петров']);


// №3
const elem = document.getElementById('elem');

function hello(firstName, lastName) {
    console.log(this.value +', ' + firstName + ' ' + lastName + '!');
}

const boundHello = hello.bind(elem);

boundHello('Иван', 'Петров');
boundHello('Мария', 'Иванова');


// №5
function func() {
    const storage = [];
    return (item) => {
        storage.push(item);
        return storage ;
    };
}

const store = func();
store(3); // [3]
store(5); // [3,5]
store(6); // [3,5, 6]


// №6
function decrease(num) {
    let closingNum = num;
    return () => --closingNum;
}

const decreaseOne = decrease(12);
console.log(decreaseOne()); // 11
console.log(decreaseOne()); // 10*/


// №7
const decreaseOne = decrease(2);
function decrease(num) {
    let closingNum = num;
    return () => (closingNum <= 0 ? 'Отсчет окончен' : --closingNum);
}
console.log(decreaseOne()); // 1
console.log(decreaseOne()); // 0
console.log(decreaseOne()); // 'Отсчет окончен'