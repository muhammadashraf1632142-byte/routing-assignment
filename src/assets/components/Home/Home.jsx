import { useEffect, useState } from "react"

export default function Home() {
  let [count, setCount] = useState(0)
function clicker(){
  if(count 
    
  )
  setCount(count + 1);
}
useEffect(()=>{clicker()
  
 
},[])
  return (
    <>
    <div className="bg-dark min-vh-100 mt-5 text-white">Home {count}</div>
    </>
  )
}
