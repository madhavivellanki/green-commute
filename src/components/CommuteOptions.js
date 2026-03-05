export default function CommuteOptions({ results }) {

if (!results || results.length === 0) return null;

const sorted = [...results].sort((a,b)=>a.co2-b.co2);

return (

<div style={{padding:"40px"}}>

<h2 style={{marginBottom:"20px"}}>All Commute Options</h2>

{sorted.map((mode,index)=>(

<div
key={index}
style={{
background:"#0f3d33",
borderRadius:"12px",
padding:"20px",
marginBottom:"20px",
display:"flex",
justifyContent:"space-between",
alignItems:"center"
}}
>

<div>

<h3 style={{color:"#fff"}}>{mode.name}</h3>

<p style={{color:"#9bd1c6"}}>{mode.co2} kg CO₂</p>

</div>

<div style={{textAlign:"right"}}>

<p style={{color:"#00ff9c",fontWeight:"bold"}}>₹{mode.cost}</p>

<p style={{color:"#9bd1c6"}}>{mode.time} min</p>

</div>

</div>

))}

</div>

);

}