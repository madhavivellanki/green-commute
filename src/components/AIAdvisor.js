export default function AIAdvisor({ results }) {

if(!results || results.length===0) return null;

const sorted=[...results].sort((a,b)=>a.co2-b.co2);

const best=sorted[0];
const second=sorted[1];

let advice="";

if(best.name==="Walk")
advice="Walking is the healthiest and greenest option 🌱";

else if(best.name==="Bike")
advice="Cycling is a fantastic eco-friendly commute 🚴";

else
advice=`${best.name} is the most sustainable option for this trip`;

return(

<div style={{
background:"#0f3d33",
padding:"25px",
margin:"40px",
borderRadius:"10px"
}}>

<h2>🤖 AI Commute Advisor</h2>

<p style={{marginTop:"15px"}}>{advice}</p>

<p style={{marginTop:"10px"}}>

Alternative option: <b>{second.name}</b>

</p>

</div>

);

}
