export const About= ()=>{
     return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-purple-600 mb-4">About Us</h1>
      <p className="max-w-md text-center text-gray-700">
        This page tells you more about who we are and what we do.  
        We love building modern web applications using React, TypeScript, and Tailwind CSS!
      </p>

      <div>
        <div className="flex px-8 py-7 mt-9 space-x-8">
            <img src="https://plus.unsplash.com/premium_photo-1726704061732-e9a4cab90326?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2143"className="w-100" alt="" />
             <p className="max-w-md text-center text-gray-700">Lorem ip  <br />officia provident! Iure amet deleniti rerum voluptas, laborum sequi?</p>
        </div>
      </div>
    </div>
  );
}