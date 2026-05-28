import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";

function App() {
  interface Project {
    Name: string;
    CreatedAt: string;
  }

  const projects: Project[] = [
    {
      Name: "Project 1",
      CreatedAt: new Date().toLocaleDateString(),
    },
    {
      Name: "Project 2",
      CreatedAt: new Date().toLocaleDateString(),
    },
  ];

  return (
    <main className="flex h-screen items-center justify-center">
      <div className="grid grid-cols-2 gap-3">
        {projects.length > 0 ? (
          projects.map((p) => (
            <Card className="p-1">
              <CardTitle>{p.Name}</CardTitle>
              <CardContent>Last Modified: {p.CreatedAt}</CardContent>
              <CardFooter>
                <Button>Open</Button>
              </CardFooter>
            </Card>
          ))
        ) : (
          <h1>No projects yet</h1>
        )}
      </div>
    </main>
  );
}

export default App;
