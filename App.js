import { useState, useEffect } from 'react'
import './App.css'
import ProductCard from './ProductCard'

function App() {
    const [students, setStudents] = useState([]);


    const [name, setName] = useState("");
    const [age, setAge] = useState("");


    const [savedName, setSavedName] = useState("");
    const [savedAge, setSavedAge] = useState("");
    const [cookieResult, setCookieResult] = useState("");


    useEffect(() => {
        const nameFromStorage = localStorage.getItem("name");
        const ageFromStorage = localStorage.getItem("age");

        if (nameFromStorage) {
            setSavedName(nameFromStorage);
        }
        if (ageFromStorage) {
            setSavedAge(ageFromStorage);
        }
    }, []);


    function handleSave() {
        localStorage.setItem("name", name);
        localStorage.setItem("age", age);


        setSavedName(localStorage.getItem("name"));
        setSavedAge(localStorage.getItem("age"));
    }

    function writeCookie() {
        fetch('http://localhost:5000/set-cookie', { credentials: 'include' })
            .then(res => res.json())
            .then(data => setCookieResult(data.message))
            .catch(err => setCookieResult('Connection error: ' + err.message));
    }

    function readCookie() {
        fetch('http://localhost:5000/read-cookie', { credentials: 'include' })
            .then(res => res.json())
            .then(data => setCookieResult(data.cookie || data.message))
            .catch(err => setCookieResult('Connection error: ' + err.message));
    }

    function deleteCookie() {
        fetch('http://localhost:5000/delete-cookie', { credentials: 'include' })
            .then(res => res.json())
            .then(data => setCookieResult(data.message))
            .catch(err => setCookieResult('Connection error: ' + err.message));
    }

    useEffect(() => {
        fetch('http://localhost:5000/student')
            .then(res => res.json())
            .then(data => setStudents(data))
            .catch(err => console.log('Backend connection info:', err.message));
    }, []);

    return (
        <div className="app-container">
            <h1>Vite + React</h1>

            <div>
                <h2>Save Name and Age in Local Storage</h2>

                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Enter your age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />

                <button onClick={handleSave}>Save</button>

                <div>
                    <h3>Values from Local Storage:</h3>
                    <p>Name: {savedName}</p>
                    <p>Age: {savedAge}</p>
                </div>
            </div>

            <ProductCard name="Madhan" />

            <div>
                <h2>Cookie Demo</h2>
                <button onClick={writeCookie}>Write Cookie</button>
                <button onClick={readCookie}>Read Cookie</button>
                <button onClick={deleteCookie}>Delete Cookie</button>
                <p>Cookie Output: {cookieResult}</p>
            </div>

            <div className="backend-section">
                <h2>Connected Backend Students:</h2>
                {students.length > 0 ? (
                    <ul>
                        {students.map(std => (
                            <li key={std.id}>{std.name || std.fullname} (ID: {std.id}){std.department ? ` - ${std.department}` : ''}</li>
                        ))}
                    </ul>
                ) : (
                    <p>No students loaded or backend server is not running on port 5000.</p>
                )}
            </div>
        </div>
    )
}

export default App