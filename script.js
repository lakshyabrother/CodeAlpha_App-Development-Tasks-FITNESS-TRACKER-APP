let data =
JSON.parse(localStorage.getItem("fitness"))
|| [];

const ctx =
document.getElementById("chart");

const chart = new Chart(ctx,{
type:"line",
data:{
labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
datasets:[{
label:"Calories Burned",
data:[0,0,0,0,0,0,0],
borderWidth:3,
fill:true
}]
}
});

function addWorkout(){

const workout =
document.getElementById("workout").value;

const minutes =
document.getElementById("minutes").value;

const burned =
document.getElementById("burned").value;

data.push({
workout,
minutes,
burned
});

localStorage.setItem(
"fitness",
JSON.stringify(data)
);

render();
}

function render(){

let history = "";

let calories = 0;
let duration = 0;

data.forEach(item=>{

calories += Number(item.burned);
duration += Number(item.minutes);

history += `
<div class="workout">
🏋️ ${item.workout}
- ${item.minutes} min
- ${item.burned} cal
</div>
`;

});

document.getElementById("history")
.innerHTML = history;

document.getElementById("calories")
.innerText = calories;

document.getElementById("duration")
.innerText = duration + " min";

document.getElementById("workouts")
.innerText = data.length;

chart.data.datasets[0].data =
[100,300,250,400,350,500,calories];

chart.update();
}

render();