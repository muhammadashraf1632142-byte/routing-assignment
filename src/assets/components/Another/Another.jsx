import { useState } from 'react';
export default function Another(props) {
function click() {
  props.setCount(props.count+1);
}
  return (
    <div className=''>
        <p className={'test'}>Another</p> 
<button  onClick={click}>Clicked {props.count} times
</button>
<p>name is <span className='name'>{props.name}</span>  </p>
    </div>
    
  )
}
