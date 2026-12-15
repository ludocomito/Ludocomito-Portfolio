import Image from "next/image"
import Link from "next/link"
import HomeVideo from "@/components/HomeVideo"
import SocialIcons from "@/components/SocialIcons"
import SiteFooter from "@/components/SiteFooter"

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-serif">
      {/* Header */}
      <header className="flex justify-between items-center px-6 md:px-16 lg:px-32 py-4 md:py-6">
        <Link href="/" className="text-2xl font-normal hover:text-red-700 transition-colors duration-500 ease-out">
          LC
        </Link>
        <nav className="flex gap-8">
          <Link href="/" className="text-lg hover:opacity-70 transition-opacity underline">
            home
          </Link>
          <Link href="/blog" className="text-lg hover:opacity-70 transition-opacity">
            blog
          </Link>
          <Link
            href="https://drive.google.com/file/d/19IZZxzTEsonyKzqAG8KJJMjNe269vuor/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg hover:opacity-70 transition-opacity"
          >
            cv
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="px-6 md:px-16 lg:px-32 py-8 md:py-12 mx-4 md:mx-20">
        {/* Hero Section */}
        <div className="text-center mb-10 md:mb-16">
          {/* Home Video */}
          <HomeVideo />
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-700 mb-8 md:mb-12 leading-relaxed">
            Ludovico Comito - AI x Science
          </p>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Exploring the intersection of artificial intelligence and science, with a focus on healthcare and biotech applications. 
          </p>
          <SocialIcons className="mt-10 md:mt-16" />
        </div>



        {/* Featured Work */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-normal text-center mb-8 md:mb-12">Featured Work</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {/* Featured Project 1 */}
            <Link
              href="https://huggingface.co/spaces/hackhalogemmabio/bio-halo"
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="transition-all duration-300 ease-out md:group-hover:-translate-y-1 md:group-hover:shadow-lg md:group-hover:shadow-gray-200/50 p-4 -m-4 rounded-lg text-center lg:text-left">
                <div className="mb-4 flex justify-center lg:justify-start">
                  <Image
                    src="/optimized/thumbnails/bio-halo.webp"
                    alt="Watercolor illustration of a bespectacled scientist in a lab coat holding a glowing DNA helix rising from a flask"
                    width={300}
                    height={300}
                    className="w-3/4 md:w-4/5 lg:w-full h-auto transition-transform duration-300 ease-out md:group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xl md:text-2xl font-normal mb-2 transition-colors duration-300 md:group-hover:text-red-700">
                  Bio-Halo: improving Gemma 4’s capabilities in biology
                </h3>
              </div>
            </Link>

            {/* Featured Project 2 */}
            <Link href="/blog/48-hour-cancer-binder" className="group block">
              <div className="transition-all duration-300 ease-out md:group-hover:-translate-y-1 md:group-hover:shadow-lg md:group-hover:shadow-gray-200/50 p-4 -m-4 rounded-lg text-center lg:text-left">
                <div className="mb-4 flex justify-center lg:justify-start">
                  <Image
                    src="/optimized/thumbnails/cancer-binder.webp"
                    alt="Watercolor illustration of a binder interacting with a target protein"
                    width={300}
                    height={300}
                    className="w-3/4 md:w-4/5 lg:w-full h-auto transition-transform duration-300 ease-out md:group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xl md:text-2xl font-normal mb-2 transition-colors duration-300 md:group-hover:text-red-700">
                  The 48-Hour Cancer Binder
                </h3>
           
              </div>
            </Link>

            {/* Featured Project 3 */}
            <Link href="/blog/anatomy-of-boltzgen" className="group block">
              <div className="transition-all duration-300 ease-out md:group-hover:-translate-y-1 md:group-hover:shadow-lg md:group-hover:shadow-gray-200/50 p-4 -m-4 rounded-lg text-center lg:text-left">
                <div className="mb-4 flex justify-center lg:justify-start">
                  <Image
                    src="/optimized/thumbnails/boltzgen.webp"
                    alt="Protein structure render on a dark background"
                    width={300}
                    height={300}
                    className="w-3/4 md:w-4/5 lg:w-full h-auto transition-transform duration-300 ease-out md:group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xl md:text-2xl font-normal mb-2 transition-colors duration-300 md:group-hover:text-red-700">
                  Anatomy of BoltzGen
                </h3>
              </div>
            </Link>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12 md:mt-16">
            <Link
              href="/blog"
              className="inline-block text-lg md:text-xl text-red-700 hover:opacity-70 transition-opacity border-b border-red-700 hover:border-opacity-70"
            >
              View All Blog Posts
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <SiteFooter showSocial={false} />
    </div>
  )
}
