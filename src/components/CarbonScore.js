export default function CarbonScore({ results }) {

if (!results || results.length === 0) return null;

const car = results.find(r => r.name === "Car");

if (!car) return null;

let score = 100 - (car.co2 * 2);

if (score < 0) score = 0;

score = Math.round(score);

let rating = "";

if (score >= 80) rating = "Excellent 🌱";
else if (score >= 60) rating = "Good 👍";
else if (score >= 40) rating = "Average ⚠️";
else rating = "Poor 🚨";

return (

<div style={{
background:"#0f3d33",
margin:"40px",
padding:"30px",
borderRadius:"12px",
textAlign:"center"
}}>

<h2>Your Carbon Score</h2>

<h1 style={{
fontSize:"48px",
color:"#00ff9c",
marginTop:"10px"
}}>
{score} / 100
</h1>

<p style={{marginTop:"10px"}}>
Eco Rating: <b>{rating}</b>
</p>

</div>

);

}