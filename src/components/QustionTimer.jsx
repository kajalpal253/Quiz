import { useEffect, useState } from "react"


export default function QustionTimer({timeout,onTimeout,mode}) {

 const[remainingTime,setRemainingTim ] = useState(timeout);


 useEffect(()=>{
       console.log('setting timeout');
       const timer = setTimeout(onTimeout,timeout);
       return () => {
            clearTimeout(timer)
       }
 },[timeout,onTimeout])
 
    useEffect(() =>{
      console.log('setting interval');
      const interval = setInterval(() => {setRemainingTim((prevRemainingTime) =>prevRemainingTime-100);
          },100);
          return () =>{
            clearInterval(interval)
          }
    },[])
  
   return  <progress max={timeout} value={remainingTime} className={mode}/>
}