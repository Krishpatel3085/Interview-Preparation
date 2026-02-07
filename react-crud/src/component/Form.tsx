import { useState } from "react"

export default function Form() {
    const [city, setCity] = useState("")
    const [cities, setCities] = useState<string[]>([])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (city.trim() !== "") {
            const updatedCities = [...cities, city];
            setCities(updatedCities)
            localStorage.setItem('city', JSON.stringify(updatedCities))
            console.log('Form submitted with city:', city)
            setCity("")
        }

    }

    return (
        <div className="Step-1">
            <h1>Form Component</h1> <br />

            <label htmlFor="city">City:</label>
            <input type="text" id="city" name="city" value={city} onChange={(e) => setCity(e.target.value)} />

            <button onClick={handleSubmit}>Submit</button>

            <button onClick={() => window.location.href = '/userform'}>go to UserForm</button>
        </div>
    )
}
