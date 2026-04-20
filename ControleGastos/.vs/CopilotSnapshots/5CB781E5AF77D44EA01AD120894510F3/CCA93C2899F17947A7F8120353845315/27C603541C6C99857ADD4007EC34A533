namespace ControleGastos.Application.Services;

using ControleGastos.Application.DTOs;
using ControleGastos.Domain.Entities;
using ControleGastos.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

// Interface que define o contrato do serviço, essencial para a Injeção de Dependência e para a criação de Mocks em testes unitários.
public interface ICategoriaService
{
    Task<CategoriaOutputDTO> CriarAsync(CategoriaInputDTO dto);
    Task<IEnumerable<CategoriaOutputDTO>> ListarAsync();
    Task<CategoriaOutputDTO> AtualizarAsync(int id, CategoriaInputDTO dto);
    Task DeletarAsync(int id);
}

// Implementação concreta do serviço, onde fica a lógica de negócios e o acesso aos dados.
public class CategoriaService : ICategoriaService
{
    // O contexto do Entity Framework Core é injetado via construtor.
    // Ele gerencia a conexão com o banco de dados e as alterações nas entidades.
    private readonly AppDbContext _context;

    public CategoriaService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<CategoriaOutputDTO> CriarAsync(CategoriaInputDTO dto)
    {
        // Mapeamento manual: converte o DTO de entrada (que vem da requisição) em uma Entidade de Domínio (Categoria).
        var categoria = new Categoria
        {
            Descricao = dto.Descricao,
            Finalidade = dto.Finalidade
        };

        // Adiciona a nova entidade ao cache do DbContext.
        _context.Categorias.Add(categoria);
        // Persiste a mudança no banco de dados de fato de forma assíncrona.
        await _context.SaveChangesAsync();

        // Trasforma a entidade de volta em um DTO de saída para retornar à API, ocultando a entidade direta.
        return new CategoriaOutputDTO(categoria.Id, categoria.Descricao, categoria.Finalidade);
    }

    public async Task<IEnumerable<CategoriaOutputDTO>> ListarAsync()
    {
        // O Select (projeção) é feito diretamente na consulta do banco.
        // Isso otimiza a performance, pois o EF Core converte isso em um "SELECT Id, Descricao, Finalidade" em SQL, 
        // evitando carregar a entidade completa na memória antes de transformá-la em DTO.
        return await _context.Categorias
            .Select(c => new CategoriaOutputDTO(c.Id, c.Descricao, c.Finalidade))
            .ToListAsync();
    }

    public async Task<CategoriaOutputDTO> AtualizarAsync(int id, CategoriaInputDTO dto)
    {
        // Busca a entidade pelo ID. O uso de ?? permite lançar uma exceção de forma concisa caso a categoria não exista.
        // O controller captura essa ArgumentException para retornar um erro amigável.
        var categoria = await _context.Categorias.FindAsync(id)
            ?? throw new ArgumentException("Categoria não encontrada.");

        // Atualiza os dados da entidade rastreada no contexto.
        categoria.Descricao = dto.Descricao;
        categoria.Finalidade = dto.Finalidade;

        // Opcional, pois entidades rastreadas alteradas são salvas automaticamente pelo SaveChangesAsync. 
        // Porém o .Update() deixa explícito a intenção de modificar e garante o estado 'Modified'.
        _context.Categorias.Update(categoria);
        await _context.SaveChangesAsync();

        return new CategoriaOutputDTO(categoria.Id, categoria.Descricao, categoria.Finalidade);
    }

    public async Task DeletarAsync(int id)
    {
        // Verifica se a entidade existe antes de tentar excluí-la.
        var categoria = await _context.Categorias.FindAsync(id);
        if (categoria != null)
        {
            // Marca a entidade para deleção. O EF Core fará um comando DELETE via SQL no próximo SaveChangesAsync.
            _context.Categorias.Remove(categoria);
            await _context.SaveChangesAsync();
        }
    }
}