const { getWeatherFlorianopolis } = require('../service/WstackAPI');

describe('Teste integrado da função getWeatherFlorianopolis', () => {
  it('deve executar sem lançar erro', async () => {
    await expect(getWeatherFlorianopolis()).resolves.not.toThrow();
  });

  it('deve retornar um objeto contendo as chaves "error", "message" e "details"', async () => {
    const resultado = await getWeatherFlorianopolis();
    expect(resultado).toHaveProperty('error');
    expect(resultado).toHaveProperty('message');
    expect(resultado).toHaveProperty('details');
  });

  it('deve retornar error=true quando a API está indisponível ou acesso restrito', async () => {
    const resultado = await getWeatherFlorianopolis();
    expect(resultado.error).toBe(true);
    expect(typeof resultado.message).toBe('string');
  });
});