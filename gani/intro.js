// https://v2.jokeapi.dev/joke/Programming
// https://fakestoreapi.com/products
// https://jsonplaceholder.typicode.com/posts/1/comments


// const jokeApi= () => {
//     fetch("https://v2.jokeapi.dev/joke/Programming")
//     .then((response) => response.json())
//     .then((data) => console.log(data));
    
// };
// jokeApi();


// const jokeApi1 =async () => {
//     const response=await fetch("https://v2.jokeapi.dev/joke/Programming");
//     const data= await response.json();
//     console.log(data);
//     joke.textContent=data.joke || data.setup;
    
    
// };
// jokeApi1();

// const btn=document.querySelector(".btn");
// const joke=document.getElementById("joke");

// btn.addEventListener("click",jokeApi1)

// const tableapi=async() => {
//     const res=await fetch("https://jsonplaceholder.typicode.com/posts/1/comments");
    
//     const data=res.json();
//     console.log(data);

//     data.forEach((element) => {
//         const tr=document.createElement("tr");
//         tr.innerHTML=`
//         <td>${element.id}</td>
//         <td>${element.name}</td>
//         <td>${element.rollno}</td>
//         <td>${element.email}</td>`;

//         tableBody.appendChild(tr);
//     });
    
// }
// tableapi();

// const tablebody=document.querySelector(".tblbody");


// const api = async() => {
//     const res1= await fetch("https://jsonplaceholder.typicode.com/posts/1/comments")
//     console.log(res1);
//     const data=await res1.json();
//     console.log(data);
//     data.forEach((element) => {
//         console.log(element);
//         const tr=document.createElement("tr");
//         tr.innerHTML=`
//         <td>${element.id}</td>
//         <td>${element.name}</td>
//         <td>${element.rollno}</td>
//         <td>${element.email}</td>`;
//     });
    
// }
// api();

const api=async() => {
    const res=await fetch("https://fakestoreapi.com/products")
    console.log(res);
    const data=await res.json();
    console.log(data);
    
    
}
api();

