import Image from "next/image"
import SocialIcons from "@/components/SocialIcons"

type SiteFooterProps = {
  /** Hide the social icons on pages that already show them (e.g. the home hero). */
  showSocial?: boolean
}

export default function SiteFooter({ showSocial = true }: SiteFooterProps) {
  return (
    <footer className="mt-12 md:mt-20">
      {showSocial && <SocialIcons />}
      <Image
        src="/optimized/footer/hillside-run.webp"
        alt="Watercolor of four children running up a grassy hillside under a summer sky"
        width={2000}
        height={545}
        className="site-footer-art"
      />
    </footer>
  )
}
