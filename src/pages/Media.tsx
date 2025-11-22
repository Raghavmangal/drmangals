import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Newspaper, Award } from "lucide-react";

const Media = () => {
  const newsArticles = [
    {
      title: "Dr. Mangal's Center Introduces Advanced Hair Transplant Technology",
      date: "March 15, 2024",
      category: "Technology",
      excerpt: "New FUE technology promises natural-looking results with minimal recovery time.",
    },
    {
      title: "Free Health Camp Organized for Local Community",
      date: "February 28, 2024",
      category: "Community Service",
      excerpt: "Over 500 patients benefited from free health checkups and consultations.",
    },
    {
      title: "Excellence Award in Dental Care Services",
      date: "January 20, 2024",
      category: "Achievement",
      excerpt: "Recognized for outstanding patient care and innovative dental treatments.",
    },
    {
      title: "New Chest & Allergy Department Inaugurated",
      date: "December 10, 2023",
      category: "Expansion",
      excerpt: "State-of-the-art pulmonary function testing equipment installed.",
    },
    {
      title: "Dr. Rajesh Mangal Featured in Medical Journal",
      date: "November 5, 2023",
      category: "Research",
      excerpt: "Research paper on asthma management published in prestigious journal.",
    },
    {
      title: "Patient Satisfaction Survey Shows 98% Approval",
      date: "October 15, 2023",
      category: "Achievement",
      excerpt: "Annual survey reveals high patient satisfaction across all departments.",
    },
  ];

  const events = [
    {
      title: "World Oral Health Day Celebration",
      date: "March 20, 2024",
      description: "Free dental checkup camp and oral health awareness program",
    },
    {
      title: "Asthma Awareness Workshop",
      date: "May 5, 2024",
      description: "Educational session on asthma management and prevention",
    },
    {
      title: "Hair Care & Restoration Seminar",
      date: "June 15, 2024",
      description: "Expert talks on hair health and advanced restoration techniques",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 medical-gradient text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 animate-fade-in">Media & News</h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in-up">
            Stay updated with our latest news, achievements, and community initiatives
          </p>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 animate-fade-in">Latest News</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsArticles.map((article, index) => (
              <Card key={index} className="hover:shadow-lg smooth-transition animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Newspaper className="text-primary" size={18} />
                    <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-2 line-clamp-2">{article.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar size={14} />
                    <span>{article.date}</span>
                  </div>
                  <p className="text-muted-foreground text-sm line-clamp-3">{article.excerpt}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 animate-fade-in">Upcoming Events</h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {events.map((event, index) => (
              <Card key={index} className="hover:shadow-lg smooth-transition animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-primary rounded-lg flex flex-col items-center justify-center text-primary-foreground">
                        <Calendar size={24} />
                        <span className="text-xs mt-1 font-medium">Event</span>
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                      <p className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                        <Calendar size={14} />
                        {event.date}
                      </p>
                      <p className="text-muted-foreground">{event.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">Awards & Recognition</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center animate-fade-in">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-accent-foreground" size={36} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Best Multi-Speciality Center</h3>
              <p className="text-muted-foreground text-sm">Jaipur Healthcare Awards 2023</p>
            </div>
            <div className="text-center animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-accent-foreground" size={36} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Excellence in Dental Care</h3>
              <p className="text-muted-foreground text-sm">National Dental Association 2023</p>
            </div>
            <div className="text-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-accent-foreground" size={36} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Patient Safety Award</h3>
              <p className="text-muted-foreground text-sm">Indian Medical Council 2022</p>
            </div>
          </div>
        </div>
      </section>

      {/* Press Contact */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl font-bold mb-4 animate-fade-in">Media Inquiries</h2>
          <p className="text-muted-foreground mb-6 animate-fade-in-up">
            For press releases, media coverage, or interviews, please contact our media relations team.
          </p>
          <a
            href="mailto:drmangals@gmail.com"
            className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 smooth-transition"
          >
            Contact Media Team
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Media;
