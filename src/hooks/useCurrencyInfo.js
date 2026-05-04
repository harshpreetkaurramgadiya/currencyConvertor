// import { useEffect,useState } from "react"


// function useCurrencyInfo(currency){
//     const [data,setData]=useState({})
//     useEffect(()=>{
//         // fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`)
//         // fetch(`https://open.er-api.com/v6/latest/USD`)
//         // fetch(`https://open.er-api.com/v6/latest/${from}`)
//         fetch(`https://open.er-api.com/v6/latest/${currency}`)
//         .then((res)=>res.json())
//         .then((res)=>setData(res.rates))
//          console.log("API DATA:", res.rates);
//     },[currency])
//     console.log(data);
//     return data
// }

import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(`https://open.er-api.com/v6/latest/${currency}`)
      .then((res) => res.json())
      .then((res) => {
        setData(res.rates);
        console.log("API DATA:", res.rates);
      })
      .catch((err) => console.log(err));
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
