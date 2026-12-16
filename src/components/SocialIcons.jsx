const ICONS = {
  telegram: "/social/telegram.svg",
  whatsapp: "/social/whatsapp.svg",
  tiktok: "/social/tiktok.svg",
  facebook: "/social/facebook.svg",
};

export default function SocialIcon({ name }) {
  const src = ICONS[name];

  if (!src) return null;

  return <img src={src} alt="" width="24" height="24" aria-hidden="true" />;
}
