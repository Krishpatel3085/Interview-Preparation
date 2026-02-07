import { useState } from "react"

export default function Form() {
    const [city, setCity] = useState('')
    const [cities, setCities] = useState<string[]>([])

    const handleSumit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setCities([...cities, city])

        fetch('http://localhost:3001/cities', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: cities.length + 1, name: city })
    })
            .then(res => res.json())
        .then(data => console.log(data))
        .catch(err => console.error(err))

    alert(`City ${city} added successfully!`)

    setCity('')
}

return (
    <>
        <div className="flex justify-center">
            <form onSubmit={handleSumit} className="flex flex-col gap-4 bg-gray-100 p-6 rounded-md">
                <h1 className="text-2xl font-bold">Form</h1>
                <div className="flex gap-2">
                    <label
                        htmlFor="city"
                        className="text-center  font-medium text-gray-700 text-lg"
                    >City:
                    </label>
                    <input
                        type="text"
                        name="city"
                        className="border border-gray-300 rounded-md px-3 py-2"
                        placeholder="Ahmedabad"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    />
                </div>

                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">Submit</button>
                <a href="/userform" className="text-blue-500 hover:underline">Go to User Form</a>
            </form>

        </div >
    </>
)
}
