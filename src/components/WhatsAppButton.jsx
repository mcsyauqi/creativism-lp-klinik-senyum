import { brand } from "../data/content";
import Icon from "./ui/Icons";

export const WhatsAppButton = () => {
  return (
    <a
      href={`https://wa.me/${brand.whatsappNumber}?text=Halo, saya ingin bertanya tentang layanan di ${brand.name}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat via WhatsApp"
    >
      <Icon name="whatsapp" className="w-7 h-7 text-white" />
    </a>
  );
};

export default WhatsAppButton;
