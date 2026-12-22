import { useState } from "react";

const Login = () => {
    const [eamil,setemail] = useState("");
    const [password, setpassword] = useState("");
    const SubmitHandler = (e)=>{
       e.preventDefault();
       console.log("clicked")
       console.log(eamil,password)
       setemail("")
       setpassword("")
    }
  return (
    <div className="flex h-screen w-screen items-center justify-center">
        <div className="border-2 border-emerald-600 rounded-xl  p-20">
            <form  onSubmit={(e)=>{SubmitHandler(e)}}className="flex flex-col justify-center">
                <input  value={eamil} onChange={(e)=>{setemail(e.target.value)}} className="outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-grey-400" type="email" placeholder="exampale@com" />
                 <input value={password} onChange={(e)=>{setpassword(e.target.value)}} className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full mt-3 placeholder:text-gray-400' type="password" placeholder="your password" />
                 <button className=' mt-7 text-white border-none outline-none hover:bg-emerald-700 font-semibold bg-emerald-600 text-lg py-2 px-8 w-full rounded-full placeholder:text-white cursor-pointer'>Log in </button>
            </form>
        </div>
        
    </div>
  )
}

export default Login