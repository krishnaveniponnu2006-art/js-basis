document.write("Hello world!")
console.log("this is a statement")
console.warn("warning")
console.error("error")

let name1="krishnaveni"
console.log(name1)
let salary=25000
console.log(salary)
console.log(typeof(salary))
salary=75000
console.log(salary)
const pi=3.14
console.log(pi)


var isvalid = false
console.log(isvalid)

isvalid = true
console.log(isvalid)

let myAge
console.log(myAge)
console.log(100+200)
console.log(100-200)
console.log(100*200)
console.log(100/200)
console.log(10%5) //modulus operator
console.log(5**2) //exponent

let a=10
let b=20
let c = a+b
console.log('sum of ${a} and ${b} is ${c}')
c = a++

console.log(c)
let d
d = ++a
console.log(d)
let x = 5
//x = x+5
x+=5
console.log(x)
let y = 7
//y = x+y
y+=7
console.log(y)
// logical operators{
let flag1=true
let flag2=false
console.log(flag1 == flag2) //value comparison
console.log(flag1 === flag2) //value and type comparisom

console.log((flag1 != flag2)) || ((2<3))
console.log((flag1 != flag2)) && ((2<3))
// conditional statements

if (5>3){
    console.log("5 is greater than 3")
}
else if(5==3)
{
    console.log("5 is equal to 3")
}
else {
console.log("5 is lesser than 3")
}
let time = new Date().getHours()
console.log(time)
if (time<12){
    console.log("good morning")
}
else if (time<= 18)
{
console.log("good evening")
}
//loops
let sum = 0
for(let i=0;i<=10;i++)
{
    sum+=i
}
console.log(sum)

let m=1
for(let i=1;i<=10;i++){
    m*=i
}
console.log(m)
// reference types
// objects
let student={
    name:"krishnaveni",
    age:19,
    hobby:'music',
}
console.log(student)
console.log(student.age)
console.log(student.name)
const dog={
    name:"pikku",
    age:1,
}
console.log(dog.name)
console.log(dog.age)
//functions
//function definitions
function add(){
    let a=10
    let b=20
    let c = a+b
    console.log('sum of ${a} and ${b} is ${c}')
    

}
//function call
add()
function addnumbers(num1,num2)
{

}
let result = addnumbers(45,34)
console.log(result)
console.log(addnumbers(40,30))

//arrays
let seasons = ["winter","summer","spring"]
console.log(seasons)
console.log(seasons[0])

console.log(seasons[1])
console.log(seasons[2])
for(let i=0;i<seasons.length;i++)
{
    console.log(seasons[i])
}