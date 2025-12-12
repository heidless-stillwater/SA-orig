import { PageHeader } from "@/components/shared/page-header";
import { placeholderMedia } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { Download, Upload, File, Video } from "lucide-react";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export default function MediaPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Media Library"
        description="Manage all your uploaded images, videos, and files."
      >
        <div className="flex gap-2">
            <Button variant="outline"><Upload className="mr-2 h-4 w-4"/> Upload</Button>
        </div>
      </PageHeader>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {placeholderMedia.map(media => (
          <Card key={media.id} className="overflow-hidden">
            <CardHeader className="p-0">
              <div className="aspect-square w-full relative bg-muted/50 rounded-t-lg flex items-center justify-center">
                {media.type === 'image' ? (
                  <Image src={media.url} alt={media.name} fill className="object-cover"/>
                ) : media.type === 'video' ? (
                  <Video className="w-12 h-12 text-muted-foreground" />
                ) : (
                  <File className="w-12 h-12 text-muted-foreground" />
                )}
              </div>
            </CardHeader>
            <CardContent className="p-2 text-xs">
              <p className="font-medium truncate">{media.name}</p>
              <p className="text-muted-foreground">{(media.size / 1024).toFixed(1)} KB</p>
            </CardContent>
            <CardFooter className="p-1">
                <Button variant="ghost" size="sm" className="w-full justify-start text-xs">
                    <Download className="mr-2 h-3 w-3" /> Download
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
