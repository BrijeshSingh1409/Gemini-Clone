import { createContext, useState } from "react";
import main from "../config/Gemini";

export const Context = createContext();
const ContextProvider = (props) => {
  
  //to manage input that we give
  const [input,setInput] = useState("");
  //to show the recently searched on main page
  const [recntPrompt,setrecentPrompt] = useState("");
  //to show history of searches
  const [prevPrompts,setPrevPrompts] = useState([]);
  //to show the output
  const [showResult,setShowResult] = useState(false);
  //to process the ouput
  const [loading,setLoading] = useState(false);
  //to display our result on webpage
  const [resultData,setResultData] = useState("");

  const delayPara = (index,nextword) => {
    setTimeout(function(){
      setResultData(prev=>prev+nextword);
    },75*index)
  }

  const newChat = ()=>{
    setLoading(false)
    setShowResult(false)
  }

  const onSent = async(prompt) => {
    setResultData("")
    setLoading(true)
    setShowResult(true)
    let response;
    if(prompt !== undefined){
      response=await main(prompt);
      setrecentPrompt(prompt)
    }
    else{
      setPrevPrompts(prev=>[...prev,input])
      setrecentPrompt(input)
      response=await main(input);
    }
    let responsearray=response.split("**");
    let newResponse="";
    for(let i=0;i<responsearray.length;i++){
      if(i==0 || i%2!=1) newResponse+=responsearray[i];
      else newResponse+="<b>"+responsearray[i]+"</b>";
    }
   setResultData(newResponse)

   setLoading(false)
   setInput("")
  }


const contextValue = {
   prevPrompts,setPrevPrompts,
   onSent,recntPrompt,setrecentPrompt,
   showResult,loading,resultData,input,setInput,newChat
}

return (
    <Context.Provider value={contextValue}>
        {props.children}
    </Context.Provider>
)

}

export default ContextProvider