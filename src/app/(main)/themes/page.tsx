import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Image from "next/image";

const availableThemes = [
    { id: 'steampunk', name: 'Default Steampunk' }
];

function ThemePreview() {
    return (
        <div className="border rounded-lg p-4 bg-background/50 h-full shadow-inner">
            <div className="w-full h-48 bg-muted rounded-md relative mb-4 flex items-center justify-center overflow-hidden">
                <Image src="https://picsum.photos/seed/steampunk-city/1200/600" alt="Theme preview" fill className="object-cover" data-ai-hint="steampunk city" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <h2 className="font-headline text-3xl text-primary-foreground absolute bottom-4 left-4 z-10" style={{ textShadow: '1px 1px 4px hsl(var(--foreground) / 0.5)'}}>Website Title</h2>
            </div>
            <div className="space-y-4 p-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-muted rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="w-3/4 h-4 bg-muted rounded"></div>
                    <div className="w-1/2 h-4 bg-muted rounded"></div>
                  </div>
                </div>
                 <div className="w-full h-8 bg-primary rounded-md mt-4 flex items-center justify-center text-primary-foreground">
                    <Button variant="link" className="text-primary-foreground">Example Button</Button>
                 </div>
            </div>
        </div>
    )
}

export default function ThemesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Theme Builder"
        description="Customize the look and feel of your website."
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Create New Theme</CardTitle>
                    <CardDescription>Generate a theme from an example.</CardDescription>
                </CardHeader>
                <CardContent>
                   <Tabs defaultValue="prompt">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="prompt">Prompt</TabsTrigger>
                            <TabsTrigger value="url">URL</TabsTrigger>
                            <TabsTrigger value="image">Image</TabsTrigger>
                        </TabsList>
                        <TabsContent value="prompt" className="pt-4">
                             <Textarea placeholder="Describe the look and feel you want... e.g., 'A dark, academic library with brass fittings.'" />
                        </TabsContent>
                        <TabsContent value="url" className="pt-4">
                            <Input placeholder="https://example.com" />
                        </TabsContent>
                        <TabsContent value="image" className="pt-4">
                            <Input type="file" />
                        </TabsContent>
                    </Tabs>
                </CardContent>
                <CardFooter>
                    <Button>Generate Theme</Button>
                </CardFooter>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Available Themes</CardTitle>
                </CardHeader>
                <CardContent>
                    <RadioGroup defaultValue="steampunk">
                        {availableThemes.map(theme => (
                            <div key={theme.id} className="flex items-center space-x-2">
                                <RadioGroupItem value={theme.id} id={theme.id} />
                                <Label htmlFor={theme.id}>{theme.name}</Label>
                            </div>
                        ))}
                    </RadioGroup>
                </CardContent>
                <CardFooter>
                    <Button className="w-full">Apply Theme</Button>
                </CardFooter>
            </Card>
        </div>

        <div className="lg:col-span-2">
            <Card className="h-full">
                <CardHeader>
                    <CardTitle>Theme Preview</CardTitle>
                </CardHeader>
                <CardContent>
                    <ThemePreview />
                </CardContent>
            </Card>
        </div>

      </div>
    </div>
  );
}
