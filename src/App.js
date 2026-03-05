import { useState } from "react";

import Hero from "./components/Hero";
import CommuteForm from "./components/CommuteForm";
import Map from "./components/Map";
import CommuteOptions from "./components/CommuteOptions";
import CarbonStats from "./components/CarbonStats";
import CarbonChart from "./components/CarbonChart";
import Recommendation from "./components/Recommendation";
import CarbonDashboard from "./components/CarbonDashboard";
import SavingsCalculator from "./components/SavingsCalculator";
import ShareResults from "./components/ShareResults";
import AIAdvisor from "./components/AIAdvisor";
import CarbonScore from "./components/CarbonScore";

import { calculateCommute } from "./utils/carbonCalculator";

function App() {

const [results, setResults] = useState([]);
const [distance, setDistance] = useState(0);
const [route, setRoute] = useState(null);

const handleCalculate = (data) => {

const distanceValue = Number(data.distance);

const commuteData = calculateCommute(distanceValue, 22);

setDistance(distanceValue);

setResults(commuteData || []);

setRoute({
start: data.startCoords,
end: data.endCoords
});

};

return (

<div>

<Hero />

<CommuteForm onCalculate={handleCalculate} />

{/* MAP */}
{route && (
<Map start={route.start} end={route.end} />
)}

{/* RESULTS */}
{results.length > 0 && (

<>

<CommuteOptions results={results}/>

<AIAdvisor results={results}/>

<SavingsCalculator results={results}/>

<CarbonScore results={results}/>

<CarbonDashboard results={results}/>

<CarbonChart results={results}/>

<ShareResults results={results}/>

</>

)}

</div>

);

}

export default App;