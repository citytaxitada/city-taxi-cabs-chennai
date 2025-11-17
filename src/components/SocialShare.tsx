import { Facebook, Twitter, Linkedin, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const SocialShare = () => {
  const shareUrl = "https://cabschennai.in";
  const shareTitle = "City Cabs Chennai - Best Outstation Cab Service";
  
  const shareOnFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
  };
  
  const shareOnTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`, '_blank');
  };
  
  const shareOnLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank');
  };
  
  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          url: shareUrl,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };

  return (
    <div className="fixed bottom-24 right-4 md:right-8 z-40 flex flex-col gap-2">
      <Button
        size="icon"
        variant="outline"
        onClick={shareOnFacebook}
        className="rounded-full h-12 w-12 shadow-lg hover:shadow-xl transition-all bg-background/95 backdrop-blur-sm"
        aria-label="Share on Facebook"
      >
        <Facebook className="h-5 w-5" />
      </Button>
      
      <Button
        size="icon"
        variant="outline"
        onClick={shareOnTwitter}
        className="rounded-full h-12 w-12 shadow-lg hover:shadow-xl transition-all bg-background/95 backdrop-blur-sm"
        aria-label="Share on Twitter"
      >
        <Twitter className="h-5 w-5" />
      </Button>
      
      <Button
        size="icon"
        variant="outline"
        onClick={shareOnLinkedIn}
        className="rounded-full h-12 w-12 shadow-lg hover:shadow-xl transition-all bg-background/95 backdrop-blur-sm"
        aria-label="Share on LinkedIn"
      >
        <Linkedin className="h-5 w-5" />
      </Button>
      
      {navigator.share && (
        <Button
          size="icon"
          variant="outline"
          onClick={handleNativeShare}
          className="rounded-full h-12 w-12 shadow-lg hover:shadow-xl transition-all bg-background/95 backdrop-blur-sm"
          aria-label="Share"
        >
          <Share2 className="h-5 w-5" />
        </Button>
      )}
    </div>
  );
};

export default SocialShare;