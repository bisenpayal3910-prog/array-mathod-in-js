// print an array
let company = ["bloomberg", "Microsoft", "netflex", "uber", "google","IBM"];
console.log(company);

// remove the first company from the array

let dltCom = company.shift();
console.log(company);
console.log("delete :" + dltCom)

// remove uber & add ola in its place
company.splice(2,1, "ola");
console.log(company)

// add amazon at the end

company.push("Amazon");
console.log(company)
