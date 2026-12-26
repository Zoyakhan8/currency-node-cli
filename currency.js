import https from "https";
import readline from "readline";
const url="https://open.er-api.com/v6/latest/USD"
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
const getCurrency=()=>{
    https.get(url,(res)=>{
        let data="";
        res.on('data',(chunk)=>{
            data+=chunk
        })
        res.on('end',()=>{
            const curr=JSON.parse(data).rates
            rl.question("Enter targeted rate : ",(rate)=>{
                const rates=curr[rate.toUpperCase()];
                rl.question("Enter amount to converted in usd : ",(currency)=>{
                    const exchange=(rates*currency).toFixed(2);
                    console.log(`Converted currency is : ${exchange}`)
                })
            })
        })
    })
}
getCurrency()