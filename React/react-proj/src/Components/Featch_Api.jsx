import React, {useEffect, useState} from 'react';

function Featch_Api () {
    const [userdata, setuserdata] = useState([]);

    useEffect (() => {
        fetch('https://dummyjson.com/users')
        // .then(response => console.log (response))
        .then(response => response.json())
        .then(userdata => setuserdata (userdata.users));
    },[])

    return (
        <>
            <h2>Fetch_Api</h2>

            <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }} >
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>FirstName</th>
                        <th>LastName</th>
                        <th>MaidenName</th>
                        <th>Age</th>
                    </tr>
                </thead>
                <tbody>
                    {userdata.map((user) => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.firstName}</td>
                        <td>{user.lastName}</td>
                        <td>{user.maidenName}</td>
                        <td>{user.age}</td>
                    </tr>))}
                </tbody>
            </table>
        </>
    )
}

export default Featch_Api