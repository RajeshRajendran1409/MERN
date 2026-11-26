import React from 'react'
import Electronics from './Electronics.jsx'

function Flipkart ({mobile}) {
    // console.log (data);
    return (
        <>
            <h2>Welcome to Flipkart</h2>
            <Electronics mobile = {mobile}/>
        </>
    )
}

export default Flipkart