let clock= document.getElementById("clock")
let alarminput=document.getElementById("alarminput")
let alarmList=document.getElementById("alarmList")
let alarmSound=document.getElementById("alarmSound")
let addBtn=document.getElementById("addBtn")
let clearBtn=document.getElementById("clearBtn")

let alarms=JSON.parse(localStorage.getItem("alarms"))||[];

let triggered=JSON.parse(localStorage.getItem("triggered"))||[];

showAlarms()

setInterval(() => {
    
let now=new Date()
let currentTime=now.toTimeString().slice(0,5)

clock.textContent=now.toLocaleTimeString()


alarms.forEach(time => {

if(time===currentTime&&!triggered.includes(time)){

    alarmSound.play()


    setTimeout(() => {
        
        alert("🔔 Alarm:"+time)
    }, 1000);

    





triggered.push(time);
savetriggered()
}
    
});

}, 1000);

// addbtn


addBtn.addEventListener("click",()=>{

 const time=alarminput.value

if (time&&!alarms.includes(time))

    alarms.push(time)
    saveAlarms();
    showAlarms()
    savetriggered()
alarminput.value="";

})

// clearbtn
clearBtn.addEventListener("click",()=>{

alarms=[]
triggered=[]
saveAlarms()
showAlarms()
savetriggered()

})


function deleteAlarm(time) {
    alarms=alarms.filter(t=>t!==time)
    triggered=triggered.filter(t=>t!==time)
    saveAlarms();
    showAlarms();
savetriggered()
}


// save
function saveAlarms() {
    localStorage.setItem("alarms",JSON.stringify(alarms));
    
}



// truggided save
function savetriggered() {
    localStorage.setItem("triggered",JSON.stringify(triggered))
    
}

// show

function showAlarms() {
    alarmList.innerHTML=""
    alarms.forEach(time=>{

const li=document.createElement("li")
li.textContent="⏰"+time

const btn=document.createElement("button")
btn.textContent="❌Delete"
btn.className="delete-btn";
btn.addEventListener("click",()=>deleteAlarm(time))


li.append(btn)
alarmList.append(li)
    })
    
}