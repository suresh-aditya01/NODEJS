const registerUser=require('./Registration');
const os = require('os');

const fs = require('fs');


function sayHello(){
    console.log("Hello,from Node Js");
}

sayHello();
const isExisting = registerUser.CheckForUser();
if (isExisting){
    console.log("User is already  existing");
}
else{
 registerUser.registerUser();
}


console.log(os.hostname());
console.log(os.freemem());
console.log(os.machine());
// fs.writeFile('./sample.txt','Testing FS Module',(err)=>{
//     if(err){
//         console.log("Error occured");
//         return
//     }
//     console.log("File Created Succesfuuly!");
// })
// fs.readFile('./sample.txt','utf8',(err,data)=>{
//     if(err){
//         console.log("Error occured!")
//         return
//     }
//     console.log('Data  in file',data);
// })
// fs.rename('./sample.txt', './demo.txt', (err) => {
//     console.log("File Renamed");
// });
fs.unlink('./demo.txt', (err) => {
    console.log("File Deleted");
});
