// override zona waktu
const d = new Date()

console.log(
    d.toLocaleString("id-ID", {
        timeZone:"Asia/Jakarta"
    })
)

//contoh perbandingan
console.log(d.toLocaleString("id-ID", { timeZone: "Asia/Jakarta"}))
console.log(d.toLocaleString("en-US", { timeZone: "America/New_York"}))