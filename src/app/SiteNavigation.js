import MobileNavigation from "./MobileNavigation";
import { Brand } from "./SiteIcons";

export default function SiteNavigation({ page = "rentals" }) {
  return (
    <header className="site-nav">
      <div className="nav-inner">
        <Brand inverse />
        <MobileNavigation page={page} />
      </div>
    </header>
  );
}
