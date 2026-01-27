import { Flashlight, Zap, Brush,ChevronsUp } from "lucide-react"

export default function Features() {
    const card=[
        {
            title: "Fast Performance",
            description: "Experience lightning-fast load times and smooth interactions with our optimized codebase.",
            icons: <Zap />
        },
        {
            title: "Powerful Features",
            description: "Our powerful features are designed to enhance your productivity.",
            icons: <Flashlight />
        },
        {
            title: "Great Support",
            description: "Our team is here to help you every step of the way.",
            icons: <Brush />
        },
        {
            title: "Beyond Fast",
            description: "our optimized codebase.",
            icons: <ChevronsUp />
        },
    ]
    return(
        <section className="mt-30">
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {card.map((item, index) => (
                <div key={index} className="p-6 border-2 border-gray-400 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <div className="text-4xl text-blue-500 mb-4">
                    {item.icons}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
    )
}