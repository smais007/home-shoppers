import { Button } from "@/components/ui/button";
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog";

export function HeroVideo() {
  return (
    <div className="container mx-auto px-6 py-20 lg:py-32">
      <div className="relative">
        <HeroVideoDialog
          className="container mx-auto block max-w-5xl dark:hidden"
          animationStyle="from-center"
          videoSrc="https://www.youtube.com/embed/qh3NGpYRG3I?si=4rb-zSdDkVK9qxxb"
          thumbnailSrc="https://startup-template-sage.vercel.app/hero-light.png"
          thumbnailAlt="Hero Video"
        />
        <HeroVideoDialog
          className="container mx-auto hidden max-w-5xl dark:block"
          animationStyle="from-center"
          videoSrc="https://www.youtube.com/embed/qh3NGpYRG3I?si=4rb-zSdDkVK9qxxb"
          thumbnailSrc="https://startup-template-sage.vercel.app/hero-dark.png"
          thumbnailAlt="Hero Video"
        />
      </div>

      <p className="mx-auto max-w-3xl pt-10 pb-4 text-center text-2xl font-semibold">
        গত ৩ বছরে দেড় লক্ষ মানুষের চুল পড়া সমস্যা সহ চুলের যাবতীয় সমস্যার সমাধান করেছে আমাদের{" "}
        <span className="text-green-500 italic">Natural Hair Oil</span> {""} আমাদের পেইজে আছে কয়েক হাজারের বেশি কাস্টমার
        রিভিউ। যারা একবার ব্যবহার করেছেন তারাই আমাদের এখন রেপিটেড কাস্টমার হয়েছেন।
      </p>

      <div className="flex w-full items-center justify-center">
        <Button size={"lg"} className="rounded-2xl font-bold">
          Order Now
        </Button>
      </div>
    </div>
  );
}
