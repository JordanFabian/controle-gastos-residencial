using System.ComponentModel.DataAnnotations;

namespace ControleGastos.Application.DTOs;

// Usamos record types para DTOs por serem imutáveis e mais leves para o tráfego de dados.
// Este DTO lida apenas com a entrada (criação e edição) de pessoas.
public record PessoaInputDTO
{
    // A regra de negócio exige tamanho máximo de 200 caracteres.
    // O atributo MaxLength já barra requisições inválidas antes mesmo de bater no banco.
    [Required(ErrorMessage = "O nome é obrigatório.")]
    [MaxLength(200, ErrorMessage = "O nome deve ter no máximo 200 caracteres.")]
    public string Nome { get; init; } = string.Empty;

    // A idade será crucial para a regra de "menor de 18 anos só pode ter despesa".
    [Required(ErrorMessage = "A idade é obrigatória.")]
    [Range(0, 150, ErrorMessage = "Forneça uma idade válida.")]
    public int Idade { get; init; }
}

// DTO para devolução dos dados (Saída)
public record PessoaOutputDTO(int Id, string Nome, int Idade);