'use client';

import {
  AIInput,
  AIInputTextarea,
  AIInputToolbar,
  AIInputButton,
  AIInputTools,
  AIInputSubmit,
  AIInputModelSelect,
  AIInputModelSelectTrigger,
  AIInputModelSelectContent,
  AIInputModelSelectItem,
  AIInputModelSelectValue,
} from '@/components/kiboui/ai-input/ai-input';
import { PlusIcon, MicIcon, GlobeIcon, SendIcon } from 'lucide-react';
import { FormEventHandler, useState } from 'react';
// import { LMStudioClient } from "@lmstudio/sdk";
// const client = new LMStudioClient();

// const model = await client.embedding.model("nomic-embed-text-v1.5");

// const { embedding } = await model.embed("Hello, world!");
// const models = [
//   { id: 'gpt-4', name: 'GPT-4', provider: 'openai.com' },
//   { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', provider: 'openai.com' },
//   { id: 'claude-2', name: 'Claude 2', provider: 'anthropic.com' },
//   { id: 'claude-instant', name: 'Claude Instant', provider: 'anthropic.com' },
//   { id: 'palm-2', name: 'PaLM 2', provider: 'google.com' },
//   { id: 'llama-2-70b', name: 'Llama 2 70B', provider: 'meta.com' },
//   { id: 'llama-2-13b', name: 'Llama 2 13B', provider: 'meta.com' },
//   { id: 'cohere-command', name: 'Command', provider: 'cohere.com' },
//   { id: 'mistral-7b', name: 'Mistral 7B', provider: 'mistral.ai' }
// ];

// const Example = () => {
//   const [model, setModel] = useState<string>(models[0].id);

//   const handleSubmit: FormEventHandler<HTMLFormElement> = (event) => {
//     event.preventDefault();
//     const formData = new FormData(event.currentTarget);
//     const message = formData.get('message');
//     console.log('Submitted message:', message);
//   };

//   return (
//     <div className="flex w-full h-[500px] items-end justify-center gap-4 bg-secondary p-8">
//       <AIInput onSubmit={handleSubmit}>
//         <AIInputTextarea />
//         <AIInputToolbar>
//           <AIInputTools>
//             <AIInputButton>
//               <PlusIcon size={16} />
//             </AIInputButton>
//             <AIInputButton>
//               <MicIcon size={16} />
//             </AIInputButton>
//             <AIInputButton>
//               <GlobeIcon size={16} />
//               <span>Search</span>
//             </AIInputButton>
//             <AIInputModelSelect value={model} onValueChange={setModel}>
//               <AIInputModelSelectTrigger>
//                 <AIInputModelSelectValue />
//               </AIInputModelSelectTrigger>
//               <AIInputModelSelectContent>
//                 {models.map((model) => (
//                   <AIInputModelSelectItem key={model.id} value={model.id}>
//                     <img
//                       src={`https://img.logo.dev/${model.provider}?token=pk_a7kMUiN0TCe8qXA6vbcfMw`}
//                       alt={model.provider}
//                       className="w-4 h-4 mr-2 inline-flex"
//                     />
//                     {model.name}
//                   </AIInputModelSelectItem>
//                 ))}
//               </AIInputModelSelectContent>
//             </AIInputModelSelect>
//           </AIInputTools>
//           <AIInputSubmit>
//             <SendIcon size={16} />
//           </AIInputSubmit>
//         </AIInputToolbar>
//       </AIInput>
//     </div>
//   );
// };

// export default Example;

import { Chat, LMStudioClient, tool } from "@lmstudio/sdk";
import { createFileTool } from "./createFileTool";
// import * as { createInterface } from "readline/promises";
// import { createInterface } from "readline/promises";
import { z } from "zod";
// const client = new LMStudioClient({
//   // Replace with your local model URL
//   url: "http://127.0.0.1:1234",
// });

const modelId = "text-embedding-nomic-embed-text-v1.5"; // Replace with your model ID

// const rl = modelId.readlinePromises.createInterface({ input: process.stdin, output: process.stdout });
const client = new LMStudioClient();
const model = await client.llm.model();
const chat = Chat.empty();
const modelList = await client.system.listDownloadedModels();



// while (true) {
//   const input = await rl.question("You: ");
//   // Append the user input to the chat
//   chat.append("user", input);

//   const prediction = model.respond(chat, {
//     // When the model finish the entire message, push it to the chat
//     onMessage: (message) => chat.append(message),
//   });
//   process.stdout.write("Bot: ");
//   for await (const { content } of prediction) {
//     process.stdout.write(content);
//   }
//   process.stdout.write("\n");
// }
// const LmStudioChat= () => {
//   const [userInput, setUserInput] = useState("");
//   const [response, setResponse] = useState("");
//   const [model, setModel] = useState<string>(modelList[0].id);
//   const handleSubmit = async (event) => {

//     event.preventDefault();
//     const input = userInput.trim();
//     if (input) {
//       try {
//         const response = await client.modelList(modelId).respond(input);
//         setResponse(response.content.toString());
//       } catch (error) {
//         console.error(error);
//       }
//     }
//   };

//   const createFileTool = tool({
//     name: "createFile",
//     description: "Create a file with the given name and content.",
//     parameters: { name: z.string(), content: z.string() },
//     implementation: async ({ name, content }) => {
//       if (existsSync(name)) {
//         return "Error: File already exists.";
//       }
//       await writeFile(name, content, "utf-8");
//       return "File created.";
//     },
//   });

//   return (
//         <div className="flex w-full h-[500px] items-end justify-center gap-4 bg-secondary p-8">
//       <AIInput onSubmit={handleSubmit}>
//         <AIInputTextarea />
//         <AIInputToolbar>
//           <AIInputTools>
//             <AIInputButton>
//               <PlusIcon size={16} />
//             </AIInputButton>
//             <AIInputButton>
//               <MicIcon size={16} />
//             </AIInputButton>
//             <AIInputButton>
//               <GlobeIcon size={16} />
//               <span>Search</span>
//             </AIInputButton>
//             <AIInputModelSelect value={model} onValueChange={setModel(model)}>
//               <AIInputModelSelectTrigger>
//                 <AIInputModelSelectValue />
//               </AIInputModelSelectTrigger>
//               <AIInputModelSelectContent>
//                 {modelList.map((model) => (
//                   <AIInputModelSelectItem key={model} value={model.id}>
//                     <img
//                       src={`https://api.svgl.app?search=${model.architecure}`}
//                       alt={model[0]}
//                       className="w-4 h-4 mr-2 inline-flex"
//                     />
//                     {model.modelKey}
//                   </AIInputModelSelectItem>
//                 ))}
//               </AIInputModelSelectContent>
//             </AIInputModelSelect>
//           </AIInputTools>
//           <AIInputSubmit>
//             <SendIcon size={16} />
//           </AIInputSubmit>
//         </AIInputToolbar>
//       </AIInput>
//     </div>
//     // <div className="flex w-full h-[500px] items-end justify-center gap-4 bg-secondary p-8">
//     //   <AIInput onSubmit={handleSubmit}>
//     //     <AIInputTextarea value={userInput} onChange={(e) => setUserInput(e.target.value)} />
//     //     <AIInputToolbar>
//     //       <AIInputTools>
//     //         <AIInputButton>
//     //           <PlusIcon size={16} />
//     //         </AIInputButton>
//     //         <AIInputButton>
//     //           <MicIcon size={16} />
//     //         </AIInputButton>
//     //         <AIInputButton>
//     //           <GlobeIcon size={16} />
//     //           <span>Search</span>
//     //         </AIInputButton>
//     //       </AIInputTools>
//     //       <AIInputSubmit>
//     //         <SendIcon size={16} />
//     //       </AIInputSubmit>
//     //     </AIInputToolbar>
//     //   </AIInput>
//     //   <p>{response}</p>
//     // </div>
//   );
// };

// export default LmStudioChat;