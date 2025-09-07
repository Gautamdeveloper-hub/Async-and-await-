 async function getData()  {
    return new Promise ((resolve, reject) =>{
        setTimeout(() => {
            resolve(455)
            
        },53500);

    });


}
 async function getData()  {
let x= await fetch('https://jsonplaceholder.typicode.com/todos/1')
let data = await x. json();
// .then(response => response.json())
// .then(json => console.log(json))
console.log(data);
return data

 }
async function main() {
    
    console.log("loading modules");
    
    console.log("do something ")
    console.log("load data ")
    let data = await getData()
    console.log("load data 1")
    console.log(data);
    console.log('hello gautam');
    
    
    console.log("process data");
    console.log('task 2');
}
main()

// data.then((v) =>{

//     console.log(data);
    
//     console.log("process data");
//     console.log('task 2');
// })
 
