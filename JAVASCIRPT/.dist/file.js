function fetchData(callback) {
    setTimeout(() => {
      console.log("Data fetched!");
      callback();  // Executes the callback after the task is done
    }, 2000);
  }
  
  function processData() {
    console.log("Processing data...");
  }
  
  fetchData(processData);