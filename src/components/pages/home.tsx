 const Home =()=>{
    return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gray-50 text-center">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Welcome to HodanSite</h1>
      <p className="text-gray-600 max-w-md">
        A simple and beautiful website built with React, TypeScript, and Tailwind CSS.
      </p>

      <div className="flex flex-col mt-20 px-9 py-6">
        <div className="flex px-6 py-3 space-x-8">
            <img src="https://images.unsplash.com/photo-1660501487209-d2c08971ca2f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2142"className="w-100" alt="" />
            <p className="max-w-md text-center text-gray-700 mt-7 py-4 px-5 font-light rounded-2x shadow-2xsl border-x-4 ">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Porro tenetur laborum quod ratione <br />
             assumenda dolorum quasi quae odio sunt, fugiat beatae a architecto nobis 
             ullam sed voluptatum fuga provident reprehenderit!</p>
              <img src="https://images.unsplash.com/photo-1660501487209-d2c08971ca2f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2142"className="w-100" alt="" />
        </div>
        <div className="flex mt-9 px-7 py-4 space-x-9">
            
        <img src="https://images.unsplash.com/photo-1580687391539-8f3b613f9be9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974" className="w-100" alt="" />
        <img src="https://images.unsplash.com/photo-1588441259691-b04ba5e4ddf5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1334"className="w-100" alt="" />

        <img src="https://plus.unsplash.com/premium_photo-1664268414726-f6352a6b87a7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070"className="w-100  hove:" alt="" />
        </div>

      </div>
    </div>
  );
}


export default Home