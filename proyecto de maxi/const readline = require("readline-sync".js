const readline = require("readline-sync")

// ---------------------------
// DATOS DEL JUEGO
// ---------------------------

let accounts = []

let coins = 100

let inventario = []

let tienda_armas = [
["espada",50,10],
["pistola",80,15],
["laser",120,20],
["rifle",150,25],
["escopeta",200,30],
["cañon",300,40]
]

// ---------------------------
// CREAR CUENTA
// ---------------------------

function crearCuenta(){

console.log("\n--- CREAR CUENTA WATERFIRE ---")

let nombre = readline.question("nombre: ")
let nacimiento = readline.question("fecha nacimiento: ")
let usuario = readline.question("usuario: ")
let contraseña = readline.question("contraseña: ")

let cuenta = {
nombre:nombre,
nacimiento:nacimiento,
usuario:usuario,
contraseña:contraseña
}

accounts.push(cuenta)

console.log("cuenta creada correctamente")
}

// ---------------------------
// INICIAR SESION
// ---------------------------

function iniciarSesion(){

console.log("\n--- INICIAR SESION ---")

let usuario = readline.question("usuario: ")
let contraseña = readline.question("contraseña: ")

for(let acc of accounts){

if(acc.usuario === usuario && acc.contraseña === contraseña){

console.log("bienvenido",acc.nombre)
menuPrincipal()
return
}

}

console.log("usuario o contraseña incorrectos")
}

// ---------------------------
// TIENDA
// ---------------------------

function tienda(){

while(true){

console.log("\n--- TIENDA ARMAS ---")
console.log("tus monedas:",coins)

tienda_armas.forEach((arma,i)=>{
console.log(i+1,"-",arma[0],"🪙",arma[1],"daño:",arma[2])
})

console.log("0 salir")

let opcion = Number(readline.question("elige objeto: "))

if(opcion === 0){
return
}

let objeto = tienda_armas[opcion-1]

let nombre = objeto[0]
let precio = objeto[1]

if(coins >= precio){

coins -= precio
inventario.push(objeto)

console.log("compraste",nombre)

}else{

console.log("monedas insuficientes")

}

}

}

// ---------------------------
// INVENTARIO
// ---------------------------

function inventarioMenu(){

while(true){

console.log("\n--- INVENTARIO ---")

if(inventario.length === 0){
console.log("inventario vacio")
}else{

inventario.forEach((item,i)=>{
console.log(i+1,"-",item[0],"daño:",item[2])
})

}

console.log("1 vender objeto")
console.log("0 volver")

let opcion = readline.question("opcion: ")

if(opcion === "0"){
return
}

if(opcion === "1"){

if(inventario.length === 0){
console.log("no hay objetos")
continue
}

let numero = Number(readline.question("numero del objeto: "))

let item = inventario[numero-1]

let precio = item[1]

let ganancia = Math.floor(precio/2)

console.log("estas seguro que quieres vender",item[0],"?")

console.log("1 vender")
console.log("2 cancelar")

let confirm = readline.question("opcion: ")

if(confirm === "1"){

coins += ganancia

inventario.splice(numero-1,1)

console.log("objeto vendido")
console.log("ganaste",ganancia,"monedas")

}else{

console.log("venta cancelada")

}

}

}

}

// ---------------------------
// CONFIGURACION
// ---------------------------

function configuracion(){

while(true){

console.log("\n--- CONFIGURACION ---")

console.log("1 salir de cuenta")
console.log("2 invitar amigo")
console.log("3 agregar cuenta")
console.log("0 volver")

let opcion = readline.question("opcion: ")

if(opcion === "1"){
console.log("sesion cerrada")
inicio()
return
}

if(opcion === "2"){
console.log("invitacion enviada")
}

if(opcion === "3"){
crearCuenta()
}

if(opcion === "0"){
return
}

}

}

// ---------------------------
// JUGAR
// ---------------------------

function jugar(){

console.log("\n--- JUEGO ---")
console.log("modo juego en desarrollo")

}

// ---------------------------
// MENU PRINCIPAL
// ---------------------------

function menuPrincipal(){

while(true){

console.log("\n--- MENU PRINCIPAL ---")

console.log("1 jugar")
console.log("2 tienda")
console.log("3 inventario")
console.log("4 configuracion")

let opcion = readline.question("elige opcion: ")

if(opcion === "1"){
jugar()
}

if(opcion === "2"){
tienda()
}

if(opcion === "3"){
inventarioMenu()
}

if(opcion === "4"){
configuracion()
}

}

}

// ---------------------------
// PANTALLA INICIO
// ---------------------------

function inicio(){

while(true){

console.log("\n🔥 💧 WATERFIRE GAME")

console.log("1 iniciar sesion ")
console.log("3 crear cuenta")

let opcion = readline.question("elige: ")

if(opcion === "1"){
iniciarSesion()
}

if(opcion === "3"){
crearCuenta()
}

}

}
Image = player.png
// ---------------------------
// INICIAR JUEGO
// ---------------------------

inicio()