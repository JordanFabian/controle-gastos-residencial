namespace ControleGastos.Application.Services;

using ControleGastos.Application.DTOs;
using ControleGastos.Domain.Entities;
using ControleGastos.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

public interface IPessoaService
{
    Task<PessoaOutputDTO> CriarAsync(PessoaInputDTO dto);
    Task<IEnumerable<PessoaOutputDTO>> ListarAsync();
    Task<PessoaOutputDTO> AtualizarAsync(int id, PessoaInputDTO dto);
    Task DeletarAsync(int id);
}

public class PessoaService : IPessoaService
{
    private readonly AppDbContext _context;

    public PessoaService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<PessoaOutputDTO> CriarAsync(PessoaInputDTO dto)
    {
        var pessoa = new Pessoa
        {
            Nome = dto.Nome,
            Idade = dto.Idade
        };

        _context.Pessoas.Add(pessoa);
        await _context.SaveChangesAsync();

        return new PessoaOutputDTO(pessoa.Id, pessoa.Nome, pessoa.Idade);
    }

    public async Task<IEnumerable<PessoaOutputDTO>> ListarAsync()
    {
        return await _context.Pessoas
            .Select(p => new PessoaOutputDTO(p.Id, p.Nome, p.Idade))
            .ToListAsync();
    }

    public async Task<PessoaOutputDTO> AtualizarAsync(int id, PessoaInputDTO dto)
    {
        var pessoa = await _context.Pessoas.FindAsync(id)
            ?? throw new ArgumentException("Pessoa não encontrada.");

        pessoa.Nome = dto.Nome;
        pessoa.Idade = dto.Idade;

        _context.Pessoas.Update(pessoa);
        await _context.SaveChangesAsync();

        return new PessoaOutputDTO(pessoa.Id, pessoa.Nome, pessoa.Idade);
    }

    public async Task DeletarAsync(int id)
    {
        var pessoa = await _context.Pessoas.FindAsync(id);
        if (pessoa != null)
        {
            _context.Pessoas.Remove(pessoa);
            await _context.SaveChangesAsync();
        }
    }
}