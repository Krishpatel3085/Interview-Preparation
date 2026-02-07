import { useEffect, useState } from "react"
import type { User } from "../types/user"


export default function UserForm() {
    const [formData, setFormData] = useState<User>({
        id: 0,
        name: "",
        phone: 0,
        city: "",
        salary: 0,
        image: ""
    })
    const [cities, setCities] = useState<string[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [editingId, setEditingId] = useState<number | null>(null);


    useEffect(() => {
        const Cities = localStorage.getItem("city")
        if (Cities) {
            const parsedCities = JSON.parse(Cities)
            setCities(parsedCities)
            console.log("Retrieved cities from localStorage:", parsedCities)
        }

        const storedUsers = localStorage.getItem("users")
        if (storedUsers) {
            const parsedUsers = JSON.parse(storedUsers)
            setUsers(parsedUsers)
            console.log("Retrieved users from localStorage:", parsedUsers)
        }


    }, []);


    const handlesubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (formData.name.trim() === "") {
            alert("Please fill in all fields.")
            return
        }
        if (editingId) {
            // update existing user
            const updatedUsers = users.map(u =>
                u.id === editingId ? { ...formData, id: editingId } : u
            )
            setUsers(updatedUsers)
            localStorage.setItem("users", JSON.stringify(updatedUsers))
            setEditingId(null) // reset edit mode
        } else {
            // add new user
            const newUser: User = {
                ...formData,
                id: users.length + 1
            }
            const updatedUsers = [...users, newUser]
            setUsers(updatedUsers)
            localStorage.setItem("users", JSON.stringify(updatedUsers))
        }

        setFormData({
            id: 0,
            name: "",
            phone: 0,
            city: "",
            salary: 0,
            image: ""
        })
    }

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0]
            const previewUrl = URL.createObjectURL(file) // temporary preview URL
            setFormData({ ...formData, image: previewUrl })
        }
    }

    const handleEdit = (id: number) => {
        const userToEdit = users.find(user => user.id === id)
        if (userToEdit) {
            setFormData(userToEdit)
            setEditingId(id) // mark edit mode
        }
    }

    return (
        <>
            <div className="user">

                <button onClick={() => window.location.href = '/'}> back</button>
                <div>UserForm</div>

                <form action="" onSubmit={handlesubmit}>

                    <label htmlFor="text">Name:</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /> <br />

                    <label htmlFor="phone">Phone:</label>
                    <input type="number" id="phone" name="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: Number(e.target.value) })} /> <br />

                    <span>
                        <label htmlFor="city">City:</label>
                        <select
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        >

                            <option value="">select city</option>
                            {cities.map((city) => (
                                <option key={city} value={city}>{city}</option>
                            ))}
                        </select>
                    </span><br />

                    <label htmlFor="salary">Salary:</label>
                    <input type="number" id="salary" name="salary" value={formData.salary} onChange={(e) => setFormData({ ...formData, salary: Number(e.target.value) })} /> <br />

                    <label htmlFor="image">Image URL:</label>
                    <input type="file" id="image" name="image"
                        accept="image/*"
                        onChange={handleImageChange}
                    />

                    {formData.image && (
                        <div>
                            <p>Preview:</p>
                            <img src={formData.image} alt="preview" width="100" />
                        </div>
                    )}

                    <button type="submit">Submit</button>
                </form>
            </div>


            <div className="Usertable">

                <table >
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>City</th>
                            <th>Salary</th>
                            <th>Image</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.phone}</td>
                                <td>{user.city}</td>
                                <td>{user.salary}</td>
                                <td>
                                    {user.image && (
                                        <img src={user.image} alt={user.name} width="50" />
                                    )}
                                </td>
                                <td>
                                    <button onClick={() => {
                                        const updatedUsers = users.filter(u => u.id !== user.id);
                                        setUsers(updatedUsers);
                                        localStorage.setItem('users', JSON.stringify(updatedUsers));
                                    }
                                    }>Delete</button>
                                </td>
                                <td>
                                    <button onClick={() => handleEdit(user.id)}>Edit</button>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </>
    )
}
