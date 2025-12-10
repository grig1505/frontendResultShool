//import { useEffect, useState } from "react";
import "./App.css";
import {
    useRequestGetProducts,
    useRequestAddVacuumCleaner,
    useRequestUpdateSmartphone,
    useRequestDeleteHairDryer,
} from './hooks';



function App() {

  const { products, setProducts, isLoading } = useRequestGetProducts();
    const { requestAddVacuumCleaner, isCreating } = useRequestAddVacuumCleaner(setProducts);
    const { requestUpdateSmartphone, isUpdating } = useRequestUpdateSmartphone(setProducts);
    const { requestDeleteHairDryer, isDeleting } = useRequestDeleteHairDryer(setProducts);


	return (
		<>
		 <div className="App">
{isLoading ? (
    <div className="loader"></div>
) : (
    Object.entries(products).map(([id, { casNumber, formula }]) => {
        if (id <= 3) {
            return (
                <div key={id} style={{ border: '1px solid black' }}>
                   {id} ==== {casNumber} - {formula}
                </div>
            );
        }
        return null;  // Возвращаем null, если условие не выполнено
    })
)}
            <button disabled={isCreating} onClick={requestAddVacuumCleaner}>
                Добавить пылесос
            </button>
            <button disabled={isUpdating} onClick={requestUpdateSmartphone}>
                Обновить смартфон
            </button>
            <button disabled={isDeleting} onClick={requestDeleteHairDryer}>
                Удалить фенa
            </button>
        </div>
		</>
	);
}

export default App;
