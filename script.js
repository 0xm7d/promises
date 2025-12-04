//              authentication
function    auth(email,password){
    return new Promise((resolve,reject) => {
        if(email === 'test@gmail.com' && password === 'password123')
            resolve('Connected !')
        else if(email === 'test@gmail.com' && password !== 'password123')
            reject(new Error ('Password is false !'))
        else if(email !== 'test@gmail.com' && password !== 'password123')
            reject(new Error(`Email and password isn't correct`))
})
}
auth('test@gmailcom','passwor123')
.then((msg) => console.log(msg))
.catch((err) => console.log(err))

//              Product Stock Checker
const object = {name:'danon',price:4,stock:20}
const quantity = 10;
const hanot = new Promise((resolve, reject) => {
    // const quantity = 30;
    setTimeout(() => {
    if(quantity > object.stock)
        reject();
    else
        resolve();
},3000)
})
function    price(){
    const total = quantity * object.price;
    console.log(`price of ${quantity} danonat => ${total} DH`);
}
hanot
.then(price)
.catch(() => console.error(`this quantity osn't have i have only ${object.stock} in my stock`))


//                  Weather Checker
const db = ['agadir','casablanca','marakesh'];
const   city = 'agadi';
const promise = new Promise((resolve,reject) => {
    let count = 0;
    for(let i = 0;i < db.length; i++){
        if(city === db[i])
            count = 1;
            break;
        }
        if(count)resolve();
        else reject();
}) 
promise
.then(() => console.log('kayna hadi'))
.catch(() => console.log('hadi makaynach'))


//              payment proces
const   object = {name:'amlo',price:200}
const balance = 300;
const   hanota = new Promise((resolve,reject) => {
    if(balance >= object.price)
        resolve("Payment Succufuly !!")
    else
        reject("Something wrong !!!!!")
})
hanota
.then((msg) => console.log(msg))
.catch((err) => console.log(err))


//              Fake Registration
const   db = ['1@gmail.com','2@gmail.com','3@gmail.com','4@gmail.com']
const   email = '1@gmail.com'
const   check = new Promise((resolve,reject) => {
    let count = 0;
    for(let i = 0;i < db.length;i++){
        if(email === db[i]){
            count = 1;
            break;
        }
    }
    if(count)
        reject("Email already in use");
    else 
        resolve("Account created");
})
check
.then((msg) => console.log(msg))
.catch((err) => console.log(err))