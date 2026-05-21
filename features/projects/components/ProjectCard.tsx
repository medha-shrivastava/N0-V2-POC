import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Project } from "../types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <CardTitle className="text-base">{project.name}</CardTitle>
        <Badge variant="secondary">{project.status}</Badge>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <p>{project.description}</p>
        <p>Type: {project.type}</p>
        <p>Members: {project.members}</p>
        <p>Updated: {project.updatedAt}</p>
      </CardContent>
    </Card>
  );
}
