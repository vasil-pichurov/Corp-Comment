import Spinner from "../Spinner";
import ErrorMessage from "../ErrorMessage";
import FeedbackItem from "./FeedbackItem";
import { useFeedbackItemsContext } from "../../lib/hooks";


export default function FeedbackList() {

  const { filteredFeedbackItems, isLoading, error } = useFeedbackItemsContext();

  return (
    <ol className="feedback-list">
      {isLoading ? <Spinner /> : null}

      {error ? <ErrorMessage message={error} /> : null}

      {filteredFeedbackItems.map((feedbackItem) => (
         <FeedbackItem key={feedbackItem.id} feedbackItem={feedbackItem} />
      ))}
    </ol>
  )
}