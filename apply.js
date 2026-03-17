// typing animation using cursor effect

const text =
"Mechaholics is recruiting for HBaja and Inspace mission.";
const typingElement = document.getElementById("typeText");

let index = 0;
let deleting = false;

function typeLoop(){
if(!deleting){
typingElement.textContent = text.substring(0,index);
index++;
if(index > text.length){
deleting = true;
setTimeout(typeLoop,1500);
return;
}
}

else{
typingElement.textContent = text.substring(0,index);
index--;

if(index === 0){
deleting = false;
}

}
setTimeout(typeLoop,60);
}

typeLoop();



// Supabase integration with js

const { createClient } = supabase;

const supabaseClient = createClient(
"https://pzktrkylzbbxdulhhphi.supabase.co",
"sb_publishable_NN5m9NcMKKDEE52XHebbSg_cBIESa70"
);



// Form submission handling
const form = document.getElementById("applyForm");

form.addEventListener("submit", async function(e){

  e.preventDefault();

  const name = document.getElementById("name").value;
  const roll = document.getElementById("roll").value;
  const branch = document.getElementById("branch").value;
  const year = document.getElementById("year1").value;
  const email = document.getElementById("email").value;
  const contact = document.getElementById("contact").value;
  const reason = document.getElementById("reason").value;

  const team = document.querySelector('input[name="team"]:checked')?.value;
  const subteam = document.querySelector('input[name="subteam"]:checked')?.value;

  if(!team){
    alert("Please select a team");
    return;
  }

  if(!subteam){
    alert("Please select a sub-branch");
    return;
  }

  // Inserting into database
  const { data, error } = await supabaseClient
  .from("applications")
  .insert([
    {
      name: name,
      roll_number: roll,
      branch: branch,
      year: year,
      email: email,
      contact: contact,
      team: team,
      sub_team: subteam,
      reason: reason
    }
  ]);

  if(error){
    console.log(error);
    alert("Submission failed");
  } else {
    alert("Application submitted successfully!");

    form.reset();

    document.getElementById("sub-branch-row").style.display = "none";
    document.getElementById("hbaja-options").style.display = "none";
    document.getElementById("inspace-options").style.display = "none";
  }

});