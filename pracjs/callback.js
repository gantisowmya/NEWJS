function waitfor1second (cb){
    setTimeout(()=>{
        console.log("waiting for 3 secound")
        cb();
    } ,3000);
}
function waitfor1second (cb){
    setTimeout(()=>{
        console.log("waiting for 1 secound")
        cb();
    } ,1000);
}
function waitfor1second (cb){
    setTimeout(()=>{
        console.log("waiting for 2 secound")
        cb();
    } ,2000);
}
function b(){
    console.log("i am in function b");
}
waitfor3second(b);