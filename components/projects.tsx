"use client";

import { Project, projects } from "@/data/Projects";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "./ui/button";
import { LinkIcon } from "lucide-react";

export const Projects = () => {
  const [shuffledProjects, setShuffledProjects] = useState<Project[]>([]);

  const shuffle = (array: Project[]) => {
    let currentIndex = array.length;

    while (currentIndex != 0) {
      const randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;

      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex],
        array[currentIndex],
      ];
    }

    return array;
  };

  // Shuffle after mount (not during render) so the static HTML and the first
  // client render match; copy first so the shared `projects` array isn't mutated.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional post-hydration shuffle
    setShuffledProjects(shuffle([...projects]));
  }, []);

  return (
    <section
      id="projects"
      className="flex min-h-fit flex-col items-center px-4 py-16 sm:px-16 md:p-24 overflow-hidden"
    >
      <h2 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl pb-3">
        &lt;Projects&#47;&gt;
      </h2>
      <p className="scroll-m-20 text-center text-xl sm:text-2xl font-semibold tracking-tight pb-3">
        Here are some of my personal projects.
      </p>
      <div className="w-full flex justify-center">
        <Carousel
          className="w-full max-w-2xl"
          opts={{
            align: "center",
            loop: true,
          }}
        >
          <CarouselContent>
            {shuffledProjects.map((project) => (
              <CarouselItem key={project.url}>
                <Card key={project.url} className="h-full ring-inset">
                  <CardHeader>
                    <CardTitle>
                      <Link
                        key={`project-link-${project.url}`}
                        href={project.url}
                        target="_blank"
                        hrefLang="en-gb"
                        rel="noopener noreferrer"
                        className="underline flex items-center"
                        aria-label={project.name}
                      >
                        <LinkIcon size={16} />
                        {project.name}
                      </Link>
                    </CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-1 items-center">
                    <div className="relative aspect-16/10 w-full overflow-hidden rounded-md bg-muted">
                      <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        sizes="(min-width: 768px) 672px, 100vw"
                        className="object-contain"
                        placeholder="blur"
                        priority={true}
                      />
                    </div>
                  </CardContent>
                  <CardFooter className="items-center flex flex-col">
                    <Link
                      key={`project-link-${project.url}-all`}
                      href="https://github.com/JohnAllis0n"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label='GitHub'
                    >
                      <Button variant="secondary" className="cursor-pointer">
                        View All Projects
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:inline-flex" />
          <CarouselNext className="hidden sm:inline-flex" />
        </Carousel>
      </div>
    </section>
  );
};
