function waitefortimeout(timeout){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Waiting for " + timeout + " seconds"); 
            let iswaitingsuccessful = true; 
                    if (iswaitingsuccessful) {
                resolve(); 
            } else {
                reject(("Waiting failed"));
            }
            }, timeout*1000);
    });
     }
     waitefortimeout(1).then(() => {
        console.log("this is after 1 secound");
    }).catch((error) => {
        console.log(error);
    });
    new Promise((resolve, reject) => {
        
    })
    