using System.ComponentModel.DataAnnotations;
using ControleGastos.Domain.Enums;

namespace ControleGastos.Application.DTOs;

public record TransacaoInputDTO
{
    [Required(ErrorMessage = "A descrição é obrigatória.")]
    [MaxLength(400, ErrorMessage = "A descrição deve ter no máximo 400 caracteres.")]
    public string Descricao { get; init; } = string.Empty;

    //garante que transações zeradas ou negativas sejam rejeitadas automaticamente.
    [Required(ErrorMessage = "O valor é obrigatório.")]
    [Range(0.01, double.MaxValue, ErrorMessage = "O valor da transação deve ser um número positivo maior que zero.")]
    public decimal Valor { get; init; }

    [Required(ErrorMessage = "O tipo da transação é obrigatório.")]
    public TipoTransacao Tipo { get; init; }

    [Required(ErrorMessage = "É necessário vincular uma Categoria.")]
    public int CategoriaId { get; init; }

    [Required(ErrorMessage = "É necessário vincular uma Pessoa.")]
    public int PessoaId { get; init; }
}

public record TransacaoOutputDTO(int Id, string Descricao, decimal Valor, TipoTransacao Tipo, int CategoriaId, int PessoaId);