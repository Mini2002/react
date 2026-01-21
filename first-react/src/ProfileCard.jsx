import { useState } from "react"

export default function ProfileCard({name,role}){

    const [user,setuser] = useState("Open to work")

    return(
        <>
        <h1>Profile Card: {name} is a {role} </h1>
        <h3>Status: {user}</h3>
        {user !== "Hired" && <button onClick={()=> setuser("Hired")}>Accept offer</button>}
        </>

    )
}