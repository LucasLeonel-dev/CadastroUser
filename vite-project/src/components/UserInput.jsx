function UserData() {
    return (
        <div className="space-y-6 flex flex-col p-2">
            <input 
            type="text" 
            placeholder='Nome'
            className="bg-[#2f2a52] text-gray-300 placeholder-gray-400 px-4 py-3 shadow rounded-lg outline-none focus:ring-1 focus:ring-purple-200">
            </input>
            <input 
            type="text" 
            placeholder='Senha'
            className="bg-[#2f2a52] text-gray-300 placeholder-gray-400 px-4 shadow py-3 rounded-lg outline-none focus:ring-1 focus:ring-purple-200">
            </input>
            <input 
            type="text" 
            placeholder='E-mail'
            className="bg-[#2f2a52] text-gray-300 placeholder-gray-400 px-4 shadow py-3 rounded-lg outline-none focus:ring-1 focus:ring-purple-200">
            </input>
            <button className="bg-[#4436a3] hover:bg-[#3a28ad] transition-colors text-white font-bold py-3 rounded-full mt-2">
                Cadastrar
            </button>
            
        </div>
    )
}

export default UserData;