export default function ContactLink({ contact, ...props }) {
  const external = contact.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={contact.href} {...external} {...props}>
      <b>{contact.label}</b>
      <span>{contact.value}</span>
    </a>
  );
}
