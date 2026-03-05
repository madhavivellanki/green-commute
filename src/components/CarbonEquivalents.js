export default function CarbonEquivalents({ yearlyCO2 }){

const trees = yearlyCO2 / 21

const petrol = yearlyCO2 / 2.3

const phones = yearlyCO2 * 125

return(

<div className="equivalents">

<h2>What your carbon equals</h2>

<p>{trees.toFixed(0)} trees needed</p>

<p>{phones.toFixed(0)} phone charges</p>

<p>{petrol.toFixed(1)} litres petrol burned</p>

</div>

)

}