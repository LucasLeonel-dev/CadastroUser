import './App.css';
import UserInput from './components/UserInput';//nao coloque {}

function App() {
  return (
    <div className='w-screen h-screen bg-linear-to-b from-[#211d3d] via-[#38355a] to-[#55536f] flex justify-center items-center'>{/*pagina toda*/}
    {/*porem o itens center centraliza tudo no meio da pagina, literalmente meio*/}
    {/*justify-center deixar alinhado no meio verticalmente*/}
    {/*bg-gradient-to-br define a direção do degrade to-br = "to bottom-right", ou seja, de cima-esquerda pra baixo-direita*/}
      <div className='w-full max-w-md bg-[#191632]/60 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-white/10'>
        {/*div do conteudo*/}
        {/*w-full max-w-md juntos significam: "ocupe todo o espaço disponível, mas nunca ultrapasse 448px de largura*/}
        <h1 className='text-3xl text-white text-center font-extrabold mb-6 '>
          Cadastro de Usuário
        </h1>
        <UserInput />
      </div>
    </div>
  )
}

export default App
