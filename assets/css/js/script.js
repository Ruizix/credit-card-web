/* =========================
   ELEMENTOS
========================= */
const num = document.getElementById("num");
const nam = document.getElementById("nam");
const exp = document.getElementById("exp");
const cvv = document.getElementById("cvv");

const number = document.getElementById("number");
const nameText = document.getElementById("name");
const expiry = document.getElementById("expiry");
const cvvText = document.getElementById("cvv-text");
const logo = document.getElementById("logo");

const card = document.getElementById("card");
const error = document.getElementById("error");
const loader = document.getElementById("loader");

/* =========================
   FORMATEO TARJETA
========================= */
num.addEventListener("input", ()=>{
let clean = num.value.replace(/\D/g,"");

/* LIMITE DINÁMICO */
if(clean.startsWith("3")) clean = clean.slice(0,15);
else clean = clean.slice(0,16);

/* FORMATO */
let formatted = clean.replace(/(.{4})/g,"$1 ").trim();
num.value = formatted;

number.textContent = formatted || "#### #### #### ####";

/* DETECCIÓN */
if(/^4/.test(clean)){
logo.textContent = "VISA";
}else if(/^5[1-5]/.test(clean)){
logo.textContent = "MASTERCARD";
}else{
logo.textContent = "CARD";
}
});

/* =========================
   NOMBRE
========================= */
nam.addEventListener("input",()=>{
nameText.textContent = nam.value.toUpperCase() || "NOMBRE";
});

/* =========================
   FECHA INTELIGENTE
========================= */
exp.addEventListener("input",()=>{
let v = exp.value.replace(/\D/g,"").slice(0,4);

if(v.length >= 3){
v = v.slice(0,2) + "/" + v.slice(2);
}

exp.value = v;
expiry.textContent = v || "MM/YY";
});

/* =========================
   CVV
========================= */
cvv.addEventListener("input",()=>{
cvv.value = cvv.value.replace(/\D/g,"").slice(0,3);
cvvText.textContent = cvv.value || "###";
});

/* FLIP */
cvv.addEventListener("focus",()=>card.classList.add("flip"));
cvv.addEventListener("blur",()=>card.classList.remove("flip"));

/* =========================
   LUHN
========================= */
function luhn(n){
n = n.replace(/\s/g,"");
let sum = 0, alt = false;

for(let i=n.length-1;i>=0;i--){
let d = parseInt(n[i]);
if(alt){
d*=2;
if(d>9)d-=9;
}
sum+=d;
alt=!alt;
}
return sum%10===0;
}

/* =========================
   VALIDAR FECHA
========================= */
function validExpiry(v){
if(!/^\d{2}\/\d{2}$/.test(v)) return false;

let [m,y] = v.split("/").map(Number);
if(m < 1 || m > 12) return false;

let now = new Date();
let year = 2000 + y;
let expDate = new Date(year, m);

return expDate > now;
}

/* =========================
   VALIDACIÓN COMPLETA
========================= */
function validate(){

let numberClean = num.value.replace(/\s/g,"");

/* TIPO */
if(!/^4|^5[1-5]/.test(numberClean))
return "Solo VISA o MasterCard";

/* LONGITUD */
if(numberClean.length < 16)
return "Número incompleto";

/* LUHN */
if(!luhn(numberClean))
return "Tarjeta inválida";

/* NOMBRE */
if(nam.value.trim().length < 3)
return "Nombre inválido";

/* CVV */
if(cvv.value.length !== 3)
return "CVV inválido";

/* FECHA */
if(!validExpiry(exp.value))
return "Tarjeta expirada";

return null;
}

/* =========================
   UX EN TIEMPO REAL
========================= */
[num, nam, exp, cvv].forEach(input=>{
input.addEventListener("input",()=>{
let err = validate();
error.textContent = err ? err : "";
});
});

/* =========================
   SIMULACIÓN BANCO
========================= */
function fakeBankResponse(){
/* 80% aprobado */
return Math.random() > 0.2;
}

/* =========================
   PAGO
========================= */
document.getElementById("pay").addEventListener("click",()=>{

let err = validate();

if(err){
error.textContent = err;
return;
}

loader.classList.add("active");

/* SIMULACIÓN REAL */
setTimeout(()=>{
loader.classList.remove("active");

if(fakeBankResponse()){
alert("✅ Pago aprobado");
}else{
error.textContent = "❌ Banco rechazó la transacción";
}

},2000);

});