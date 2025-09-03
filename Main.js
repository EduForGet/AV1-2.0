const Matrix = require("./Matrix")
const Vector = require("./Vector")



const c = new Vector(3, [[2],[5],[8]], "column")
const r = new Vector(3,[7,8,9],"row")

c.print()
c.set(2,777)
console.log(c.get(2))
c.print()
//testes para o vetor coluna

console.log("----------------------------------------------------------------")

r.print()
r.set(2,777)
console.log(r.get(2))
r.print()
//testes para o vetor linha


console.log("----------------------------------------------------------------")



 const m = new Matrix(3, 3, [

        [1,2,3],
        [4,5,6],
        [7,8,9]
    
]);

m.print()
m.set(1,1,200)
console.log(m.get(1,1))
m.print()
//testes para a matriz









