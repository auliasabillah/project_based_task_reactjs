function Aulia (){
    return(
        <div className="min-h-screen bg-[#DC8686] flex items-center justify-center p-4">
            <div className="p-4">
                <div className="bg-[#F4D9D0] rounded-2xl border border-gray-400 p-6 w-full max-w-xl my-8">
                    <div className="flex justify-center mb-7">
                        <img src="src/assets/auliaa.png" className="w-32 h-32 rounded-full"></img>
                    </div>
                    <div className="flex flex-col gap-3 items-stretch">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-[#FFBABA] flex items-center border border-gray-400 rounded-full px-4 py-2">
                                <span type="text" className="text-sm text-gray-800 ">Nama Panjang: Aulia Sabillah</span>
                            </div>
                            <div className="bg-[#FFBABA] flex items-center border border-gray-400 rounded-full px-4 py-2">
                                <span className="text-sm text-gray-800 ">Kelas: T2D</span>
                            </div>
                        </div>
                    </div><br />
                    <div className="flex flex-col gap-3 items-stretch">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-[#FFBABA] flex items-center border border-gray-400 rounded-full px-4 py-2">
                                <span className="text-sm text-gray-800 ">Domisili: Malang, Jawa Timur</span>
                            </div>
                            <div className="bg-[#FFBABA] flex items-center border border-gray-400 rounded-full px-4 py-2">
                                <span className="text-sm text-gray-800 ">Jurusan/Prodi: Teknologi Informasi</span>
                            </div>
                        </div>
                    </div><br />
                    <div className="bg-[#FFBABA] border border-gray-400 rounded-2xl px-4 py-3 flex-col gap-1">
                        <span className="text-sm text-gray-800">Deskripsi:</span>
                        <p className="text-sm text-gray-800 mt-1">Saya merupakan seorang mahasiswa yang sedang menempuh pendidikan di Universitas Brawijaya dengan jurusan Teknologi Informasi. Saya memiliki kepribadian yang cenderung pendiam, namun suka mencoba hal-hal baru. Saya terbiasa memperhatikan detail dan mengerjakan sesuatu dengan cermat. Menurut saya, setiap pengalaman baru merupakan kesempatan untuk berkembang dan memahami banyak hal. Oleh karena itu, saya terus berusaha menjadi pribadi yang lebih baik dengan cara belajar dan beradaptasi terhadap berbagai situasi. Saya juga akan terus mengembangkan diri serta meningkatkan kualitas pribadi melalui berbagai pengalaman yang bermanfaat bagi masa depan.</p>
                    </div>
                    <div className="flex justify-center mt-4">
                        <button className="bg-[#222222] text-white text-sm px-6 py-2 rounded-full">Kembali</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Aulia;