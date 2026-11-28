import type { Personagem } from "../../cases/personagens/dtos/personagem"
import type { Status } from "../../data/status"
import { CardPersonagem } from "./card-personagem"
import { CardEsqueleto } from "./card-esqueleto"
import { FiltroStatus } from "./filtro-status"

type ListaPersonagensProps = {
    personagens: Personagem[]
    carregando: boolean
    erro: string
    listaStatus: Status[]
    statusAtivo: string
    onSelecionarStatus: (alias: string) => void
}

export function ListaPersonagens({
    personagens,
    carregando,
    erro,
    listaStatus,
    statusAtivo,
    onSelecionarStatus
}: ListaPersonagensProps) {
    return (
        <section id="personagens" className="secao">
            <div className="secao-topo">
                <h2>Personagens</h2>

                <FiltroStatus
                    listaStatus={listaStatus}
                    statusAtivo={statusAtivo}
                    onSelecionarStatus={onSelecionarStatus}
                />
            </div>

            { carregando && (
                <>
                    <p className="mensagem-carregando">Carregando personagens...</p>

                    <div className="lista-personagens">
                        { [1, 2, 3, 4, 5, 6].map(( numero ) => (
                            <CardEsqueleto key={numero} />
                        )) }
                    </div>
                </>
            ) }

            { erro && (
                <div className="mensagem-erro">
                    <p>{ erro }</p>
                    <button type="button" onClick={() => window.location.reload()}>
                        Tentar novamente
                    </button>
                </div>
            ) }

            { !carregando && !erro && (
                <div className="lista-personagens">
                    { personagens.map(( personagem ) => (
                        <CardPersonagem key={personagem.id} personagem={personagem} />
                    )) }
                </div>
            ) }
        </section>
    )
}
