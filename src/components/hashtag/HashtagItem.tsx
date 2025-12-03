
type HashtagItemProps = {
  handleSelectCompany: (company: string) => void;
  company: string;
}

export default function HashtagItem({handleSelectCompany, company }: HashtagItemProps) {
  return <li key={company}><button onClick={() => handleSelectCompany(company)}>#{company}</button></li>;
}
