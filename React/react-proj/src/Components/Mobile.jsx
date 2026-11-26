import React, { useContext } from 'react'
import { MobileContext } from './MobileContext'

function Mobile ({mobile}) {
    const moblie = useContext (MobileContext);

    return (
        <>
            <h2>Mobile Page</h2>
            <h2>Brand : {mobile}</h2>
        </>
    )
}

export default Mobile