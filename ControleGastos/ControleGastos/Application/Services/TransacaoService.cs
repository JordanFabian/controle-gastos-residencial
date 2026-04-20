namespace ControleGastos.Application.Services;

using ControleGastos.Application.DTOs;
using ControleGastos.Domain.Entities;
using ControleGastos.Domain.Enums;
using ControleGastos.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

public interface ITransacaoService
{
    Task<TransacaoOutputDTO> CriarAsync(TransacaoInputDTO dto);
    Task<TotaisGeraisDTO> ConsultarTotaisPorPessoaAsync();
    Task<TransacaoOutputDTO> AtualizarAsync(int id, TransacaoInputDTO dto);
    Task DeletarAsync(int id);
    Task<IEnumerable<TransacaoOutputDTO>> ListarAsync();
}

public class TransacaoService : ITransacaoService
{
    private readonly AppDbContext _context;

    public TransacaoService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<TransacaoOutputDTO> CriarAsync(TransacaoInputDTO dto)
    {
        var pessoa = await _context.Pessoas.FindAsync(dto.PessoaId)
            ?? throw new ArgumentException("Pessoa não encontrada.");

        var categoria = await _context.Categorias.FindAsync(dto.CategoriaId)
            ?? throw new ArgumentException("Categoria não encontrada.");

        if (pessoa.Idade < 18 && dto.Tipo != TipoTransacao.Despesa)
        {
            throw new InvalidOperationException("Menores de 18 anos só podem registrar transações do tipo Despesa.");
        }

        if (dto.Tipo == TipoTransacao.Despesa && categoria.Finalidade == TipoFinalidade.Receita)
        {
            throw new InvalidOperationException("Não é possível usar uma categoria de Receita para uma transação de Despesa.");
        }

        if (dto.Tipo == TipoTransacao.Receita && categoria.Finalidade == TipoFinalidade.Despesa)
        {
            throw new InvalidOperationException("Não é possível usar uma categoria de Despesa para uma transação de Receita.");
        }

        var transacao = new Transacao
        {
            Descricao = dto.Descricao,
            Valor = dto.Valor,
            Tipo = dto.Tipo,
            CategoriaId = dto.CategoriaId,
            PessoaId = dto.PessoaId
        };

        _context.Transacoes.Add(transacao);
        await _context.SaveChangesAsync();

        return new TransacaoOutputDTO(transacao.Id, transacao.Descricao, transacao.Valor, transacao.Tipo, transacao.CategoriaId, transacao.PessoaId);
    }

    public async Task<TransacaoOutputDTO> AtualizarAsync(int id, TransacaoInputDTO dto)
    {
        var transacao = await _context.Transacoes.FindAsync(id)
            ?? throw new ArgumentException("Transação não encontrada.");

        var pessoa = await _context.Pessoas.FindAsync(dto.PessoaId)
            ?? throw new ArgumentException("Pessoa não encontrada.");

        var categoria = await _context.Categorias.FindAsync(dto.CategoriaId)
            ?? throw new ArgumentException("Categoria não encontrada.");

        if (pessoa.Idade < 18 && dto.Tipo != TipoTransacao.Despesa)
        {
            throw new InvalidOperationException("Menores de 18 anos só podem registrar transações do tipo Despesa.");
        }

        if (dto.Tipo == TipoTransacao.Despesa && categoria.Finalidade == TipoFinalidade.Receita)
        {
            throw new InvalidOperationException("Não é possível usar uma categoria de Receita para uma transação de Despesa.");
        }

        if (dto.Tipo == TipoTransacao.Receita && categoria.Finalidade == TipoFinalidade.Despesa)
        {
            throw new InvalidOperationException("Não é possível usar uma categoria de Despesa para uma transação de Receita.");
        }

        transacao.Descricao = dto.Descricao;
        transacao.Valor = dto.Valor;
        transacao.Tipo = dto.Tipo;
        transacao.CategoriaId = dto.CategoriaId;
        transacao.PessoaId = dto.PessoaId;

        _context.Transacoes.Update(transacao);
        await _context.SaveChangesAsync();

        return new TransacaoOutputDTO(transacao.Id, transacao.Descricao, transacao.Valor, transacao.Tipo, transacao.CategoriaId, transacao.PessoaId);
    }

    public async Task DeletarAsync(int id)
    {
        var transacao = await _context.Transacoes.FindAsync(id);
        if (transacao != null)
        {
            _context.Transacoes.Remove(transacao);
            await _context.SaveChangesAsync();
        }
    }

    public async Task<IEnumerable<TransacaoOutputDTO>> ListarAsync()
    {
        return await _context.Transacoes
            .Select(t => new TransacaoOutputDTO(t.Id, t.Descricao, t.Valor, t.Tipo, t.CategoriaId, t.PessoaId))
            .ToListAsync();
    }

    public async Task<TotaisGeraisDTO> ConsultarTotaisPorPessoaAsync()
    {
        var pessoasComTransacoes = await _context.Pessoas
            .Include(p => p.Transacoes)
            .ToListAsync();

        var detalhesPorPessoa = pessoasComTransacoes.Select(p =>
        {
            var totalReceitas = p.Transacoes.Where(t => t.Tipo == TipoTransacao.Receita).Sum(t => t.Valor);
            var totalDespesas = p.Transacoes.Where(t => t.Tipo == TipoTransacao.Despesa).Sum(t => t.Valor);

            return new TotaisPessoaDTO(
                p.Nome,
                totalReceitas,
                totalDespesas,
                totalReceitas - totalDespesas
            );
        }).ToList();

        var totalGeralReceitas = detalhesPorPessoa.Sum(d => d.TotalReceitas);
        var totalGeralDespesas = detalhesPorPessoa.Sum(d => d.TotalDespesas);

        return new TotaisGeraisDTO(
            totalGeralReceitas,
            totalGeralDespesas,
            totalGeralReceitas - totalGeralDespesas,
            detalhesPorPessoa
        );
    }
}