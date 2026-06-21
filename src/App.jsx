import Button from "./button";
import { useEffect, useState } from 'react';
import './App.css'

let count = 0;
let answer = 0;
function App() {
  const [calc , setcalc] = useState("");
  const typingnums = (e) => {
    if(calc == "" && typeof e != "number"){
      setcalc("");
    } else {
    if (e === "=") {
      setcalc(eval(calc).toString());
      return;
    }
    if(e == "C"){
      setcalc("");
      return;
    }
    if(e=="B"){
      setcalc(prev => prev.substring(0,prev.length-1));
    } else if(typeof e != "number"){
      if(count>=1){
        setcalc(prev => prev.substring(0,prev.length-1));
        count = 0;
      }
      count ++;
    } else {
      count = 0;
    }
    if(e!="B"){
      setcalc(prev => prev + e.toString());
    }
    }
    }

  return (
   <div style={{ textAlign: "center" }}>
    
    <h2>Calculator</h2>
    <div className = "calculator">
      <p type="text" id ="display">{calc}</p>
       <div className ="buttons">
          <Button num = {"C"} func = {typingnums} style={{ backgroundColor: '#ff0000', color: 'white'}}/> <Button num = {"B"} func = {typingnums} style={{ backgroundColor: '#880404', color: 'white'}}/> <Button num = {"/"} func = {typingnums}/> <Button num = {"*"} func = {typingnums}/>
          <Button num = {7} func = {typingnums} /> <Button num = {8} func = {typingnums}/> <Button num = {9} func = {typingnums}/> <Button num = {"+"} func = {typingnums}/>
          <Button num = {4} func = {typingnums}/> <Button num = {5} func = {typingnums}/> <Button num = {6} func = {typingnums}/> <Button num = {"-"} func = {typingnums}/>
          <Button num = {1} func = {typingnums}/> <Button num = {2} func = {typingnums}/> <Button num = {3} func = {typingnums}/> <Button num = {"%"} func = {typingnums}/>
          <Button num = {0} func = {typingnums}/> <Button num = {"."} func = {typingnums}/> <Button num = {"="} func = {typingnums} className = "equal"/>
        </div>
   </div>
   </div>
  );
}

export default App;
