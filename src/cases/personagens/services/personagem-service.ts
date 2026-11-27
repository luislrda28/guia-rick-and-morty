import type { Personagem, PersonagemApi } from "../dtos/personagem";

function traduzirStatus(status: string) {
    if (status == 'Alive') return 'vivo';
    if (status == 'Dead') return 'morto';
    return 'desconhecido';
}

function traduzirEspecie(especie: string) {
    if (especie == 'Human') return 'Humano';
    if (especie == 'Alien') return 'Alienígena';
    return especie;
}

function converterPersonagem(personagem: PersonagemApi): Personagem {
    return {
        id: personagem.id,
        nome: personagem.name,
        status: traduzirStatus(personagem.status),
        especie: traduzirEspecie(personagem.species),
        origem: personagem.origin.name == 'unknown' ? 'Desconhecida' : personagem.origin.name,
        imagem: personagem.image,
    }
}

export const PersonagemService = {
    async listarTodos() {
        const resposta = await fetch('https://rickandmortyapi.com/api/character');

        if (!resposta.ok) {
            throw new Error('Erro ao buscar os personagens');
        }

        const dados = await resposta.json();
        const personagens: Personagem[] = dados.results.map(converterPersonagem);
        return personagens;
    }
}
