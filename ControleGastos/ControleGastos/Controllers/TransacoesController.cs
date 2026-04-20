using ControleGastos.Application.DTOs;
using ControleGastos.Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ControleGastos.Controllers;

[Authorize]
[Route("api/[controller]")]
[ApiController]
public class TransacoesController : ControllerBase
{
    private readonly ITransacaoService _transacaoService;

    public TransacoesController(ITransacaoService transacaoService)
    {
        _transacaoService = transacaoService;
    }

    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] TransacaoInputDTO dto)
    {
        try
        {
            var result = await _transacaoService.CriarAsync(dto);
            return Ok(result);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }

    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var result = await _transacaoService.ListarAsync();
        return Ok(result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Atualizar(int id, [FromBody] TransacaoInputDTO dto)
    {
        try
        {
            var result = await _transacaoService.AtualizarAsync(id, dto);
            return Ok(result);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { erro = ex.Message });
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Deletar(int id)
    {
        await _transacaoService.DeletarAsync(id);
        return NoContent();
    }

    [HttpGet("totais")]
    public async Task<IActionResult> ConsultarTotais()
    {
        var result = await _transacaoService.ConsultarTotaisPorPessoaAsync();
        return Ok(result);
    }
}