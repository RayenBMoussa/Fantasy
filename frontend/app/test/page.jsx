'use client'
import { useEffect,useState } from "react"
export default function Test(){
    const [message,setMessage] = useState('');

    useEffect(()=>{
            fetch('/api/hello')
            .then((res)=>res.json())
            .then((data)=>{setMessage(data.message)})
        },[])
    return(
        <div>
            <h1>{message}</h1>
        </div>
    )
}