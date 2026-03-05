import { useState } from "react";
import axios from "axios";

export default function CommuteForm({ onCalculate }) {

const [origin, setOrigin] = useState("");
const [destination, setDestination] = useState("");
const [distance, setDistance] = useState("");

const getCoordinates = async (place) => {
const res = await axios.get(
`https://nominatim.openstreetmap.org/search?format=json&q=${place}`
);

return [
parseFloat(res.data[0].lat),
parseFloat(res.data[0].lon)
];
};

const handleSubmit = async () => {

if(!origin || !destination || !distance){
alert("Please fill all fields");
return;
}

const startCoords = await getCoordinates(origin);
const endCoords = await getCoordinates(destination);

onCalculate({
distance,
origin,
destination,
startCoords,
endCoords
});

};

return (

<div className="form">

<input
placeholder="Origin"
value={origin}
onChange={(e)=>setOrigin(e.target.value)}
/>

<input
placeholder="Destination"
value={destination}
onChange={(e)=>setDestination(e.target.value)}
/>

<input
placeholder="Distance (km)"
value={distance}
onChange={(e)=>setDistance(e.target.value)}
/>

<button onClick={handleSubmit}>
⚡ Calculate My Carbon Cost
</button>

</div>

);

}