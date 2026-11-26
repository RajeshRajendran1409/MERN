import React, {useState} from 'react'

function Score () {
    const [run, setrun] = useState(0);
    const [wicket, setwicket] = useState(0);

    if (wicket == 10) {
        return (
            <>
                <h2>All out</h2>
            </>
        )
    }

    return (
        <>
            <h2>Display Score : </h2>
            <h2>Runs : {run}</h2>
            <h2>Wickets : {wicket}</h2>

            <button onClick = {() => setrun(run + 1)}>1</button>
            <button onClick = {() => setrun(run + 2)}>2</button>
            <button onClick = {() => setrun(run + 3)}>3</button>
            <button onClick = {() => setrun(run + 4)}>4</button>
            <button onClick = {() => setrun(run + 5)}>5</button>
            <button onClick = {() => setrun(run + 6)}>6</button>
            <button onClick = {() => setwicket(wicket + 1)}>w</button>
        </>
    )
}

export default Score