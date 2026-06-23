let samplePAN = "ABCDE12345F";
let panrange = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
let rp = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
console.log(panrange.test(samplePAN));
console.log(rp.test(samplePAN));
let samplemobile = "9876543210";
let mobileregex = /^[6-9][0-9]{9}$/;
console.log(mobileregex.test(samplemobile));
