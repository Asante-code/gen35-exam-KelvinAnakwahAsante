import { useState } from "react";


function Counter() {
  // Step 1: the count state
  const [count, setCount] = useState(0);

  const addNumber = ()=>{
    setCount(count+1);

  }

  cont subtractNumber = ()=>{
    if(count>=0){
      setCount(count-1);

    }
    

  }

  return (
    <div>
      <p>count: {count}</p>
      <button onClick={addNumber}>+</button>
      <button onClick={subtractNumber}>-</button>
      {/* Step 1: <p>Count: ...</p> */}
      {/* Step 2: the + button */}
      {/* Step 3 and 4: the - button */}
      {/* Step 5: the Reset button */}
    </div>
  );
}

export { Counter };
