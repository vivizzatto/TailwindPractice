export default function Banner() {
    return (
        <section className="relative w-full h-88 overflow-hidden">
            <img
                src="/src/assets/petshop_banner_pink.png"
                alt="Banner Petshop"
                className="absolute inset-0 w-full h-2/3 sm:h-2/3 md:h-2/3 lg:h-full object-fit object-center z-10"
            />

            <div className="relative flex items-start justify-center h-full pt-55">
                <h1 className="text-rosinha-500 font-extrabold text-center text-8xl sm:text-9xl md:text-9xl lg:text-9xl xl:text-9xl drop-shadow-xl">
                    PETSHOP
                </h1>
            </div>
        </section>
    )
}