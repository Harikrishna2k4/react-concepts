import { useState } from 'react';
function Button(props){


return <>
<button 
onClick={() => props.func(props.num)} 
style={props.style}
className={props.className}>{props.num}</button>
</>
}

export default Button;