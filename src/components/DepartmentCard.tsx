import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface DepartmentCardProps {
  title: string;
  description: string;
  icon: string;
  link: string;
}

const DepartmentCard = ({ title, description, icon, link }: DepartmentCardProps) => {
  return (
    <Link to={link}>
      <Card className="group hover:shadow-lg smooth-transition h-full border-2 hover:border-primary">
        <CardContent className="p-6 flex flex-col items-center text-center h-full">
          <div className="w-20 h-20 mb-4 rounded-full bg-secondary flex items-center justify-center group-hover:scale-110 smooth-transition">
            <img src={icon} alt={title} className="w-12 h-12 object-contain" />
          </div>
          <h3 className="text-xl font-semibold mb-3 group-hover:text-primary smooth-transition">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 flex-grow">{description}</p>
          <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 smooth-transition">
            Learn More <ArrowRight size={16} />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default DepartmentCard;
