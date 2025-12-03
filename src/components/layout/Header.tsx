import { useFeedbackItemsContext } from "../../lib/hooks";
import FeedbackForm from "../feedback/FeedbackForm";
import Logo from "../Logo";
import PageHeading from "../PageHeading";

export default function Header() {
  const { handleAddToList } = useFeedbackItemsContext();

  return (
    <header>
        <Logo />
        <PageHeading />
        <FeedbackForm onAddToList={handleAddToList} />
    </header>
  )
}
