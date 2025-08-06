import ContactHeroScreen from "@/components/contact-screens/contact-hero-screen";
import QuickContactScreen from "@/components/contact-screens/quick-contact-screen";
import ContactMapScreen from "@/components/contact-screens/contact-map-screen";

export default function Contact() {
  return (
    <main>
      <ContactHeroScreen />
      <QuickContactScreen />
      <ContactMapScreen />
    </main>
  );
}
