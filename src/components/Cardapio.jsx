import { useEffect, useState } from 'react';
import styles from './App.module.css';

function Cardapio() {
    const [pratos, setPratos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood')
            .then((res) => res.json())
            .then((data) => {
                setPratos(data.meals);
                setLoading(false);
            })
            .catch((err) => {
                console.error('Erro ao buscar dados:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className={styles.loading}>Carregando pratos...</div>;
    }

    return (
        <div className={styles.container}>
            <h1>Cardápio de Frutos do Mar</h1>

            <div className={styles.grid}>
                {pratos.map((item) => (
                    <div key={item.idMeal} className={styles.card}>
                        <img src={item.strMealThumb} alt={item.strMeal} />
                        <h3>{item.strMeal}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Cardapio;
