# 🐱 Cat Facts Viewer

![React](https://img.shields.io/badge/React-18.x-61dafb?logo=react)
![CSS3](https://img.shields.io/badge/CSS3-Modern-1572B6?logo=css3)
![REST API](https://img.shields.io/badge/REST-API-green)

> Aplicação React moderna que exibe fatos aleatórios sobre gatos, consumindo a API pública Cat Facts. Projeto desenvolvido para demonstrar conhecimentos em React, REST API, CSS3 e Web Design.

## 🚀 Demo

![Cat Facts Viewer](https://via.placeholder.com/800x400/f0f4f8/333333?text=Cat+Facts+Viewer+Demo)

## ✨ Funcionalidades

- ✅ Exibição de fatos aleatórios sobre gatos
- ✅ Botão para carregar novos fatos
- ✅ Estado de loading durante requisições
- ✅ Tratamento de erros
- ✅ Design responsivo e moderno
- ✅ Interface intuitiva e acessível

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React** - Biblioteca JavaScript para construção de interfaces
- **React Hooks** - useState, useEffect para gerenciamento de estado
- **CSS3** - Estilização moderna com flexbox, box-shadow, border-radius

### API
- **REST API** - Consumo da [Cat Facts API](https://catfact.ninja)
- **Fetch API** - Requisições HTTP assíncronas
- **Async/Await** - Tratamento de operações assíncronas

### Conceitos Aplicados
- ⚛️ **React**: Componentes funcionais, Hooks, JSX
- 🌐 **REST**: GET requests, tratamento de respostas JSON
- 🎨 **CSS3**: Box model, pseudo-classes, transitions
- 📱 **Responsive Design**: Layout adaptável
- ♿ **Acessibilidade**: Contraste, estados visuais

## 📂 Estrutura do Projeto

```
cat-facts-viewer/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.js           # Componente principal
│   ├── App.css          # Estilos da aplicação
│   ├── index.js         # Entry point
│   └── index.css        # Estilos globais
├── package.json
├── README.md
└── GUIA_DE_ESTUDO.md    # Documentação completa dos conceitos
```

## 🔧 Instalação e Uso

### Pré-requisitos
- Node.js (v14 ou superior)
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/cat-facts-viewer.git

# Entre na pasta do projeto
cd cat-facts-viewer

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm start
```

O aplicativo abrirá automaticamente em [http://localhost:3000](http://localhost:3000)

### Build para Produção

```bash
# Cria versão otimizada para produção
npm run build

# A pasta 'build' conterá os arquivos prontos para deploy
```

## 💻 Código Principal

### Componente React

```javascript
function App() {
  const [fact, setFact] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchCatFact = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://catfact.ninja/fact');
      const data = await response.json();
      setFact(data.fact);
    } catch (error) {
      setFact('Oops! Something went wrong 😿');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCatFact();
  }, []);

  return (
    <div className="container">
      <h1>🐱 Cat Facts Viewer</h1>
      <div className="card">
        {loading ? <p>Loading... 😺</p> : <p>🐾 Did you know?<br />{fact}</p>}
      </div>
      <button onClick={fetchCatFact}>Get Another Fact</button>
    </div>
  );
}
```

## 🎨 Design

### Paleta de Cores

```css
Background: #f0f4f8  /* Azul suave */
Card: #ffffff        /* Branco limpo */
Primary: #ff9800     /* Laranja vibrante */
Hover: #e68900       /* Laranja escuro */
Text: #333333        /* Cinza escuro */
```

### Recursos CSS3
- **Border Radius**: Cantos arredondados nos cards
- **Box Shadow**: Sombras suaves para profundidade
- **Hover States**: Feedback visual interativo
- **Flexbox**: Layout centralizado e responsivo

## 📚 Aprendizados

Este projeto demonstra:

1. **React Fundamentals**
   - Componentes funcionais
   - Hooks (useState, useEffect)
   - Renderização condicional
   - Event handling

2. **REST API Integration**
   - Consumo de APIs públicas
   - Async/await pattern
   - Error handling
   - JSON parsing

3. **Modern CSS**
   - CSS3 features
   - Responsive design
   - User experience (UX)
   - Visual feedback

4. **Best Practices**
   - Clean code
   - Component structure
   - State management
   - Error handling

## 🔍 API Utilizada

**Cat Facts API**
- URL: `https://catfact.ninja/fact`
- Método: GET
- Resposta: `{ "fact": "string", "length": number }`

Documentação completa: [catfact.ninja](https://catfact.ninja)

## 🚀 Possíveis Melhorias

- [ ] Adicionar favoritos (localStorage)
- [ ] Implementar categorias de fatos
- [ ] Adicionar animações de transição
- [ ] Criar modo escuro (dark mode)
- [ ] Adicionar compartilhamento em redes sociais
- [ ] Implementar histórico de fatos visualizados
- [ ] Adicionar testes unitários (Jest)
- [ ] PWA (Progressive Web App)

## 📖 Documentação Adicional

Para um guia completo sobre os conceitos utilizados neste projeto, consulte o arquivo [GUIA_DE_ESTUDO.md](./GUIA_DE_ESTUDO.md) que contém:

- Explicações detalhadas de React, REST, CSS3 e Web Design
- Templates reutilizáveis
- Checklist para revisão
- Boas práticas e dicas

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fork o projeto
2. Criar uma branch (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abrir um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👤 Autor

**Seu Nome**

- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [Seu Nome](https://linkedin.com/in/seu-perfil)
- Email: seu.email@example.com

## 🙏 Agradecimentos

- [Cat Facts API](https://catfact.ninja) pela API gratuita
- [Create React App](https://create-react-app.dev) pelo boilerplate
- Comunidade React por todo o suporte

---

<div align="center">
  Feito com ❤️ e ☕
</div>
