import { useEffect, useState } from "react";
import type { Personagem } from "../dtos/personagem";
import { PersonagemService } from "../services/personagem-service";

export function usePersonagens() {
    const [personagens, setPersonagens] = useState<Personagem[]>([]);
    const [carregando, setCarregando] = useState<boolean>(true);
    const [erro, setErro] = useState<string>('');

    useEffect(() => {
        PersonagemService.listarTodos()
            .then((dados) => setPersonagens(dados))
            .catch(() => setErro('Não foi possível carregar os personagens. Verifique sua internet e tente novamente.'))
            .finally(() => setCarregando(false));
    }, []);

    return { personagens, carregando, erro };
}
