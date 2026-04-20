namespace ControleGastos.Domain.Entities;

using ControleGastos.Domain.Enums;

public class Categoria
{
    public int Id { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public TipoFinalidade Finalidade { get; set; }
    public ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();
}