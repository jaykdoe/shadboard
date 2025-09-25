import React, { useState, useEffect } from "react";
import { LMStudioClient } from "@lmstudio/sdk";

function LmChat({ question, answer }: { question: string; answer: string }) {
    const [userInput, setUserInput] = useState(question);
    const [response, setResponse] = useState<string>(answer); // Initialize response as a string
  
    useEffect(() => {
      const fetchResponse = async () => {
        const client = new LMStudioClient();
        const model = await client.llm.model("llama-3.2-1b-instruct");
        const result = await model.respond(userInput);
        console.info(result.content);
        setResponse(result.content.toString()); // Ensure response is a string
      };
  
      fetchResponse();
    }, [userInput]);
  
    return (
      <div>
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />
        <p>{response}</p>
      </div>
    );
  }

export default LmChat;
