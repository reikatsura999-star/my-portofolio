import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="relative overflow-hidden rounded-[3rem] bg-foreground px-8 py-16 text-background md:px-16 md:py-24">
        {/* Background blobs */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-[80px]"></div>
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/20 blur-[80px]"></div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-background/10 backdrop-blur-md">
            <MessageSquare className="h-8 w-8 text-primary" />
          </div>

          <h2 className="text-4xl font-black tracking-tighter md:text-6xl">
            Let’s build something <br />
            extraordinary together.
          </h2>

          <p className="mt-8 max-w-xl text-lg text-background/60">
            I’m currently available for freelance work and full-time positions.
            If you have a project that needs some creative magic, feel free to
            reach out!
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              className="h-14 rounded-full bg-primary px-10 text-lg font-bold text-primary-foreground transition-all hover:scale-105 active:scale-95"
            >
              <Mail className="mr-2 h-5 w-5" /> Start a Conversation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 rounded-full border-background/20 bg-background/5 px-10 text-lg font-bold text-background backdrop-blur-md transition-all hover:bg-background/10 hover:scale-105 active:scale-95"
            >
              <Send className="mr-2 h-5 w-5" />{" "}
              <a href="https://github.com/reikatsura999-star">say me</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
