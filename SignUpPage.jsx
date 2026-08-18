const SignUpPage = () =>{
    return(
        <>
            <div className="w-full min-h-lvh flex justify-center items-center">
                <div className="flex w-200 flex-row bg-white rounded-2xl shadow-2xl shadow-black">
                    <div className="flex bg-violet-400 px-4 py-10 rounded-bl-2xl rounded-tl-2xl">
                        <div className="flex flex-col items-center justify-center gap-5 p-4">
                            <h1 className="text-white text-3xl font-bold">Welcome Back!</h1>
                            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laborum, eligdfdffendi.</p>
                            <div className="w-full flex justify-center">
                                <button className="rounded-2xl px-4 py-2 bg-white hover:cursor-pointer">Sign-Up</button>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col justify-center px-6 py-10 gap-5">
                        <div className="flex flex-col justify-center">
                            <h1 className="text-3xl font-bold text-center mb-3">Create Account</h1>
                            <p className="text-center">Lorem ipsum dolor sit amet.</p>
                            <div className="flex justify-center gap-10 my-3">
                                <div className="w-10 p-1 rounded-2xl border-1 hover:cursor-pointer"><img src="https://cdn-icons-png.flaticon.com/128/300/300221.png" alt="" /></div>
                                <div className="w-10 p-1 rounded-2xl border-1 hover:cursor-pointer"><img src="https://cdn-icons-png.flaticon.com/128/3536/3536505.png" alt="" /></div>
                                <div className="w-10 p-1 rounded-2xl border-1 hover:cursor-pointer"><img src="https://cdn-icons-png.flaticon.com/128/15047/15047435.png" alt="" /></div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-5">
                            <input type="text" placeholder="Enter the Name" className="bg-gray-300 p-2" />
                            <input type="text" placeholder="Enter the Email" className="bg-gray-300 p-2"/>
                            <input type="text" placeholder="Enter Password" className="bg-gray-300 p-2" />
                            <input type="text" placeholder="Re-Enter Password" className="bg-gray-300 p-2" />
                        </div>
                        <div className="w-100 flex justify-center bg-linear-to-r from-violet-600 to-indigo-600 text-white p-2 rounded-2xl">
                            <button>Sign-Up</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default SignUpPage;