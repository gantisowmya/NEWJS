 
//important concept of callback function: a function that is passed as an argument to another function and is executed after some operation is completed
function waitfor1second(a,b,callback,cb4){
    setTimeout(() => {
        console.log(a*b); // this will print 30
        console.log("This is after 1 second");  
        callback(a,b,cb4); 
    }, 1000);
}
function waitfor3second(a,b,cb,callback,cb4){
    setTimeout(() => {
        console.log(a+b); // this will print 30
        console.log("This is after 3 seconds");  
        cb(a,b,callback,cb4);   
    }, 3000);   
}
function waitfor2second(a,b){
    setTimeout(() => {
        console.log(a-b); // this will print -10
        console.log("This is after 2 seconds");          
    }, 2000);   
}
function waitfor4second(a,b,cb4){
    setTimeout(() => {
        console.log(a/b); // this will print 0.5    
        console.log("This is after 4 seconds");  
        cb4(a,b);   
    }, 4000);   
}

waitfor3second(10,20,waitfor1second,waitfor4second,waitfor2second);
