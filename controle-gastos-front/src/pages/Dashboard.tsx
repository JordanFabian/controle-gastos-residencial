import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/axiosConfig';
import type { TotaisGerais } from '../types/interfaces';

export default function Dashboard() {
    const [totais, setTotais] = useState<TotaisGerais | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const carregarTotais = async () => {
            try {
                const response = await api.get('/Transacoes/totais');
                setTotais(response.data);
            } catch (error) {
                console.error(error);
                navigate('/login');
            }
        };

        carregarTotais();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    if (!totais) return <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>Conectando com a API...</div>;

    return (
        <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Resumo Residencial</h2>
                <div>
                    <button onClick={() => navigate('/cadastros')} style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', marginRight: '10px' }}>Cadastros</button>
                    <button onClick={handleLogout} style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}>Sair</button>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', flex: 1, backgroundColor: '#f8fff9' }}>
                    <h3 style={{ margin: 0, color: '#555' }}>Total Receitas</h3>
                    <p style={{ color: 'green', fontSize: '28px', fontWeight: 'bold', margin: '10px 0 0 0' }}>R$ {totais.totalGeralReceitas.toFixed(2)}</p>
                </div>
                <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', flex: 1, backgroundColor: '#fff8f8' }}>
                    <h3 style={{ margin: 0, color: '#555' }}>Total Despesas</h3>
                    <p style={{ color: 'red', fontSize: '28px', fontWeight: 'bold', margin: '10px 0 0 0' }}>R$ {totais.totalGeralDespesas.toFixed(2)}</p>
                </div>
                <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', flex: 1, backgroundColor: '#f0f4f8' }}>
                    <h3 style={{ margin: 0, color: '#555' }}>Saldo Líquido</h3>
                    <p style={{ color: totais.saldoLiquidoGeral >= 0 ? 'green' : 'red', fontSize: '28px', fontWeight: 'bold', margin: '10px 0 0 0' }}>
                        R$ {totais.saldoLiquidoGeral.toFixed(2)}
                    </p>
                </div>
            </div>

            <h3 style={{ marginTop: '40px', color: '#333' }}>Totais por Pessoa</h3>
            <div style={{ border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f5f5f5', textAlign: 'left' }}>
                            <th style={{ padding: '15px', borderBottom: '1px solid #ddd' }}>Pessoa</th>
                            <th style={{ padding: '15px', borderBottom: '1px solid #ddd' }}>Total de Receitas</th>
                            <th style={{ padding: '15px', borderBottom: '1px solid #ddd' }}>Total de Despesas</th>
                            <th style={{ padding: '15px', borderBottom: '1px solid #ddd' }}>Saldo Liquido</th>
                        </tr>
                    </thead>
                    <tbody>
                        {totais.detalhesPorPessoa.length === 0 ? (
                            <tr><td colSpan={4} style={{ padding: '20px', textAlign: 'center', color: '#777' }}>Nenhuma transação registrada no banco de dados.</td></tr>
                        ) : (
                            totais.detalhesPorPessoa.map((pessoa, index) => (
                                <tr key={index}>
                                    <td style={{ padding: '15px', borderBottom: '1px solid #eee' }}>{pessoa.nomePessoa}</td>
                                    <td style={{ padding: '15px', borderBottom: '1px solid #eee', color: 'green' }}>R$ {pessoa.totalReceitas.toFixed(2)}</td>
                                    <td style={{ padding: '15px', borderBottom: '1px solid #eee', color: 'red' }}>R$ {pessoa.totalDespesas.toFixed(2)}</td>
                                    <td style={{ padding: '15px', borderBottom: '1px solid #eee', fontWeight: 'bold', color: pessoa.saldoLiquido >= 0 ? 'green' : 'red' }}>
                                        R$ {pessoa.saldoLiquido.toFixed(2)}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}