import { useState, useEffect, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/axiosConfig';
import type { Pessoa, Categoria, Transacao } from '../types/interfaces';

export default function Cadastros() {
    const navigate = useNavigate();
    
    // Estados principais para armazenar as listas de dados trazidas da API
    const [pessoas, setPessoas] = useState<Pessoa[]>([]);
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [transacoes, setTransacoes] = useState<Transacao[]>([]);

    // Estados de controle para o formulário de Pessoa (criação e edição)
    const [editandoPessoaId, setEditandoPessoaId] = useState<number | null>(null);
    const [nomePessoa, setNomePessoa] = useState('');
    const [idadePessoa, setIdadePessoa] = useState<number | ''>('');

    // Estados de controle para o formulário de Categoria
    const [editandoCategoriaId, setEditandoCategoriaId] = useState<number | null>(null);
    const [descCategoria, setDescCategoria] = useState('');
    const [finalidadeCategoria, setFinalidadeCategoria] = useState<number>(1);

    // Estados de controle para o formulário de Transação
    const [editandoTransacaoId, setEditandoTransacaoId] = useState<number | null>(null);
    const [descTransacao, setDescTransacao] = useState('');
    const [valorTransacao, setValorTransacao] = useState<number | ''>('');
    const [tipoTransacao, setTipoTransacao] = useState<number>(1);
    const [pessoaId, setPessoaId] = useState<number | ''>('');
    const [categoriaId, setCategoriaId] = useState<number | ''>('');

    // Lógica para carregar todos os dados necessários da API simultaneamente
    // O uso de Promise.all permite que as requisições ocorram em paralelo, reduzindo o tempo de espera.
    const carregarListas = async () => {
        try {
            const [resPessoas, resCategorias, resTransacoes] = await Promise.all([
                api.get('/Pessoas'),
                api.get('/Categorias'),
                api.get('/Transacoes')
            ]);
            setPessoas(resPessoas.data);
            setCategorias(resCategorias.data);
            setTransacoes(resTransacoes.data);
        } catch (error) {
            console.error(error);
        }
    };

    // Hook de ciclo de vida do React que executa a função de carregamento 
    // apenas uma vez (devido ao array de dependências vazio []) na montagem do componente.
    useEffect(() => {
        carregarListas();
    }, []);

    // Função para tratar a submissão do formulário de Pessoa
    const handleSalvarPessoa = async (e: FormEvent) => {
        e.preventDefault(); // Previne o recarregamento padrão da página ao enviar o form
        try {
            // Lógica condicional: Se existe um ID selecionado, faz a atualização (PUT). Caso contrário, cria um novo (POST).
            if (editandoPessoaId) {
                await api.put(`/Pessoas/${editandoPessoaId}`, { nome: nomePessoa, idade: Number(idadePessoa) });
            } else {
                await api.post('/Pessoas', { nome: nomePessoa, idade: Number(idadePessoa) });
            }
            // Limpa os estados do formulário e recarrega as listas para refletir as mudanças
            setNomePessoa(''); setIdadePessoa(''); setEditandoPessoaId(null);
            carregarListas();
        } catch (error: any) {
            alert(error.response?.data?.erro || 'Erro');
        }
    };

    // Função para tratar a submissão do formulário de Categoria
    const handleSalvarCategoria = async (e: FormEvent) => {
        e.preventDefault();
        try {
            if (editandoCategoriaId) {
                await api.put(`/Categorias/${editandoCategoriaId}`, { descricao: descCategoria, finalidade: Number(finalidadeCategoria) });
            } else {
                await api.post('/Categorias', { descricao: descCategoria, finalidade: Number(finalidadeCategoria) });
            }
            setDescCategoria(''); setFinalidadeCategoria(1); setEditandoCategoriaId(null);
            carregarListas();
        } catch (error: any) {
            alert(error.response?.data?.erro || 'Erro');
        }
    };

    // Função para tratar a submissão do formulário de Transação
    const handleSalvarTransacao = async (e: FormEvent) => {
        e.preventDefault();
        try {
            // Agrupamento dos dados de transação no formato esperado pelo backend
            const payload = {
                descricao: descTransacao,
                valor: Number(valorTransacao),
                tipo: Number(tipoTransacao),
                pessoaId: Number(pessoaId),
                categoriaId: Number(categoriaId)
            };
            
            // Reutiliza o padrão: PUT para edição e POST para criação
            if (editandoTransacaoId) {
                await api.put(`/Transacoes/${editandoTransacaoId}`, payload);
            } else {
                await api.post('/Transacoes', payload);
            }
            setDescTransacao(''); setValorTransacao(''); setEditandoTransacaoId(null);
            carregarListas();
        } catch (error: any) {
            alert(error.response?.data?.erro || 'Erro');
        }
    };

    // Função genérica de exclusão: 
    // Recebe o endpoint dinamicamente ('/Pessoas', '/Categorias', etc) facilitando o reuso do código.
    const handleDeletar = async (endpoint: string, id: number) => {
        if (confirm('Tem certeza?')) { // Confirmação simples via navegador para evitar deletes acidentais
            try {
                await api.delete(`${endpoint}/${id}`);
                carregarListas(); // Mantém a UI sincronizada com o backend após a exclusão
            } catch (error: any) {
                alert(error.response?.data?.erro || 'Erro ao deletar');
            }
        }
    };

    return (
        <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
            {/* Cabeçalho da página e botão de navegação usando o hook useNavigate do react-router-dom */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Painel de Cadastros</h2>
                <button onClick={() => navigate('/dashboard')} style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
                    Voltar ao Dashboard
                </button>
            </div>

            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                {/* Bloco Formulário e Lista de Pessoas */}
                <div style={{ flex: '1 1 300px', border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
                    <form onSubmit={handleSalvarPessoa}>
                        <h3>{editandoPessoaId ? 'Editar Pessoa' : 'Nova Pessoa'}</h3>
                        <input type="text" placeholder="Nome" value={nomePessoa} onChange={e => setNomePessoa(e.target.value)} required style={{ width: '100%', marginBottom: '10px', padding: '8px', boxSizing: 'border-box' }} />
                        <input type="number" placeholder="Idade" value={idadePessoa} onChange={e => setIdadePessoa(e.target.value === '' ? '' : Number(e.target.value))} required style={{ width: '100%', marginBottom: '10px', padding: '8px', boxSizing: 'border-box' }} />
                        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>Salvar Pessoa</button>
                    </form>
                    <ul style={{ paddingLeft: '20px', marginTop: '20px' }}>
                        {/* Iteração na lista para montagem dos elementos HTML de Pessoas */}
                        {pessoas.map(p => (
                            <li key={p.id} style={{ marginBottom: '10px' }}>
                                {p.nome} ({p.idade} anos)
                                {/* A ação de Editar popula os campos de estado que alimentam os inputs do formulário */}
                                <button onClick={() => { setEditandoPessoaId(p.id); setNomePessoa(p.nome); setIdadePessoa(p.idade); }} style={{ marginLeft: '10px' }}>Editar</button>
                                <button onClick={() => handleDeletar('/Pessoas', p.id)} style={{ marginLeft: '5px', color: 'red' }}>X</button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Bloco Formulário e Lista de Categorias */}
                <div style={{ flex: '1 1 300px', border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
                    <form onSubmit={handleSalvarCategoria}>
                        <h3>{editandoCategoriaId ? 'Editar Categoria' : 'Nova Categoria'}</h3>
                        <input type="text" placeholder="Descrição" value={descCategoria} onChange={e => setDescCategoria(e.target.value)} required style={{ width: '100%', marginBottom: '10px', padding: '8px', boxSizing: 'border-box' }} />
                        <select value={finalidadeCategoria} onChange={e => setFinalidadeCategoria(Number(e.target.value))} style={{ width: '100%', marginBottom: '10px', padding: '8px', boxSizing: 'border-box' }}>
                            <option value={1}>Despesa</option>
                            <option value={2}>Receita</option>
                            <option value={3}>Ambas</option>
                        </select>
                        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>Salvar Categoria</button>
                    </form>
                    <ul style={{ paddingLeft: '20px', marginTop: '20px' }}>
                        {categorias.map(c => (
                            <li key={c.id} style={{ marginBottom: '10px' }}>
                                {c.descricao}
                                <button onClick={() => { setEditandoCategoriaId(c.id); setDescCategoria(c.descricao); setFinalidadeCategoria(c.finalidade); }} style={{ marginLeft: '10px' }}>Editar</button>
                                <button onClick={() => handleDeletar('/Categorias', c.id)} style={{ marginLeft: '5px', color: 'red' }}>X</button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Bloco Formulário e Lista de Transações */}
                <div style={{ flex: '1 1 100%', border: '1px solid #ccc', borderRadius: '8px', padding: '20px', marginTop: '20px' }}>
                    <form onSubmit={handleSalvarTransacao}>
                        <h3>{editandoTransacaoId ? 'Editar Transação' : 'Lançar Transação'}</h3>
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                            <input type="text" placeholder="Descrição" value={descTransacao} onChange={e => setDescTransacao(e.target.value)} required style={{ flex: 2, padding: '8px' }} />
                            <input type="number" step="0.01" placeholder="Valor" value={valorTransacao} onChange={e => setValorTransacao(e.target.value === '' ? '' : Number(e.target.value))} required style={{ flex: 1, padding: '8px' }} />
                        </div>
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                            <select value={tipoTransacao} onChange={e => setTipoTransacao(Number(e.target.value))} style={{ flex: 1, padding: '8px' }}>
                                <option value={1}>Despesa</option>
                                <option value={2}>Receita</option>
                            </select>
                            {/* Os dados dos formulários filhos dependem das listas de Pessoas e Categorias para montagem dos Dropdowns (combobox) */}
                            <select value={pessoaId} onChange={e => setPessoaId(Number(e.target.value))} required style={{ flex: 1, padding: '8px' }}>
                                <option value="">Selecione a Pessoa</option>
                                {pessoas.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
                            </select>
                            <select value={categoriaId} onChange={e => setCategoriaId(Number(e.target.value))} required style={{ flex: 1, padding: '8px' }}>
                                <option value="">Selecione a Categoria</option>
                                {categorias.map(c => <option key={c.id} value={c.id}>{c.descricao}</option>)}
                            </select>
                        </div>
                        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px' }}>Salvar Transação</button>
                    </form>
                    <ul style={{ paddingLeft: '20px', marginTop: '20px' }}>
                        {transacoes.map(t => (
                            <li key={t.id} style={{ marginBottom: '10px' }}>
                                {t.descricao} - R$ {t.valor}
                                <button onClick={() => { setEditandoTransacaoId(t.id); setDescTransacao(t.descricao); setValorTransacao(t.valor); setTipoTransacao(t.tipo); setPessoaId(t.pessoaId); setCategoriaId(t.categoriaId); }} style={{ marginLeft: '10px' }}>Editar</button>
                                <button onClick={() => handleDeletar('/Transacoes', t.id)} style={{ marginLeft: '5px', color: 'red' }}>X</button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}