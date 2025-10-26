const Service=()=>{
const services = [
    { title: "Web Development", description: "Build modern and responsive websites.", color: "bg-blue-500" },
    { title: "UI/UX Design", description: "Create intuitive and beautiful interfaces.", color: "bg-purple-500" },
    { title: "Cybersecurity", description: "Protect applications and data from threats.", color: "bg-green-500" },
    { title: "SEO Optimization", description: "Improve search engine rankings for websites.", color: "bg-yellow-500" },
  ];


    return (
    <div className="min-h-[80vh] bg-gray-100 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-blue-700">Our Services</h1>
        <p className="text-gray-600 mt-2 max-w-md mx-auto">
          We offer a variety of professional services to help you succeed online.
        </p>
      </div>

      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 px-4 md:px-12">
        {services.map((service, index) => (
          <div
            key={index}
            className={`p-6 rounded-lg shadow-lg text-white ${service.color} hover:scale-105 transform transition`}
          >
            <h2 className="text-xl font-bold mb-2">{service.title}</h2>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}


export default Service