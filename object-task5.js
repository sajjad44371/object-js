let myObject = {
    name: 'John Doe',
    age: 25,
    city: 'Example City',
    isStudent: true
};
for(let prop in myObject) {
    console.log("key:", prop, "|", "type:", typeof(myObject[prop]));
}

// let keys = Object.keys(myObject);
// console.log(keys);

// for(let key of keys) {
//     console.log("key:", key, "|", "type:", typeof(myObject[key]));
// }