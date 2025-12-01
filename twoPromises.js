function promiseOne() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("Promise 1 resolved after 6 seconds");
      }, 6000);
    });
  }
  
  function promiseTwo() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("Promise 2 resolved after 3 seconds");
      }, 3000);
    });
  }
  
  console.log("Starting sequential execution...");
  
  promiseOne()
    .then((msg1) => {
      console.log(msg1);
      return promiseTwo();   // on attend vraiment Promise 2
    })
    .then((msg2) => {
      console.log(msg2);
      console.log("Both promises executed sequentially.");
    });
  
  console.log("End of script.");
  