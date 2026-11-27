import type { Personagem } from "../../cases/personagens/dtos/personagem"

type CardPersonagemProps = {
    personagem: Personagem
}

export function CardPersonagem({ personagem }: CardPersonagemProps) {
    return (
        <article className="card-personagem">
            <img src={personagem.imagem} alt={personagem.nome} />

            <div>
                <h3>{ personagem.nome }</h3>
                <p className={"status status-" + personagem.status}>
                    { personagem.status } · { personagem.especie }
                </p>
                <p className="rotulo">Origem</p>
                <p className="origem">{ personagem.origem }</p>
            </div>
        </article>
    )
}
