import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Clock, Star } from "lucide-react";

const ProjectCard = ({ title, description, image, tags, difficulty, time }) => {
  const difficultyColor = {
    入门: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
    中级: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100",
    高级: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100",
  };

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
        <div className="flex items-center justify-between mb-1">
          <Badge variant="secondary" className={difficultyColor[difficulty]}>
            <Star className="h-3 w-3 mr-1" />
            {difficulty}
          </Badge>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {time}
          </span>
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription className="line-clamp-2">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground ring-1 ring-inset ring-gray-500/10"
            >
              <Cpu className="h-3 w-3 mr-1" />
              {tag}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
