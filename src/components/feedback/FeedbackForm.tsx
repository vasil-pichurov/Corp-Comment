import { useState } from "react"
import { MAX_CHAR } from "../../lib/constants";

type FeedbackFormProps = {
  onAddToList: (text: string) => void
}

export default function FeedbackForm({onAddToList}:FeedbackFormProps) {
  const [text, setText] = useState("");
  const [showValidIndicator, setShowValidIndicator] = useState(false);
  const [showInvalidIndicator, setShowInvalidIndicator] = useState(false);
  const charCount = MAX_CHAR - text.length;

  const handleChange = (e:React.ChangeEvent<HTMLTextAreaElement>) => {
        const newText = e.target.value;
        if (newText.length > MAX_CHAR) return;
        setText(newText);
      }

  const handleSubmit = (event:React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // basic validation
        if(text.includes("#") && text.length > 5){
          setShowValidIndicator(true);
          setTimeout(() => setShowValidIndicator(false), 2000);
        } else {
          setShowInvalidIndicator(true);
          setTimeout(() => setShowInvalidIndicator(false), 2000);
          return;
        }
        onAddToList(text);
        setText("");
  }

  return (
    <form onSubmit={handleSubmit} className={`form ${showValidIndicator ? "form--valid" : ""} ${showInvalidIndicator ? "form--invalid" : ""}`}>
      <textarea id="feedback-textarea" 
      placeholder="123" 
      spellCheck="false" 
      value={text} 
      onChange={handleChange} />
      <label htmlFor="feedback-textarea">
        Enter your feedback here, remember to #hashtag the company
      </label>

      <div>
        <p className="u-italic">{charCount}</p>
        <button>
          <span>Send</span>
        </button>
      </div>
    </form>
  )
}
