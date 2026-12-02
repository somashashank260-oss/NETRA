function updateclock() {
    const clock = document.getElementById("clock");

    if (clock) {
        clock.innerHTML = new Date().toLocaleTimeString();
    }
}

updateclock();
setInterval(updateclock, 1000);


//=======ROVER DATA
//stores information all six rovers

const rovers=[

{ id:"R-01",zone:"Library",status:"Online",battery:18,temperature:29,distance:2.4},
{ id:"R-02",zone:"Admin Block",status:"Offline",battery:50,temperature:32,distance:2.4},
{ id:"R-03",zone:"R&D block",status:"Offline",battery:22,temperature:46,distance:2.4},
{ id:"R-04",zone:"C block",status:"Online",battery:92,temperature:32,distance:2.4},
{ id:"R-05",zone:"Hostel Gate",status:"Online",battery:92,temperature:32,distance:2.4},
{ id:"R-06",zone:"Food court",status:"Online",battery:56,temperature:36,distance:2.4},
];

//update the kpi dashboard

function updateDashboard() {
//###############
//change online count
//###############
const online=rovers.filter(rover=>rover.status==="Online").length;
const onlineCount=document.getElementById("online-count");
onlineCount.textContent=online+  "/" +rovers.length;

//################
//calculate average battery
//################
const totalBattery=rovers.reduce((sum,rover)=>sum+rover.battery,0);
const average=totalBattery/rovers.length;
const averageBattery=document.getElementById("average-battery");
averageBattery.textContent=Math.round(average) + "%";

//##################
//calculate alert count
//###################################
const alertCount=rovers.reduce((count,rover)=>{
    return count +
     (rover.battery < 20 ? 1: 0) +
        (rover.temperature >    35 ? 1: 0);
},0);
const alertCountElement=document.getElementById("alert-count");
alertCountElement.textContent=alertCount;


//###########
//calculate average distance
//###############
const totalDistance=rovers.reduce((sum,rover)=>sum+rover.distance,0);
const averageDistance=totalDistance/rovers.length;
const averageDistanceElement=document.getElementById("distance");
averageDistance.textContent=Math.round(averageDistance) + "kms";


}

updateDashboard();