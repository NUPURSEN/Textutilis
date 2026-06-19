import React ,{useState}from 'react'

export default function Textform(props) {
    const handleUpClick=()=>{
    // console.log("Uppercase was clicked" + text); 
    let newtext=text.toUpperCase();
    setText(newtext)
    }
     const handleCLear=()=>{
    // console.log("Uppercase was clicked" + text); 
    let newtext='';
    setText(newtext)
    }
      const handleLoClick=()=>{
    // console.log("Uppercase was clicked" + text); 
    let newtext=text.toLowerCase();
    setText(newtext)
    }
 
   

const handleCopy=()=>{
    let text=document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
}
const handleExtraSpaces=()=>{
    let newtext=text.split(/[ ]+/);
    setText(newtext.join(' '))

}

    const handleOnChange=(event)=>{
        // console.log("On change ");
        setText(event.target.value);
    }


    
    const [text , setText]=useState("");
   
return (
    <>
<div  className='container' >
 <h1> {props.heading}</h1>
<div className="mb-2">
  
<textarea className="form-control" value={text}onChange={handleOnChange} id="myBox" rows="8 "  ></textarea>
</div>
<button className="btn btn-primary mx-2 " onClick={handleUpClick}>Convert to Uppercase</button>
<button className="btn btn-primary mx-2  " onClick={handleLoClick}>Convert to Lowercase</button>
<button className="btn btn-primary my-3  mx-2  " onClick={handleCLear}>Clear text </button>
<button className="btn btn-primary my-3  mx-2  " onClick={handleCopy}>Copy text </button>
<button className="btn btn-primary my-3  mx-2  " onClick={handleExtraSpaces}>RemoveSpace </button>
</div>

<div className="container my-2 ">
<h3>Your Text Summary</h3>
<p>{text.split(" ").length}words and {text.length} Characters.</p>
<p>{0.008 *text.split(" ").length} Minutes you  read</p>
<h3>Preview </h3>
<p>{text}</p>
</div>
</>
)
}
