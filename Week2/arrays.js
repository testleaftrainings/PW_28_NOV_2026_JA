//map()
// let arr=[1,2,3,4,5]

// console.log(arr.map(a=>a*2)) //[ 2, 4, 6, 8, 10 ]


//filter()
// let ar=[1,2,3,4,5]

//even number-> 2,4

// console.log(ar.filter((num=>num%2===0)));//[ 2, 4 ]

//sort()-by default sorting will happen based on  ASCII values

//sorting using arrow function
// let numarray=[3,5,2,6,9]

/* 
a=3,b=5   =>3-5=-2, retain value as it is ,[3,5,2,6,9]
a=5,b=2   =>5-2=3,swaps  [3,2,5,6,9]
a=2,b=6    => 2-6=-4,[3,2,5,6,9]
a=6,b=9    =>6-9=-3,[3,2,5,6,9]
  */

// console.log(numarray.sort((a,b)=>a-b));//[ 2, 3, 5, 6, 9 ]
// console.log(numarray.sort((a,b)=>b-a));//[ 9, 6, 5, 3, 2 ]



let num=[1, 2, 4, 5, 6]

// for(let i=1;i<=6;i++){

//     if(!num.includes(i)){
//         console.log(i);
        
//     }
// }

const n=6

const expsum=n*(n+1)/2  //21

const actualsum=num.reduce((sum,num)=>sum+num,0)  //18

const missnum=expsum-actualsum
console.log(missnum);










