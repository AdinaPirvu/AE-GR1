const obj = {
    name: "Adina",
    greet: function(){
        //console.log("Hello, "+ this.name);
        console.log(`Hello, ${this.name}`)
    },
    greet2: () => {
        console.log(`Hello, ${this.name}`)
    }
}

obj.name ="Gabriela"
obj.age =24
console.log(obj.age)

//delete obj.greet2;

//obj.greet()

const product = {
    price:25,
    name: 'Bottle',
    description: 'Aqua Carpatica'
}

const product2 = {
    ...product,
    price: 30
}

console.log(product2);