import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
// import a from "../assets/clinic/1.jpg"

const Gallery = () => {

  const galleryCategories = [
    {
      title: "Clinic & Facilities",
      description: "Our modern, well-equipped medical center",
      images: 9,
      path:"cf"
    }
    // ,{
    //   title: "Patient Care",
    //   description: "Compassionate treatment and care",
    //   images: 4,
    //   path:"pc"
    // },
    // {
    //   title: "Dental Procedures",
    //   description: "Advanced dental treatments",
    //   images: 5,
    //   path:"dp"
    // },
    // {
    //   title: "Hair Transplant Results",
    //   description: "Before and after transformations",
    //   images: 4,
    //   path:"htr"
    // },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 medical-gradient text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">Gallery</h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up">
            Explore our state-of-the-art facilities and see the quality care we provide
          </p>
        </div>
      </section>

      {/* Gallery Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {galleryCategories.map((category, index) => (
            <div key={index} className="mb-16 last:mb-0 animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2">{category.title}</h2>
                <p className="text-muted-foreground">{category.description}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: category.images }).map((_, imgIndex) => (
                  <Card key={imgIndex} className="overflow-hidden group cursor-pointer hover:shadow-xl smooth-transition">
                    <div className="aspect-video bg-gradient-to-br from-secondary to-muted flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 smooth-transition"></div>
                      <div className="text-center z-10">
                        {/* <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:scale-110 smooth-transition">
                          <span className="text-2xl">🏥</span>
                        </div> */}
                        {/* <p className="text-muted-foreground text-sm">Image {imgIndex + 1}</p> */}
                        <img src={`./clinic/${category.path}/${imgIndex+1}.jpg`} />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
<section>
<div className="container mx-auto px-4">
 {/* <video src="./assets/videos/ht.mp4"></video> */}
  <h2 className="text-3xl font-bold mb-2">Videos</h2>
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  
<video src={"./assets/videos/p1.mp4"} controls></video>
<video src={"./assets/videos/p2.mp4"} controls></video>
<video src={"./assets/videos/p3.mp4"} controls></video>
<video src={"./assets/videos/p4.mp4"} controls></video>
<video src={"./assets/videos/p5.mp4"} controls></video>
<video src={"./assets/videos/ht.mp4"} controls></video>
<video src={"./assets/videos/l1.mp4"} controls></video>
<video src={"./assets/videos/l2.mp4"} controls></video>
<video src={"./assets/videos/l3.mp4"} controls></video>
<video src={"./assets/videos/l4.mp4"} controls></video>
<video src={"./assets/videos/l5.mp4"} controls></video>
<video src={"./assets/videos/l6.mp4"} controls></video>
<video src={"./assets/videos/op1.mp4"} controls></video>
<video src={"./assets/videos/prp.mp4"} controls></video>
<video src={"./assets/videos/t1.mp4"} controls></video>
<video src={"./assets/videos/t2.mp4"} controls></video>
<video src={"./assets/videos/t3.mp4"} controls></video>
<video src={"./assets/videos/t4.mp4"} controls></video>
<video src={"./assets/videos/t5.mp4"} controls></video>
<video src={"./assets/videos/t6.mp4"} controls></video>
<video src={"./assets/videos/t7.mp4"} controls></video>
</div>
  </div>

</section>



      {/* Virtual Tour CTA */}
      <section className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl font-bold mb-4 animate-fade-in">Visit Us in Person</h2>
          <p className="text-muted-foreground mb-6 animate-fade-in-up">
            Experience our world-class facilities firsthand. Schedule a visit to tour our center 
            and meet our team. We'd love to show you around and answer any questions you may have.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="tel:+919799984888"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 smooth-transition"
            >
              Call to Schedule Tour
            </a>
            <a
              href="https://maps.app.goo.gl/ufBX5pGdVkbNkiwX8"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/80 smooth-transition"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gallery;
