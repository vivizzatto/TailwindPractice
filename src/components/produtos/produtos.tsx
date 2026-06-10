export default function Produtos() {
    return (
        <>
            <section className="mt-4 mb-4">
                <div className="mb-4">
                    <h1 className="mt-10 ml-16 text-xl sm:text-2xl sm:mt-2 md:text-2xl lg:text-4xl xl:text-4xl font-bold">
                        Conheça nossos produtos
                    </h1>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-16">

                    <div className="max-w-sm mx-auto p-4 bg-white rounded-xl shadow-lg">

                        <img src="src/assets/ossinho.png" alt="Perfil" className="w-72 h-72 rounded-xl mx-auto bg-rosinha-300 shadow-lg" />

                        <h1 className="text-2xl font-bold text-center mt-4">
                            Ossinho de Cachorro
                        </h1>

                        <p className="text-center mt-3 text-gray-500">Preço: R$08.00</p>

                        <div className="flex gap-2">
                            <button className="w-full mt-4 font-bold border bg-white text-rosinha-500 p-2 rounded-2xl hover:bg-rosinha-300 hover:text-rosinha-600 cursor-pointer shadow-lg">
                                Add Carrinho
                            </button>
                            <button className="w-full mt-4 font-bold bg-rosinha-500 text-white p-2 rounded-2xl hover:bg-rosinha-600 cursor-pointer shadow-lg">
                                Comprar
                            </button>
                        </div>
                    </div>

                    <div className="max-w-sm mx-auto p-4 bg-white rounded-xl shadow-lg">

                        <img src="src/assets/biscoito.png" alt="Perfil" className="w-72 h-72 rounded-xl mx-auto bg-rosinha-300 shadow-lg" />

                        <h1 className="text-2xl font-bold text-center mt-4">
                            Biscoito de Cachorro
                        </h1>

                        <p className="text-center mt-3 text-gray-500">Preço: R$10.00</p>

                        <div className="flex gap-2">
                            <button className="w-full mt-4 font-bold border bg-white text-rosinha-500 p-2 rounded-2xl hover:bg-rosinha-300 hover:text-rosinha-600 cursor-pointer shadow-lg">
                                Add Carrinho
                            </button>
                            <button className="w-full mt-4 font-bold bg-rosinha-500 text-white p-2 rounded-2xl hover:bg-rosinha-600 cursor-pointer shadow-lg">
                                Comprar
                            </button>
                        </div>
                    </div>

                    <div className="max-w-sm mx-auto p-4 bg-white rounded-xl shadow-lg">

                        <img src="src/assets/bolinha.png" alt="Perfil" className="w-72 h-72 rounded-xl mx-auto bg-rosinha-300 shadow-lg" />

                        <h1 className="text-2xl font-bold text-center mt-4">
                            Bolinha
                        </h1>

                        <p className="text-center mt-3 text-gray-500">Preço: R$07.00</p>

                        <div className="flex gap-2">
                            <button className="w-full mt-4 font-bold border bg-white text-rosinha-500 p-2 rounded-2xl hover:bg-rosinha-300 hover:text-rosinha-600 cursor-pointer shadow-lg">
                                Add Carrinho
                            </button>
                            <button className="w-full mt-4 font-bold bg-rosinha-500 text-white p-2 rounded-2xl hover:bg-rosinha-600 cursor-pointer shadow-lg">
                                Comprar
                            </button>
                        </div>
                    </div>

                    <div className="max-w-sm mx-auto p-4 bg-white rounded-xl shadow-lg">

                        <img src="src/assets/cenoura.png" alt="Perfil" className="w-72 h-72 rounded-xl mx-auto bg-rosinha-300 shadow-lg" />

                        <h1 className="text-2xl font-bold text-center mt-4">
                            Cenourinha Brinquedo
                        </h1>

                        <p className="text-center mt-3 text-gray-500">Preço: R$13.00</p>

                        <div className="flex gap-2">
                            <button className="w-full mt-4 font-bold border bg-white text-rosinha-500 p-2 rounded-2xl hover:bg-rosinha-300 hover:text-rosinha-600 cursor-pointer shadow-lg">
                                Add Carrinho
                            </button>
                            <button className="w-full mt-4 font-bold bg-rosinha-500 text-white p-2 rounded-2xl hover:bg-rosinha-600 cursor-pointer shadow-lg">
                                Comprar
                            </button>
                        </div>
                    </div>

                    <div className="max-w-sm mx-auto p-4 bg-white rounded-xl shadow-lg">

                        <img src="src/assets/caminha.png" alt="Perfil" className="w-72 h-72 rounded-xl mx-auto bg-rosinha-300 shadow-lg" />

                        <h1 className="text-2xl font-bold text-center mt-4">
                            Caminha de Pet
                        </h1>

                        <p className="text-center mt-3 text-gray-500">Preço: R$45.00</p>

                        <div className="flex gap-2">
                            <button className="w-full mt-4 font-bold border bg-white text-rosinha-500 p-2 rounded-2xl hover:bg-rosinha-300 hover:text-rosinha-600 cursor-pointer shadow-lg">
                                Add Carrinho
                            </button>
                            <button className="w-full mt-4 font-bold bg-rosinha-500 text-white p-2 rounded-2xl hover:bg-rosinha-600 cursor-pointer shadow-lg">
                                Comprar
                            </button>
                        </div>
                    </div>

                    <div className="max-w-sm mx-auto p-4 bg-white rounded-xl shadow-lg">

                        <img src="src/assets/coleira_star.png" alt="Perfil" className="w-72 h-72 rounded-xl mx-auto bg-rosinha-300 shadow-lg" />

                        <h1 className="text-2xl font-bold text-center mt-4">
                            Coleira Estrelas
                        </h1>

                        <p className="text-center mt-3 text-gray-500">Preço: R$20.00</p>

                        <div className="flex gap-2">
                            <button className="w-full mt-4 font-bold border bg-white text-rosinha-500 p-2 rounded-2xl hover:bg-rosinha-300 hover:text-rosinha-600 cursor-pointer shadow-lg">
                                Add Carrinho
                            </button>
                            <button className="w-full mt-4 font-bold bg-rosinha-500 text-white p-2 rounded-2xl hover:bg-rosinha-600 cursor-pointer shadow-lg">
                                Comprar
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}