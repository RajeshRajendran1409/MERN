import React, { useState } from 'react'
import { success, z } from 'zod';

function Contact () {

    const schema = z.object ({
        username : z.string().min(3, "Must be 3 Characters").regex(/^[^0-9]*$/, "Name must not contain numbers"),
        email : z.string().email ("Enter Valid Email"),
        phone : z.string().regex (/^[0-9]{10}$/, "Add valid 10 digit number")
    })

    const [error, seterror] = useState([]); 

    const [formdata, setformdata] = useState({
            username: '',
            email: '',
            phone: ''
    });
    
    const [users, setusers] = useState([]);
    const [editIndex, setEditIndex] = useState(null);
    
    function handlechange(e) {
        setformdata({
            ...formdata,
            [e.target.name]: e.target.value
        });
    }
    
        function handlesubmit(e) {
            e.preventDefault();
            const result = schema.safeParse(formdata);
            console.log(result);
    
            if (!result.success) {
                const fieldErrors = result.error.flatten().fieldErrors;
                console.log (fieldErrors);
                seterror (fieldErrors);
                return;
            }
            seterror ({});

            if (editIndex !== null) {
                const updatedUsers = [...users];
                updatedUsers[editIndex] = formdata;
                setusers(updatedUsers);
                setEditIndex(null);
            } else {
                setusers([...users, formdata]);
            }
    
            setformdata({
                username: '',
                email: '',
                phone: ''
            });
        }
    
        function handledelete(index) {
            const updatedUsers = users.filter((user, i) => i !== index);
            setusers(updatedUsers);
        }
    
        function handleedit(index) {
            setformdata(users[index]);
            setEditIndex(index);
        }
    
        return (
            <div className="min-h-screen bg-gray-100 py-10 px-4">
                <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                        Validation Form
                    </h2>
    
                    <form onSubmit={handlesubmit} className="space-y-4">
                        <input
                            type="text"
                            name="username"
                            value={formdata.username}
                            onChange={handlechange}
                            placeholder="Enter Name"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {error.username && (<p className="text-red-500 text-sm mt-1">{error.username[0]}</p>)}
    
                        <input
                            type="text"
                            name="email"
                            value={formdata.email}
                            onChange={handlechange}
                            placeholder="Enter email"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {error.email && (<p className="text-red-500 text-sm mt-1">{error.email[0]}</p>)}
    
                        <input
                            type="text"
                            name="phone"
                            value={formdata.phone}
                            onChange={handlechange}
                            placeholder="Enter phone"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {error.phone && (<p className="text-red-500 text-sm mt-1">{error.phone[0]}</p>)}
    
                        <div className="pt-2">
                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white font-medium py-2 px-4 rounded-md hover:bg-blue-700 transition cursor-pointer"
                            >
                                {editIndex !== null ? 'Update' : 'Submit'}
                            </button>
                        </div>
                    </form>
                </div>
    
                <div className="max-w-3xl mx-auto mt-8 bg-white rounded-lg shadow-md overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="py-3 px-4 font-semibold">Username</th>
                                <th className="py-3 px-4 font-semibold">Email</th>
                                <th className="py-3 px-4 font-semibold">Phone</th>
                                <th className="py-3 px-4 font-semibold">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {users.map((user, i) => (
                                <tr key={i} className="hover:bg-gray-50">
                                    <td className="py-3 px-4 text-gray-700">{user.username}</td>
                                    <td className="py-3 px-4 text-gray-700">{user.email}</td>
                                    <td className="py-3 px-4 text-gray-700">{user.phone}</td>
                                    <td className="py-3 px-4 flex gap-2">
                                        <button
                                            onClick={() => handleedit(i)}
                                            className="bg-amber-500 text-white text-sm font-medium py-1 px-3 rounded hover:bg-amber-600 transition cursor-pointer"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handledelete(i)}
                                            className="bg-red-600 text-white text-sm font-medium py-1 px-3 rounded hover:bg-red-700 transition cursor-pointer"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
}

export default Contact