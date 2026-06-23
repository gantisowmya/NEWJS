let str="helloworld";
console.log(str.length);
let count=0;
for(let i=0;i<str.length;i++){
    if(str[i]=="o"){
        count++;
    }
}
console.log("Number of 'o's in the string: " + count);
console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log(str.slice(0,5));
console.log(str.slice(5));
console.log(str.replace("world","everyone"));