import React from "react";
import {
  DotFilledIcon,
  CheckIcon,
  ChevronRightIcon,
} from "@radix-ui/react-icons";
import "./test.module.scss";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
  ContextMenuItemIndicator,
} from "@/components/ui/context-menu";

const RightClickMenu = () => {
  const [bookmarksChecked, setBookmarksChecked] = React.useState(true);
  const [urlsChecked, setUrlsChecked] = React.useState(false);
  const [person, setPerson] = React.useState("pedro");
  const [language, setLanguage] = React.useState("en");
  return (
    <div>
      <div>
        CONTEXT MENU EXAMPLE
        <ContextMenu>
          <ContextMenuTrigger className="ContextMenuTrigger bg-primary">
            Right-click here.
          </ContextMenuTrigger>
          <ContextMenuPortal>
            <ContextMenuContent
              className="ContextMenuContent bg-primary"
              alignOffset={5}
            >
              <ContextMenuItem className="ContextMenuItem">
                Back <div className="RightSlot">⌘+[</div>
              </ContextMenuItem>
              <ContextMenuItem className="ContextMenuItem" disabled>
                Forward <div className="RightSlot">⌘+]</div>
              </ContextMenuItem>
              <ContextMenuItem className="ContextMenuItem">
                Reload <div className="RightSlot">⌘+R</div>
              </ContextMenuItem>
              <ContextMenuSub>
                <ContextMenuSubTrigger className="ContextMenuSubTrigger">
                  More Tools
                  <div className="RightSlot">
                    <ChevronRightIcon />
                  </div>
                </ContextMenuSubTrigger>
                <ContextMenuPortal>
                  <ContextMenuSubContent
                    className="ContextMenuSubContent"
                    sideOffset={2}
                    alignOffset={-5}
                  >
                    <ContextMenuItem className="ContextMenuItem">
                      Save Page As… <div className="RightSlot">⌘+S</div>
                    </ContextMenuItem>
                    <ContextMenuItem className="ContextMenuItem">
                      Create Shortcut…
                    </ContextMenuItem>
                    <ContextMenuItem className="ContextMenuItem">
                      Name Window…
                    </ContextMenuItem>
                    <ContextMenuSeparator className="ContextMenuSeparator" />
                    <ContextMenuItem className="ContextMenuItem">
                      Developer Tools
                    </ContextMenuItem>
                  </ContextMenuSubContent>
                </ContextMenuPortal>
              </ContextMenuSub>

              <ContextMenuSeparator className="ContextMenuSeparator" />

              <ContextMenuCheckboxItem
                className="ContextMenuCheckboxItem"
                checked={bookmarksChecked}
                onCheckedChange={setBookmarksChecked}
              >
                <ContextMenuItemIndicator className="ContextMenuItemIndicator">
                  <CheckIcon />
                </ContextMenuItemIndicator>
                Show Bookmarks <div className="RightSlot">⌘+B</div>
              </ContextMenuCheckboxItem>
              <ContextMenuCheckboxItem
                className="ContextMenuCheckboxItem"
                checked={urlsChecked}
                onCheckedChange={setUrlsChecked}
              >
                <ContextMenuItemIndicator className="ContextMenuItemIndicator">
                  <CheckIcon />
                </ContextMenuItemIndicator>
                Show Full URLs
              </ContextMenuCheckboxItem>

              <ContextMenuSeparator className="ContextMenuSeparator" />

              <ContextMenuLabel className="ContextMenuLabel">
                People
              </ContextMenuLabel>
              <ContextMenuRadioGroup value={person} onValueChange={setPerson}>
                <ContextMenuRadioItem
                  className="ContextMenuRadioItem"
                  value="pedro"
                >
                  <ContextMenuItemIndicator className="ContextMenuItemIndicator">
                    <DotFilledIcon />
                  </ContextMenuItemIndicator>
                  Pedro Duarte
                </ContextMenuRadioItem>
                <ContextMenuRadioItem
                  className="ContextMenuRadioItem"
                  value="colm"
                >
                  <ContextMenuItemIndicator className="ContextMenuItemIndicator">
                    <DotFilledIcon />
                  </ContextMenuItemIndicator>
                  Colm Tuite
                </ContextMenuRadioItem>
              </ContextMenuRadioGroup>

              <ContextMenuSeparator className="ContextMenuSeparator" />

              <ContextMenuLabel className="ContextMenuLabel">
                Language
              </ContextMenuLabel>
              <ContextMenuRadioGroup
                value={language}
                onValueChange={setLanguage}
              >
                <ContextMenuRadioItem
                  className="ContextMenuRadioItem"
                  value="en"
                >
                  <ContextMenuItemIndicator className="ContextMenuItemIndicator">
                    <DotFilledIcon />
                  </ContextMenuItemIndicator>
                  English
                </ContextMenuRadioItem>
                <ContextMenuRadioItem
                  className="ContextMenuRadioItem"
                  value="pt"
                >
                  <ContextMenuItemIndicator className="ContextMenuItemIndicator">
                    <DotFilledIcon />
                  </ContextMenuItemIndicator>
                  Portuguese
                </ContextMenuRadioItem>
              </ContextMenuRadioGroup>
              <ContextMenuShortcut className="ContextMenuShortcut">
                ⌘+Shift+I
              </ContextMenuShortcut>
            </ContextMenuContent>
          </ContextMenuPortal>
        </ContextMenu>
      </div>
      {/* <div className="ml-[500px]">
          <h4 className="bg-primary">COMMAND</h4>
          <Command>
          <CommandDialog>
     <p>DIALOG</p>
      </CommandDialog>
      <CommandGroup>
      <CommandItem>
      <CommandInput>
      
      </CommandInput>
      <CommandItem>
      <CommandList>
      <ol>
        <li>
        1
        </li>
        </ol>
      </CommandList>
      </CommandItem>
      <CommandSeparator/>
      <CommandItem>
      <CommandEmpty>
      <p>EMPTY</p>
      </CommandEmpty>
      </CommandItem>
      <CommandSeparator/>
        </CommandItem>
        <CommandShortcut>
        ⌘+Shift+I
        </CommandShortcut>
      </CommandGroup>
          </Command>
   
        </div> */}
    </div>
  );
};

export default RightClickMenu;
