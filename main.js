console.log('imgpass:  123456789');

let i = 0;
let condition = true; 

console.log("glaglaglagalahad", i); // Before the loop
console.log("glaglaglagalahad", condition);

while (condition) {
  console.log("glaglaglagalahad", i);
  console.log("glaglaglagalahad", condition);

  i++; // Example update

  if (i > 1000) {
    condition = false; // Example condition change
  }
}