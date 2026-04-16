// format ISO (UTC)
console.log(new Date().toISOString())

//ISO->lokal
const iso = new Date().toISOString()
console.log(new Date(iso).toLocaleString())


//lokal->ISO
const lokal = new Date()
console.log(new Date(lokal).toISOString())

