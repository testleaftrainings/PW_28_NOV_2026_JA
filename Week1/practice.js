//const name= " playwright "
//console.log(name.trim());//playwright

// const name= "p l a y w r i g h t"
// console.log(name.replace(/\s/,""));//pl a y w r i g h t
// console.log(name.replace(/\s/g,""));//playwright
// console.log(name.replaceAll(" ",""));//playwright
// console.log(name.replaceAll(" ","-"));//p-l-a-y-w-r-i-g-h-t

let st='Order ID: #12345-Confirmed'
//negative index                   -2 -1

//-11 -15

//substring()
//start index
//end index
//index starts from 0
//console.log(st.substring(11,16));
//console.log(st);


//slice-> accepts negative index

// console.log(st.slice(-15,-10));//12345

//using split()
//console.log(st.split());//[ 'Order ID: #12345-Confirmed' ]
// console.log(st.split(''));

/* [
  'O', 'r', 'd', 'e', 'r', ' ',
  'I', 'D', ':', ' ', '#', '1',
  '2', '3', '4', '5', '-', 'C',
  'o', 'n', 'f', 'i', 'r', 'm',
  'e', 'd'
] */

//   let splittedArray=(st.split('#'));
//   console.log(splittedArray);//[ 'Order ID: ', '12345-Confirmed' ]
//                              //   index 0     ,  index 1
//   let logID=splittedArray[1].split('-')
//   console.log(logID);//[ '12345', 'Confirmed' ]
//   console.log(logID[0]);//12345
  


//longest word='Automation testing is most important'
// let words='Automation testing is most important'
// let splitword=words.split(' ')
// console.log(splitword)//[ 'Automation', 'testing', 'is', 'most', 'important' ]
//                     //length  1            2         3     4         5
//                     //index    0           1         2      3        4  [length = index+1]

// let longword=""
// //for loop to iterate

// for(let i=0;i<splitword.length;i++){

//     if(splitword[i].length>longword.length)  {
//         longword=splitword[i]
// }

// }

// console.log("the longest word is",longword);


let str="ERROR: 404 [Time: 12:00] | INFO: Login Success [Time: 12:01] | ERROR: 500 [Time: 12:05]"

let entry=str.split('|')
console.log(entry);
/* [
  'ERROR: 404 [Time: 12:00] ',
  ' INFO: Login Success [Time: 12:01] ',
  ' ERROR: 500 [Time: 12:05]'
] */

for (const element of entry) {
    // console.log(element);

    if(element.includes("ERROR")){
//ERROR: 404 [Time: 12:00] 
       let time=element.match(/\[Time:(.*?)\]/)
       console.log(time[1]);
       
    }
       
}
