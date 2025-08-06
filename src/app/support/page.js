import NeedSupportScreen from "@/components/support-screens/need-support-screen";
import FaqScreen from "../../components/support-screens/faq-screen";
import TroubleshootingScreen from "../../components/support-screens/troubleshooting-screen";

export default function Support() {
  return (
    <main>
      <FaqScreen />
      <TroubleshootingScreen />
      <NeedSupportScreen />
    </main>
  );
}
