# 📚 GUIA COMPLETO - Preparação para Processo Seletivo

## Conteúdo da Prova
- React
- REST API
- CSS3
- Web Design

---

## 1️⃣ REACT (Conceitos Fundamentais)

### **Hooks do React**

#### **useState - Gerenciamento de Estado**
```javascript
const [fact, setFact] = useState('');  // Estado para armazenar o fato
const [loading, setLoading] = useState(false);  // Estado para loading
```

**Como funciona:**
- `useState` gerencia estado no componente
- Retorna um array: `[valor_atual, função_para_atualizar]`
- Cada mudança de estado re-renderiza o componente
- Valor inicial é passado como argumento

**Exemplo prático:**
```javascript
const [contador, setContador] = useState(0);

// Atualizar estado
setContador(contador + 1);
// ou
setContador(prevState => prevState + 1);  // Forma segura
```

---

#### **useEffect - Efeitos Colaterais**
```javascript
useEffect(() => {
  fetchCatFact();  // Executa ao montar o componente
}, []);  // Array de dependências vazio = executa apenas 1 vez
```

**Quando usar:**
- Chamadas de API
- Subscriptions
- Timers
- Manipulação do DOM

**Dependências:**
```javascript
// Executa 1 vez (na montagem)
useEffect(() => { }, []);

// Executa toda vez que 'fact' mudar
useEffect(() => { }, [fact]);

// Executa em toda renderização (evite!)
useEffect(() => { });
```

---

#### **JSX (JavaScript + XML)**
```javascript
{loading ? <p>Loading...</p> : <p>{fact}</p>}
```

**Regras do JSX:**
- Sintaxe que mistura HTML com JavaScript
- Use `{}` para expressões JavaScript
- `className` ao invés de `class`
- `htmlFor` ao invés de `for`
- Sempre feche tags: `<img />`, `<input />`

**Renderização Condicional:**
```javascript
// Operador ternário
{condicao ? <ComponenteA /> : <ComponenteB />}

// E lógico (&&)
{condicao && <Componente />}

// If/else tradicional
{(() => {
  if (condicao) return <ComponenteA />;
  return <ComponenteB />;
})()}
```

---

#### **Eventos em React**
```javascript
<button onClick={fetchCatFact}>Get Another Fact</button>
```

**Eventos comuns:**
- `onClick` = clique
- `onChange` = mudança (input, select)
- `onSubmit` = envio de formulário
- `onMouseEnter` / `onMouseLeave` = mouse sobre elemento

**IMPORTANTE:**
```javascript
// ✅ CORRETO - Passa referência da função
onClick={minhaFuncao}
onClick={() => minhaFuncao(param)}

// ❌ ERRADO - Executa imediatamente
onClick={minhaFuncao()}
```

---

### **Estrutura Completa de um Componente React**

```javascript
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // 1. Estados
  const [fact, setFact] = useState('');
  const [loading, setLoading] = useState(false);

  // 2. Funções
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

  // 3. Efeitos
  useEffect(() => {
    fetchCatFact();
  }, []);

  // 4. Renderização (JSX)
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

export default App;
```

---

## 2️⃣ REST API (Consumo de APIs)

### **O que é REST?**
REST (Representational State Transfer) é um padrão arquitetural para APIs web.

**Métodos HTTP principais:**
- **GET**: Buscar/Ler dados
- **POST**: Criar novos dados
- **PUT**: Atualizar dados completos
- **PATCH**: Atualizar dados parciais
- **DELETE**: Deletar dados

---

### **Fetch API - GET Request**

```javascript
const fetchCatFact = async () => {
  setLoading(true);
  try {
    // 1. Fazer requisição
    const response = await fetch('https://catfact.ninja/fact');
    
    // 2. Converter para JSON
    const data = await response.json();
    
    // 3. Usar os dados
    setFact(data.fact);
  } catch (error) {
    // 4. Tratar erros
    setFact('Oops! Something went wrong 😿');
  }
  setLoading(false);
};
```

**Explicação passo a passo:**
1. `fetch(url)` - faz requisição HTTP
2. `await` - espera a resposta
3. `response.json()` - converte resposta para JavaScript object
4. `try/catch` - captura erros de rede ou JSON inválido

---

### **Outros Métodos REST**

#### **POST - Criar dados**
```javascript
const criarUsuario = async (usuario) => {
  try {
    const response = await fetch('https://api.exemplo.com/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(usuario)
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro:', error);
  }
};

// Uso:
criarUsuario({ name: 'João', email: 'joao@email.com' });
```

#### **PUT - Atualizar dados**
```javascript
const atualizarUsuario = async (id, usuario) => {
  try {
    const response = await fetch(`https://api.exemplo.com/users/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(usuario)
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro:', error);
  }
};
```

#### **DELETE - Deletar dados**
```javascript
const deletarUsuario = async (id) => {
  try {
    await fetch(`https://api.exemplo.com/users/${id}`, {
      method: 'DELETE'
    });
  } catch (error) {
    console.error('Erro:', error);
  }
};
```

---

### **Async/Await vs Promises**

```javascript
// Com async/await (recomendado)
const buscarDados = async () => {
  const response = await fetch(url);
  const data = await response.json();
  return data;
};

// Com .then() (antigo)
const buscarDados = () => {
  return fetch(url)
    .then(response => response.json())
    .then(data => data)
    .catch(error => console.error(error));
};
```

---

### **Verificar Status da Resposta**

```javascript
const fetchComValidacao = async () => {
  try {
    const response = await fetch(url);
    
    // Verificar se deu certo
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro:', error);
  }
};
```

---

## 3️⃣ CSS3 (Estilização Moderna)

### **Box Model**

```css
.card {
  padding: 1.5rem;        /* Espaço INTERNO */
  margin: 1rem auto;      /* Espaço EXTERNO */
  border: 1px solid #ccc; /* Borda */
  width: 500px;           /* Largura */
}
```

**Ordem do Box Model:**
```
margin → border → padding → conteúdo
```

---

### **Unidades CSS3**

```css
body {
  font-size: 16px;      /* Pixels fixos */
  padding: 2rem;        /* 2 × 16px = 32px (relativo à raiz) */
  margin: 1.5em;        /* 1.5 × font-size do elemento pai */
  width: 50%;           /* 50% do elemento pai */
  height: 100vh;        /* 100% da altura da viewport */
  max-width: 1200px;    /* Largura máxima */
}
```

**Diferença rem vs em:**
- `rem` = relativo ao font-size do elemento raiz (`<html>`)
- `em` = relativo ao font-size do elemento pai

---

### **Border Radius (Cantos Arredondados)**

```css
.card {
  border-radius: 10px;  /* Todos os cantos */
}

/* Cantos individuais */
.outro {
  border-radius: 10px 20px 30px 40px;  /* topo-esq | topo-dir | baixo-dir | baixo-esq */
}

/* Círculo perfeito */
.circulo {
  width: 100px;
  height: 100px;
  border-radius: 50%;
}
```

---

### **Box Shadow (Sombras)**

```css
.card {
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  /* horizontal vertical blur cor */
}
```

**Parâmetros:**
1. **Offset X**: deslocamento horizontal
2. **Offset Y**: deslocamento vertical
3. **Blur**: desfoque
4. **Spread** (opcional): expansão
5. **Color**: cor da sombra

**Exemplos:**
```css
/* Sombra suave */
box-shadow: 0 2px 8px rgba(0,0,0,0.1);

/* Sombra forte */
box-shadow: 0 10px 30px rgba(0,0,0,0.3);

/* Múltiplas sombras */
box-shadow: 
  0 2px 4px rgba(0,0,0,0.1),
  0 8px 16px rgba(0,0,0,0.1);

/* Sombra interna */
box-shadow: inset 0 2px 4px rgba(0,0,0,0.1);
```

---

### **Cores em CSS3**

```css
.elemento {
  /* Hexadecimal */
  color: #ff9800;
  color: #f90;  /* Forma curta */
  
  /* RGB */
  color: rgb(255, 152, 0);
  
  /* RGBA (com transparência) */
  color: rgba(255, 152, 0, 0.5);  /* 50% transparente */
  
  /* HSL */
  color: hsl(36, 100%, 50%);
  
  /* HSLA */
  color: hsla(36, 100%, 50%, 0.5);
  
  /* Nome */
  color: orange;
}
```

---

### **Pseudo-classes**

```css
/* Hover - mouse sobre elemento */
button:hover {
  background-color: #e68900;
}

/* Focus - elemento focado */
input:focus {
  border-color: blue;
  outline: none;
}

/* Active - elemento sendo clicado */
button:active {
  transform: scale(0.98);
}

/* First/Last child */
li:first-child {
  font-weight: bold;
}

li:last-child {
  margin-bottom: 0;
}

/* Nth-child */
li:nth-child(odd) {   /* ímpares */
  background: #f0f0f0;
}

li:nth-child(even) {  /* pares */
  background: white;
}
```

---

### **Flexbox (Layout Flexível)**

```css
.container {
  display: flex;
  justify-content: center;    /* Alinhamento horizontal */
  align-items: center;        /* Alinhamento vertical */
  gap: 1rem;                  /* Espaço entre itens */
}
```

**Principais propriedades:**
```css
/* Container */
.flex-container {
  display: flex;
  flex-direction: row;        /* row | column */
  justify-content: center;    /* flex-start | flex-end | center | space-between | space-around */
  align-items: center;        /* flex-start | flex-end | center | stretch */
  flex-wrap: wrap;            /* nowrap | wrap */
  gap: 1rem;
}

/* Itens */
.flex-item {
  flex: 1;                    /* Cresce para preencher espaço */
  flex-shrink: 0;             /* Não encolhe */
  order: 1;                   /* Ordem de exibição */
}
```

---

### **Grid (Layout em Grade)**

```css
.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;  /* 3 colunas iguais */
  grid-template-rows: auto;
  gap: 1rem;
}

/* Responsivo */
.grid-responsive {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}
```

---

### **Responsividade - Media Queries**

```css
/* Mobile first */
.container {
  padding: 1rem;
}

/* Tablet */
@media (min-width: 768px) {
  .container {
    padding: 2rem;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    padding: 3rem;
    max-width: 1200px;
    margin: 0 auto;
  }
}
```

---

### **Transições e Animações**

```css
/* Transição suave */
button {
  background-color: #ff9800;
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: #e68900;
}

/* Múltiplas propriedades */
.card {
  transition: all 0.3s ease;
}

/* Animação com keyframes */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.elemento {
  animation: fadeIn 0.5s ease-in-out;
}
```

---

## 4️⃣ WEB DESIGN (Princípios e Práticas)

### **Hierarquia Visual**

```
Ordem de importância:
1. Título (h1) - maior e mais destacado
2. Conteúdo principal (card)
3. Call-to-action (button)
4. Informações secundárias
```

**Como criar hierarquia:**
- **Tamanho**: elementos maiores = mais importantes
- **Cor**: cores vibrantes chamam atenção
- **Espaço**: mais espaço = mais destaque
- **Contraste**: texto escuro em fundo claro

---

### **Paleta de Cores**

```css
/* Paleta do projeto */
:root {
  --bg-primary: #f0f4f8;    /* Background suave */
  --bg-card: #ffffff;       /* Branco limpo */
  --text-primary: #333333;  /* Texto principal */
  --accent: #ff9800;        /* Cor de destaque */
  --accent-hover: #e68900;  /* Hover state */
}
```

**Dicas para escolher cores:**
- Use 3-5 cores máximo
- 1 cor primária (brand)
- 1-2 cores de destaque
- Tons de cinza para texto
- Ferramentas: coolors.co, color.adobe.com

---

### **Espaçamento Consistente**

```css
/* Sistema de espaçamento baseado em múltiplos */
:root {
  --space-xs: 0.25rem;  /* 4px */
  --space-sm: 0.5rem;   /* 8px */
  --space-md: 1rem;     /* 16px */
  --space-lg: 1.5rem;   /* 24px */
  --space-xl: 2rem;     /* 32px */
  --space-2xl: 3rem;    /* 48px */
}

.card {
  padding: var(--space-lg);
  margin: var(--space-md) auto;
}
```

**Regra 8px:**
Use múltiplos de 8 (8px, 16px, 24px, 32px) para consistência.

---

### **Tipografia**

```css
body {
  font-family: 'Segoe UI', 'Roboto', 'Arial', sans-serif;
  font-size: 16px;
  line-height: 1.5;
  color: #333;
}

h1 {
  font-size: 2rem;      /* 32px */
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1rem;
}

p {
  font-size: 1rem;      /* 16px */
  line-height: 1.6;
  margin-bottom: 1rem;
}
```

**Escala tipográfica:**
- **h1**: 2rem (32px)
- **h2**: 1.5rem (24px)
- **h3**: 1.25rem (20px)
- **body**: 1rem (16px)
- **small**: 0.875rem (14px)

---

### **Acessibilidade**

```css
/* Contraste adequado */
.texto-acessivel {
  color: #333;              /* Texto escuro */
  background: #fff;         /* Fundo claro */
  /* Contraste mínimo: 4.5:1 */
}

/* Focus visível */
button:focus {
  outline: 2px solid #ff9800;
  outline-offset: 2px;
}

/* Tamanhos clicáveis */
button {
  min-height: 44px;  /* Mínimo recomendado */
  min-width: 44px;
  padding: 0.8rem 1.2rem;
}
```

---

### **UX (User Experience)**

**Estados visuais importantes:**

```css
/* Loading state */
.loading {
  opacity: 0.6;
  cursor: wait;
}

/* Hover state */
button:hover {
  background-color: #e68900;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

/* Disabled state */
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Error state */
.input-error {
  border-color: red;
}
```

---

### **Layout Responsivo**

```css
/* Container responsivo */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Card responsivo */
.card {
  width: 100%;
  max-width: 500px;
  margin: 1rem auto;
  padding: 1rem;
}

@media (min-width: 768px) {
  .card {
    padding: 1.5rem;
  }
}
```

---

## 📋 CHECKLIST PARA A PROVA

### ✅ REACT
- [ ] Criar componentes funcionais
- [ ] Usar `useState` para gerenciar estado
- [ ] Usar `useEffect` para efeitos colaterais
- [ ] Renderização condicional (`? :`, `&&`)
- [ ] Mapear listas com `.map()`
- [ ] Eventos (`onClick`, `onChange`)
- [ ] Props (passar dados entre componentes)

### ✅ REST API
- [ ] Fazer requisição GET com `fetch`
- [ ] Usar `async/await`
- [ ] Converter resposta com `.json()`
- [ ] Tratar erros com `try/catch`
- [ ] Fazer POST com body JSON
- [ ] Entender PUT, PATCH, DELETE

### ✅ CSS3
- [ ] Box model (margin, padding, border)
- [ ] Unidades (px, rem, em, %)
- [ ] Border-radius
- [ ] Box-shadow
- [ ] Cores (hex, rgb, rgba)
- [ ] Pseudo-classes (`:hover`, `:focus`)
- [ ] Flexbox básico
- [ ] Media queries

### ✅ WEB DESIGN
- [ ] Hierarquia visual
- [ ] Paleta de cores harmônica
- [ ] Espaçamento consistente
- [ ] Tipografia legível
- [ ] Estados visuais (hover, focus, disabled)
- [ ] Layout responsivo
- [ ] Contraste adequado

---

## 🎯 TEMPLATES PRONTOS PARA USAR

### Template de Componente React

```javascript
import React, { useState, useEffect } from 'react';
import './ComponentName.css';

function ComponentName() {
  // Estados
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Funções
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('API_URL');
      if (!response.ok) throw new Error('Erro na requisição');
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Efeitos
  useEffect(() => {
    fetchData();
  }, []);

  // Renderização
  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;

  return (
    <div className="container">
      <h1>Título</h1>
      {/* Conteúdo aqui */}
    </div>
  );
}

export default ComponentName;
```

---

### Template de Formulário

```javascript
function Form() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('API_URL', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      console.log('Sucesso:', result);
    } catch (error) {
      console.error('Erro:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Nome"
      />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <textarea
        name="message"
        value={formData.message}
        onChange={handleChange}
        placeholder="Mensagem"
      />
      <button type="submit">Enviar</button>
    </form>
  );
}
```

---

### Template de Lista

```javascript
function List() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const response = await fetch('API_URL');
    const data = await response.json();
    setItems(data);
  };

  return (
    <div>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---

### Template CSS Completo

```css
/* Reset básico */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Variáveis */
:root {
  --primary: #ff9800;
  --secondary: #333;
  --bg: #f0f4f8;
  --white: #ffffff;
  --space: 1rem;
}

/* Body */
body {
  font-family: 'Segoe UI', sans-serif;
  background-color: var(--bg);
  color: var(--secondary);
  line-height: 1.6;
}

/* Container */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space);
}

/* Card */
.card {
  background: var(--white);
  border-radius: 10px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  margin-bottom: var(--space);
}

/* Button */
button {
  padding: 0.8rem 1.2rem;
  background-color: var(--primary);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

button:hover {
  background-color: #e68900;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Input */
input, textarea {
  width: 100%;
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  margin-bottom: var(--space);
}

input:focus, textarea:focus {
  outline: none;
  border-color: var(--primary);
}

/* Responsivo */
@media (min-width: 768px) {
  .container {
    padding: 2rem;
  }
}
```

---

## 💡 DICAS FINAIS

### **Durante a Prova:**

1. **Leia tudo antes de começar**
   - Entenda o que é pedido
   - Planeje a estrutura

2. **Comece pelo básico**
   - Estrutura HTML/JSX primeiro
   - Depois funcionalidade
   - Por último, estilização

3. **Teste frequentemente**
   - Rode o código a cada mudança
   - Use `console.log()` para debug

4. **Comente seu código**
   ```javascript
   // Busca dados da API
   const fetchData = async () => {
     // ...
   };
   ```

5. **Use nomes descritivos**
   - `fetchUserData` ✅
   - `getData` ❌
   - `isLoading` ✅
   - `flag` ❌

### **Erros Comuns para Evitar:**

❌ **React:**
- Esquecer `key` em listas
- Executar função no onClick: `onClick={func()}`
- Não usar array de dependências no useEffect
- Mutar estado diretamente: `state.push()`

❌ **REST:**
- Esquecer `await` em chamadas assíncronas
- Não tratar erros com try/catch
- Não converter resposta para JSON

❌ **CSS:**
- Esquecer unidades: `padding: 10` (errado)
- Não usar `box-sizing: border-box`
- Z-index sem position

❌ **Web Design:**
- Texto muito pequeno (< 14px)
- Pouco contraste
- Botões muito pequenos para mobile
- Espaçamento inconsistente

---

## 🚀 PRÓXIMOS PASSOS

1. **Pratique este projeto** - rode, modifique, entenda cada linha
2. **Crie variações** - mude a API, adicione filtros, crie formulários
3. **Estude conceitos que não entendeu** - revise este guia
4. **Faça projetos similares** - todo list, weather app, etc.
5. **Revise antes da prova** - releia as seções principais

---

## 📚 RECURSOS EXTRAS

- **React Docs**: https://react.dev
- **MDN CSS**: https://developer.mozilla.org/pt-BR/docs/Web/CSS
- **REST API Tutorial**: https://restfulapi.net
- **Flexbox Game**: https://flexboxfroggy.com
- **Grid Garden**: https://cssgridgarden.com

---

**BOA SORTE NA SUA PROVA! 🍀**

Se tiver dúvidas, revise este guia e pratique os exemplos.
Você consegue! 💪
