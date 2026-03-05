export function calculateCost(distance){

return{
walk:0,
bike:5,
metro:distance * 3,
bus:distance * 2,
car:distance * 8
}

}