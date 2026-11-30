import { useState, useEffect } from 'react'
import './App.css'
import ProductCard from './ProductCard'

function App() {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/student')
            .then(res => res.json())
            .then(data => setStudents(data))
            .catch(err => console.log('Backend connection info:', err.message));
    }, []);

    return (
        <div className="app-container">
            <h1>Vite + React</h1>
            <ProductCard name="Madhan" />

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