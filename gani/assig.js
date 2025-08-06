// // // // // // // // // // // var country="India";
// // // // // // // // // // // var continent="Asia";
// // // // // // // // // // // let population=200000000;

// // // // // // // // // // // console.log(country , typeof country);
// // // // // // // // // // // console.log(continent, typeof continent);
// // // // // // // // // // // console.log(population, typeof population);

// // // // // // // // // // // var isIsland="Andaman and Nicobar"
// // // // // // // // // // // console.log(isIsland == "Andaman and Nicobar" );

// // // // // // // // // // // var language;
// // // // // // // // // // // language="Telugu";
// // // // // // // // // // // console.log(language, typeof language);

// // // // // // // // // // // const name="ganesh"
// // // // // // // // // // // console.log(name);
// // // // // // // // // // // const age=+(prompt("Enter your age: "));
// // // // // // // // // // // console.log(age, typeof age);


// // // // // // // // // // console.log(10==10);
// // // // // // // // // // console.log(10=="10");
// // // // // // // // // // console.log(10==="10");

// // // // // // // // // // console.log(true==="true");
// // // // // // // // // // console.log(true==1);
// // // // // // // // // // console.log(true===1);
// // // // // // // // // // console.log("25" == 2+"5");
// // // // // // // // // // console.log("25" == 2+5);
// // // // // // // // // // console.log(25- "25");
// // // // // // // // // // console.log(25 +"25");

// // // // // // // // // // let x=+prompt("enter x avlue: ");
// // // // // // // // // // console.log();

// // // // // // // // // // console.log(true && true);
// // // // // // // // // // console.log(true && false);
// // // // // // // // // // console.log(1 && 0);
// // // // // // // // // // console.log(0 && "");
// // // // // // // // // // console.log(1 || 0);

// // // // // // // // // const n=+(prompt("Enter a number"));

// // // // // // // // // if(n>0){
// // // // // // // // //     console.log(n ," is greater than zero");
   
    
// // // // // // // // // }
// // // // // // // // // else{
// // // // // // // // //     console.log(n ," is less than zero");
    
// // // // // // // // // }


// // // // // // // // // const m=+(prompt("Enter your age: "));

// // // // // // // // // if(m>=18){
// // // // // // // // //     console.log(m ," is eligible to vote");
   
    
// // // // // // // // // }
// // // // // // // // // else{
// // // // // // // // //     console.log(m ," is not eligible to vote");
    
// // // // // // // // // }

// // // // // // // // // const x=+(prompt("Enter x number"));
// // // // // // // // // if(x==0){
// // // // // // // // //     console.log(x,"is not even or odd");
    
// // // // // // // // // }
// // // // // // // // // else if(x%2==0){
// // // // // // // // //     console.log(x ," is even number");
   
    
// // // // // // // // // }
// // // // // // // // // else{
// // // // // // // // //     console.log(x ," is odd number");
    
// // // // // // // // // }

// // // // // // // // var name1="mark";
// // // // // // // // var name2="john";
// // // // // // // // let mass1=75;
// // // // // // // // let height1=1.69;
// // // // // // // // let mass2=85;
// // // // // // // // let height2=182;

// // // // // // // // console.log("BMI of mark's",(mass1)/(heght1)^2);
// // // // // // // // ternary operator
// // // // // // // // syntax -->  condition? "expression ift true" : "expression if false";
// // // // // // // // var n=prompt("enter n value: ")
// // // // // // // // const result = n>0? " is positive number":" is negative number";
// // // // // // // // console.log(n,result);

// // // // // // // // const res=n%2==0? " is even mumber":" is odd number";
// // // // // // // // console.log(n,res);

// // // // // // // // for(let i=0;i<=10;i++){
// // // // // // // //     console.log(i);
    
// // // // // // // // }
// // // // // // // // for(let j=1;j<=10;j++){
// // // // // // // //     const res=(j%2==0)? "even number":"odd number";
// // // // // // // //     console.log(j,res);
    
// // // // // // // // }

// // // // // // // let j=0;
// // // // // // // while(j<=10){
// // // // // // //     if(j%2==0){
// // // // // // //         console.log("even numbers:",j);
// // // // // // //     }
    
// // // // // // //     j++

// // // // // // // }

// // // // // // const n=+prompt("Enetr n value: ");
// // // // // // let sum=0;
// // // // // // let i=0;

// // // // // // while(i<=n){
// // // // // //     sum+=i;
// // // // // //     i++;
// // // // // // }
// // // // // // console.log("sum of ",n,"numbers",sum);

// // // // // let i=0;
// // // // // while(i<=10){
// // // // //     if(i===3){
// // // // //         console.log("out of loop");
// // // // //         break;
        
// // // // //     }   
// // // // // }
// // // // // console.log(i);
// // // // //     i++;

// // // // function message() {
// // // //     console.log("welcome to js functions");
    
// // // // }
// // // // message();

// // // // function greetings(name){
// // // //     console.log("hello",name);
    
// // // // }
// // // // greetings("Ganesh");
// // // // function addition(a,b=10){
// // // //     const sum=a+b;
// // // //     return sum;
// // // // }

// // // // const res=addition(2,5);
// // // // console.log(res);
// // // // const res1=addition(5);
// // // // console.log(res1);


// // // // // 2. function expression

// // // // const sub=function(a,b=4){
// // // //     return a-b;
// // // // }
// // // // const s=sub(15);
// // // // console.log(s);

// // // const mess=() => console.log("hello");
// // // mess();

// // // const square=(n) => {
// // //     return n*n;
// // // };
// // // const res=square(5);
// // // console.log(res);


// // // Immediate Invoke Function Expression
// // (function(){
// //     console.log("this is IIFE function");
    
// // })();

// // (function(a,b){
// //     let c=a+b;
// //     console.log("addition of",a,"&",b,"is: ",c);
    
// // })(10,15);


// // const greetings=function(name,callbackFn){
// //     console.log("hello",name);
// //     callbackFn()
    
// // };
// // const message=() => console.log("i'm call back funstion");

// // greetings("Ganesh",message);

// // const calculator=(a,b,callback) =>{
// //     return callback(a,b);
// // };
// // const add= (a,b)=> a+b;
// // const res=calculator(10,5,add);
// // console.log(res);

// // const calculator1=(a,b,fn) =>{
// //     return fn(a,b);
// // };
// // const add1= (a,b)=> a+b;
// // const sub= (a,b)=> a-b;
// // const res1=calculator1(10,5,add1,sub);
// // console.log(res);


// /*const a=[10,20,30,40];
// console.log(a[0]);
// console.log(a[a.length -1]);
// console.log(a[2]);

// a[1]="Ganesh";
// console.log(a);
// a[a.length -1]= true;
// console.log(a);


// const lang= new Array();
// console.log(lang);
// lang[0]="HTML";
// console.log(lang);

// lang.push("JAVA");//last position
// lang.unshift("C++");//start positions
// console.log(lang);

// console.log(lang.pop());  //last position
// console.log(lang.shift());  //start position
// console.log(lang);//*/

// const h1 = document.createElement("h1")
// // set attributes
// h1.setAttribute("class","main")
// console.log(h1);
// h1.style.fontsize = "100px";
// // addingcontent
// h1.textContent = "welcome to JS"
// document.body.append(h1);


// // adding image
// const img = document.createElement("img");
// console.log(img)
// img.setAttribute("src");
// console.log






//asynchronous code........

// console.log("start");
// const message = (name)=> {
//     console.log("hey",name);
    
// };

// message();
// console.log("end");
// message("sinamika");


// console.log("start");
// setTimeout(() => {
//     console.log("asynchronous");
    
// },4000);
// console.log('end');


// console.log("start");
// setTimeout(() => {
//     console.log("Ganesh");
    
// },2000);
// console.log("end");

// const message=(name) => {
//     console.log("hey", name);
    
// };
// setTimeout(() => message("Ganesh"),3000);



const h1=document.getElementById("main1");
console.log(h1);
h1.style.backgroundColor="lightgreen";
const h2=document.getElementById("main2");
console.log(h2);
h2.style.backgroundColor="yellow";
const h3=document.getElementById("main3");
console.log(h3);
h3.style.backgroundColor="pink";

const btn=document.querySelector("button");
btn.style.backgroundColor="green";

// btn.addEventListener("click",() =>{
//     setTimeout(() => {
//         h1.style.backgroundColor="orange";
//     }, 2000);

//     setTimeout(() => {
//         h2.style.backgroundColor="white";
//         h2.style.textAlign="center";
//         h2.style.fontSize="30px"
//     }, 3000);

//     setTimeout(() => {
//         h3.style.backgroundColor="green";
//         h3.style.textAlign="right";
//         h3.style.fontSize="30px"
//     }, 4000);
// })


// btn.addEventListener("click",() =>{
//     setTimeout(() => {
//         h1.style.backgroundColor="orange";
//         setTimeout(() => {
//             h2.style.backgroundColor="white";
//             h2.style.textAlign="center";
//             h2.style.fontSize="30px"
//                 setTimeout(() => {
//                     h3.style.backgroundColor="green";
//                     h3.style.textAlign="right";
//                     h3.style.fontSize="30px"
//                 }, 4000);

//         }, 3000);
//     }, 2000);
//     btn.style.backgroundColor="lightblue"
// })


// function task1(callback) {
//     setTimeout(() => {
//         console.log("task-1 completed");
        
//     }, 2000);
//     callback();
// };


// function task2(callback) {
//     setTimeout(() => {
//         console.log("task-2 completed");
        
//     }, 3000);
//     callback();
// };


// function task3(callback) {
//     setTimeout(() => {
//         console.log("task-3 completed");
        
//     }, 1000);
//     callback();
// };


// function task4(callback) {
//     setTimeout(() => {
//         console.log("task-4 completed");
        
//     }, 4000);
//     callback();
// };


// task1(() => {
//     task2(() => {
//         task3(() => {
//             task4(()=> {
//                 console.log("completed");
                
//             })
//         })
//     })
// })
// task2();
// task3();
// task4();

const promise=new Promise((resolve,reject) => {
    
    let a=4;
    if(a===4) {
        resolve("success");
    }
    else {
        reject("failed");
    }
    
});
// console.log(promise);

promise.then((response) => {
    console.log(response);
    
})

function task1() {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("task-1 completed");
            resolve();
    },2000);
    })
}

// task1().then((response) =>
//     console.log(response)
    
// );


function task2() {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("task-2 completed");
            resolve();
    },3000);
    })
}

// task2().then((response) =>
//     console.log(response)
    
// );


function task3() {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("task-3 completed");
            resolve();
    },1000);
    })
}

// task3().then((response) =>
//     console.log(response)
    
// );


function task4() {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("task-4 completed");
            resolve();
    },5000);
    })
}

// task4().then((response) =>
//     console.log(response)
    
// );


task1()
    .then(task2)
    .then(task3)
    .then(task4)
    .then(() => console.log("completed")
    )


   