namespace ControleGastos.Application.DTOs;

// Estruturas dedicadas para responder aos requisitos de "Consulta de totais por pessoa" e "Consulta de totais por categoria".
public record TotaisPessoaDTO(
    string NomePessoa,
    decimal TotalReceitas,
    decimal TotalDespesas,
    decimal SaldoLiquido);

public record TotaisGeraisDTO(
    decimal TotalGeralReceitas,
    decimal TotalGeralDespesas,
    decimal SaldoLiquidoGeral,
    IEnumerable<TotaisPessoaDTO> DetalhesPorPessoa);