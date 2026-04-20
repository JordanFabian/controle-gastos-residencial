using System.ComponentModel.DataAnnotations;
using ControleGastos.Domain.Enums;

namespace ControleGastos.Application.DTOs;

public record CategoriaInputDTO
{
    // Regra de negócio: descrição com tamanho máximo de 400.
    [Required(ErrorMessage = "A descrição é obrigatória.")]
    [MaxLength(400, ErrorMessage = "A descrição deve ter no máximo 400 caracteres.")]
    public string Descricao { get; init; } = string.Empty;

    [Required(ErrorMessage = "A finalidade da categoria é obrigatória (1-Despesa, 2-Receita, 3-Ambas).")]
    public TipoFinalidade Finalidade { get; init; }
}

public record CategoriaOutputDTO(int Id, string Descricao, TipoFinalidade Finalidade);