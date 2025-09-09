import React ,{useEffect,useState} from "react";
function Contact()
{
    const [name,setName]=useState("Anju")
    const [age,setAge]=useState(26);

    useEffect(()=>{
        console.warn("hello from hook")
        
    })
    let data="contact us component"
    return(
        <div>
            <h1>(data)</h1>
            <h2>Age:{age}</h2>
            <h2>Name:{name}</h2>

            <button onClick={()=>setAge(25)}>update age</button>
            <button onClick={()=>setName("Anju patil")}>update name</button>
        </div>
    )
}



export default Contact;

