using ControleGastos.Application.DTOs;
using ControleGastos.Application.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ControleGastos.Controllers;

// [Authorize]: Garante que apenas usuários autenticados (com um token JWT válido, por exemplo) possam acessar os endpoints deste controller.
[Authorize]
// [Route]: Define a rota base para acessar este controller. A palavra "[controller]" é substituída pelo nome da classe (neste caso, "api/Categorias").
[Route("api/[controller]")]
// [ApiController]: Habilita comportamentos específicos de API, como validação automática do ModelState e inferência de origens de parâmetros (ex: [FromBody]).
[ApiController]
public class CategoriasController : ControllerBase
{
    private readonly ICategoriaService _categoriaService;

    // Injeção de Dependência (DI): O serviço ICategoriaService é injetado através do construtor, promovendo o desacoplamento e facilitando testes.
    public CategoriasController(ICategoriaService categoriaService)
    {
        _categoriaService = categoriaService;
    }

    // [HttpPost]: Mapeia requisições HTTP POST para este método. Usado para criação de recursos.
    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] CategoriaInputDTO dto)
    {
        // Chama o método assíncrono do serviço para criar a categoria. O uso de async/await evita o bloqueio da thread principal.
        var result = await _categoriaService.CriarAsync(dto);
        // Retorna status 200 OK com o resultado encapsulado.
        return Ok(result);
    }

    // [HttpGet]: Mapeia requisições HTTP GET. Usado para leitura ou listagem de dados.
    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var result = await _categoriaService.ListarAsync();
        return Ok(result);
    }

    // [HttpPut("{id}")]: Mapeia requisições HTTP PUT. O "{id}" captura o valor passado na URL e o associa ao parâmetro 'id' do método.
    [HttpPut("{id}")]
    public async Task<IActionResult> Atualizar(int id, [FromBody] CategoriaInputDTO dto)
    {
        try
        {
            var result = await _categoriaService.AtualizarAsync(id, dto);
            return Ok(result);
        }
        catch (ArgumentException ex)
        {
            // Retorna o status 400 Bad Request em caso de erro nas regras de negócio (ex: Categoria não encontrada).
            return BadRequest(new { erro = ex.Message });
        }
    }

    // [HttpDelete("{id}")]: Mapeia requisições HTTP DELETE e identifica através do "{id}" o recurso a ser excluído.
    [HttpDelete("{id}")]
    public async Task<IActionResult> Deletar(int id)
    {
        await _categoriaService.DeletarAsync(id);
        // Retorna status 204 No Content, o padrão recomendado ao concluir uma deleção sem retornar resposta no corpo.
        return NoContent();
    }
}