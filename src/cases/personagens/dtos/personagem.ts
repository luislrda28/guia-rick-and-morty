export type Personagem = {
    id: number;
    nome: string;
    status: string;
    especie: string;
    origem: string;
    imagem: string;
}

export type PersonagemApi = {
    id: number;
    name: string;
    status: string;
    species: string;
    origin: {
        name: string;
    };
    image: string;
}
