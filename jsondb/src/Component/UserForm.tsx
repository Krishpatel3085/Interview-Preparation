import React, { useEffect, useState } from "react";

interface City {
    id: number;
    name: string;
}

interface User {
    id: number;
    name: string;
    email: string;
    city: string;
    phone: number;
    salary: number;
    image: string;
}

export default function UserForm() {
    const [formdata, setFormData] = useState({
        id: 0,
        name: '',
        email: '',
        city: '',
        phone: 0,
        salary: 0,
        image: ''
    });

    const [cities, setCities] = useState<City[]>([]);
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        fetch('http://localhost:3001/cities')
            .then(res => res.json())
            .then(data => setCities(data))
            .catch(err => console.error(err))

        fetch('http://localhost:3001/users')
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(err => console.error(err))
    }, [users]);


    const handlefileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            // For demo: just store the filename in JSON Server
            setFormData({ ...formdata, image: `/images/${file.name}` });
        }
    };



    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(formdata);
        fetch('http://localhost:3001/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...formdata, id: users.length + 1 })
        })
            .then(res => res.json())
            .then(data => console.log(data))
            .catch(err => console.error(err))
        alert(`User ${formdata.name} added successfully!`)
        setFormData({
            id: 0,
            name: '',
            email: '',
            city: '',
            phone: 0,
            salary: 0,
            image: ''
        })
    }




    return (
        <div className="flex flex-col items-center">
            <form className="flex flex-col gap-4 bg-gray-100 p-6 rounded-md" onSubmit={handleSubmit}>
                <h1 className="text-2xl font-bold">User Form</h1>
                <div className="flex gap-2">
                    <label htmlFor="name">Name:</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        className="border border-gray-300 rounded-md px-3 py-2"
                        value={formdata.name}
                        onChange={(e) => setFormData({ ...formdata, name: e.target.value })} />
                </div>
                <div className="flex gap-2">
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        className="border border-gray-300 rounded-md px-3 py-2"
                        value={formdata.email}
                        onChange={(e) => setFormData({ ...formdata, email: e.target.value })}
                    />
                </div>

                <div className="flex gap-2">
                    <label htmlFor="city">City:</label>

                    <select
                        name="city"
                        id="city"
                        value={formdata.city}
                        onChange={(e) => setFormData({ ...formdata, city: e.target.value })}
                        className="border border-gray-300 rounded-md px-3 py-2"
                    >
                        <option value="">Select City</option>
                        {cities.map((city, index) => (
                            <option key={index} value={city.name}>{city.name}</option>
                        ))}
                    </select>
                </div>

                <div className="flex gap-2">
                    <label htmlFor="phone">Phone:</label>
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={formdata.phone}
                        onChange={(e) => setFormData({ ...formdata, phone: parseInt(e.target.value) || 0 })}
                        className="border border-gray-300 rounded-md px-3 py-2"
                    />
                </div>
                <div className="flex gap-2">
                    <label htmlFor="salary">Salary:</label>
                    <input
                        type="number"
                        name="salary"
                        placeholder="Salary"
                        value={formdata.salary}
                        onChange={(e) => setFormData({ ...formdata, salary: parseInt(e.target.value) || 0 })}
                        className="border border-gray-300 rounded-md px-3 py-2"
                    />
                </div>

                <div className="flex gap-2">
                    <label htmlFor="image">Image:</label>
                    <input
                        type="file"
                        id="image"
                        name="image"
                        accept="image/*"
                        onChange={handlefileChange}
                        className="border border-gray-300 rounded-md px-3 py-2"
                    />
                </div>

                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">Submit</button>
                <a href="/" className="text-blue-500 hover:underline">Go to City Form</a>
            </form>

            <table className="border-collapse border border-gray-300 mt-4">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="border border-gray-300 px-4 py-2">No</th>
                        <th className="border border-gray-300 px-4 py-2">Name</th>
                        <th className="border border-gray-300 px-4 py-2">Email</th>
                        <th className="border border-gray-300 px-4 py-2">City</th>
                        <th className="border border-gray-300 px-4 py-2">Phone</th>
                        <th className="border border-gray-300 px-4 py-2">Salary</th>
                        <th className="border border-gray-300 px-4 py-2">Image</th>
                        <th className="border border-gray-300 px-4 py-2">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td className="border border-gray-300 px-4 py-2">{user.id}</td>
                            <td className="border border-gray-300 px-4 py-2">{user.name}</td>
                            <td className="border border-gray-300 px-4 py-2">{user.email}</td>
                            <td className="border border-gray-300 px-4 py-2">{user.city}</td>
                            <td className="border border-gray-300 px-4 py-2">{user.phone}</td>
                            <td className="border border-gray-300 px-4 py-2">{user.salary}</td>
                            <td className="border border-gray-300 px-4 py-2">
                                <img src={user.image} alt="User" className="w-10 h-10 rounded-full" />
                            </td>
                            <td className="border border-gray-300 px-4 py-2 gap-2 flex">
                                <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">Edit</button>
                                <button className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
