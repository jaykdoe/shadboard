"use client"
import React, { useState } from'react'; 
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/hooks/use-toast"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form"
import { Switch } from "@/components/ui/switch"

import './api-integrations.module.css';
import { DynamicIcon } from "@/components/dynamic/render-dynamic-icon";
import NotificationCard from "@/components/users/settings/integrations/card";

const Integrations = () => {
  // Define integrations data
  const integrations: { id: number, name: string, icon: string, apiKey: string }[] = [
    { id: 1, name: 'Slack', icon: 'si/Sislack', apiKey: '' },
    { id: 2, name: 'Trello', icon: 'si/Sitrello', apiKey: '' },
    { id: 3, name: 'Asana', icon: 'si/Siasana', apiKey: '' },
    { id: 4, name: 'Google Drive', icon: 'si/SiGoogledrive', apiKey: '' },
    { id: 5, name: 'Google Calendar', icon: 'si/SiGooglecalendar', apiKey: '' }, 
    { id: 6, name: 'Google Photos', icon: 'si/SiGooglephotos', apiKey: '' },
    { id: 7, name: 'Google AdSense', icon: 'si/SiGoogleadsense', apiKey: '' }, 
    { id: 8, name: 'Google Analytics', icon: 'si/SiGoogleanalytics', apiKey: '' }, 
    { id: 9, name: 'Google Docs', icon: 'si/SiGoogledocs', apiKey: '' }, 
    { id: 10, name: 'Google Sheets', icon: 'si/SiGooglesheets', apiKey: '' },
    { id: 11, name: 'Google Slides', icon: 'si/SiGoogleslides', apiKey: '' },
    { id: 12, name: 'Google Apps', icon: 'si/SiGoogleapps', apiKey: '' },
    { id: 13, name: 'Google Cloud', icon: 'si/SiGooglegemeni', apiKey: '' },
    { id: 14, name: 'OpenAI', icon: 'si/SiOpenai', apiKey: '' },
    { id: 15, name: 'Claude',  icon: 'si/SiClaude', apiKey: '' },
    { id: 16, name: 'Ollama', icon: 'si/SiOllama', apiKey: '' },
    { id: 17, name: 'Llama', icon: 'si/SiClaude', apiKey: '' },
    { id: 18, name: 'Llamas', icon: 'si/SiClaude', apiKey: '' },
    ];
  if (!integrations || integrations.length === 0) {
    throw new Error('The integrations array is empty or null.')
  }

  integrations.forEach((integration) => {
    if (!integration || !integration.id || !integration.name || !integration.icon) {
      throw new Error('An integration is missing required properties.')
    }
  });

  // State to store integration toggles
  const [toggles, setToggles] = useState(
    integrations.reduce((acc, integration) => ({...acc, [integration.id]: false }), {})
  );

  // State to store input visibility
  const [inputVisibility, setInputVisibility] = useState(
    integrations.reduce((acc, integration) => ({...acc, [integration.id]: false }), {})
  );

  // Handle toggle change
  const handleToggleChange = (id) => {
    setToggles((prevToggles) => ({...prevToggles, [id]:!prevToggles[id] }));
  };

  // Handle input visibility change
  const handleInputVisibilityChange = (id) => {
    setInputVisibility((prevInputVisibility) => ({...prevInputVisibility, [id]:!prevInputVisibility[id] }));
  };

  // Handle API key change
  const handleApiKeyChange = (id, event) => {
    const updatedIntegrations = [...integrations];
    const integrationIndex = updatedIntegrations.findIndex((integration) => integration.id === id);
    updatedIntegrations[integrationIndex].apiKey = event.target.value;
    // Update state or make API call to save API key securely
  };

  return (
    <div className="integrations-container grid-cols-2 grid mx-auto ml-24">
      {integrations.map((integration) => (
        <NotificationCard key={integration.id}
          date={new Date()}
          title={integration.name}
          className="mb-4"
          icon={integration.icon}
        >
        <div key={integration.id} className="integration">
          <div className="integration-header">
            {/* <img src={`/${integration.icon}.png`} alt={integration.name} /> */}
            <span>{integration.name}</span>
            <label className="switch">
            <Switch
              checked={toggles[integration.id]}
              onCheckedChange={() => handleToggleChange(integration.id)}
            />
              {/* <input
                type="checkbox"
                checked={toggles[integration.id]}
                onChange={() => handleToggleChange(integration.id)}
              /> */}
              <span className="slider round"></span>
            </label>
          </div>
          {toggles[integration.id] && (
            <div className="integration-input">
                <Input
                  className="block h-8 w-full appearance-none rounded-xl bg-white dark:bg-primary px-4 py-2 text-amber-500 placeholder-neutral-300 duration-200 focus:outline-hidden focus:ring-neutral-300 sm:text-sm"
                  id="apiKey"
                  value={integration.apiKey}
                  placeholder="Type api key here..."
                  onSubmit={(event) => handleApiKeyChange(integration.id, event)}
                  type={inputVisibility[integration.id]? 'text' : 'password'}
                />
              {/* <Input
                type={inputVisibility[integration.id]? 'text' : 'password'}
                value={integration.apiKey}
                onChange={(event) => handleApiKeyChange(integration.id, event)}
                placeholder="Enter API key"

              /> */}
              <i
                className={`fa ${inputVisibility[integration.id]? 'fa-eye-slash' : 'fa-eye'}`}
                onClick={() => handleInputVisibilityChange(integration.id)}
              ></i>
            </div>
          )}
        </div>
        </NotificationCard>
      ))
      }
    </div>
  );
};

export default Integrations;