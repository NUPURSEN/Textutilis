import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import Textfrom from './components/Textform';
import React, { useState} from 'react';



function App() {

    const[mode,setMode]=useState('light')

    const toggleMode=()=>{
        if(mode==='light'){
        setMode ('dark')
        document.body.style.backgroundColor='#596399';
        
    
   
    }else{
        setMode ('light')
        document.body.style.backgroundColor='white';
    }

      }
        return(
<>

<Navbar title="TextUtils" 
   mode={mode} toggleMode={toggleMode}
  aboutText="About us"/>
<div className="container">
<Textfrom heading="Enter the text to analyse" mode={mode}/> 
<About/>
</div>

</>
);
}

export default App;
