
let ActivityArray = [];
function addActivity() {
  const activity  = document.getElementById("activity").value;
  const time  = document.getElementById("time").value;

  if (activity === "" || time === "" || time <= 0) {
    alert("Invalid input");
    return;
  }
  ActivityArray.push({
    name:activity,Minutes:Number(time)
  })
  console.log(ActivityArray);

  const list = document.getElementById("list");
  list.innerHTML += `<li class="list-group-item">${activity} - ${time} min</li>`;

  const totalactivities = document.getElementsByTagName("li").length;
    document.getElementById("totalact").innerHTML = totalactivities;


  document.getElementById("activity").value = "";
  document.getElementById("time").value = "";

  ActivityArray.forEach(val =>{
    console.log(val.name)
  })
const mappedactivites = ActivityArray.map( a => `${a.name} - ${a.Minutes} min`); 
console.log(mappedactivites);

const longactivites = ActivityArray.filter(min => min.Minutes>25);
console.log(longactivites);
 
const totaltime = ActivityArray.reduce((total,activity) =>total+activity.Minutes,0);
console.log(totaltime);


} 
