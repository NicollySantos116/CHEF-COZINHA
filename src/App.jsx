import { useEffect, useState } from 'react';
import './App.css';

function App() {
    const [pratos, setPratos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Beef')
            .then((res) => res.json())
            .then((data) => {
                setPratos(data.meals);
                setLoading(false);
            })
            .catch((err) => {
                console.error('Erro:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className='loading'>Carregando pratos...</div>;
    }

    return (
        <div className='container'>
            <h1>🍖 Cardápio de Carne Bovina</h1>

            <div className='grid'>
                {pratos.map((item) => (
                    <div key={item.idMeal} className='card'>
                        <img src={item.strMealThumb} alt={item.strMeal} />
                        <h3>{item.strMeal}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
