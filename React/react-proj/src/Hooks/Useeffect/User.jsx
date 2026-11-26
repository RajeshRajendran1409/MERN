import React, {useEffect, useState} from 'react';

function User () {
    const[data, setdata] = useState([]);
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(data => setdata (data));
    })

    return (
        <div>
            Display User
        </div>
    )
}

export default User