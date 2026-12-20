    import { useState } from 'react';
    import { useNavigate } from 'react-router';
    import CustomButton from '../components/CustomButton';
    import FeedbackAlert from '../components/FeedbackAlert';
    import PlayerCard from '../components/PlayerCard';

    const AVATARES_PADRAO = [
    'https://www.image2url.com/r2/default/images/1797734873918-e5e365ad-7f22-4872-8c71-8ba3a0980acf.jpeg?auto=format&fit=crop&w=500&q=80',
    'https://www.image2url.com/r2/default/images/1797734882407-401599b9-c5fd-4abe-9452-b3f924c0d7f1.jpeg?auto=format&fit=crop&w=500&q=80',
    'https://www.image2url.com/r2/default/images/1797734890517-1c7ee1e5-0ce8-4ad9-ac65-9da0403518f4.jpeg?auto=format&fit=crop&w=500&q=80',
    ];

    export default function RegisterPlayer({ onAdicionarJogador }) {
    const navigate = useNavigate();
    const [erro, setErro] = useState('');
    const [enviando, setEnviando] = useState(false);

    const [form, setForm] = useState({
        nome: '',
        posicao: 'Atacante',
        idade: 22,
        bairro: '',
        peDominante: 'Destro',
        jogos: 10,
        gols: 5,
        assistencias: 3,
        foto: AVATARES_PADRAO[0],
        resumo: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.nome.trim() || !form.bairro.trim()) {
        setErro('Preencha pelo menos seu nome/apelido e o bairro onde joga.');
        return;
        }

        setEnviando(true);
        setErro('');

        setTimeout(() => {
        const jogosNum = Number(form.jogos) || 0;
        const golsNum = Number(form.gols) || 0;
        const assistNum = Number(form.assistencias) || 0;
        const overallCalculado = Math.min(
            96,
            Math.max(75, Math.round(78 + (golsNum + assistNum) / (jogosNum || 1) * 10))
        );

        const novoJogador = {
            id: String(Date.now()),
            nome: form.nome,
            posicao: form.posicao,
            idade: Number(form.idade) || 20,
            bairro: form.bairro,
            peDominante: form.peDominante,
            jogos: jogosNum,
            gols: golsNum,
            assistencias: assistNum,
            overall: overallCalculado,
            foto: form.foto.trim() || AVATARES_PADRAO[0],
            status: 'Disponível para atuar em campo',
            resumo:
            form.resumo.trim() ||
            'Atleta cadastrado na vitrine do Draft da Várzea pronto para jogo.',
        };

            onAdicionarJogador(novoJogador);
            setEnviando(false);
            navigate('/vitrine');
            }, 600);
        }; // <-- handleSubmit termina AQUI!

        const previewJogador = {
            id: 'preview',
            nome: form.nome.trim() || 'SEU APELIDO AQUI',
            posicao: form.posicao,
            idade: form.idade || 0,
            bairro: form.bairro.trim() || 'SEU BAIRRO',
            jogos: form.jogos || 0,
            gols: form.gols || 0,
            assistencias: form.assistencias || 0,
            foto: form.foto.trim() || AVATARES_PADRAO[0],
        };

        return (
        <main className="container">
        <div className="hero" style={{ marginBottom: '1.5rem' }}>
            <div>
            <h1>Criar Minha Skin de Jogador</h1>
            <p>
                Preencha suas estatísticas de campo para aparecer para os
                olheiros e treinadores.
            </p>
            </div>
        </div>

            <FeedbackAlert type="error" message={erro} onClose={() => setErro('')} />

            <div className="register-layout">
            <form className="card-panel" onSubmit={handleSubmit}>
            <div className="form-grid">
            <div className="form-group">
                <label>Nome ou Apelido em Campo *</label>
                <input
                type="text"
                name="nome"
                className="form-input"
                placeholder="Ex: Marquinhos 'Canhotinha'"
                value={form.nome}
                onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Posição Principal</label>
                <select
                name="posicao"
                className="form-input"
                value={form.posicao}
                onChange={handleChange}
                >
                <option value="Atacante">Atacante</option>
                <option value="Meia">Meia</option>
                <option value="Volante">Volante</option>
                <option value="Lateral">Lateral</option>
                <option value="Zagueiro">Zagueiro</option>
                <option value="Goleiro">Goleiro</option>
                </select>
            </div>

            <div className="form-group">
                <label>Bairro / Região *</label>
                <input
                type="text"
                name="bairro"
                className="form-input"
                placeholder="Ex: Mogi das Cruzes / Zona Leste"
                value={form.bairro}
                onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Pé Dominante</label>
                <select
                name="peDominante"
                className="form-input"
                value={form.peDominante}
                onChange={handleChange}
                >
                <option value="Destro">Destro</option>
                <option value="Canhoto">Canhoto</option>
                <option value="Ambidestro">Ambidestro</option>
                </select>
            </div>

            <div className="form-group">
                <label>Idade</label>
                <input
                type="number"
                name="idade"
                min="15"
                max="60"
                className="form-input"
                value={form.idade}
                onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Partidas Disputadas</label>
                <input
                type="number"
                name="jogos"
                min="0"
                className="form-input"
                value={form.jogos}
                onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Gols Marcados</label>
                <input
                type="number"
                name="gols"
                min="0"
                className="form-input"
                value={form.gols}
                onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Assistências</label>
                <input
                type="number"
                name="assistencias"
                min="0"
                className="form-input"
                value={form.assistencias}
                onChange={handleChange}
                />
            </div>
            </div>

            <div className="form-group" style={{ marginTop: '1.25rem' }}>
            <label>URL da Foto (ou escolha uma foto padrão abaixo)</label>
            <input
                type="url"
                name="foto"
                className="form-input"
                value={form.foto}
                onChange={handleChange}
            />
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                {AVATARES_PADRAO.map((url, idx) => (
                <CustomButton
                    key={idx}
                    variant="secondary"
                    onClick={() => setForm((prev) => ({ ...prev, foto: url }))}
                >
                    Foto Modelo {idx + 1}
                </CustomButton>
                ))}
            </div>
            </div>

            <div className="form-group" style={{ marginTop: '1.25rem' }}>
            <label>Características e Estilo de Jogo</label>
            <textarea
                name="resumo"
                rows="3"
                className="form-input"
                placeholder="Descreva seus pontos fortes em campo..."
                value={form.resumo}
                onChange={handleChange}
            />
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <CustomButton type="submit" variant="primary" isLoading={enviando}>
                Publicar Minha Skin
            </CustomButton>
            <CustomButton variant="secondary" onClick={() => navigate('/vitrine')}>
                Cancelar
            </CustomButton>
            </div>
        </form>

                <aside className="register-preview">
            <h2 className="preview-title">Prévia da sua Skin</h2>
            <PlayerCard jogador={previewJogador} isPreview />
            <p className="preview-hint">
            É Assim que sua Skin vai aparecer para o seu olheiro na Vitrine!
            </p>
        </aside>

        </div>

        </main>
    );
    }