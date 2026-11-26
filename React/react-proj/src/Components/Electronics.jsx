import React from 'react'
import Mobile from './Mobile.jsx'

function Electronics ({mobile}) {
    return (
        <>
            <h2>Electronic page</h2>
            <Mobile mobile = {mobile}/>
        </>
    )
}

export default Electronics