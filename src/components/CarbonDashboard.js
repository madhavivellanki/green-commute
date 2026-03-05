export default function CarbonDashboard({ results }) {

if(!results || results.length===0) return null;

const car=results.find(r=>r.name==="Car");

if(!car) return null;

const yearly=(car.co2*12).toFixed(1);
const trees=(car.co2/1.7).toFixed(1);
const fuel=(car.cost/100).toFixed(1);

return(

<div style={{padding:"40px"}}>

<h2>Your Monthly Carbon Statement</h2>

<div style={{
display:"grid",
gridTemplateColumns:"repeat(4,1fr)",
gap:"20px",
marginTop:"20px"
}}>

<div style={{background:"#0f3d33",padding:"20px",borderRadius:"10px"}}>
<h3>{car.co2} kg</h3>
<p>Monthly CO₂</p>
</div>

<div style={{background:"#0f3d33",padding:"20px",borderRadius:"10px"}}>
<h3>₹{car.cost}</h3>
<p>Monthly Cost</p>
</div>

<div style={{background:"#0f3d33",padding:"20px",borderRadius:"10px"}}>
<h3>{yearly} kg</h3>
<p>Yearly CO₂</p>
</div>

<div style={{background:"#0f3d33",padding:"20px",borderRadius:"10px"}}>
<h3>{trees}</h3>
<p>Trees needed</p>
</div>

</div>

</div>

);

}