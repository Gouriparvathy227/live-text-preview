import {useState} from 'react';
export default function App(){
  const [text,setText]=useState("");
  
  return (
    <div>
     
      <h1>Live Text Preview</h1>
      <p>As the User types into a text box,show what they typed live,below it</p>
      <input type="text" placeholder="type here" value={text}onChange={(e)=>setText(e.target.value)}/>
      <button onClick={(e)=>setText("")}>Clear</button>
      <p>{text}</p>
    
    </div>
  );
}
