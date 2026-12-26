let s=JSON.parse(localStorage.getItem("student"));

document.getElementById("student").innerHTML=s.name;
document.getElementById("roll").innerHTML="Roll No : "+s.roll;

let subjects=[
["Telugu",s.telugu],
["Hindi",s.hindi],
["English",s.english],
["Mathematics",s.maths],
["Science",s.science],
["Social",s.social]
];

let total=0;
let fail=false;

let html="";

subjects.forEach(sub=>{

    total+=sub[1];

    let status=sub[1]>=35?"PASS":"FAIL";

    if(sub[1]<35){
        fail=true;
    }

    html+=`
    <tr>
    <td>${sub[0]}</td>
    <td class="${sub[1]<35?'fail':'pass'}">${sub[1]}</td>
    <td class="${sub[1]<35?'fail':'pass'}">${status}</td>
    </tr>
    `;

});

document.getElementById("marksTable").innerHTML=html;

let percentage=(total/600)*100;

let cgpa=(percentage/9.5).toFixed(2);

document.getElementById("total").innerHTML=total+" / 600";
document.getElementById("percentage").innerHTML=percentage.toFixed(2)+" %";
document.getElementById("cgpa").innerHTML=cgpa;

let res=document.getElementById("result");

if(fail){
    res.innerHTML="OVERALL RESULT : FAIL";
    res.className="fail";
}
else{
    res.innerHTML="OVERALL RESULT : PASS";
    res.className="pass";
}