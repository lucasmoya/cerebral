import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Calendar } from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  image?: string;
}

interface BlogPostCardProps {
  post: BlogPost;
}

const BlogPostCard = ({ post }: BlogPostCardProps) => {
  return (
    <Card className="group cursor-pointer border-0 bg-card shadow-blog-card hover:shadow-blog-hover transition-all duration-300 overflow-hidden">
      {/* Image placeholder or actual image */}
      {post.image ? (
        <div className="aspect-video overflow-hidden">
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      ) : (
        <div className="aspect-video bg-gradient-to-br from-accent/20 to-secondary/30 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-accent/40 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-primary/20" />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        {/* Category Badge */}
        <Badge 
          variant="secondary" 
          className="mb-3 font-body text-xs tracking-wide bg-accent/50 text-accent-foreground hover:bg-accent/70"
        >
          {post.category}
        </Badge>

        {/* Title */}
        <h3 className="font-display text-xl font-medium text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors duration-300">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="font-body text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Meta info */}
        <div className="flex items-center justify-between text-xs text-muted-foreground font-body">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              <Calendar className="h-3 w-3" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-3 w-3" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default BlogPostCard;