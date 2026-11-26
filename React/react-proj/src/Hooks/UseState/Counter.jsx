import React, {useState} from 'react'

function Counter () {
    const [value,setValue] = useState(0);
    console.log(value);
    function increment () {
        setValue (value + 1);
    }
    function decrement () {
        setValue (value - 1);
    }
    return (
        <>
            <h2>Counter : {value}</h2>

            <button onClick = {increment}>Increment</button>
            <br></br>
            <button onClick = {decrement}>Decrement</button>
            <br></br>
            <button onClick = {() => setValue(0)}>Refresh</button>
        </>
    )
}

export default Counter