// const Student = [
//     {Name:"Priya" , age: "23" , city:"Bhopal"},
//     {Name:"Atika" , age: "22" , city:"Bhopal"},
//     {Name:"Jyoti" , age: "25" , city:"Bpl"},
//     {Name:"Deepali" , age: "26" , city:"Indore"},
//     {Name:"Hema" , age: "24" , city:"Badi"},
//     {Name:"Seema" , age: "28" , city:"pune"},
// ];

// function display() {
//     let table =`
//     <table border = "2px" width="600px" bgcolor="aqua">
//         <tr bgcolor="lightblue">
//          <th>Name</th>   
//          <th>Age</th>   
//          <th>City</th> 
//     `;
// Student.map(function(key) {
//     table += `
//     <tr>
//     <td>${key.Name}</td>
//     <td>${key.age}</td>
//     <td>${key.city}</td>
//     </tr>
//     `;
// })           
// table += " </table>";
// document.getElementById("demo").innerHTML = table;
// }


const Student = [
    {Name:"Beshu", Age:"13",Class:"8th",City:"Hosangabad"},
    {Name:"Jiya", Age:"11",Class:"6th",City:"Sukkarwada"},
    {Name:"Chuhttki", Age:"9",Class:"5th",City:"Shahganj"},
    {Name:"Pillu", Age:"5",Class:"1st",City:"Hosangabad"},
    {Name:"Shivesh", Age:"10",Class:"4th",City:"Narmdapuram"},
    {Name:"Shivika", Age:"8month",Class:"0th",City:"Bhopal"}
];

function display() {
    let table =`
    <table border="20px" width="700px" bgcolor="aqua">
        <tr bgcolor="lightblue">
        <th>Name</th>
        <th>Age</th>
        <th>City</th>
  `;
Student.map(function(key){
    table +=`
    <tr>
     <td>${key.Name}</td>   
     <td>${key.Age}</td>   
     <td>${key.City}</td>   
    </tr>
    `;
})
table += "</table>";
document.getElementById("demo").innerHTML = table;
}
























