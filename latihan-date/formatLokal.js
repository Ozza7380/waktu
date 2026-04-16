// cara mengatur locale, gunakan: 
// new Date().toLocaleString(localStorage, options)

//contoh Indonesia
const d = new Date()
console.log(d.toLocaleString("id-ID"));
// "id-ID" bahasa indonesia + format indonesia, id-ID adalah localStorage

//format detail
console.log(
    d.toLocaleString("id-ID", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    })
)
// didalam "{}" adalah options


