// Interface que define a estrutura de dados para uma Pessoa.
// Usada para garantir a tipagem correta ao receber os dados da API ou enviar payload.
export interface Pessoa {
    id: number;
    nome: string;
    idade: number;
}

// Enumeração para o tipo de finalidade de uma categoria.
// vinculando diretamente os valores numéricos esperados pelo backend a nomes descritivos.
export enum TipoFinalidade {
    Despesa = 1,
    Receita = 2,
    Ambas = 3
}

// Interface que define a estrutura de uma Categoria.
// aos valores válidos (1, 2 ou 3).
export interface Categoria {
    id: number;
    descricao: string;
    finalidade: TipoFinalidade;
}

// Enumeração para classificar as transações.
// Mantém o padrão numérico do backend (1 para Despesa, 2 para Receita).
export enum TipoTransacao {
    Despesa = 1,
    Receita = 2
}

// Interface principal para as transações registradas no sistema.
// Relaciona a transação com uma Categoria e com uma Pessoa (chaves estrangeiras / IDs).
// Essa interface garante que o formulário de Lançamento de Transação envie o objeto exatamente neste formato.
export interface Transacao {
    id: number;
    descricao: string;
    valor: number;
    tipo: TipoTransacao;
    categoriaId: number;
    pessoaId: number;
}

// Interface utilizada para consolidar e exibir os dados parciais em painéis (Dashboards).
// Define a estrutura que armazena o saldo financeiro individual de cada pessoa.
export interface TotaisPessoa {
    nomePessoa: string;
    totalReceitas: number;
    totalDespesas: number;
    saldoLiquido: number; //totalReceitas - totalDespesas
}

// Interface de consolidação global ou agrupamento do Dashboard.
// Usada na renderização principal do Dashboard para visualizar os totalizadores do mês/sistema
// e guarda a lista detalhada por pessoa ('detalhesPorPessoa').
export interface TotaisGerais {
    totalGeralReceitas: number;
    totalGeralDespesas: number;
    saldoLiquidoGeral: number;
    detalhesPorPessoa: TotaisPessoa[];
}