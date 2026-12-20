    import CustomButton from './CustomButton';

    export default function SearchBar({
    busca,
    setBusca,
    posicao,
    setPosicao,
    onLimpar,
    }) {
    return (
        <div className="search-bar">
        <input
            type="text"
            className="search-input"
            placeholder="Buscar jogador por nome, apelido ou bairro..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
        />

        <select
            className="search-select"
            value={posicao}
            onChange={(e) => setPosicao(e.target.value)}
        >
            <option value="Todas">Todas as posições</option>
            <option value="Atacante">Atacante</option>
            <option value="Meia">Meia</option>
            <option value="Volante">Volante</option>
            <option value="Lateral">Lateral</option>
            <option value="Zagueiro">Zagueiro</option>
            <option value="Goleiro">Goleiro</option>
        </select>

        {(busca || posicao !== 'Todas') && (
            <CustomButton variant="secondary" onClick={onLimpar}>
            Limpar Filtros
            </CustomButton>
        )}
        </div>
    );
    }