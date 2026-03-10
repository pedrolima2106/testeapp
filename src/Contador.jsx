import { useState } from "react";

export function Contador(){
    const [contador, setcontador] = useState(0);

    const incrementar = () => setcontador(contador + 1)
    const decrementar = () => setcontador(contador - 1)

    return (
        <div>
            <h2>Contador: {contador}</h2>
            <button onClick={incrementar}>incrementar valores</button>
            <button onClick={decrementar}>decrementar valores</button>
        </div>
    )
}