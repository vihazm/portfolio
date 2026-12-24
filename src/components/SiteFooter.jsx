import { contacts, profile } from "@/data/profile";
import ContactLink from "./ContactLink";
import InView from "./InView";

export default function SiteFooter() {
  return (
    <footer>
      <div className="w">
        <InView as="h2" className="rv">
          {profile.availability}.
        </InView>
        <ul>
          {contacts.map((contact) => (
            <li key={contact.label}>
              <ContactLink contact={contact} />
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
