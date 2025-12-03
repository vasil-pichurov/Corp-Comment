import { createContext, useEffect, useMemo, useState } from "react";
import { TFeedbackItem } from "../../lib/types";

type TFeedbackItemsContext = {
  isLoading: boolean;
  error: string;
  companyList: string[];
  handleAddToList: (text:string) => Promise<void>;
  filteredFeedbackItems: TFeedbackItem[];
  handleSelectCompany: (company: string) => void;
}

type FeedbackItemsContextProviderProps = {
  children: React.ReactNode;
}

export const FeedbackItemsContext = createContext<TFeedbackItemsContext | null>(null)

export default function FeedbackItemsContextProvider({children}: FeedbackItemsContextProviderProps) {
    const [feedbackItems, setFeedbackItems] = useState<TFeedbackItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [selectedCompany, setSelectedCompany] = useState("");

    const companyList = useMemo(() => feedbackItems.map(item => item.company).filter((company, index, array) => {
      return array.indexOf(company) === index;
    }), [feedbackItems]);
    
    const filteredFeedbackItems = useMemo(() => selectedCompany ? feedbackItems.filter(item => item.company === selectedCompany) : feedbackItems, [selectedCompany, feedbackItems]);
    
    const handleAddToList = async (text:string) => {
        const companyName =  text.split(" ").find(word => word.includes("#"))!.substring(1);
        const newItem: TFeedbackItem = {
          id: new Date().getTime(),
          text: text,
          upvoteCount: 0,
          company: companyName,
          badgeLetter: companyName.substring(0, 1).toUpperCase(),
          daysAgo: 0
        };
        setFeedbackItems([...feedbackItems, newItem]);
    
        await fetch("https://bytegrad.com/course-assets/projects/corpcomment/api/feedbacks", {
          method: "POST",
          body: JSON.stringify(newItem),
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json"
          }
        })
    }

    const handleSelectCompany = (company: string) => {
      setSelectedCompany(company);
    }

    useEffect(() => {
    // setIsLoading(true);
    // fetch("https://bytegrad.com/course-assets/projects/corpcomment/api/feedbacks")
    // .then(response => {
    //   if (!response.ok) {
    //     throw new Error("Network response was not ok");
    //   }
    //   return response.json();
    // })
    // .then(data => {
    //   setFeedbackItems(data.feedbacks);
    //   setIsLoading(false);
    // })
    // .catch(() => {
    //   setError("Failed to fetch feedback");
    //   setIsLoading(false);
    // });

    const fetchData = async () => {
      setIsLoading(true);

      try{
        const response = await fetch("https://bytegrad.com/course-assets/projects/corpcomment/api/feedbacks");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setFeedbackItems(data.feedbacks);
        setIsLoading(false);
      } catch (error) {
        setError("Failed to fetch feedback");
        setIsLoading(false);  
      }
    }
    fetchData();
    }, []);

    return (
      <FeedbackItemsContext.Provider value={{
        isLoading,
        error,
        companyList,
        handleAddToList,
        filteredFeedbackItems,
        handleSelectCompany
      }}>{children}</FeedbackItemsContext.Provider>
    )
}

