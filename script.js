document.getElementById("scoreForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name=document.getElementById("name").value.trim();

    if(!/^[A-Za-z ]+$/.test(name)){
        alert("Student Name should contain alphabets and spaces only.");
        return;
    }

    let data={
        name:name,
        roll:document.getElementById("roll").value,

        telugu:Number(document.getElementById("telugu").value),
        hindi:Number(document.getElementById("hindi").value),
        english:Number(document.getElementById("english").value),
        maths:Number(document.getElementById("maths").value),
        science:Number(document.getElementById("science").value),
        social:Number(document.getElementById("social").value)
    };

    localStorage.setItem("student",JSON.stringify(data));

    window.location.href="result.html";

});