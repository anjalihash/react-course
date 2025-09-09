import React from "react";
class About extends React.Component{
    constructor()
    {
        super();
        this.state= {
            name:'Vinu',
            age:30
        }
    }
    
    componentDidMount()
    {
        console.warn("did mount");
    }
    // componentDidUpdate()
    // {
    //     alert("name is updated")
    // }
    render(){
        return(
            <div>
                 <h1>About us Component</h1>
                 <h2>{this.state.name}</h2>
                 <h2>{this.state.age}</h2>
                 <button onClick={()=>{this.setState({name:'vinu patil'})}}>update state</button>
            </div>
        )
    }
}   

 
export default About;
// constructor()
// {

// }
// componentDidMount()
// {

// }

// ComponentDidUpdate()
// {

// }

// componentWillUnmount()
// {
    
// } 