import { useState } from "react";

export function useBotaoAtivo(valorInicial = 1){
    const [ativo,setAtivo ] = useState(valorInicial);
    const selecionarBotao = (id) =>{
        setAtivo(id)
    }
    return {ativo,selecionarBotao}
}