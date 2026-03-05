import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";

export default function Map({ start, end }) {

if(!start || !end) return null;

return (

<div style={{height:"400px",marginTop:"40px"}}>

<MapContainer center={start} zoom={7} style={{height:"100%",width:"100%"}}>

<TileLayer
url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>

<Marker position={start}>
<Popup>Origin</Popup>
</Marker>

<Marker position={end}>
<Popup>Destination</Popup>
</Marker>

<Polyline positions={[start,end]} color="red"/>

</MapContainer>

</div>

);

}