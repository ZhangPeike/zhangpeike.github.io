import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Eye } from "lucide-react";

const TutorialCard = ({ title, description, image, category, readTime, views }) => {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg cursor-pointer">
      <div className="aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
        />
      </div>
      <CardHeader className="pb-2">
        <Badge variant="outline" className="w-fit mb-2">
          {category}
        </Badge>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription className="line-clamp-2">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {readTime}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="h-3 w-3" />
            {views} 阅读
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default TutorialCard;
