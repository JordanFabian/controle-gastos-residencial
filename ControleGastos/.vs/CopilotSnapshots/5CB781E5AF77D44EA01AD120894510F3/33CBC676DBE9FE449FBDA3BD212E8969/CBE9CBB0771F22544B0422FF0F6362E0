using ControleGastos.Application.DTOs;
using ControleGastos.Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ControleGastos.Controllers;

// [Authorize] garante que apenas usuários autenticados (com token válido) possuam acesso aos endpoints desta classe.
[Authorize]
// Define a rota base da API como "api/pessoas" (baseado no nome do controller).
[Route("api/[controller]")]
// [ApiController] habilita recursos facilitadores para APIs, como a validação automática de dados de entrada (Model State) e binding automático.
[ApiController]
public class PessoasController : ControllerBase
{
    // A dependência do serviço é injetada via construtor, promovendo o desacoplamento. 
    // Toda a lógica de negócios e o contato com o banco de dados ficam isolados em _pessoaService.
    private readonly IPessoaService _pessoaService;

    public PessoasController(IPessoaService pessoaService)
    {
        _pessoaService = pessoaService;
    }

    // Endpoint acessado via método HTTP POST.
    // Recebe e valida os dados de entrada usando o DTO 'PessoaInputDTO' enviado no corpo da requisição ([FromBody]).
    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] PessoaInputDTO dto)
    {
        // Passa a requisição para a camada de serviço de forma assíncrona, não bloqueando a API.
        var result = await _pessoaService.CriarAsync(dto);
        return Ok(result); // Http Status 200 com os dados salvos.
    }

    // Retorna todos os registros cadastrados em formato de lista através do HTTP GET.
    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var result = await _pessoaService.ListarAsync();
        return Ok(result);
    }

    // Método HTTP PUT para alteração. Espera receber o 'id' na rota para saber quem alterar e os novos dados no corpo.
    [HttpPut("{id}")]
    public async Task<IActionResult> Atualizar(int id, [FromBody] PessoaInputDTO dto)
    {
        try
        {
            var result = await _pessoaService.AtualizarAsync(id, dto);
            return Ok(result);
        }
        catch (ArgumentException ex)
        {
            // O tratamento de "ArgumentException" previne que erros de validação (ex: id inexistente) virem um Internal Server Error (500).
            // Ele os converte para Bad Request (400), informando o motivo exato ao cliente.
            return BadRequest(new { erro = ex.Message });
        }
    }

    // Método HTTP DELETE recebendo o ID no caminho da URL.
    [HttpDelete("{id}")]
    public async Task<IActionResult> Deletar(int id)
    {
        await _pessoaService.DeletarAsync(id);
        // Retorna HTTP 204 No Content, que é a resposta REST adequada ao deletar um registro com sucesso onde nenhum conteúdo extra precisa ser devolvido.
        return NoContent();
    }
}